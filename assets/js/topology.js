/**
 * MASGraphBackground — Σ(G, U, Y) Minimal-Adjacency Network with Silky Lock/Unlock Transitions
 *
 * Mathematical & Behavioral Design:
 *   1. Minimal Adjacency Topology (EMST + Smooth RNG):
 *      - Euclidean Minimum Spanning Tree (EMST) guarantees minimal total path connectivity.
 *      - Continuous-clearance Relative Neighborhood Graph (RNG) adds clean non-crossing local cycles.
 *   2. Preserved Intrinsic Drift Velocity (driftVx, driftVy):
 *      - Each agent retains its own underlying drift velocity (driftVx, driftVy) independently
 *        of formation locking, so unlocking smoothly blends velocity from 0 -> 100% along
 *        its natural trajectory without stalling or jumping.
 *   3. Stopped Cursor Mode (Slow Outward Formation Maintenance Wave):
 *      - When the cursor stops (> 220ms), agents in the seed radius halt first, and an outward
 *        wave recruits neighbors along minimal-adjacency edges using Laplacian relative-displacement
 *        maintenance. Moving the cursor again smoothly eases lockLevel -> 0, returning every
 *        agent silkily to free drift.
 *
 * Usage:
 *   <canvas id="constellation-canvas" aria-hidden="true"></canvas>
 *   <script src="mas-graph-bg.js"></script>
 *   <script>MASGraphBackground.init('constellation-canvas');</script>
 */
