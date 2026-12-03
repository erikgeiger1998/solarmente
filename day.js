'use strict';
// "A day at your house": an invented day, simulated in five minute steps.
(() => {
  const $ = (id) => document.getElementById(id);
  const STEP = 5, STEPS = 1440 / STEP, CAPACITY = 6.9, MAX_BATTERY = 3;

  const bump = (hour, at, width, height) => height * Math.exp(-(((hour - at) / width) ** 2));

  function simulate(weather) {
    let stored = CAPACITY * 0.35, bought = 0, sold = 0;
    return Array.from({ length: STEPS }, (_, i) => {
      const hour = (i * STEP) / 60;
      const daylight = hour > 6 && hour < 20 ? Math.sin((Math.PI * (hour - 6)) / 14) ** 2 : 0;
      const clouds = weather < 1 ? 1 + 0.45 * Math.sin(hour * 5.3) * Math.sin(hour * 2.1) : 1;
      const solar = 7.1 * daylight * weather * clouds;
      const home = 0.35 + bump(hour, 7.2, 0.8, 1.9) + bump(hour, 13, 0.9, 0.9) + bump(hour, 19.6, 1.5, 2.4);
      const spare = solar - home;
      const hours = STEP / 60;
      // Positive battery power charges it.
      const battery = spare > 0
        ? Math.min(spare, MAX_BATTERY, (CAPACITY - stored) / hours)
        : -Math.min(-spare, MAX_BATTERY, Math.max(0, stored - CAPACITY * 0.1) / hours);
      stored += battery * hours;
      let grid = spare - battery; // positive feeds in
      if (Math.abs(grid) < 0.01) grid = 0;
      if (grid > 0) sold += grid * hours; else bought -= grid * hours;
      return { solar, home, battery, grid, soc: stored / CAPACITY, stored, bought, sold };
    });
  }

  // The cables, as shares of the 1200 x 880 picture (the app's own geometry).
  const hub = [0.3461, 0.6968];
  const CABLES = {
    solar: ['#ffc24b', [[0.3453, 0.3387], [0.3466, 0.4175], [0.3185, 0.444], [0.3192, 0.4842]]],
    battery: ['#5cc8ff', [[0.3051, 0.5125], [0.2453, 0.4892]]],
    output: ['#ffffff', [[0.3213, 0.5463], [0.3227, 0.6201], [0.271, 0.6652], hub]],
    home: ['#b39bff', [hub, [0.4188, 0.7274], [0.4754, 0.6735]]],
    grid: ['#52e86b', [hub, [0.3285, 0.7129], [0.7007, 0.871], [0.7883, 0.7712]]],
  };
  const SVG = 'http://www.w3.org/2000/svg';
  const node = (name, attributes, parent) => {
    const el = document.createElementNS(SVG, name);
    for (const [k, v] of Object.entries(attributes)) el.setAttribute(k, v);
    parent.append(el);
    return el;
  };

  const lines = {};
  for (const [name, [color, points]] of Object.entries(CABLES)) {
    const d = 'M' + points.map(([x, y]) => `${x * 1200} ${y * 880}`).join('L');
    lines[name] = {
      base: node('path', { d, class: 'cable', stroke: color }, $('cables')),
      run: node('path', { d, class: 'run', stroke: color }, $('cables')),
      power: 0, offset: 0,
    };
    lines[name].run.style.color = color;
  }
  const place = (el, x, y) => { el.style.left = `${x * 100}%`; el.style.top = `${y * 100}%`; };
  place($('tag-bat'), 0.2143, 0.4473);
  place($('tag-inv'), 0.345, 0.5202);

  let day = simulate(1);
  let minute = 720;
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Day chart.
  const chart = $('chart');
  const y = (kw) => 212 - (Math.min(kw, 8) / 8) * 204;
  const area = (key) => 'M0 212' + day.map((s, i) => `L${(i / (STEPS - 1)) * 960} ${y(s[key]).toFixed(1)}`).join('') + 'L960 212Z';
  let cursor;
  function drawChart() {
    chart.textContent = '';
    for (const kw of [0, 4, 8]) node('line', { x1: 0, x2: 960, y1: y(kw), y2: y(kw), stroke: '#ffffff1f' }, chart);
    node('path', { d: area('solar'), fill: '#ffc24b55', stroke: '#ffc24b', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke' }, chart);
    node('path', { d: area('home'), fill: '#b39bff44', stroke: '#b39bff', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke' }, chart);
    cursor = node('line', { y1: 0, y2: 220, stroke: '#fff', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke' }, chart);
  }

  // Sky colours through the day: hour, top, bottom, stars, brightness of the house.
  const SKY = [
    [0, [6, 8, 24], [24, 24, 58], 1, 0.55], [5, [14, 16, 44], [58, 42, 84], 0.8, 0.6],
    [7, [44, 66, 128], [232, 138, 108], 0, 0.88], [12, [18, 66, 128], [92, 150, 196], 0, 1.05],
    [17, [34, 66, 118], [148, 142, 168], 0, 0.98], [20, [40, 32, 86], [214, 92, 92], 0.2, 0.74],
    [22, [10, 12, 34], [34, 30, 70], 1, 0.58], [24, [6, 8, 24], [24, 24, 58], 1, 0.55],
  ];
  function paintSky(hour) {
    const next = SKY.findIndex((s) => s[0] > hour);
    const a = SKY[next - 1], b = SKY[next];
    const f = (hour - a[0]) / (b[0] - a[0]);
    const mix = (p, q) => p + (q - p) * f;
    const rgb = (i) => `rgb(${a[i].map((v, k) => Math.round(mix(v, b[i][k]))).join()})`;
    const stage = $('stage').style;
    stage.setProperty('--sky-top', rgb(1));
    stage.setProperty('--sky-bottom', rgb(2));
    stage.setProperty('--stars', mix(a[3], b[3]));
    stage.setProperty('--light', mix(a[4], b[4]));
    const sunUp = hour >= 6 && hour <= 20;
    const across = sunUp ? (hour - 6) / 14 : ((hour + 4) % 24) / 10;
    const orb = $('orb').style;
    orb.left = `${8 + across * 84}%`;
    orb.top = `${34 - Math.sin(Math.PI * across) * 25}%`;
    orb.background = sunUp ? '#ffd36b' : '#dfe4ff';
    orb.boxShadow = sunUp ? '0 0 70px 24px rgba(255,194,75,.55)' : '0 0 40px 8px rgba(190,200,255,.35)';
    orb.scale = sunUp ? '1' : '0.55';
  }

  const num = (v, d = 2) => I18N.number(v, d);
  function money(value) {
    const rounded = Math.round(value * 100) / 100;
    return `${rounded > 0 ? '+' : rounded < 0 ? '−' : ''}${num(Math.abs(rounded))} RON`;
  }
  const price = (id) => Math.max(0, Number($(id).value) || 0);

  function show() {
    const index = Math.min(STEPS - 1, Math.floor(minute / STEP));
    const s = day[index];
    const hour = minute / 60;
    $('clock').textContent = `${String(Math.floor(hour)).padStart(2, '0')}:${String(Math.floor(minute % 60)).padStart(2, '0')}`;
    $('mood').textContent = I18N.t(hour < 6 || hour >= 20 ? 'night' : hour < 11 ? 'morning' : hour < 16 ? 'midday' : 'evening');
    $('time').value = Math.floor(minute);
    paintSky(hour);

    const gridColor = s.grid > 0 ? 'var(--gain)' : s.grid < 0 ? 'var(--loss)' : 'var(--dim)';
    const gridText = I18N.t(s.grid > 0 ? 'feeding' : s.grid < 0 ? 'taking' : 'still');
    const signed = `${s.grid > 0 ? '+' : s.grid < 0 ? '−' : ''}${num(Math.abs(s.grid))} kW`;
    $('pill').textContent = s.grid ? `${signed} · ${gridText}` : gridText;
    $('pill').style.color = gridColor;
    $('r-grid').textContent = signed;
    $('r-grid').style.color = gridColor;
    $('r-gridtext').textContent = gridText;
    $('grid-card').style.borderColor = s.grid ? gridColor : '';
    $('r-solar').textContent = `${num(s.solar)} kW`;
    $('r-home').textContent = `${num(s.home)} kW`;
    $('r-bat').textContent = `${Math.round(s.soc * 100)}%`;
    const state = s.battery > 0.01 ? 'charging' : s.battery < -0.01 ? 'supplying' : 'idle';
    $('r-batkwh').textContent = `${num(s.stored, 1)} / ${num(CAPACITY, 1)} kWh · ${I18N.t(state)}`;
    $('r-meter').style.width = `${s.soc * 100}%`;

    // Positive power runs along the cable as drawn, negative runs back.
    lines.solar.power = s.solar;
    lines.battery.power = s.battery;
    lines.output.power = Math.max(0, s.solar - s.battery);
    lines.home.power = s.home;
    lines.grid.power = s.grid;
    const gridLine = s.grid < 0 ? '#ff4d5e' : '#52e86b';
    lines.grid.base.setAttribute('stroke', gridLine);
    lines.grid.run.setAttribute('stroke', gridLine);
    lines.grid.run.style.color = gridLine;
    for (const line of Object.values(lines)) line.run.style.display = Math.abs(line.power) > 0.02 ? '' : 'none';

    cursor.setAttribute('x1', (index / (STEPS - 1)) * 960);
    cursor.setAttribute('x2', (index / (STEPS - 1)) * 960);
    const balance = s.sold * price('sell') - s.bought * price('buy');
    $('r-money').textContent = money(balance);
    $('r-money').className = balance > 0.005 ? 'gain' : balance < -0.005 ? 'loss' : '';
    $('r-moneysplit').textContent = I18N.t('split').replace('{in}', num(s.bought, 1)).replace('{out}', num(s.sold, 1));
  }

  function setPlaying(on) {
    playing = on;
    $('play').setAttribute('aria-pressed', on);
    $('play').setAttribute('aria-label', on ? 'Pause' : 'Play');
  }

  let before = null, visible = true;
  function frame(now) {
    const dt = before === null ? 0 : Math.min(0.1, (now - before) / 1000);
    before = now;
    if (visible) {
      if (playing) { minute = (minute + dt * 48) % 1440; show(); } // a day in 30 s
      for (const line of Object.values(lines)) {
        const speed = Math.sign(line.power) * (28 + Math.min(Math.abs(line.power), 7) * 16);
        line.offset = (line.offset - speed * dt) % 28;
        line.run.style.strokeDashoffset = line.offset;
      }
    }
    requestAnimationFrame(frame);
  }

  $('play').addEventListener('click', () => setPlaying(!playing));
  $('time').addEventListener('input', (e) => { setPlaying(false); minute = Number(e.target.value); show(); });
  const scrub = (e) => {
    const box = chart.getBoundingClientRect();
    setPlaying(false);
    minute = Math.max(0, Math.min(1439, ((e.clientX - box.left) / box.width) * 1440));
    show();
  };
  chart.addEventListener('pointerdown', scrub);
  chart.addEventListener('pointermove', (e) => { if (e.buttons) scrub(e); });
  for (const id of ['buy', 'sell']) $(id).addEventListener('input', show);
  for (const button of document.querySelectorAll('#weather button')) {
    button.addEventListener('click', () => {
      for (const other of button.parentElement.children) other.setAttribute('aria-pressed', other === button);
      day = simulate(Number(button.dataset.w));
      drawChart();
      show();
    });
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe($('day'));
  document.addEventListener('language', () => { $('tag-inv').textContent = I18N.t('inverter'); show(); });

  drawChart();
  setPlaying(playing);
  I18N.start();
  requestAnimationFrame(frame);
})();
