(function () {
  'use strict';

  const W = (window.ECW_WIDGETS = window.ECW_WIDGETS || {});
  const runtimeKey = Symbol.for('ECW_WIDGETS.runtime');
  const ui = W[runtimeKey] || (W[runtimeKey] = createWidgetRuntime());
  const SEED = 2026;
  const BIN_COUNT = 36;
  const BATCH_MS = 1500;
  const LAMBDA = 1;

  const copy = {
    en: {
      title: 'Central limit theorem',
      help: 'Each sample of size n gives you one sample mean. Compare their histogram with the normal density curve.',
      choices: ['Uniform(0, 1)', 'Exponential(λ = 1)', 'Bernoulli(p = 0.3)', 'Skewed discrete'],
      population: 'Population distribution',
      size: 'Sample size n',
      drawMany: 'Draw 1,000 samples',
      drawOne: 'Draw one sample',
      reset: 'Reset',
      histogram: 'Sample means',
      normal: 'Normal(μ, σ²/n)',
      xAxis: 'Sample mean',
      yAxis: 'Density',
      mu: 'Population μ',
      sigma: 'Population σ',
      count: 'Number of sample means',
      mean: 'Average of means',
      sd: 'Sample SD of the means',
      se: 'Theoretical standard error',
      outside: 'Means outside the chart',
    },
    zh: {
      title: '中心极限定理',
      help: '每组大小为 n 的样本产生一个样本均值（sample mean）。比较直方图（histogram）与正态密度。',
      choices: ['均匀 Uniform(0, 1)', '指数 Exponential(λ = 1)', '伯努利 Bernoulli(p = 0.3)', '偏态离散 Skewed discrete'],
      population: '总体分布（population）',
      size: '样本量 n（sample size）',
      drawMany: '抽取 1000 组样本',
      drawOne: '抽取 1 组样本',
      reset: '重置',
      histogram: '样本均值（sample means）',
      normal: '正态 Normal(μ, σ²/n)',
      xAxis: '样本均值',
      yAxis: '密度',
      mu: '总体均值 μ',
      sigma: '总体标准差 σ',
      count: '样本均值个数',
      mean: '样本均值的平均值',
      sd: '样本均值的样本标准差（SD）',
      se: '理论标准误（SE）',
      outside: '超出绘图区的个数',
    },
  };

  function mulberry32(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let bits = Math.imul(state ^ (state >>> 15), state | 1);
      bits ^= bits + Math.imul(bits ^ (bits >>> 7), bits | 61);
      return ((bits ^ (bits >>> 14)) >>> 0) / 4294967296;
    };
  }

  function discretePopulation(support, weights) {
    // Integer weights keep the population moments exact until the final division.
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    const first = weights.reduce((sum, weight, i) => sum + weight * support[i], 0);
    const second = weights.reduce((sum, weight, i) => sum + weight * support[i] ** 2, 0);
    const variance = (second * total - first * first) / total ** 2;
    return {
      support,
      probabilities: weights.map((weight) => weight / total),
      mean: first / total,
      variance,
      exactSd: `√${variance.toFixed(2)}`,
      sample(random) {
        let remaining = random() * total;
        for (let i = 0; i < weights.length - 1; i++) {
          remaining -= weights[i];
          if (remaining < 0) return support[i];
        }
        return support[support.length - 1];
      },
    };
  }

  const POPULATIONS = [
    { mean: 1 / 2, variance: 1 / 12, exactSd: '√(1/12)', sample: (random) => random() },
    {
      mean: 1 / LAMBDA,
      variance: 1 / LAMBDA ** 2,
      sample: (random) => -Math.log1p(-random()) / LAMBDA,
    },
    discretePopulation([0, 1], [7, 3]),
    discretePopulation([0, 1, 2, 10], [50, 30, 15, 5]),
  ];

  function tickStep(target) {
    const unit = 10 ** Math.floor(Math.log10(target));
    return [1, 2, 2.5, 5, 10].find((step) => step * unit >= target) * unit;
  }

  function drawChart(ctx, { width, height, colours }, labels, experiment) {
    const { bins, count, mean, se, low, binWidth } = experiment;
    const plot = { left: 53, top: 23, width: Math.max(1, width - 75), height: Math.max(1, height - 67) };
    const bottom = plot.top + plot.height;
    const right = plot.left + plot.width;
    const binPixels = plot.width / BIN_COUNT;
    const heights = bins.map((frequency) => count ? frequency / (count * binWidth) : 0);
    const peak = 1 / (se * Math.sqrt(2 * Math.PI));
    const densityMax = Math.max(peak, ...heights) * 1.08;
    const step = tickStep(densityMax / 4);
    const ticks = Math.ceil(densityMax / step);
    const toY = (density) => bottom - plot.height * density / (ticks * step);

    ctx.font = ui.chartFont;
    ctx.lineWidth = 1;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = colours['ink-3'];
    ctx.strokeStyle = colours.line;
    const decimals = step < 1 ? 2 : Number.isInteger(step) ? 0 : 1;
    for (let i = 0; i <= ticks; i++) {
      const y = toY(i * step);
      ctx.beginPath();
      ctx.moveTo(plot.left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
      ctx.fillText((i * step).toFixed(decimals), plot.left - 6, y);
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.width, plot.height);
    ctx.clip();
    ctx.strokeStyle = colours['ink-3'];
    ctx.globalAlpha = 0.45;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(plot.left + plot.width / 2, plot.top);
    ctx.lineTo(plot.left + plot.width / 2, bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.76;
    ctx.fillStyle = colours.accent;
    heights.forEach((density, i) => {
      const y = toY(density);
      ctx.fillRect(plot.left + i * binPixels + 0.5, y, Math.max(0, binPixels - 1), bottom - y);
    });
    ctx.globalAlpha = 1;

    ctx.strokeStyle = colours.peach;
    ctx.lineWidth = 2.2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const proportion = i / 160;
      const z = 8 * proportion - 4;
      const x = plot.left + plot.width * proportion;
      const y = toY(peak * Math.exp(-z * z / 2));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = colours['ink-3'];
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let i = 0; i <= 4; i++) {
      const x = plot.left + plot.width * i / 4;
      const value = i === 2 ? mean : low + binWidth * BIN_COUNT * i / 4;
      ctx.fillText(value.toFixed(2), x, bottom + 7);
    }
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(labels.xAxis, plot.left + plot.width / 2, bottom + 25);
    ctx.textAlign = 'left';
    ctx.fillText(labels.yAxis, plot.left, 5);
  }

  W['clt-sampler'] = {
    title: { zh: copy.zh.title, en: copy.en.title },
    mount(el, opts) {
      const labels = copy[opts?.lang === 'zh' ? 'zh' : 'en'];
      let selected = 0;
      let n = 10;
      let random;
      let experiment;
      let job = null;
      const view = ui.mountCanvas(el, labels, render);
      const segments = view.node('div', 'ecw-actions ecw-segments', view.controls);
      segments.setAttribute('role', 'group');
      segments.setAttribute('aria-label', labels.population);
      const choices = labels.choices.map((label, index) => view.button(segments, label, () => {
        if (index !== selected) {
          selected = index;
          resetSamples();
        }
      }));
      const details = view.node('p', 'ecw-hint ecw-mono', view.controls);
      const sampleSize = view.node('div', 'ecw-size', view.controls);
      view.slider(sampleSize, { label: labels.size, min: 1, max: 100, step: 1, value: n }, (value) => {
        n = value;
        resetSamples();
      });
      const actions = view.node('div', 'ecw-actions', view.controls);
      const drawMany = view.button(actions, labels.drawMany, () => draw(1000), true);
      const drawOne = view.button(actions, labels.drawOne, () => draw(1));
      view.button(actions, labels.reset, resetSamples);
      view.legend([[labels.histogram, 'accent', 'bar'], [labels.normal, 'peach']]);
      const values = view.readouts([
        ['mu', labels.mu], ['sigma', labels.sigma], ['se', labels.se], ['count', labels.count],
        ['mean', labels.mean], ['sd', labels.sd], ['outside', labels.outside],
      ]);
      const announcement = view.node('p', 'ecw-sr-only', view.panel);
      announcement.setAttribute('role', 'status');

      function setDrawing(drawing) {
        for (const button of [drawMany, drawOne]) button.setAttribute('aria-disabled', String(drawing));
      }

      function resetSamples() {
        job = null;
        setDrawing(false);
        random = mulberry32(SEED);
        const source = POPULATIONS[selected];
        const sigma = Math.sqrt(source.variance);
        const se = sigma / Math.sqrt(n);
        experiment = {
          source, mean: source.mean, se, low: source.mean - 4 * se, high: source.mean + 4 * se,
          binWidth: 8 * se / BIN_COUNT, bins: Array(BIN_COUNT).fill(0), count: 0, average: 0, m2: 0, outside: 0,
        };
        choices.forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
        details.hidden = selected !== 3;
        if (!details.hidden) {
          const probabilities = source.probabilities.map((probability) => probability.toFixed(2));
          details.textContent = `x = ${source.support.join(', ')} · p = ${probabilities.join(', ')}`;
        }
        values.mu.textContent = ui.number(source.mean);
        values.sigma.textContent = source.exactSd
          ? `${source.exactSd} ≈ ${ui.number(sigma)}` : ui.number(sigma);
        values.se.textContent = ui.number(se);
        updateSampleReadouts();
        announcement.textContent = '';
        view.invalidate();
      }

      function draw(amount) {
        if (job) return;
        if (amount === 1 || view.reducedMotion) {
          addMeans(amount);
          updateSampleReadouts();
          announceCount();
        } else {
          job = { amount, started: view.now(), drawn: 0 };
          setDrawing(true);
        }
        view.invalidate();
      }

      function addMeans(amount) {
        const { source, low, high, binWidth, bins } = experiment;
        for (let i = 0; i < amount; i++) {
          let sum = 0;
          for (let j = 0; j < n; j++) sum += source.sample(random);
          const mean = sum / n;

          // Welford's update covers every mean, including the ones outside the histogram.
          experiment.count++;
          const delta = mean - experiment.average;
          experiment.average += delta / experiment.count;
          experiment.m2 += delta * (mean - experiment.average);
          if (mean < low || mean > high) experiment.outside++;
          else bins[Math.min(BIN_COUNT - 1, Math.floor((mean - low) / binWidth))]++;
        }
      }

      function updateSampleReadouts() {
        const { count, average, m2, outside } = experiment;
        values.count.textContent = String(count);
        values.mean.textContent = count ? ui.number(average) : '—';
        values.sd.textContent = count > 1 ? ui.number(Math.sqrt(m2 / (count - 1))) : '—';
        values.outside.textContent = String(outside);
      }

      function announceCount() {
        announcement.textContent = `${labels.count} ${experiment.count}`;
      }

      function render(ctx, frame) {
        if (job) {
          const progress = Math.max(0, (frame.time - job.started) / BATCH_MS);
          const target = frame.reduced ? job.amount : Math.min(job.amount, Math.floor(job.amount * progress));
          if (target > job.drawn) {
            addMeans(target - job.drawn);
            job.drawn = target;
            updateSampleReadouts();
          }
          if (job.drawn === job.amount) {
            job = null;
            setDrawing(false);
            announceCount();
          }
        }
        drawChart(ctx, frame, labels, experiment);
        return job !== null;
      }

      resetSamples();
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