window.MASGraphBackground = (function () {
  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function init(canvasId, userOptions) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d', { alpha: true });

    const opts = Object.assign({
      linkDist: 230,
      grabDist: 235,
      seedRadius: 135,
      stopDelayMs: 220,
      waveSpeedPxPerSec: 64,
      repelDist: 72,
      overscan: 80,
      baseSpeed: 0.42,
      visualOpacity: 0.56,
      edgeFadeRate: 0.055,
      formationGain: 0.035,
      onStats: null
    }, userOptions || {});

    const TWO_PI = Math.PI * 2;

    let width = 0, height = 0, nodes = [], rafId = null, running = true;
    const edgeStates = new Map();
    const lockedEdgeOffsets = new Map();
    const mouse = {
      x: -9999,
      y: -9999,
      active: false,
      lastMoveX: -9999,
      lastMoveY: -9999,
      lastMoveTime: 0,
      isStopped: false,
      waveRadius: 0
    };
    let lastFrameTime = performance.now();

    const onPointerMove = (e) => {
      const dx = e.clientX - mouse.lastMoveX;
      const dy = e.clientY - mouse.lastMoveY;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      if (!mouse.lastMoveTime || Math.hypot(dx, dy) > 2.5) {
        mouse.lastMoveX = e.clientX;
        mouse.lastMoveY = e.clientY;
        mouse.lastMoveTime = performance.now();
        if (mouse.isStopped) {
          mouse.isStopped = false;
          mouse.waveRadius = 0;
          lockedEdgeOffsets.clear();
        }
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    const onPointerLeave = () => {
      mouse.active = false;
      mouse.isStopped = false;
      mouse.waveRadius = 0;
      lockedEdgeOffsets.clear();
    };
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
      } else {
        running = true;
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pad = opts.overscan;
      const target = Math.min(88, Math.max(46, Math.floor((width * height) / 16500)));
      const totalW = width + pad * 2;
      const totalH = height + pad * 2;
      const cols = Math.max(6, Math.round(Math.sqrt(target * (totalW / Math.max(1, totalH)))));
      const rows = Math.max(5, Math.round(target / cols));
      const cellW = totalW / cols;
      const cellH = totalH / rows;

      nodes = [];
      edgeStates.clear();
      lockedEdgeOffsets.clear();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = -pad + (c + 0.16 + Math.random() * 0.68) * cellW;
          const y = -pad + (r + 0.16 + Math.random() * 0.68) * cellH;
          let role = 'internal';
          const nx = x / Math.max(1, width);
          if (nx < 0.28 && Math.random() < 0.56) role = 'input';
          else if (nx > 0.72 && Math.random() < 0.56) role = 'output';

          const speedTier = 0.65 + Math.random() * 0.80;
          const maxV = opts.baseSpeed * speedTier;
          const angle = Math.random() * TWO_PI;
          const initSpd = maxV * (0.55 + Math.random() * 0.45);
          nodes.push({
            x,
            y,
            driftVx: Math.cos(angle) * initSpd,
            driftVy: Math.sin(angle) * initSpd,
            formVx: 0,
            formVy: 0,
            maxV,
            r: role === 'internal' ? 4.0 : 4.8,
            role,
            state: 0,
            dxState: 0,
            grabAlpha: 0,
            lockLevel: 0 // 0 = free drift, 1 = locked in formation
          });
        }
      }
    }

    function step(now) {
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = opts.visualOpacity;

      const isDark = document.documentElement.classList.contains('dark') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      const pad = opts.overscan;
      const minX = -pad, maxX = width + pad;
      const minY = -pad, maxY = height + pad;
      const len = nodes.length;

      // Check if cursor has stopped
      if (mouse.active && mouse.lastMoveTime > 0 && (now - mouse.lastMoveTime) > opts.stopDelayMs) {
        if (!mouse.isStopped) {
          mouse.isStopped = true;
          mouse.waveRadius = opts.seedRadius;
        } else {
          const maxDiag = Math.hypot(width, height) + opts.overscan * 2;
          mouse.waveRadius = Math.min(maxDiag, mouse.waveRadius + opts.waveSpeedPxPerSec * dt);
        }
      }

      // 1. Pairwise distance matrix
      const distMatrix = new Float32Array(len * len);
      const mouseDists = mouse.active ? new Float32Array(len) : null;
      for (let i = 0; i < len; i++) {
        const a = nodes[i];
        if (mouse.active) {
          mouseDists[i] = Math.hypot(mouse.x - a.x, mouse.y - a.y);
        }
        for (let j = i + 1; j < len; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          distMatrix[i * len + j] = d;
          distMatrix[j * len + i] = d;
        }
      }

      // 2. Euclidean Minimum Spanning Tree (Prim's) -> minimal connected backbone
      const inTree = new Uint8Array(len);
      const minDist = new Float32Array(len).fill(Infinity);
      const parent = new Int32Array(len).fill(-1);
      const mstSet = new Set();
      if (len > 0) {
        minDist[0] = 0;
        for (let stepIdx = 0; stepIdx < len; stepIdx++) {
          let u = -1;
          let best = Infinity;
          for (let v = 0; v < len; v++) {
            if (!inTree[v] && minDist[v] < best) {
              best = minDist[v];
              u = v;
            }
          }
          if (u === -1) break;
          inTree[u] = 1;
          if (parent[u] !== -1) {
            const a = Math.min(u, parent[u]);
            const b = Math.max(u, parent[u]);
            mstSet.add(`${a}_${b}`);
          }
          for (let v = 0; v < len; v++) {
            if (!inTree[v]) {
              const d = distMatrix[u * len + v];
              if (d < minDist[v]) {
                minDist[v] = d;
                parent[v] = u;
              }
            }
          }
        }
      }

      for (const e of edgeStates.values()) {
        e.target = 0;
      }

      // 3. Smooth EMST + RNG minimal adjacency edges
      let activeEdges = 0;
      const minimalAdj = Array.from({ length: len }, () => []);
      for (let i = 0; i < len; i++) {
        for (let j = i + 1; j < len; j++) {
          const d = distMatrix[i * len + j];
          const key = `${i}_${j}`;
          const isMst = mstSet.has(key);

          if (!isMst && d >= opts.linkDist) continue;

          let minRatio = Infinity;
          if (!isMst) {
            for (let k = 0; k < len; k++) {
              if (k === i || k === j) continue;
              const dik = distMatrix[i * len + k];
              const djk = distMatrix[j * len + k];
              const ratio = (dik > djk ? dik : djk) / (d || 1);
              if (ratio < minRatio) {
                minRatio = ratio;
                if (minRatio < 0.90) break;
              }
            }
          }

          let targetAlpha = 0;
          if (isMst) {
            targetAlpha = 0.85 * Math.max(0.32, 1 - d / (opts.linkDist * 1.65));
          } else {
            const rngFactor = smoothstep(0.92, 1.08, minRatio);
            const distFactor = smoothstep(opts.linkDist, opts.linkDist * 0.35, d);
            targetAlpha = 0.65 * rngFactor * distFactor;
          }

          if (targetAlpha > 0.01) {
            activeEdges++;
            minimalAdj[i].push(j);
            minimalAdj[j].push(i);

            let edge = edgeStates.get(key);
            if (!edge) {
              edge = { i, j, alpha: 0, target: targetAlpha, isMst };
              edgeStates.set(key, edge);
            } else {
              edge.target = targetAlpha;
              edge.isMst = isMst;
            }
          }
        }
      }

      // 4. Slow Outward Lock Propagation vs. Silky Smooth Release
      let lockedCount = 0;
      if (mouse.isStopped && mouse.active) {
        for (let i = 0; i < len; i++) {
          const n = nodes[i];
          const dm = mouseDists[i];
          let shouldLock = false;

          if (dm <= opts.seedRadius) {
            shouldLock = true;
          } else if (dm <= mouse.waveRadius) {
            const nbrs = minimalAdj[i];
            for (let m = 0; m < nbrs.length; m++) {
              if (nodes[nbrs[m]].lockLevel > 0.32) {
                shouldLock = true;
                break;
              }
            }
          }

          if (shouldLock) {
            n.lockLevel = Math.min(1, n.lockLevel + 0.032);
          }
          if (n.lockLevel > 0.5) lockedCount++;
        }

        for (const [key, e] of edgeStates.entries()) {
          if (e.target <= 0) continue;
          const a = nodes[e.i];
          const b = nodes[e.j];
          if (a.lockLevel > 0.15 && b.lockLevel > 0.15 && !lockedEdgeOffsets.has(key)) {
            lockedEdgeOffsets.set(key, { dx: b.x - a.x, dy: b.y - a.y });
          }
        }
      } else {
        // Silky cubic-like exponential release: agents smoothly accelerate back along driftVx/driftVy
        for (let i = 0; i < len; i++) {
          const n = nodes[i];
          if (n.lockLevel > 0) {
            n.lockLevel *= 0.945;
            if (n.lockLevel < 0.004) n.lockLevel = 0;
          }
        }
      }

      // 5. Update Agent Kinematics: Smooth Blend Between Preserved Drift & Formation Maintenance
      for (let i = 0; i < len; i++) {
        const n = nodes[i];

        // Maintain healthy intrinsic drift velocity (never wiped out when locked)
        n.driftVx += (Math.random() - 0.5) * 0.008;
        n.driftVy += (Math.random() - 0.5) * 0.008;
        const dSpd = Math.hypot(n.driftVx, n.driftVy);
        if (dSpd > n.maxV) {
          const cap = n.maxV / dSpd;
          n.driftVx *= cap;
          n.driftVy *= cap;
        } else if (dSpd < n.maxV * 0.45) {
          const boost = (n.maxV * 0.45) / (dSpd || 1);
          n.driftVx *= boost;
          n.driftVy *= boost;
        }

        // Spatial slowdown near moving cursor
        let cursorSlow = 1.0;
        if (!mouse.isStopped && mouse.active) {
          const dm = mouseDists[i];
          const t = Math.pow(smoothstep(20, 220, dm), 1.25);
          cursorSlow = 0.18 + 0.82 * t;
        }

        // Strict multi-agent Laplacian relative-displacement maintenance when stopped
        if (mouse.isStopped && n.lockLevel > 0.05) {
          let ux = 0, uy = 0;
          const nbrs = minimalAdj[i];
          for (let m = 0; m < nbrs.length; m++) {
            const j = nbrs[m];
            const key = i < j ? `${i}_${j}` : `${j}_${i}`;
            const offset = lockedEdgeOffsets.get(key);
            if (!offset) continue;
            const other = nodes[j];
            if (other.lockLevel < 0.1) continue;
            const desDx = i < j ? offset.dx : -offset.dx;
            const desDy = i < j ? offset.dy : -offset.dy;
            ux += opts.formationGain * ((other.x - n.x) - desDx);
            uy += opts.formationGain * ((other.y - n.y) - desDy);
          }
          n.formVx = (n.formVx + ux) * 0.84;
          n.formVy = (n.formVy + uy) * 0.84;
        } else {
          n.formVx *= 0.85;
          n.formVy *= 0.85;
        }

        // Smooth C1 blend using smoothstep over lockLevel: 0 -> full drift, 1 -> formation lock
        const lockBlend = n.lockLevel * n.lockLevel * (3 - 2 * n.lockLevel);
        const freeWeight = (1 - lockBlend) * cursorSlow;
        const vx = n.driftVx * freeWeight + n.formVx * lockBlend;
        const vy = n.driftVy * freeWeight + n.formVy * lockBlend;

        n.x += vx;
        n.y += vy;

        if (n.x < minX) { n.x = minX; n.driftVx = Math.abs(n.driftVx); }
        else if (n.x > maxX) { n.x = maxX; n.driftVx = -Math.abs(n.driftVx); }
        if (n.y < minY) { n.y = minY; n.driftVy = Math.abs(n.driftVy); }
        else if (n.y > maxY) { n.y = maxY; n.driftVy = -Math.abs(n.driftVy); }
        n.dxState = -0.015 * n.state;
      }

      // Soft pairwise spacing smoothly scaled by (1 - lockLevel)
      for (let i = 0; i < len; i++) {
        const a = nodes[i];
        if (a.lockLevel > 0.5) continue;
        for (let j = i + 1; j < len; j++) {
          const b = nodes[j];
          if (b.lockLevel > 0.5) continue;
          const d = distMatrix[i * len + j];
          if (d < opts.repelDist && d > 1) {
            const pairFree = (1 - a.lockLevel) * (1 - b.lockLevel);
            const push = 0.0010 * pairFree;
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            a.x += dx * push; a.y += dy * push;
            b.x -= dx * push; b.y -= dy * push;
          }
        }
      }

      // 6. Render Minimal Planar Edges
      const edgeRgb = isDark ? '148, 163, 184' : '51, 65, 85';
      const activeRgb = isDark ? '96, 165, 250' : '29, 99, 220';

      for (const [key, e] of edgeStates.entries()) {
        e.alpha += (e.target - e.alpha) * opts.edgeFadeRate;
        if (e.alpha < 0.004 && e.target === 0) {
          edgeStates.delete(key);
          continue;
        }
        const a = nodes[e.i];
        const b = nodes[e.j];
        if (e.target > 0) {
          const flow = 0.03 * e.alpha * (b.state - a.state);
          a.dxState += flow;
          b.dxState -= flow;
        }

        const lockEdge = Math.min(a.lockLevel, b.lockLevel);
        const excite = Math.min(1, Math.max((a.state + b.state) * 0.5, lockEdge * 0.85));
        const stillnessFade = mouse.isStopped ? 0.42 : 1;
        const baseA = e.alpha * (isDark ? 0.35 : 0.29) * stillnessFade;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineWidth = 1.15 + lockEdge * 0.35;
        if (excite > 0.16) {
          const activeBoost = mouse.isStopped ? 0.10 : 0.28;
          ctx.strokeStyle = `rgba(${activeRgb},${Math.min(0.66, baseA + excite * activeBoost).toFixed(3)})`;
        } else {
          ctx.strokeStyle = `rgba(${edgeRgb},${baseA.toFixed(3)})`;
        }
        ctx.stroke();
      }

      // 7. Minimum-Cost RNG-Filtered Cursor Connections (Invisible cursor)
      ctx.lineWidth = 1.2;
      for (let i = 0; i < len; i++) {
        const n = nodes[i];
        let targetGrab = 0;
        if (mouse.active) {
          const dm = mouseDists[i];
          if (dm < opts.grabDist) {
            let minRatio = Infinity;
            for (let k = 0; k < len; k++) {
              if (k === i) continue;
              const dmk = mouseDists[k];
              const dik = distMatrix[i * len + k];
              const ratio = (dmk > dik ? dmk : dik) / (dm || 1);
              if (ratio < minRatio) {
                minRatio = ratio;
                if (minRatio < 0.90) break;
              }
            }
            const rngVis = smoothstep(0.90, 1.06, minRatio);
            const distFade = smoothstep(opts.grabDist, opts.grabDist * 0.20, dm);
            targetGrab = rngVis * distFade;
            n.dxState += 0.065 * targetGrab * (1 - n.state);
          }
        }
        n.grabAlpha += (targetGrab - n.grabAlpha) * opts.edgeFadeRate;
        if (n.grabAlpha > 0.008 && mouse.active) {
          const ga = n.grabAlpha * (isDark ? 0.58 : 0.46);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${activeRgb},${ga.toFixed(3)})`;
          ctx.stroke();
        }
      }

      for (let i = 0; i < len; i++) {
        const n = nodes[i];
        n.state = Math.max(0, Math.min(1, n.state + n.dxState));
      }

      // 8. Render Σ(G, U, Y) Circular Nodes
      const fills = {
        input: isDark ? 'rgba(248, 113, 113, 0.36)' : 'rgba(254, 178, 178, 0.68)',
        internal: isDark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(226, 232, 240, 0.78)',
        output: isDark ? 'rgba(129, 140, 248, 0.38)' : 'rgba(191, 219, 254, 0.76)'
      };
      const strokes = {
        input: isDark ? 'rgba(248, 113, 113, 0.72)' : 'rgba(185, 28, 28, 0.52)',
        internal: isDark ? 'rgba(148, 163, 184, 0.62)' : 'rgba(51, 65, 85, 0.48)',
        output: isDark ? 'rgba(129, 140, 248, 0.76)' : 'rgba(29, 78, 216, 0.56)'
      };

      ctx.lineWidth = 1.2;
      for (let i = 0; i < len; i++) {
        const n = nodes[i];
        const rad = n.r + Math.max(n.state * 0.75, n.lockLevel * 0.65);
        ctx.beginPath();
        ctx.arc(n.x, n.y, rad, 0, TWO_PI);
        ctx.fillStyle = fills[n.role];
        ctx.fill();
        ctx.strokeStyle = strokes[n.role];
        ctx.stroke();
      }

      if (typeof opts.onStats === 'function') {
        opts.onStats({
          agents: len,
          edges: activeEdges,
          locked: lockedCount,
          stopped: mouse.isStopped
        });
      }

      rafId = requestAnimationFrame(step);
    }

    resize();
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 100);
    }, { passive: true });
    rafId = requestAnimationFrame(step);

    return {
      destroy() {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
      }
    };
  }

  return { init };
})();

// Auto-initialize MARK-V1 Σ(G, U, Y) topology background
MASGraphBackground.init('topology-background');

