(function () {
  var canvas = document.getElementById('topology-background');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ctx = canvas.getContext('2d');
  var ratio = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0, height = 0, start = performance.now();

  function resize() {
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * ratio; canvas.height = height * ratio;
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function orbit(cx, cy, radius, angle, stretch) {
    return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius * stretch };
  }

  function drawGraph(cx, cy, scale, phase, alpha, mirrored) {
    var nodes = [{ x: cx, y: cy, orbit: 0 }];
    var count = 8;
    for (var i = 0; i < count; i += 1) {
      var angle = (Math.PI * 2 * i / count) + phase * (mirrored ? -0.08 : 0.08);
      var symmetricWave = Math.cos(4 * angle + phase) * .07;
      nodes.push(Object.assign(orbit(cx, cy, scale * (1 + symmetricWave), angle, .72), { orbit: i % 2 }));
    }

    var dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var edge = dark ? '62,183,240' : '23,105,170';
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(' + edge + ',' + alpha + ')';
    ctx.beginPath();
    for (var j = 1; j <= count; j += 1) {
      var next = j === count ? 1 : j + 1;
      ctx.moveTo(nodes[j].x, nodes[j].y); ctx.lineTo(nodes[next].x, nodes[next].y);
    }
    var family = Math.floor(phase / 2.8) % 2;
    for (var k = 1 + family; k <= count; k += 2) {
      ctx.moveTo(nodes[0].x, nodes[0].y); ctx.lineTo(nodes[k].x, nodes[k].y);
    }
    ctx.stroke();

    nodes.forEach(function (node, index) {
      ctx.beginPath(); ctx.arc(node.x, node.y, index === 0 ? 3.2 : 2.2, 0, Math.PI * 2);
      var nodeAlpha = index === 0 ? alpha * 2.4 : alpha * (node.orbit ? 1.75 : 2.05);
      ctx.fillStyle = 'rgba(' + edge + ',' + nodeAlpha + ')'; ctx.fill();
    });
  }

  function frame(now) {
    var phase = (now - start) / 4200;
    ctx.clearRect(0, 0, width, height);
    drawGraph(width * .16, height * .25, Math.min(width, height) * .14, phase, .13, false);
    drawGraph(width * .85, height * .72, Math.min(width, height) * .18, phase + 1.4, .1, true);
    if (width > 900) drawGraph(width * .58, height * .18, Math.min(width, height) * .09, phase + 2.8, .065, false);
    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize(); requestAnimationFrame(frame);
})();
