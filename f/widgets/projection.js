(function () {
  'use strict';

  const W = (window.ECW_WIDGETS = window.ECW_WIDGETS || {});
  const runtimeKey = Symbol.for('ECW_WIDGETS.runtime');
  const ui = W[runtimeKey] || (W[runtimeKey] = createWidgetRuntime());
  const TIP_LIMIT = 4;
  const PLOT_LIMIT = 5;
  const MIN_NORM_SQUARED = 1e-6;

  const copy = {
    en: {
      title: 'Orthogonal projection onto a line',
      help: 'Drag either vector by its tip. Hold Shift to snap to the nearest 0.1. On a keyboard, select a vector and move it with the arrow keys.',
      select: 'Vector to move',
      vectorA: 'Vector a',
      vectorB: 'Vector b',
      line: 'Line spanned by a',
      projection: 'Projection p',
      residual: 'Residual e',
      coefficient: 'Coefficient (a · b)/(a · a)',
      orthogonal: 'Check a · e ≈ 0',
      error: 'P² = P · Largest absolute error among entries',
      nearZero: 'Vector a is too close to zero to define a line. Move its tip further from the origin.',
    },
    zh: {
      title: '直线上的正交投影',
      help: '拖动向量端点（vector tip），按住 Shift 可对齐到 0.1。也可选择向量，用方向键移动。',
      select: '选择要移动的向量',
      vectorA: '向量 a',
      vectorB: '向量 b',
      line: 'a 张成的直线（span）',
      projection: '投影 p（projection）',
      residual: '残差 e（residual）',
      coefficient: '投影系数（coefficient）(a · b)/(a · a)',
      orthogonal: '正交检验 a · e ≈ 0',
      error: 'P² = P · 元素最大绝对误差',
      nearZero: '向量 a 太接近零，无法确定投影直线。请把它的端点移离原点。',
    },
  };

  function dot([ax, ay], [bx, by]) {
    return ax * bx + ay * by;
  }

  function analyse(a, b) {
    const ab = dot(a, b);
    const aa = dot(a, a);
    if (aa < MIN_NORM_SQUARED) return { ab, aa, projection: null };

    const coefficient = ab / aa;
    const p = [coefficient * a[0], coefficient * a[1]];
    const e = [b[0] - p[0], b[1] - p[1]];
    const matrix = a.map((ai) => a.map((aj) => ai * aj / aa));
    // Multiply P by itself and take the largest absolute entry of P² − P.
    const error = Math.max(...matrix.flatMap((row) =>
      row.map((entry, j) => Math.abs(dot(row, [matrix[0][j], matrix[1][j]]) - entry))
    ));
    return { ab, aa, projection: { coefficient, p, e, ae: dot(a, e), matrix, error } };
  }

  function arrow(ctx, [x, y], [tx, ty], colour, dashed = false) {
    const length = Math.hypot(tx - x, ty - y);
    if (length < 0.5) return;
    const ux = (tx - x) / length;
    const uy = (ty - y) / length;
    const head = Math.min(10, length * 0.45);
    ctx.strokeStyle = colour;
    ctx.fillStyle = colour;
    ctx.lineWidth = 2.3;
    ctx.lineCap = 'round';
    ctx.setLineDash(dashed ? [6, 4] : []);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx - head * ux - head * uy / 2, ty - head * uy + head * ux / 2);
    ctx.lineTo(tx - head * ux + head * uy / 2, ty - head * uy - head * ux / 2);
    ctx.closePath();
    ctx.fill();
  }

  function rightAngle(ctx, [px, py], [bx, by], [ux, uy], colour) {
    const length = Math.hypot(bx - px, by - py);
    const size = Math.min(12, 0.45 * length);
    if (size < 2) return;
    const vx = (bx - px) / length;
    const vy = (by - py) / length;
    ctx.strokeStyle = colour;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px + ux * size, py + uy * size);
    ctx.lineTo(px + (ux + vx) * size, py + (uy + vy) * size);
    ctx.lineTo(px + vx * size, py + vy * size);
    ctx.stroke();
  }

  function tip(ctx, [x, y], colour, backdrop, selected) {
    if (selected) {
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = colour;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = backdrop;
    ctx.fillStyle = colour;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 4.1, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
  }

  W['projection'] = {
    title: { zh: copy.zh.title, en: copy.en.title },
    mount(el, opts) {
      const labels = copy[opts?.lang === 'zh' ? 'zh' : 'en'];
      const vectors = { a: [3, 1], b: [1, 2.5] };
      let selected = 'a';
      let result;
      let drag = null;
      const view = ui.mountCanvas(el, labels, render, true);
      const actions = view.node('div', 'ecw-actions ecw-segments', view.controls);
      actions.setAttribute('role', 'group');
      actions.setAttribute('aria-label', labels.select);
      const buttons = {
        a: view.button(actions, labels.vectorA, () => select('a')),
        b: view.button(actions, labels.vectorB, () => select('b')),
      };
      for (const key of ['a', 'b']) {
        buttons[key].classList.add(key === 'a' ? 'ecw-violet-button' : 'ecw-accent-button');
        view.listen(buttons[key], 'keydown', (event) => keyboardMove(event, key));
      }
      view.legend([
        [labels.line, 'violet'], [labels.projection, 'accent', 'dash'], [labels.residual, 'peach'],
      ]);
      const notice = view.node('p', 'ecw-notice', view.panel, labels.nearZero);
      notice.setAttribute('role', 'status');
      const values = view.readouts([
        ['a', 'a'], ['b', 'b'], ['ab', 'a · b'], ['aa', 'a · a'],
        ['coefficient', labels.coefficient], ['p', 'p'], ['e', 'e'], ['ae', labels.orthogonal],
        ['matrix', 'P = aaᵀ/(aᵀa)'], ['error', labels.error],
      ]);
      values.matrix.classList.add('ecw-matrix');

      function select(key) {
        selected = key;
        for (const name of ['a', 'b']) buttons[name].setAttribute('aria-pressed', String(name === key));
        view.invalidate();
      }

      function vectorText(vector) {
        return `(${vector.map(ui.number).join(', ')})`;
      }

      function checkText(value) {
        return value !== 0 && Math.abs(value) < 0.001 ? value.toExponential(2) : ui.number(value);
      }

      function update() {
        result = analyse(vectors.a, vectors.b);
        const { ab, aa, projection } = result;
        values.a.textContent = vectorText(vectors.a);
        values.b.textContent = vectorText(vectors.b);
        values.ab.textContent = ui.number(ab);
        values.aa.textContent = ui.number(aa);
        notice.hidden = projection !== null;
        if (projection) {
          const { coefficient, p, e, ae, matrix, error } = projection;
          values.coefficient.textContent = ui.number(coefficient);
          values.p.textContent = vectorText(p);
          values.e.textContent = vectorText(e);
          values.ae.textContent = checkText(ae);
          values.matrix.textContent = matrix.map((row) =>
            `[${row.map(ui.number).join(' ')}]`
          ).join('\n');
          values.error.textContent = checkText(error);
          values.ae.classList.toggle('ecw-ok', Math.abs(ae) < 1e-10);
          values.error.classList.toggle('ecw-ok', error < 1e-10);
        } else {
          for (const key of ['coefficient', 'p', 'e', 'ae', 'matrix', 'error']) {
            values[key].classList.remove('ecw-ok');
            values[key].textContent = '—';
          }
        }
        view.invalidate();
      }

      function move(key, x, y, snap) {
        const bounded = (value) => Math.max(-TIP_LIMIT, Math.min(TIP_LIMIT, snap ? Math.round(value * 10) / 10 : value));
        vectors[key] = [bounded(x), bounded(y)];
        update();
      }

      function keyboardMove(event, key) {
        const direction = ui.arrowKeys[event.key];
        if (!direction) return;
        event.preventDefault();
        select(key);
        const step = event.shiftKey ? 0.1 : 0.25;
        const [x, y] = vectors[key];
        move(key, x + step * direction[0], y + step * direction[1], event.shiftKey);
      }

      function pointer(event) {
        const bounds = view.canvas.getBoundingClientRect();
        const plot = ui.plane(bounds.width, bounds.height, PLOT_LIMIT);
        return { plot, x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      }

      function hit({ plot, x, y }, pointerType) {
        const [ax, ay] = plot.point(...vectors.a);
        const [bx, by] = plot.point(...vectors.b);
        const da = Math.hypot(x - ax, y - ay);
        const db = Math.hypot(x - bx, y - by);
        if (Math.min(da, db) > (pointerType === 'touch' ? 24 : 15)) return null;
        if (Math.abs(da - db) < 0.5) return selected;
        return da < db ? 'a' : 'b';
      }

      view.listen(view.canvas, 'keydown', (event) => keyboardMove(event, selected));
      view.listen(view.canvas, 'pointerdown', (event) => {
        if (drag || !event.isPrimary || event.button !== 0) return;
        const point = pointer(event);
        const key = hit(point, event.pointerType);
        if (!key) return;
        const [x, y] = point.plot.world(point.x, point.y);
        drag = { id: event.pointerId, key, dx: vectors[key][0] - x, dy: vectors[key][1] - y };
        select(key);
        if (event.isTrusted) view.canvas.setPointerCapture(event.pointerId);
        view.canvas.dataset.ecwGrab = 'active';
      });
      view.listen(view.canvas, 'pointermove', (event) => {
        const point = pointer(event);
        if (!drag) {
          view.canvas.dataset.ecwGrab = hit(point, event.pointerType) ? 'ready' : '';
        } else if (event.pointerId === drag.id) {
          const [x, y] = point.plot.world(point.x, point.y);
          move(drag.key, x + drag.dx, y + drag.dy, event.shiftKey);
        }
      });
      function endDrag(event) {
        if (drag?.id !== event.pointerId) return;
        drag = null;
        view.canvas.dataset.ecwGrab = '';
      }
      for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        view.listen(view.canvas, event, endDrag);
      }

      function render(ctx, { width, height, colours }) {
        const plot = ui.plane(width, height, PLOT_LIMIT);
        ui.drawPlane(ctx, plot, colours, TIP_LIMIT, 2);
        const origin = plot.point(0, 0);
        const tips = { a: plot.point(...vectors.a), b: plot.point(...vectors.b) };
        const projection = result.projection;
        ctx.save();
        plot.clip(ctx);
        if (projection) {
          const [ax, ay] = vectors.a;
          const inverseLength = 1 / Math.sqrt(result.aa);
          const extent = PLOT_LIMIT * Math.SQRT2 * inverseLength;
          ctx.strokeStyle = colours.violet;
          ctx.lineWidth = 1.4;
          ctx.globalAlpha = 0.5;
          ctx.beginPath();
          ctx.moveTo(...plot.point(-ax * extent, -ay * extent));
          ctx.lineTo(...plot.point(ax * extent, ay * extent));
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        arrow(ctx, origin, tips.a, colours.violet);
        arrow(ctx, origin, tips.b, colours.accent);
        if (projection) {
          const end = plot.point(...projection.p);
          arrow(ctx, origin, end, colours.accent, true);
          arrow(ctx, end, tips.b, colours.peach);
          const sign = projection.coefficient > 0 ? -1 : 1;
          const [ax, ay] = vectors.a;
          const unit = sign / Math.sqrt(result.aa);
          rightAngle(ctx, end, tips.b, [unit * ax, -unit * ay], colours.mint);
        }
        const order = selected === 'a' ? ['b', 'a'] : ['a', 'b'];
        for (const key of order) {
          const colour = key === 'a' ? colours.violet : colours.accent;
          tip(ctx, tips[key], colour, colours.card, key === selected);
          ctx.font = ui.chartFont;
          ctx.textBaseline = 'middle';
          ctx.textAlign = key === 'a' ? 'left' : 'right';
          ctx.fillText(key, tips[key][0] + (key === 'a' ? 11 : -11), tips[key][1] - 5);
        }
        ctx.restore();
      }

      select(selected);
      update();
      return {
        destroy() {
          if (drag && view.canvas.hasPointerCapture(drag.id)) view.canvas.releasePointerCapture(drag.id);
          drag = null;
          view.destroy();
        },
      };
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
