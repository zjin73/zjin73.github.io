(function () {
  var params = new URLSearchParams(window.location.search);
  var rawFile = params.get('file') || '';
  var docTitle = params.get('title') || '';

  var backBtn = document.getElementById('viewer-back');
  var titleEl = document.getElementById('viewer-title');
  var pagesEl = document.getElementById('viewer-pages');
  var messageEl = document.getElementById('viewer-message');
  var prevBtn = document.getElementById('prev-page');
  var nextBtn = document.getElementById('next-page');
  var pageIndicator = document.getElementById('page-indicator');
  var zoomOutBtn = document.getElementById('zoom-out');
  var zoomInBtn = document.getElementById('zoom-in');
  var zoomIndicator = document.getElementById('zoom-indicator');
  var fitPageBtn = document.getElementById('fit-page');
  var fitWidthBtn = document.getElementById('fit-width');
  var rawLink = document.getElementById('raw-link');
  var downloadLink = document.getElementById('download-link');

  if (backBtn) {
    backBtn.addEventListener('click', function (e) {
      if (window.history.length > 1 && document.referrer && document.referrer.indexOf(window.location.origin) === 0) {
        e.preventDefault();
        window.history.back();
      }
    });
  }

  // Only allow safe relative or same-origin paths.
  function resolveSafeUrl(input) {
    if (!input) return '';
    try {
      var parsed = new URL(input, window.location.origin);
      if (parsed.origin !== window.location.origin) return '';
      return parsed.pathname + parsed.search;
    } catch (err) {
      return '';
    }
  }

  var safeFile = resolveSafeUrl(rawFile);
  if (!safeFile) {
    messageEl.textContent = 'No valid local PDF specified.';
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }

  var fallbackName = safeFile.split('/').pop() || 'Document';
  var resolvedTitle = docTitle || fallbackName;
  titleEl.textContent = resolvedTitle;
  document.title = resolvedTitle + ' | Document Viewer';
  rawLink.href = safeFile + '#view=Fit';
  downloadLink.href = safeFile;
  downloadLink.setAttribute('download', fallbackName);

  function renderIframeFallback(reason) {
    pagesEl.innerHTML = '';
    if (reason) {
      messageEl.textContent = reason;
      messageEl.hidden = false;
    } else {
      messageEl.hidden = true;
    }
    var frame = document.createElement('iframe');
    frame.className = 'viewer-fallback-frame';
    frame.src = safeFile + '#view=Fit';
    frame.title = resolvedTitle;
    pagesEl.appendChild(frame);
  }

  if (!window.pdfjsLib) {
    renderIframeFallback('');
    return;
  }

  window.pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  var pdfDoc = null;
  var scaleMode = 'fit-page'; // 'fit-page' | 'comfort-width' | 'custom'
  var customScale = 1.0;
  var currentPage = 1;
  var pageWraps = [];
  var renderObserver = null;
  var activeRenderGeneration = 0;

  function computeScaleForPage(viewport1x) {
    var stage = document.getElementById('viewer-stage');
    var stageStyle = window.getComputedStyle(stage);
    var padX = parseFloat(stageStyle.paddingLeft) + parseFloat(stageStyle.paddingRight);
    var availW = Math.max(260, stage.clientWidth - padX);
    var availH = Math.max(320, window.innerHeight - 96);

    var fitPage = Math.min(availW / viewport1x.width, availH / viewport1x.height);
    // Never stretch small/landscape docs overly large or edge-to-edge on wide displays.
    fitPage = Math.min(fitPage, 1.45);

    if (scaleMode === 'fit-page') {
      return Math.max(0.25, fitPage);
    }
    if (scaleMode === 'comfort-width') {
      var comfortMaxW = Math.min(availW, 840);
      return Math.max(0.25, Math.min(comfortMaxW / viewport1x.width, 1.5));
    }
    return Math.max(0.25, Math.min(customScale, 3.0));
  }

  function updateModeButtons(firstScale) {
    fitPageBtn.classList.toggle('active', scaleMode === 'fit-page');
    fitWidthBtn.classList.toggle('active', scaleMode === 'comfort-width');
    if (typeof firstScale === 'number') {
      zoomIndicator.textContent = Math.round(firstScale * 100) + '%';
    }
  }

  function updatePageIndicator() {
    if (!pdfDoc) return;
    pageIndicator.textContent = currentPage + ' / ' + pdfDoc.numPages;
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= pdfDoc.numPages;
  }

  function renderSinglePage(pageNum, wrap, generation) {
    if (wrap.dataset.renderedGen === String(generation)) return;
    wrap.dataset.renderedGen = String(generation);

    pdfDoc.getPage(pageNum).then(function (page) {
      if (generation !== activeRenderGeneration) return;
      var baseVp = page.getViewport({ scale: 1 });
      var scale = computeScaleForPage(baseVp);
      var cssVp = page.getViewport({ scale: scale });
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var renderVp = page.getViewport({ scale: scale * dpr });

      wrap.style.width = Math.round(cssVp.width) + 'px';
      wrap.style.height = Math.round(cssVp.height) + 'px';

      var canvas = wrap.querySelector('canvas');
      if (!canvas) {
        canvas = document.createElement('canvas');
        wrap.appendChild(canvas);
      }
      canvas.width = Math.round(renderVp.width);
      canvas.height = Math.round(renderVp.height);
      canvas.style.width = Math.round(cssVp.width) + 'px';
      canvas.style.height = Math.round(cssVp.height) + 'px';

      var ctx = canvas.getContext('2d');
      page.render({ canvasContext: ctx, viewport: renderVp });
    });
  }

  function layoutPages() {
    if (!pdfDoc) return;
    activeRenderGeneration += 1;
    var generation = activeRenderGeneration;
    if (renderObserver) renderObserver.disconnect();
    pagesEl.innerHTML = '';
    pageWraps = [];

    pdfDoc.getPage(1).then(function (firstPage) {
      var firstVp1x = firstPage.getViewport({ scale: 1 });
      var firstScale = computeScaleForPage(firstVp1x);
      if (scaleMode !== 'custom') {
        customScale = firstScale;
      }
      updateModeButtons(firstScale);

      var estW = Math.round(firstVp1x.width * firstScale);
      var estH = Math.round(firstVp1x.height * firstScale);

      for (var p = 1; p <= pdfDoc.numPages; p++) {
        var wrap = document.createElement('div');
        wrap.className = 'viewer-page-wrap';
        wrap.dataset.page = String(p);
        wrap.style.width = estW + 'px';
        wrap.style.height = estH + 'px';
        pagesEl.appendChild(wrap);
        pageWraps.push(wrap);
      }

      if ('IntersectionObserver' in window) {
        renderObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var num = Number(entry.target.dataset.page);
              renderSinglePage(num, entry.target, generation);
            }
          });
        }, { rootMargin: '450px 0px' });

        pageWraps.forEach(function (w) { renderObserver.observe(w); });
      } else {
        pageWraps.forEach(function (w, idx) { renderSinglePage(idx + 1, w, generation); });
      }

      // Immediately render page 1 for instant feedback.
      if (pageWraps[0]) {
        renderSinglePage(1, pageWraps[0], generation);
      }
      updatePageIndicator();
    });
  }

  function goToPage(num) {
    if (!pdfDoc) return;
    var target = Math.max(1, Math.min(pdfDoc.numPages, num));
    currentPage = target;
    updatePageIndicator();
    var el = pageWraps[target - 1];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  prevBtn.addEventListener('click', function () { goToPage(currentPage - 1); });
  nextBtn.addEventListener('click', function () { goToPage(currentPage + 1); });

  fitPageBtn.addEventListener('click', function () {
    scaleMode = 'fit-page';
    layoutPages();
  });

  fitWidthBtn.addEventListener('click', function () {
    scaleMode = 'comfort-width';
    layoutPages();
  });

  zoomOutBtn.addEventListener('click', function () {
    scaleMode = 'custom';
    customScale = Math.max(0.25, customScale - 0.15);
    layoutPages();
  });

  zoomInBtn.addEventListener('click', function () {
    scaleMode = 'custom';
    customScale = Math.min(3.0, customScale + 0.15);
    layoutPages();
  });

  window.addEventListener('scroll', function () {
    if (!pageWraps.length) return;
    var best = currentPage;
    var bestDist = Infinity;
    for (var i = 0; i < pageWraps.length; i++) {
      var rect = pageWraps[i].getBoundingClientRect();
      var dist = Math.abs(rect.top - 72);
      if (dist < bestDist) {
        bestDist = dist;
        best = i + 1;
      }
    }
    if (best !== currentPage) {
      currentPage = best;
      updatePageIndicator();
    }
  }, { passive: true });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    if (scaleMode === 'custom') return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layoutPages, 160);
  });

  window.pdfjsLib.getDocument(safeFile).promise.then(function (doc) {
    pdfDoc = doc;
    messageEl.hidden = true;
    layoutPages();
  }).catch(function () {
    renderIframeFallback('');
  });
})();
