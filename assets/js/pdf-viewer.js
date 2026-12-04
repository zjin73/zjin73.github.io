(function () {
  var params = new URLSearchParams(window.location.search);
  var rawFile = params.get('file') || '';
  var docTitle = params.get('title') || '';
  var initialRatio = params.get('ratio') || 'portrait';

  var backBtn = document.getElementById('viewer-back');
  var titleEl = document.getElementById('viewer-title');
  var frame = document.getElementById('pdf-frame');
  var messageEl = document.getElementById('viewer-message');
  var rawLink = document.getElementById('raw-link');
  var downloadLink = document.getElementById('download-link');
  var ratioBtns = Array.from(document.querySelectorAll('.viewer-btn[data-ratio]'));

  if (backBtn) {
    backBtn.addEventListener('click', function (e) {
      if (window.history.length > 1 && document.referrer && document.referrer.indexOf(window.location.origin) === 0) {
        e.preventDefault();
        window.history.back();
      }
    });
  }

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
    frame.hidden = true;
    messageEl.hidden = false;
    messageEl.textContent = 'No valid local PDF specified.';
    return;
  }

  var nativeUrl = safeFile + '#view=Fit';

  // On mobile/touch viewports, browsers scroll raw native PDFs better outside iframes.
  if (window.matchMedia && window.matchMedia('(max-width: 768px) and (pointer: coarse)').matches) {
    window.location.replace(nativeUrl);
    return;
  }

  var fallbackName = safeFile.split('/').pop() || 'Document';
  var resolvedTitle = docTitle || fallbackName;
  titleEl.textContent = resolvedTitle;
  document.title = resolvedTitle + ' | Document Viewer';
  rawLink.href = nativeUrl;
  downloadLink.href = safeFile;
  downloadLink.setAttribute('download', fallbackName);

  function setRatio(ratio) {
    var mode = ['poster', 'portrait', 'slides'].indexOf(ratio) !== -1 ? ratio : 'portrait';
    frame.classList.remove('ratio-poster', 'ratio-portrait', 'ratio-slides');
    frame.classList.add('ratio-' + mode);
    ratioBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.ratio === mode);
    });
  }

  ratioBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setRatio(btn.dataset.ratio);
    });
  });

  setRatio(initialRatio);
  frame.title = resolvedTitle;
  frame.src = nativeUrl;
})();
