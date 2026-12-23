/**
 * ============================================================================
 * ANIMATED HERO ANALYTICS CHART & PROJECT MOCKUP VISUALS
 * ============================================================================
 * All hero chart numbers are explicitly labeled as an "Illustrative Sample"
 * for visual demonstration only — never presented as real client results.
 */

window.PortfolioCharts = (function () {
  const DATASETS = {
    trend: {
      title: 'illustrative_sales_view.sql',
      legendA: 'Series A (Sample)',
      legendB: 'Series B (Sample)',
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      seriesA: [38, 44, 41, 52, 58, 54, 66, 71, 68, 79, 84, 91],
      seriesB: [28, 32, 35, 39, 43, 47, 50, 56, 59, 63, 68, 74],
      unit: ' idx',
      type: 'line',
      sql: `<span class="sql-cmt">-- Illustrative query layout</span>
<span class="sql-kw">SELECT</span> month, <span class="sql-fn">SUM</span>(value) <span class="sql-kw">AS</span> total
<span class="sql-kw">FROM</span> sample_metrics
<span class="sql-kw">GROUP BY</span> month <span class="sql-kw">ORDER BY</span> month;`
    },
    cohort: {
      title: 'sample_retention_cohort.py',
      legendA: 'Retained Share',
      legendB: 'Baseline',
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
      seriesA: [100, 84, 73, 66, 61, 58, 55, 53],
      seriesB: [100, 76, 62, 52, 46, 42, 39, 36],
      unit: '%',
      type: 'area',
      sql: `<span class="sql-cmt"># Illustrative Pandas workflow</span>
df.groupby(<span class="sql-str">'week'</span>)[<span class="sql-str">'retained'</span>]
  .mean().mul(<span class="sql-fn">100</span>).round(<span class="sql-fn">1</span>)`
    },
    category: {
      title: 'category_mix_preview.pbix',
      legendA: 'Current Split',
      legendB: 'Prior Split',
      labels: ['Seg A', 'Seg B', 'Seg C', 'Seg D', 'Seg E', 'Seg F'],
      seriesA: [78, 64, 52, 86, 47, 69],
      seriesB: [62, 58, 44, 71, 39, 55],
      unit: ' pts',
      type: 'bar',
      sql: `<span class="sql-cmt">-- Segment comparison draft</span>
<span class="sql-kw">SELECT</span> segment, <span class="sql-fn">AVG</span>(score)
<span class="sql-kw">FROM</span> sample_segments
<span class="sql-kw">GROUP BY</span> segment;`
    }
  };

  function initHeroChart() {
    const canvas = document.getElementById('hero-analytics-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const tooltip = document.getElementById('chart-tooltip');
    const filenameEl = document.getElementById('panel-filename');
    const sqlEl = document.getElementById('panel-sql');
    const legendAEl = document.getElementById('legend-a-label');
    const legendBEl = document.getElementById('legend-b-label');
    const tabButtons = document.querySelectorAll('.chart-tab[data-dataset]');

    let activeKey = 'trend';
    let hoverIndex = -1;
    let progress = 0;
    let animId = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    const pad = { top: 20, right: 16, bottom: 30, left: 36 };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(260, rect.width);
      height = Math.max(180, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function updateMeta(ds) {
      if (filenameEl) filenameEl.textContent = ds.title;
      if (sqlEl) sqlEl.innerHTML = ds.sql;
      if (legendAEl) legendAEl.textContent = ds.legendA;
      if (legendBEl) legendBEl.textContent = ds.legendB;
    }

    function getPlotBounds() {
      return {
        x0: pad.left,
        y0: pad.top,
        w: width - pad.left - pad.right,
        h: height - pad.top - pad.bottom
      };
    }

    function drawGrid(ds, b, maxVal) {
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
      ctx.lineWidth = 1;
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';

      const steps = 4;
      for (let i = 0; i <= steps; i++) {
        const y = b.y0 + (b.h / steps) * i;
        const val = Math.round(maxVal - (maxVal / steps) * i);
        ctx.beginPath();
        ctx.moveTo(b.x0, y);
        ctx.lineTo(b.x0 + b.w, y);
        ctx.stroke();
        ctx.fillText(String(val), b.x0 - 8, y);
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const count = ds.labels.length;
      ds.labels.forEach((lbl, idx) => {
        if (count > 8 && width < 380 && idx % 2 === 1) return;
        const x = ds.type === 'bar'
          ? b.x0 + (b.w / count) * (idx + 0.5)
          : b.x0 + (b.w / Math.max(1, count - 1)) * idx;
        ctx.fillStyle = idx === hoverIndex ? '#e2e8f0' : '#64748b';
        ctx.fillText(lbl, x, b.y0 + b.h + 10);
      });
      ctx.restore();
    }

    function traceSmoothCurve(points) {
      if (points.length < 2) return;
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[i];
        const p1 = points[i + 1];
        const cx = (p0.x + p1.x) / 2;
        ctx.bezierCurveTo(cx, p0.y, cx, p1.y, p1.x, p1.y);
      }
    }

    function drawLineOrArea(ds, b, maxVal, eased) {
      const count = ds.labels.length;
      const ptsA = ds.seriesA.map((v, i) => ({
        x: b.x0 + (b.w / (count - 1)) * i,
        y: b.y0 + b.h - ((v * eased) / maxVal) * b.h
      }));
      const ptsB = ds.seriesB.map((v, i) => ({
        x: b.x0 + (b.w / (count - 1)) * i,
        y: b.y0 + b.h - ((v * eased) / maxVal) * b.h
      }));

      // Series B fill & line
      ctx.save();
      ctx.beginPath();
      traceSmoothCurve(ptsB);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.72)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.restore();

      // Series A gradient area fill
      ctx.save();
      ctx.beginPath();
      traceSmoothCurve(ptsA);
      ctx.lineTo(ptsA[ptsA.length - 1].x, b.y0 + b.h);
      ctx.lineTo(ptsA[0].x, b.y0 + b.h);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, b.y0, 0, b.y0 + b.h);
      grad.addColorStop(0, 'rgba(59, 130, 246, 0.28)');
      grad.addColorStop(0.6, 'rgba(99, 102, 241, 0.08)');
      grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Series A stroke
      ctx.save();
      ctx.beginPath();
      traceSmoothCurve(ptsA);
      const lineGrad = ctx.createLinearGradient(b.x0, 0, b.x0 + b.w, 0);
      lineGrad.addColorStop(0, '#60a5fa');
      lineGrad.addColorStop(1, '#818cf8');
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 2.6;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      // Hover crosshair & active dots
      if (hoverIndex >= 0 && hoverIndex < count) {
        const pa = ptsA[hoverIndex];
        const pb = ptsB[hoverIndex];

        ctx.save();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(pa.x, b.y0);
        ctx.lineTo(pa.x, b.y0 + b.h);
        ctx.stroke();
        ctx.restore();

        // Series B dot
        ctx.beginPath();
        ctx.arc(pb.x, pb.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#0c111e';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#9b90ff';
        ctx.stroke();

        // Series A glowing dot
        ctx.beginPath();
        ctx.arc(pa.x, pa.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(96, 165, 250, 0.22)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pa.x, pa.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#60a5fa';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#0c111e';
        ctx.stroke();
      }
    }

    function drawBars(ds, b, maxVal, eased) {
      const count = ds.labels.length;
      const groupW = b.w / count;
      const barW = Math.min(18, Math.max(8, groupW * 0.28));
      const gap = 4;

      ds.labels.forEach((_, i) => {
        const cx = b.x0 + groupW * (i + 0.5);
        const hA = ((ds.seriesA[i] * eased) / maxVal) * b.h;
        const hB = ((ds.seriesB[i] * eased) / maxVal) * b.h;
        const isHover = i === hoverIndex;

        if (isHover) {
          ctx.fillStyle = 'rgba(96, 165, 250, 0.08)';
          ctx.fillRect(b.x0 + groupW * i + 2, b.y0, groupW - 4, b.h);
        }

        // Bar B
        ctx.fillStyle = isHover ? 'rgba(155, 144, 255, 0.85)' : 'rgba(124, 110, 246, 0.48)';
        roundRectTop(ctx, cx + gap / 2, b.y0 + b.h - hB, barW, hB, 4);

        // Bar A
        const grad = ctx.createLinearGradient(0, b.y0 + b.h - hA, 0, b.y0 + b.h);
        grad.addColorStop(0, isHover ? '#93c5fd' : '#60a5fa');
        grad.addColorStop(1, 'rgba(59, 130, 246, 0.35)');
        ctx.fillStyle = grad;
        roundRectTop(ctx, cx - barW - gap / 2, b.y0 + b.h - hA, barW, hA, 4);
      });
    }

    function roundRectTop(context, x, y, w, h, r) {
      if (h <= 0) return;
      const rr = Math.min(r, w / 2, h);
      context.beginPath();
      context.moveTo(x, y + h);
      context.lineTo(x, y + rr);
      context.quadraticCurveTo(x, y, x + rr, y);
      context.lineTo(x + w - rr, y);
      context.quadraticCurveTo(x + w, y, x + w, y + rr);
      context.lineTo(x + w, y + h);
      context.closePath();
      context.fill();
    }

    function draw() {
      if (!width || !height) return;
      const ds = DATASETS[activeKey];
      const b = getPlotBounds();
      const maxVal = ds.type === 'area' ? 100 : 100;
      const eased = 1 - Math.pow(1 - Math.min(1, progress), 3);

      ctx.clearRect(0, 0, width, height);
      drawGrid(ds, b, maxVal);

      if (ds.type === 'bar') {
        drawBars(ds, b, maxVal, eased);
      } else {
        drawLineOrArea(ds, b, maxVal, eased);
      }
    }

    function animate() {
      if (animId) cancelAnimationFrame(animId);
      if (reducedMotion) {
        progress = 1;
        draw();
        return;
      }
      progress = 0;
      const start = performance.now();
      const duration = 680;
      function frame(now) {
        progress = Math.min(1, (now - start) / duration);
        draw();
        if (progress < 1) {
          animId = requestAnimationFrame(frame);
        }
      }
      animId = requestAnimationFrame(frame);
    }

    function updateTooltip(clientX) {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const ds = DATASETS[activeKey];
      const b = getPlotBounds();
      const count = ds.labels.length;

      if (x < b.x0 - 10 || x > b.x0 + b.w + 10) {
        hoverIndex = -1;
        tooltip.classList.remove('is-visible');
        draw();
        return;
      }

      const rel = Math.max(0, Math.min(1, (x - b.x0) / b.w));
      const idx = ds.type === 'bar'
        ? Math.min(count - 1, Math.floor(rel * count))
        : Math.round(rel * (count - 1));

      hoverIndex = idx;
      const valA = ds.seriesA[idx];
      const valB = ds.seriesB[idx];

      tooltip.innerHTML = `
        <div class="chart-tooltip-label">${ds.labels[idx]} · Sample</div>
        <div class="chart-tooltip-row">
          <span style="color:#60a5fa">${ds.legendA}</span>
          <strong>${valA}${ds.unit}</strong>
        </div>
        <div class="chart-tooltip-row">
          <span style="color:#a78bfa">${ds.legendB}</span>
          <strong>${valB}${ds.unit}</strong>
        </div>
      `;

      const tipLeft = idx > count * 0.55 ? Math.max(12, x - 154) : Math.min(width - 154, x + 14);
      tooltip.style.left = `${tipLeft}px`;
      tooltip.style.top = '12px';
      tooltip.classList.add('is-visible');
      draw();
    }

    canvas.addEventListener('pointermove', (e) => updateTooltip(e.clientX));
    canvas.addEventListener('pointerleave', () => {
      hoverIndex = -1;
      tooltip.classList.remove('is-visible');
      draw();
    });

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-dataset');
        if (!DATASETS[key] || key === activeKey) return;
        activeKey = key;
        hoverIndex = -1;
        tooltip.classList.remove('is-visible');
        tabButtons.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        updateMeta(DATASETS[activeKey]);
        animate();
      });
    });

    updateMeta(DATASETS[activeKey]);
    resize();
    animate();

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 100);
    });
  }

  /* Crisp Dark-Mode SVG Mockup Previews for Project Template Cards */
  function renderProjectPreview(type) {
    const uid = Math.random().toString(36).slice(2, 7);
    if (type === 'bars-line') {
      return `
        <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dashboard bar and line chart layout preview">
          <defs>
            <linearGradient id="bg-${uid}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.16"/>
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="102" height="32" rx="6" fill="rgba(15,23,42,0.85)" stroke="rgba(148,163,184,0.16)"/>
          <rect x="16" y="16" width="38" height="5" rx="2.5" fill="rgba(148,163,184,0.38)"/>
          <rect x="16" y="26" width="54" height="7" rx="3.5" fill="rgba(96,165,250,0.65)"/>
          <rect x="120" y="8" width="102" height="32" rx="6" fill="rgba(15,23,42,0.85)" stroke="rgba(148,163,184,0.16)"/>
          <rect x="130" y="16" width="42" height="5" rx="2.5" fill="rgba(148,163,184,0.38)"/>
          <rect x="130" y="26" width="48" height="7" rx="3.5" fill="rgba(155,144,255,0.65)"/>
          <rect x="234" y="8" width="120" height="32" rx="6" fill="rgba(15,23,42,0.85)" stroke="rgba(148,163,184,0.16)"/>
          <rect x="244" y="16" width="48" height="5" rx="2.5" fill="rgba(148,163,184,0.38)"/>
          <rect x="244" y="26" width="66" height="7" rx="3.5" fill="rgba(52,211,153,0.55)"/>
          <rect x="6" y="50" width="348" height="74" rx="8" fill="rgba(12,18,32,0.72)" stroke="rgba(148,163,184,0.12)"/>
          <line x1="20" y1="74" x2="340" y2="74" stroke="rgba(148,163,184,0.08)" stroke-dasharray="3 3"/>
          <line x1="20" y1="98" x2="340" y2="98" stroke="rgba(148,163,184,0.08)" stroke-dasharray="3 3"/>
          <rect x="30" y="88" width="22" height="28" rx="3" fill="url(#bg-${uid})"/>
          <rect x="68" y="76" width="22" height="40" rx="3" fill="url(#bg-${uid})"/>
          <rect x="106" y="82" width="22" height="34" rx="3" fill="url(#bg-${uid})"/>
          <rect x="144" y="68" width="22" height="48" rx="3" fill="url(#bg-${uid})"/>
          <rect x="182" y="72" width="22" height="44" rx="3" fill="url(#bg-${uid})"/>
          <rect x="220" y="60" width="22" height="56" rx="3" fill="url(#bg-${uid})"/>
          <rect x="258" y="66" width="22" height="50" rx="3" fill="url(#bg-${uid})"/>
          <rect x="296" y="56" width="22" height="60" rx="3" fill="url(#bg-${uid})"/>
          <path d="M41 86 L79 74 L117 79 L155 66 L193 70 L231 59 L269 64 L307 55" stroke="#a78bfa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="231" cy="59" r="3.5" fill="#0c1220" stroke="#a78bfa" stroke-width="2"/>
          <circle cx="307" cy="55" r="3.5" fill="#0c1220" stroke="#a78bfa" stroke-width="2"/>
        </svg>
      `;
    }

    if (type === 'donut-trend') {
      return `
        <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Customer segmentation donut and trend mockup">
          <defs>
            <linearGradient id="dt-${uid}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#818cf8" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#818cf8" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <rect x="6" y="10" width="128" height="110" rx="8" fill="rgba(12,18,32,0.72)" stroke="rgba(148,163,184,0.12)"/>
          <circle cx="70" cy="65" r="33" stroke="rgba(148,163,184,0.14)" stroke-width="11"/>
          <circle cx="70" cy="65" r="33" stroke="#60a5fa" stroke-width="11" stroke-dasharray="128 210" stroke-linecap="round" transform="rotate(-90 70 65)"/>
          <circle cx="70" cy="65" r="33" stroke="#8b5cf6" stroke-width="11" stroke-dasharray="56 210" stroke-dashoffset="-132" stroke-linecap="round" transform="rotate(-90 70 65)"/>
          <rect x="53" y="61" width="34" height="7" rx="3.5" fill="rgba(241,245,249,0.55)"/>
          <rect x="148" y="10" width="206" height="110" rx="8" fill="rgba(12,18,32,0.72)" stroke="rgba(148,163,184,0.12)"/>
          <line x1="164" y1="44" x2="338" y2="44" stroke="rgba(148,163,184,0.08)" stroke-dasharray="3 3"/>
          <line x1="164" y1="74" x2="338" y2="74" stroke="rgba(148,163,184,0.08)" stroke-dasharray="3 3"/>
          <path d="M166 90 C192 84, 210 56, 238 62 C264 67, 286 38, 336 32 L336 104 L166 104 Z" fill="url(#dt-${uid})"/>
          <path d="M166 90 C192 84, 210 56, 238 62 C264 67, 286 38, 336 32" stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M166 98 C196 92, 218 79, 250 76 C280 73, 304 62, 336 58" stroke="#9b90ff" stroke-width="1.8" stroke-dasharray="4 4"/>
        </svg>
      `;
    }

    if (type === 'funnel') {
      return `
        <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SQL funnel stage layout preview">
          <rect x="6" y="10" width="348" height="110" rx="8" fill="rgba(12,18,32,0.72)" stroke="rgba(148,163,184,0.12)"/>
          <rect x="24" y="26" width="312" height="14" rx="4" fill="rgba(59,130,246,0.14)"/>
          <rect x="24" y="26" width="286" height="14" rx="4" fill="#3b82f6" fill-opacity="0.78"/>
          <rect x="24" y="50" width="312" height="14" rx="4" fill="rgba(99,102,241,0.14)"/>
          <rect x="24" y="50" width="212" height="14" rx="4" fill="#6366f1" fill-opacity="0.78"/>
          <rect x="24" y="74" width="312" height="14" rx="4" fill="rgba(124,110,246,0.14)"/>
          <rect x="24" y="74" width="138" height="14" rx="4" fill="#7c6ef6" fill-opacity="0.78"/>
          <rect x="24" y="98" width="312" height="14" rx="4" fill="rgba(52,211,153,0.12)"/>
          <rect x="24" y="98" width="84" height="14" rx="4" fill="#34d399" fill-opacity="0.72"/>
          <rect x="316" y="29" width="14" height="8" rx="2" fill="rgba(148,163,184,0.28)"/>
          <rect x="246" y="53" width="36" height="8" rx="2" fill="rgba(148,163,184,0.24)"/>
          <rect x="172" y="77" width="44" height="8" rx="2" fill="rgba(148,163,184,0.24)"/>
          <rect x="118" y="101" width="52" height="8" rx="2" fill="rgba(148,163,184,0.24)"/>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Custom case study scatter and comparison layout preview">
        <rect x="6" y="10" width="196" height="110" rx="8" fill="rgba(12,18,32,0.72)" stroke="rgba(148,163,184,0.12)"/>
        <line x1="22" y1="98" x2="188" y2="98" stroke="rgba(148,163,184,0.18)"/>
        <line x1="22" y1="24" x2="22" y2="98" stroke="rgba(148,163,184,0.18)"/>
        <line x1="28" y1="92" x2="182" y2="34" stroke="rgba(96,165,250,0.45)" stroke-dasharray="4 4"/>
        <circle cx="46" cy="84" r="4" fill="#60a5fa"/>
        <circle cx="62" cy="76" r="5" fill="#818cf8" fill-opacity="0.85"/>
        <circle cx="80" cy="82" r="3.5" fill="#60a5fa"/>
        <circle cx="96" cy="64" r="5.5" fill="#60a5fa"/>
        <circle cx="116" cy="68" r="4" fill="#a78bfa"/>
        <circle cx="136" cy="52" r="5" fill="#60a5fa"/>
        <circle cx="156" cy="46" r="4" fill="#818cf8"/>
        <circle cx="174" cy="38" r="5" fill="#34d399"/>
        <rect x="214" y="10" width="140" height="110" rx="8" fill="rgba(12,18,32,0.72)" stroke="rgba(148,163,184,0.12)"/>
        <rect x="230" y="28" width="108" height="7" rx="3.5" fill="rgba(148,163,184,0.18)"/>
        <rect x="230" y="28" width="84" height="7" rx="3.5" fill="#60a5fa" fill-opacity="0.72"/>
        <rect x="230" y="50" width="108" height="7" rx="3.5" fill="rgba(148,163,184,0.18)"/>
        <rect x="230" y="50" width="66" height="7" rx="3.5" fill="#818cf8" fill-opacity="0.72"/>
        <rect x="230" y="72" width="108" height="7" rx="3.5" fill="rgba(148,163,184,0.18)"/>
        <rect x="230" y="72" width="92" height="7" rx="3.5" fill="#34d399" fill-opacity="0.65"/>
        <rect x="230" y="94" width="108" height="7" rx="3.5" fill="rgba(148,163,184,0.18)"/>
        <rect x="230" y="94" width="52" height="7" rx="3.5" fill="#a78bfa" fill-opacity="0.72"/>
      </svg>
    `;
  }

  return { initHeroChart, renderProjectPreview };
})();
