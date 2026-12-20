/* Ship It: a tiny pixel game for the hero handheld.
   Run, jump the AI chips, collect lightbulbs (your own ideas).
   Hitting a chip ends the run: AI-assisted, not AI-dependent.
   Jump: the A button, Space / Up / W / Enter, or a tap on the screen.
   B pauses and resumes. Start also pauses. */
(function () {
  var root = document.querySelector('[data-game]');
  if (!root) return;
  var canvas = root.querySelector('canvas');
  var ctx = canvas.getContext('2d');
  var W = 240, H = 136, GROUND = 108;
  canvas.width = W; canvas.height = H;
  ctx.imageSmoothingEnabled = false;

  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var FONT = '"Press Start 2P", monospace';
  var hi = 0;
  try { hi = parseInt(localStorage.getItem('shipit-hi') || '0', 10) || 0; } catch (e) {}

  var mode = 'attract', paused = false;
  var t = 0, speed, dist, score, truck, things, spawnIn, last = 0, running = false, visible = true;
  var mountainsA = [], mountainsB = [];
  for (var i = 0; i < 64; i++) {
    mountainsA.push(14 + Math.round(10 * Math.abs(Math.sin(i * 0.9)) + 6 * Math.abs(Math.sin(i * 2.3))));
    mountainsB.push(8 + Math.round(8 * Math.abs(Math.sin(i * 1.7 + 1)) + 4 * Math.abs(Math.sin(i * 3.1))));
  }

  function reset() {
    speed = 90; dist = 0; score = 0; spawnIn = 1.2; things = [];
    truck = { x: 40, y: GROUND, vy: 0, onGround: true };
  }
  reset();

  function rect(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); }
  function text(s, x, y, size, c, align) {
    ctx.font = size + 'px ' + FONT; ctx.textAlign = align || 'left'; ctx.textBaseline = 'top';
    ctx.fillStyle = '#1B1028'; ctx.fillText(s, Math.round(x) + 1, Math.round(y) + 1);
    ctx.fillStyle = c; ctx.fillText(s, Math.round(x), Math.round(y));
  }

  /* ---------- drawing ---------- */
  var SKY = [['#2A1B3D', 18], ['#3E2150', 14], ['#5B2A5E', 12], ['#8A3666', 10], ['#B6466B', 8], ['#DD6563', 7], ['#F2895C', 6], ['#FFB36B', 20]];
  function sky() {
    var y = 0;
    SKY.forEach(function (b) { rect(0, y, W, b[1], b[0]); y += b[1]; });
    // sun with scanline gaps
    var cx = 172, cy = 72, r = 20;
    for (var yy = -r; yy <= 0; yy++) {
      if (yy > -8 && (yy % 3 === 0)) continue;
      var hw = Math.floor(Math.sqrt(r * r - yy * yy));
      rect(cx - hw, cy + yy, hw * 2, 1, yy < -12 ? '#FFE14D' : '#FFC24A');
    }
  }
  function ridge(heights, scroll, base, color, step) {
    ctx.fillStyle = color;
    var off = scroll % step, idx = Math.floor(scroll / step);
    for (var x = -off, k = 0; x < W + step; x += step, k++) {
      var h = heights[(idx + k) % heights.length];
      ctx.fillRect(Math.round(x), base - h, step, h);
    }
  }
  function road() {
    rect(0, GROUND, W, H - GROUND, '#2B2B30');
    rect(0, GROUND, W, 2, '#4A4A52');
    var off = (dist * 1.0) % 24;
    for (var x = -off; x < W; x += 24) rect(x, GROUND + 14, 12, 2, '#E8E6DF');
    var p = (dist * 0.6) % 60;
    for (var px = -p; px < W; px += 60) { rect(px, GROUND - 30, 2, 30, '#1E1428'); rect(px - 4, GROUND - 30, 10, 2, '#1E1428'); }
  }
  function runner(x, y) {
    var air = !truck.onGround, f = air ? 2 : Math.floor(t * 10) % 2;
    var SK = '#F2C9A0', HR = '#2A1B1B', TOP = '#FF5A00', PANT = '#22304F', SH = '#F2F2EE';
    rect(x + 4, y - 22, 7, 2, HR);                         // hair top
    rect(x + 3, y - 20, 2, 5, HR); rect(x + 1, y - 19, 2, 4, HR);   // ponytail
    rect(x + 5, y - 20, 6, 5, SK);                         // face
    rect(x + 9, y - 19, 1, 1, '#1A1A1E');                  // eye
    rect(x + 4, y - 15, 8, 7, TOP);                        // shirt
    rect(x + 11, y - 14, 3, 2, SK);                        // arm forward
    rect(x + 1, y - 13, 3, 2, SK);                         // arm back
    rect(x + 4, y - 8, 8, 2, PANT);                        // hips
    if (f === 0) { rect(x + 4, y - 6, 3, 4, PANT); rect(x + 9, y - 6, 3, 3, PANT); rect(x + 3, y - 2, 4, 2, SH); rect(x + 10, y - 3, 4, 2, SH); }
    else if (f === 1) { rect(x + 6, y - 6, 3, 4, PANT); rect(x + 6, y - 2, 4, 2, SH); }
    else { rect(x + 3, y - 6, 3, 3, PANT); rect(x + 10, y - 7, 3, 3, PANT); rect(x + 2, y - 3, 4, 2, SH); rect(x + 12, y - 5, 3, 2, SH); }
  }
  var GLYPH = { A: ['010', '101', '111', '101', '101'], I: ['111', '010', '010', '010', '111'] };
  function glyph(ch, x, y, c) {
    GLYPH[ch].forEach(function (row, r) { for (var k = 0; k < 3; k++) if (row[k] === '1') rect(x + k, y + r, 1, 1, c); });
  }
  function cone(o) {   // an "AI" chip
    var x = o.x, y = GROUND, glow = Math.floor(t * 4) % 2;
    for (var k = 0; k < 4; k++) { rect(x + 2 + k * 3, y - 14, 1, 2, '#9A9C9F'); rect(x + 2 + k * 3, y - 2, 1, 2, '#9A9C9F'); }
    rect(x, y - 12, 14, 10, '#2B59FF');
    rect(x, y - 12, 14, 1, '#7E9BFF'); rect(x, y - 3, 14, 1, '#1A3BB8');
    glyph('A', x + 3, y - 10, '#FFFFFF'); glyph('I', x + 8, y - 10, '#FFFFFF');
    if (glow) rect(x + 12, y - 11, 1, 1, '#9BE15D');
  }
  function bubble(o) { // a lightbulb idea
    var x = o.x, y = o.y + Math.round(Math.sin((t + o.x * 0.05) * 4));
    rect(x + 2, y, 6, 1, '#FFE14D'); rect(x + 1, y + 1, 8, 6, '#FFE14D'); rect(x + 2, y + 7, 6, 1, '#FFE14D');
    rect(x + 3, y + 2, 2, 2, '#FFFFFF');
    rect(x + 3, y + 8, 4, 1, '#B9BBBE'); rect(x + 3, y + 9, 4, 1, '#8A8C88'); rect(x + 4, y + 10, 2, 1, '#6B6E74');
  }
  function hud() {
    text('IDEAS ' + String(score).padStart(2, '0'), 6, 6, 8, '#FFFFFF');
    text('HI ' + String(hi).padStart(2, '0'), W - 6, 6, 8, '#FFE14D', 'right');
  }
  function blink() { return still.matches || Math.floor(t * 2) % 2 === 0; }

  function draw() {
    sky();
    ridge(mountainsB, dist * 0.15, GROUND - 6, '#4A2A5C', 8);
    ridge(mountainsA, dist * 0.3, GROUND, '#2A1838', 6);
    road();
    things.forEach(function (o) { if (o.kind === 'cone') cone(o); else if (!o.got) bubble(o); });
    runner(truck.x, truck.y);
    if (mode === 'play') { hud(); if (paused) { rect(0, 52, W, 30, 'rgba(20,10,30,0.7)'); text('PAUSED', W / 2, 62, 8, '#FFFFFF', 'center'); } }
    if (mode === 'attract' || mode === 'attract-still') {
      rect(0, 26, W, 44, 'rgba(20,10,30,0.55)');
      text('SHIP IT', W / 2, 32, 16, '#FFE14D', 'center');
      if (blink()) text('PRESS A TO START', W / 2, 56, 8, '#FFFFFF', 'center');
    }
    if (mode === 'over') {
      rect(0, 16, W, 76, 'rgba(20,10,30,0.78)');
      text('AI-ASSISTED,', W / 2, 22, 12, '#FFE14D', 'center');
      text('NOT AI-DEPENDENT.', W / 2, 40, 8, '#FFFFFF', 'center');
      text('IDEAS ' + score + '   HI ' + hi, W / 2, 58, 8, '#9DB2FF', 'center');
      if (blink()) text('PRESS A TO GO AGAIN', W / 2, 74, 8, '#FFE14D', 'center');
    }
  }

  /* ---------- simulation ---------- */
  function jump() { if (truck.onGround) { truck.vy = -270; truck.onGround = false; } }
  function step(dt) {
    t += dt;
    if (mode === 'over' || paused) return;
    var demo = mode !== 'play';
    if (!demo) speed = Math.min(210, speed + dt * 3);
    dist += speed * dt;

    truck.vy += 820 * dt; truck.y += truck.vy * dt;
    if (truck.y >= GROUND) { truck.y = GROUND; truck.vy = 0; truck.onGround = true; }

    spawnIn -= dt;
    if (spawnIn <= 0) {
      if (Math.random() < 0.62) things.push({ kind: 'cone', x: W + 4 });
      else things.push({ kind: 'bubble', x: W + 4, y: GROUND - 38 - Math.round(Math.random() * 14) });
      spawnIn = (0.8 + Math.random() * 0.9) * (100 / speed) + 0.35;
    }
    things.forEach(function (o) { o.x -= speed * dt; });
    things = things.filter(function (o) { return o.x > -20; });

    // collisions (runner box: x+3..x+12, y-21..y-1)
    var tx0 = truck.x + 3, tx1 = truck.x + 12, ty0 = truck.y - 21, ty1 = truck.y - 1;
    for (var i = 0; i < things.length; i++) {
      var o = things[i];
      if (o.kind === 'cone') {
        if (demo && o.x - tx1 < 20 && o.x - tx1 > 4) jump();   // the demo driver jumps on its own
        if (o.x + 13 > tx0 && o.x + 1 < tx1 && GROUND - 12 < ty1) {
          if (demo) { o.x = -50; continue; }
          mode = 'over';
          if (score > hi) { hi = score; try { localStorage.setItem('shipit-hi', String(hi)); } catch (e) {} }
          return;
        }
      } else if (!o.got && o.x + 9 > tx0 && o.x < tx1 && o.y + 11 > ty0 && o.y < ty1) {
        o.got = true; if (!demo) score += 1;
      }
    }
  }

  /* ---------- loop ---------- */
  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    step(dt); draw();
    requestAnimationFrame(frame);
  }
  function shouldRun() {
    if (!visible || document.hidden) return false;
    if (mode === 'play') return !paused;
    return !still.matches;   // with reduced motion, the title screen stays still until someone plays
  }
  function sync() {
    var want = shouldRun();
    if (want && !running) { running = true; last = 0; requestAnimationFrame(frame); }
    if (!want) { running = false; if (still.matches && mode === 'attract') { mode = 'attract-still'; } draw(); if (mode === 'attract-still') mode = 'attract'; }
  }

  /* ---------- input ---------- */
  function action() {
    if (mode === 'play') { if (paused) { paused = false; sync(); } else jump(); return; }
    reset(); mode = 'play'; paused = false; sync(); jump();
  }
  function togglePause() { if (mode !== 'play') { action(); return; } paused = !paused; sync(); }

  canvas.addEventListener('pointerdown', function (e) { e.preventDefault(); canvas.focus({ preventScroll: true }); action(); });
  root.querySelector('[data-a]').addEventListener('click', action);
  root.querySelector('[data-b]').addEventListener('click', function () { if (mode === 'play') togglePause(); });
  root.querySelector('[data-start]').addEventListener('click', togglePause);
  root.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return; // buttons handle their own keys
    if ([' ', 'ArrowUp', 'w', 'W', 'Enter'].indexOf(e.key) !== -1) { e.preventDefault(); action(); }
    else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { if (mode === 'play') { e.preventDefault(); togglePause(); } }
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (!visible && mode === 'play' && !paused) paused = true; sync(); }, { threshold: 0.2 }).observe(root);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden && mode === 'play') paused = true; sync(); });
  if (still.addEventListener) still.addEventListener('change', sync);

  root.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var r = root.getBoundingClientRect();
    root.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    root.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  });

  function boot() { draw(); sync(); }
  if (document.fonts && document.fonts.load) document.fonts.load('8px "Press Start 2P"').then(boot, boot); else boot();
})();
