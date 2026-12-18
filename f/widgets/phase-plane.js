(function () {
  'use strict';

  const W = (window.ECW_WIDGETS = window.ECW_WIDGETS || {});
  const runtimeKey = Symbol.for('ECW_WIDGETS.runtime');
  const ui = W[runtimeKey] || (W[runtimeKey] = createWidgetRuntime());
  const DEFAULT_MATRIX = [-0.5, 0.25, 0.25, -0.5];
  const STATIONARY = [0, 0];
  const LIMIT = 3;
  const DT = 0.02;
  const MAX_STEPS = Math.round(40 / DT);
  const EPSILON = 1e-10;

  const copy = {
    en: {
      title: 'Linear phase plane',
      help: 'ẋ = A(x − xₛ). Choose a point on the plot to start a trajectory. On a keyboard, use the arrow keys to choose the point, then press Enter.',
      input: 'Matrix entries',
      reset: 'Reset',
      clear: 'Clear trajectories',
      trajectory: 'Trajectory',
      equilibrium: 'Stationary state',
      eigenlines: 'Eigenvector directions',
      type: 'Type of stationary state',
      trace: 'Trace',
      determinant: 'Determinant',
      discriminant: 'Discriminant',
      stableNode: 'Stable node',
      unstableNode: 'Unstable node',
      saddle: 'Saddle',
      stableSpiral: 'Stable spiral',
      unstableSpiral: 'Unstable spiral',
      centre: 'Centre',
      degenerate: 'Degenerate',
    },
    zh: {
      title: '线性系统相图',
      help: 'ẋ = A(x − xₛ)。点击相平面（phase plane）添加轨迹（trajectory）。也可用方向键选点，再按 Enter。',
      input: '矩阵元素（matrix entries）',
      reset: '重置',
      clear: '清除轨迹',
      trajectory: '轨迹（trajectory）',
      equilibrium: '稳态（stationary state）',
      eigenlines: '特征向量方向（eigenvector lines）',
      type: '分类（classification）',
      trace: '迹（trace）',
      determinant: '行列式（determinant）',
      discriminant: '判别式（discriminant）',
      stableNode: '稳定结点（stable node）',
      unstableNode: '不稳定结点（unstable node）',
      saddle: '鞍点（saddle）',
      stableSpiral: '稳定螺旋点（stable spiral）',
      unstableSpiral: '不稳定螺旋点（unstable spiral）',
      centre: '中心点（centre）',
      degenerate: '退化情形（degenerate）',
    },
  };

  function spectrum(matrix) {
    const [a, b, c, d] = matrix;
    const trace = a + d;
    const determinant = a * d - b * c;
    // This equals trace² − 4 det(A) and avoids cancellation when a and d are close.
    const discriminant = (a - d) ** 2 + 4 * b * c;
    const real = trace / 2;
    let type = 'degenerate';
    let values = [ui.number(real), ui.number(real)];
    let directions = [];

    if (discriminant > EPSILON) {
      const root = Math.sqrt(discriminant) / 2;
      const eigenvalues = [real + root, real - root];
      values = eigenvalues.map(ui.number);
      directions = eigenvalues.map((lambda) => eigenvector(matrix, lambda));
      if (determinant < -EPSILON) type = 'saddle';
      if (determinant > EPSILON) type = trace < 0 ? 'stableNode' : 'unstableNode';
    } else if (discriminant < -EPSILON) {
      const imaginary = ui.number(Math.sqrt(-discriminant) / 2);
      values = [`${ui.number(real)} + ${imaginary}i`, `${ui.number(real)} − ${imaginary}i`];
      if (Math.abs(real) <= EPSILON) type = 'centre';
      else type = real < 0 ? 'stableSpiral' : 'unstableSpiral';
    }

    return { trace, determinant, discriminant, values, directions, type };
  }

  function eigenvector([a, b, c, d], lambda) {
    // A vector perpendicular to the larger row of A − λI lies in its null space.
    const first = Math.hypot(a - lambda, b);
    const second = Math.hypot(c, d - lambda);
    return first >= second
      ? [-b / first, (a - lambda) / first]
      : [-(d - lambda) / second, c / second];
  }

  function velocity([a, b, c, d], x, y) {
    const dx = x - STATIONARY[0];
    const dy = y - STATIONARY[1];
    return [a * dx + b * dy, c * dx + d * dy];
  }

  function integrate(start, matrix) {
    const path = [start];
    let [x, y] = start;
    for (let step = 0; step < MAX_STEPS; step++) {
      if (Math.max(Math.abs(x), Math.abs(y)) > LIMIT * 1.5) break;
      if (Math.hypot(x - STATIONARY[0], y - STATIONARY[1]) < 1e-3) break;
      const [u1, v1] = velocity(matrix, x, y);
      const [u2, v2] = velocity(matrix, x + DT * u1 / 2, y + DT * v1 / 2);
      const [u3, v3] = velocity(matrix, x + DT * u2 / 2, y + DT * v2 / 2);
      const [u4, v4] = velocity(matrix, x + DT * u3, y + DT * v3);
      x += DT * (u1 + 2 * u2 + 2 * u3 + u4) / 6;
      y += DT * (v1 + 2 * v2 + 2 * v3 + v4) / 6;
      path.push([x, y]);
    }
    return path;
  }

  function drawField(ctx, plot, colours, matrix) {
    const length = plot.scale * 0.29;
    ctx.strokeStyle = colours['ink-3'];
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    for (let x = -2.5; x <= 2.5; x += 0.5) {
      for (let y = -2.5; y <= 2.5; y += 0.5) {
        const [dx, dy] = velocity(matrix, x, y);
        const speed = Math.hypot(dx, dy);
        if (speed <= EPSILON) continue;
        const ux = dx / speed;
        const uy = -dy / speed;
        const [px, py] = plot.point(x, y);
        const tx = px + ux * length / 2;
        const ty = py + uy * length / 2;
        const head = length * 0.32;
        ctx.globalAlpha = 0.2 + 0.62 * (1 - Math.exp(-speed));
        ctx.beginPath();
        ctx.moveTo(px - ux * length / 2, py - uy * length / 2);
        ctx.lineTo(tx, ty);
        ctx.moveTo(tx - head * ux - head * uy / 2, ty - head * uy + head * ux / 2);
        ctx.lineTo(tx, ty);
        ctx.lineTo(tx - head * ux + head * uy / 2, ty - head * uy - head * ux / 2);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawTrajectory(ctx, plot, colours, path, progress, alpha) {
    const position = progress * (path.length - 1);
    const index = Math.floor(position);
    const fraction = position - index;
    const [x, y] = path[index];
    const [nextX, nextY] = path[Math.min(index + 1, path.length - 1)];
    const head = plot.point(x + fraction * (nextX - x), y + fraction * (nextY - y));
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = colours.accent;
    ctx.fillStyle = colours.accent;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(...plot.point(...path[0]));
    for (let i = 1; i <= index; i++) ctx.lineTo(...plot.point(...path[i]));
    ctx.lineTo(...head);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(...head, 3.4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  W['phase-plane'] = {
    title: { zh: copy.zh.title, en: copy.en.title },
    mount(el, opts) {
      const labels = copy[opts?.lang === 'zh' ? 'zh' : 'en'];
      const matrix = DEFAULT_MATRIX.slice();
      let analysis = spectrum(matrix);
      let paths = [];
      let cursor = [1.5, 1];
      let showCursor = false;
      const view = ui.mountCanvas(el, labels, render, true);
      const fields = view.node('div', 'ecw-fields', view.controls);
      fields.setAttribute('role', 'group');
      fields.setAttribute('aria-label', labels.input);
      const sliders = ['a₁₁', 'a₁₂', 'a₂₁', 'a₂₂'].map((label, index) =>
        view.slider(fields, { label, min: -1.5, max: 1.5, step: 0.05, value: matrix[index] },
          (value) => {
            matrix[index] = value;
            // Keep earlier starting points, with trajectories for the current matrix.
            for (const trajectory of paths) {
              trajectory.path = integrate(trajectory.path[0], matrix);
              trajectory.started = null;
            }
            updateMatrix();
          })
      );
      const actions = view.node('div', 'ecw-actions', view.controls);
      view.button(actions, labels.reset, () => {
        matrix.splice(0, matrix.length, ...DEFAULT_MATRIX);
        sliders.forEach((slider, index) => slider.set(matrix[index]));
        paths = [];
        cursor = [1.5, 1];
        updateMatrix();
      });
      view.button(actions, labels.clear, () => {
        paths = [];
        view.invalidate();
      });
      view.legend([
        [labels.trajectory, 'accent'],
        [labels.eigenlines, 'violet', 'dash'],
        [labels.equilibrium, 'ink', 'dot'],
      ]);
      const values = view.readouts([
        ['type', labels.type], ['lambda1', 'λ₁'], ['lambda2', 'λ₂'],
        ['trace', labels.trace], ['det', labels.determinant], ['disc', labels.discriminant],
      ]);
      values.type.setAttribute('aria-live', 'polite');

      function updateMatrix() {
        analysis = spectrum(matrix);
        values.type.textContent = labels[analysis.type];
        values.lambda1.textContent = analysis.values[0];
        values.lambda2.textContent = analysis.values[1];
        values.trace.textContent = ui.number(analysis.trace);
        values.det.textContent = ui.number(analysis.determinant);
        values.disc.textContent = ui.number(analysis.discriminant);
        view.invalidate();
      }

      function launch(point) {
        const path = integrate(point, matrix);
        paths.push({
          path,
          started: view.reducedMotion ? null : view.now(),
          duration: Math.max(550, Math.min(2200, (path.length - 1) * DT * 130)),
        });
        if (paths.length > 6) paths.shift();
        view.invalidate();
      }

      function clamp(value) {
        return Math.max(-LIMIT, Math.min(LIMIT, value));
      }

      view.listen(view.canvas, 'pointerdown', (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        const bounds = view.canvas.getBoundingClientRect();
        const plot = ui.plane(bounds.width, bounds.height, LIMIT);
        cursor = plot.world(event.clientX - bounds.left, event.clientY - bounds.top).map(clamp);
        showCursor = false;
        launch(cursor);
      });
      view.listen(view.canvas, 'focus', () => {
        showCursor = view.canvas.matches(':focus-visible');
        view.invalidate();
      });
      view.listen(view.canvas, 'blur', () => {
        showCursor = false;
        view.invalidate();
      });
      view.listen(view.canvas, 'keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (!event.repeat) launch(cursor);
          return;
        }
        const direction = ui.arrowKeys[event.key];
        if (!direction) return;
        event.preventDefault();
        cursor = cursor.map((coordinate, i) => clamp(coordinate + 0.25 * direction[i]));
        showCursor = true;
        view.invalidate();
      });

      function render(ctx, { width, height, colours, time, reduced }) {
        const plot = ui.plane(width, height, LIMIT);
        ui.drawPlane(ctx, plot, colours, LIMIT);
        ctx.save();
        plot.clip(ctx);
        drawField(ctx, plot, colours, matrix);
        ctx.strokeStyle = colours.violet;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 4]);
        for (const [x, y] of analysis.directions) {
          const extent = LIMIT * Math.SQRT2;
          ctx.beginPath();
          ctx.moveTo(...plot.point(-extent * x, -extent * y));
          ctx.lineTo(...plot.point(extent * x, extent * y));
          ctx.stroke();
        }
        ctx.setLineDash([]);

        let moving = false;
        paths.forEach((trajectory, index) => {
          const progress = reduced || trajectory.started === null || trajectory.path.length === 1
            ? 1 : Math.max(0, Math.min(1, (time - trajectory.started) / trajectory.duration));
          if (progress === 1) trajectory.started = null;
          else moving = true;
          const alpha = 1 - 0.09 * (paths.length - 1 - index);
          drawTrajectory(ctx, plot, colours, trajectory.path, progress, alpha);
        });

        ctx.fillStyle = colours.ink;
        ctx.strokeStyle = colours.card;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(...plot.point(...STATIONARY), 4, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        if (showCursor) {
          ctx.strokeStyle = colours.accent;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(...plot.point(...cursor), 6, 0, 2 * Math.PI);
          ctx.stroke();
        }
        return moving;
      }

      updateMatrix();
      return { destroy: view.destroy };
    },
  };

  // Embed this runtime in each script so any widget can load first or run on its own.
  function createWidgetRuntime() {
    const styles = new WeakMap();
    const chartFont = '11px ui-monospace, SFMono-Regular, Menlo, monospace';
    const arrowKeys = Object.assign(Object.create(null), {
      ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1],
    });
    const fallback = {
      light: {
        ink: '#192334', 'ink-3': '#53617a', line: '#d3dbe7', card: '#ffffff', 'bg-2': '#f1f4fa',
        accent: '#265cc2', violet: '#7154b0', peach: '#a64b24', mint: '#257155',
      },
      dark: {
        ink: '#eaf0fa', 'ink-3': '#abb9ce', line: '#3e4d64', card: '#1a2333', 'bg-2': '#212d41',
        accent: '#8cb6ff', violet: '#c3a6ff', peach: '#ffb486', mint: '#85d6ae',
      },
    };
    const css = `
      .ecw-panel {
        box-sizing: border-box; display: grid; gap: 13px; min-width: 0;
        padding: clamp(10px, 2.5vw, 20px); border: 1px solid var(--ecw-line); border-radius: 18px;
        background: var(--ecw-card); color: var(--ecw-ink); overflow-wrap: anywhere;
        font: 400 0.875rem/1.5 system-ui, sans-serif;
      }
      .ecw-panel * { box-sizing: border-box; }
      .ecw-panel .ecw-heading { margin: 0 0 3px; font-size: 1.25rem; line-height: 1.25; }
      .ecw-panel .ecw-hint { margin: 0; color: var(--ecw-ink-3); }
      .ecw-panel .ecw-controls { display: grid; gap: 9px; min-width: 0; }
      .ecw-panel .ecw-fields {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 116px), 1fr)); gap: 8px;
      }
      .ecw-panel .ecw-size { width: min(100%, 390px); }
      .ecw-panel .ecw-range {
        display: grid; gap: 3px; min-width: 0; padding: 6px 9px;
        background: var(--ecw-bg-2); border: 1px solid var(--ecw-line); border-radius: 9px;
      }
      .ecw-panel .ecw-range-head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 8px; }
      .ecw-panel .ecw-mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
      .ecw-panel .ecw-input {
        display: block; margin: 0; width: 100%; min-width: 0; height: 23px;
        accent-color: var(--ecw-accent); cursor: pointer;
      }
      .ecw-panel .ecw-actions { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; min-width: 0; }
      .ecw-panel .ecw-segments {
        width: fit-content; max-width: 100%; gap: 4px; padding: 3px; border-radius: 11px;
        background: var(--ecw-bg-2);
      }
      .ecw-panel .ecw-button {
        --ecw-button-ink: var(--ecw-accent);
        display: inline-flex; align-items: center; justify-content: center; gap: 7px;
        max-width: 100%; min-height: 40px; padding: 5px 11px;
        border: 1px solid var(--ecw-line); border-radius: 8px;
        background: var(--ecw-bg-2); color: var(--ecw-ink);
        font: inherit; line-height: 1.25; cursor: pointer; text-align: center;
      }
      .ecw-panel .ecw-violet-button { --ecw-button-ink: var(--ecw-violet); }
      .ecw-panel :is(.ecw-violet-button, .ecw-accent-button)::before {
        content: ''; width: 7px; height: 7px; flex: 0 0 7px;
        background: var(--ecw-button-ink); border-radius: 50%;
      }
      .ecw-panel .ecw-button:is(.ecw-primary, [aria-pressed="true"]) {
        border-color: var(--ecw-button-ink); font-weight: 650;
        background: color-mix(in srgb, var(--ecw-button-ink) 12%, var(--ecw-card));
      }
      .ecw-panel .ecw-segments .ecw-button { font-weight: 600; }
      .ecw-panel .ecw-segments .ecw-button:not([aria-pressed="true"]):not(:hover) { border-color: transparent; }
      .ecw-panel .ecw-button:hover { border-color: var(--ecw-button-ink); }
      .ecw-panel .ecw-button[aria-disabled="true"] { opacity: 0.62; cursor: default; }
      .ecw-panel :is(.ecw-button, .ecw-input, .ecw-canvas):focus-visible {
        outline: 2px solid var(--ecw-accent); outline-offset: 2px;
      }
      .ecw-panel .ecw-frame {
        position: relative; width: 100%; min-height: 222px; aspect-ratio: 8 / 5;
        overflow: hidden; border: 1px solid var(--ecw-line); border-radius: 13px;
        background: var(--ecw-card);
      }
      .ecw-panel .ecw-canvas {
        display: block; position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none;
      }
      .ecw-panel .ecw-canvas:focus-visible { outline-offset: -3px; }
      .ecw-panel .ecw-canvas[data-ecw-grab="ready"] { cursor: grab; }
      .ecw-panel .ecw-canvas[data-ecw-grab="active"] { cursor: grabbing; }
      .ecw-panel .ecw-legend {
        display: flex; align-items: center; flex-wrap: wrap; gap: 3px 15px;
        margin: 0; padding: 0; list-style: none; color: var(--ecw-ink-3); font-size: 0.8rem;
      }
      .ecw-panel .ecw-legend-item { display: flex; align-items: center; gap: 6px; min-width: 0; }
      .ecw-panel .ecw-swatch { flex: 0 0 17px; width: 17px; border-top: 2px solid var(--ecw-swatch); }
      .ecw-panel .ecw-dash { border-top-style: dashed; }
      .ecw-panel .ecw-dot { flex-basis: 7px; width: 7px; height: 7px; border-radius: 50%; }
      .ecw-panel .ecw-bar { height: 8px; border-radius: 2px 2px 0 0; }
      .ecw-panel :is(.ecw-dot, .ecw-bar) { background: var(--ecw-swatch); border: 0; }
      .ecw-panel .ecw-results {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 132px), 1fr));
        gap: 7px; min-width: 0; margin: 0;
      }
      .ecw-panel .ecw-result { min-width: 0; padding: 7px 9px; border-radius: 8px; background: var(--ecw-bg-2); }
      .ecw-panel .ecw-result-label { color: var(--ecw-ink-3); font-size: 0.76rem; }
      .ecw-panel .ecw-result-value { margin: 1px 0 0; white-space: pre-wrap; font-variant-numeric: tabular-nums; }
      .ecw-panel .ecw-matrix { font-size: 0.8rem; }
      .ecw-panel .ecw-ok { color: var(--ecw-mint); }
      .ecw-panel .ecw-notice {
        margin: 0; padding: 8px 10px; border-left: 3px solid var(--ecw-peach); background: var(--ecw-bg-2);
      }
      .ecw-panel .ecw-sr-only {
        position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);
        margin: 0; padding: 0; white-space: nowrap;
      }
    `;

    function useStyle(panel) {
      // Keep one scoped style inside a mounted panel in each document or shadow root.
      const tree = panel.getRootNode();
      const scope = tree.host ? tree : panel.ownerDocument;
      let entry = styles.get(scope);
      if (!entry) {
        const sheet = panel.ownerDocument.createElement('style');
        sheet.setAttribute('data-ecw', '');
        sheet.textContent = css;
        entry = { sheet, users: new Set() };
        styles.set(scope, entry);
      }
      entry.users.add(panel);

      function place() {
        if (!entry.sheet.parentNode || (panel.isConnected && !entry.sheet.isConnected)) {
          panel.prepend(entry.sheet);
        }
      }
      place();
      return {
        place,
        release() {
          entry.users.delete(panel);
          if (!entry.users.size) {
            entry.sheet.remove();
            styles.delete(scope);
          } else if (entry.sheet.parentNode === panel) {
            const users = [...entry.users];
            const next = users.find((user) => user.isConnected) || users[0];
            next.prepend(entry.sheet);
          }
        },
      };
    }

    function number(value) {
      return (Math.abs(value) < 0.0005 ? 0 : value).toFixed(3);
    }

    function plane(width, height, limit) {
      const size = Math.max(1, Math.min(width - 46, height - 36));
      const left = (width - size) / 2;
      const top = (height - size) / 2;
      const cx = width / 2;
      const cy = height / 2;
      const scale = size / (2 * limit);
      return {
        size, left, top, cx, cy, scale,
        point: (x, y) => [cx + x * scale, cy - y * scale],
        world: (x, y) => [(x - cx) / scale, (cy - y) / scale],
        clip(ctx) {
          ctx.beginPath();
          ctx.rect(left, top, size, size);
          ctx.clip();
        },
      };
    }

    function drawPlane(ctx, plot, colours, tickLimit, labelEvery = 1) {
      const { left, top, size, cx, cy } = plot;
      const right = left + size;
      const bottom = top + size;
      ctx.lineWidth = 1;
      ctx.strokeStyle = colours.line;
      ctx.strokeRect(left, top, size, size);
      ctx.beginPath();
      for (let i = -tickLimit; i <= tickLimit; i++) {
        if (!i) continue;
        const [x, y] = plot.point(i, i);
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
      }
      ctx.stroke();

      ctx.strokeStyle = colours['ink-3'];
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(left, cy);
      ctx.lineTo(right, cy);
      ctx.moveTo(cx, top);
      ctx.lineTo(cx, bottom);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.font = chartFont;
      ctx.fillStyle = colours['ink-3'];
      for (let i = -tickLimit; i <= tickLimit; i++) {
        if (i % labelEvery !== 0) continue;
        const [x, y] = plot.point(i, i);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(String(i), x, bottom + 4);
        if (!i) continue;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(i), left - 5, y);
      }
      ctx.fillStyle = colours.ink;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('x₁', right + 5, cy);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText('x₂', cx, top - 3);
    }

    function mountCanvas(host, labels, draw, interactive = false) {
      const doc = host.ownerDocument;
      const win = doc.defaultView || window;
      const root = doc.documentElement;
      const motion = win.matchMedia('(prefers-reduced-motion: reduce)');
      const scheme = win.matchMedia('(prefers-color-scheme: dark)');
      const cleanup = [];
      let colours;
      let themeRead = false;
      let frameId = null;
      let destroyed = false;

      function node(tag, className, parent, content) {
        const element = doc.createElement(tag);
        if (className) element.className = className;
        if (content !== undefined) element.textContent = content;
        parent.append(element);
        return element;
      }

      const panel = node('section', 'ecw-panel', host);
      const style = useStyle(panel);
      const header = node('header', 'ecw-header', panel);
      node('h2', 'ecw-heading', header, labels.title);
      node('p', 'ecw-hint', header, labels.help);
      const controls = node('div', 'ecw-controls', panel);
      const frame = node('div', 'ecw-frame', panel);
      const canvas = node('canvas', 'ecw-canvas', frame);
      canvas.setAttribute('aria-label', `${labels.title}. ${labels.help}`);
      canvas.setAttribute('role', interactive ? 'group' : 'img');
      if (interactive) canvas.tabIndex = 0;
      const ctx = canvas.getContext('2d');

      function listen(target, type, handler) {
        target.addEventListener(type, handler);
        cleanup.push(() => target.removeEventListener(type, handler));
      }

      function watchMedia(query, handler) {
        if (query.addEventListener) listen(query, 'change', handler);
        else {
          query.addListener(handler);
          cleanup.push(() => query.removeListener(handler));
        }
      }

      function readTheme() {
        const theme = root.getAttribute('data-theme');
        const dark = theme === 'dark' || (theme !== 'light' && scheme.matches);
        const computed = win.getComputedStyle(host);
        colours = {};
        for (const [name, backup] of Object.entries(dark ? fallback.dark : fallback.light)) {
          colours[name] = computed.getPropertyValue(`--${name}`).trim() || backup;
          panel.style.setProperty(`--ecw-${name}`, colours[name]);
        }
        themeRead = panel.isConnected;
      }

      function invalidate() {
        if (destroyed || frameId !== null) return;
        frameId = win.requestAnimationFrame((time) => {
          frameId = null;
          style.place();
          const { width, height } = canvas.getBoundingClientRect();
          if (!ctx || !width || !height) return;
          if (!themeRead) readTheme();
          const ratio = win.devicePixelRatio || 1;
          const pixelWidth = Math.max(1, Math.round(width * ratio));
          const pixelHeight = Math.max(1, Math.round(height * ratio));
          if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
          if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
          ctx.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
          ctx.clearRect(0, 0, width, height);
          ctx.save();
          const again = draw(ctx, { width, height, colours, time, reduced: motion.matches });
          ctx.restore();
          if (again) invalidate();
        });
      }

      function themeChanged() {
        readTheme();
        invalidate();
      }

      watchMedia(scheme, themeChanged);
      watchMedia(motion, invalidate);
      listen(win, 'resize', invalidate);
      const themeObserver = new win.MutationObserver(themeChanged);
      themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
      const sizeObserver = new win.ResizeObserver(invalidate);
      sizeObserver.observe(frame);
      themeChanged();

      function button(parent, label, handler, primary = false) {
        const button = node('button', primary ? 'ecw-button ecw-primary' : 'ecw-button', parent, label);
        button.type = 'button';
        button.setAttribute('aria-label', label);
        listen(button, 'click', handler);
        return button;
      }

      function slider(parent, options, onInput) {
        const { label, min, max, step, value } = options;
        const wrapper = node('label', 'ecw-range', parent);
        const head = node('span', 'ecw-range-head', wrapper);
        node('span', 'ecw-range-label', head, label);
        const reading = node('span', 'ecw-mono', head);
        reading.setAttribute('aria-hidden', 'true');
        const input = node('input', 'ecw-input', wrapper);
        Object.assign(input, { type: 'range', min, max, step });
        input.setAttribute('aria-label', label);
        function show() {
          reading.textContent = step === 1 ? input.value : Number(input.value).toFixed(2);
        }
        function set(next) {
          input.value = next;
          show();
        }
        listen(input, 'input', () => {
          show();
          onInput(input.valueAsNumber);
        });
        set(value);
        return { set };
      }

      function legend(items) {
        const list = node('ul', 'ecw-legend', panel);
        for (const [label, colour, shape] of items) {
          const item = node('li', 'ecw-legend-item', list);
          const swatch = node('span', shape ? `ecw-swatch ecw-${shape}` : 'ecw-swatch', item);
          swatch.style.setProperty('--ecw-swatch', `var(--ecw-${colour})`);
          swatch.setAttribute('aria-hidden', 'true');
          node('span', 'ecw-legend-label', item, label);
        }
      }

      function readouts(items) {
        const list = node('dl', 'ecw-results', panel);
        const values = Object.create(null);
        for (const [key, label] of items) {
          const group = node('div', 'ecw-result', list);
          node('dt', 'ecw-result-label', group, label);
          values[key] = node('dd', 'ecw-result-value ecw-mono', group);
        }
        return values;
      }

      return {
        panel, controls, canvas, node, button, slider, legend, readouts, listen, invalidate,
        now: () => win.performance.now(),
        get reducedMotion() { return motion.matches; },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          if (frameId !== null) win.cancelAnimationFrame(frameId);
          themeObserver.disconnect();
          sizeObserver.disconnect();
          cleanup.forEach((remove) => remove());
          style.release();
          panel.remove();
        },
      };
    }

    return { mountCanvas, plane, drawPlane, chartFont, number, arrowKeys };
  }
})();
