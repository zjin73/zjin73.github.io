(function () {
  var canvas = document.getElementById('topology-background');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0;
  var height = 0;
  var nodes = [];
  var edgeOpacity = new Map();
  var lastTime = performance.now();
  var pointer = { x: -1000, y: -1000, active: false, pulse: 0 };
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function random(min, max) {
    return min + Math.random() * (max - min);
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createNodes();
  }

  function createNodes() {
    var pairCount = Math.max(10, Math.min(18, Math.round(width / 80)));
    nodes = [];
    for (var i = 0; i < pairCount; i += 1) {
      var x = random(width * .08, width * .47);
      var y = random(height * .06, height * .94);
      var vx = random(-.22, .22);
      var vy = random(-.18, .18);
      var orbit = i % 4;
      nodes.push({ x: x, y: y, vx: vx, vy: vy, orbit: orbit, pair: i * 2 + 1 });
      nodes.push({ x: width - x, y: y, vx: -vx, vy: vy, orbit: orbit, pair: i * 2 });
    }
    edgeOpacity.clear();
  }

  function disturb(node, dt) {
    if (!pointer.active && pointer.pulse <= 0) return;
    var dx = node.x - pointer.x;
    var dy = node.y - pointer.y;
    var distance = Math.sqrt(dx * dx + dy * dy) || 1;
    var radius = 145 + pointer.pulse * 130;
    if (distance < radius) {
      var strength = (1 - distance / radius) * (.012 + pointer.pulse * .028) * dt;
      node.vx += dx / distance * strength;
      node.vy += dy / distance * strength;
    }
  }

  function update(dt, now) {
    var drift = now * .00018;
    nodes.forEach(function (node, index) {
      disturb(node, dt);

      // A soft orbit term keeps the field alive without random jitter.
      node.vx += Math.cos(drift + node.orbit * Math.PI / 2) * .00012 * dt;
      node.vy += Math.sin(drift + node.orbit * Math.PI / 2) * .00009 * dt;

      var speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
      if (speed > .58) {
        node.vx = node.vx / speed * .58;
        node.vy = node.vy / speed * .58;
      }

      node.x += node.vx * dt;
      node.y += node.vy * dt;
      node.vx *= Math.pow(.9985, dt);
      node.vy *= Math.pow(.9985, dt);

      if (node.x < 16) { node.x = 16; node.vx = Math.abs(node.vx); }
      if (node.x > width - 16) { node.x = width - 16; node.vx = -Math.abs(node.vx); }
      if (node.y < 16) { node.y = 16; node.vy = Math.abs(node.vy); }
      if (node.y > height - 16) { node.y = height - 16; node.vy = -Math.abs(node.vy); }

      // Symmetry is elastic rather than rigid: interaction can break it,
      // after which paired agents gently recover a reflected formation.
      var pair = nodes[node.pair];
      if (pair && index < node.pair) {
        var targetX = width - node.x;
        var targetY = node.y;
        pair.vx += (targetX - pair.x) * .000004 * dt;
        pair.vy += (targetY - pair.y) * .000004 * dt;
      }
    });
    pointer.pulse *= Math.pow(.94, dt);
  }

  function edgeKey(a, b) {
    return a < b ? a + ':' + b : b + ':' + a;
  }

  function draw(now, dt) {
    ctx.clearRect(0, 0, width, height);
    var rgb = darkQuery.matches ? '62,183,240' : '4,51,97';
    var threshold = 142 + Math.sin(now * .00045) * 12;
    var touched = new Set();

    for (var i = 0; i < nodes.length; i += 1) {
      for (var j = i + 1; j < nodes.length; j += 1) {
        var dx = nodes[i].x - nodes[j].x;
        var dy = nodes[i].y - nodes[j].y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        var key = edgeKey(i, j);
        var opacity = edgeOpacity.get(key) || 0;
        var linked = distance < threshold;
        var target = linked ? Math.max(0, 1 - distance / threshold) * .16 : 0;
        opacity += (target - opacity) * Math.min(1, dt * .045);

        if (opacity > .002) {
          edgeOpacity.set(key, opacity);
          touched.add(key);
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = 'rgba(' + rgb + ',' + opacity.toFixed(3) + ')';
          ctx.lineWidth = .8;
          ctx.stroke();
        } else {
          edgeOpacity.delete(key);
        }
      }
    }

    // Mouse "grab" links appear smoothly and disappear as the pointer leaves.
    if (pointer.active) {
      nodes.forEach(function (node) {
        var dx = node.x - pointer.x;
        var dy = node.y - pointer.y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 155) {
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(node.x, node.y);
          ctx.strokeStyle = 'rgba(' + rgb + ',' + ((1 - distance / 155) * .24).toFixed(3) + ')';
          ctx.lineWidth = .9;
          ctx.stroke();
        }
      });
    }

    nodes.forEach(function (node) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.orbit % 2 ? 1.7 : 2.15, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + rgb + ',' + (darkQuery.matches ? '.32' : '.22') + ')';
      ctx.fill();
    });

    edgeOpacity.forEach(function (_, key) {
      if (!touched.has(key)) edgeOpacity.delete(key);
    });
  }

  function frame(now) {
    var elapsed = Math.min(32, now - lastTime);
    lastTime = now;
    // Normalize to a 60 Hz step; keeps motion equally smooth on fast screens.
    var dt = elapsed / (1000 / 60);
    update(dt, now);
    draw(now, dt);
    requestAnimationFrame(frame);
  }

  window.addEventListener('pointermove', function (event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('pointerleave', function () {
    pointer.active = false;
  }, { passive: true });

  window.addEventListener('click', function (event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
    pointer.pulse = 1;
  }, { passive: true });

  window.addEventListener('resize', resize, { passive: true });
  resize();
  requestAnimationFrame(frame);
})();
