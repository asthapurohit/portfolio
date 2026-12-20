/* Fleet Run: a tiny pixel game for the hero handheld.
   Drive a cement mixer, jump the cones, collect chat bubbles (trips).
   Space / Up / W / Enter, the A button, or a tap on the screen to jump. */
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
  try { hi = parseInt(localStorage.getItem('fleetrun-hi') || '0', 10) || 0; } catch (e) {}

  var mode = 'attract', paused = false;
  var t = 0, speed, dist, score, truck, things, spawnIn, last = 0, running = false, visible = true;
  var mountainsA = [], mountainsB = [];
  for (var i = 0; i < 64; i++) {
    mountainsA.push(14 + Math.round(10 * Math.abs(Math.sin(i * 0.9)) + 6 * Math.abs(Math.sin(i * 2.3))));
    mountainsB.push(8 + Math.round(8 * Math.abs(Math.sin(i * 1.7 + 1)) + 4 * Math.abs(Math.sin(i * 3.1))));
  }

  function reset() {
    speed = 90; dist = 0; score = 0; spawnIn = 1.2; things = [];
    truck = { x: 34, y: GROUND, vy: 0, onGround: true };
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
  function mixer(x, y) {
    var bob = truck.onGround && mode !== 'attract-still' ? (Math.floor(t * 12) % 2) : 0;
    y -= bob;
    rect(x, y - 8, 36, 3, '#1A1A1E');                      // chassis
    rect(x + 1, y - 20, 22, 11, '#D9DBD5');                // drum
    rect(x + 3, y - 22, 18, 2, '#D9DBD5'); rect(x + 3, y - 9, 18, 1, '#B9BBB5');
    var s = Math.floor(t * 10) % 6;                         // rotating stripes
    for (var k = 0; k < 4; k++) rect(x + 3 + ((k * 6 + s) % 20), y - 20, 2, 11, '#8A8C88');
    rect(x + 23, y - 15, 2, 7, '#3A3A40');                 // drum stand
    rect(x + 25, y - 19, 11, 11, '#FF5A00');               // cab
    rect(x + 27, y - 17, 7, 4, '#9DD3FF');                 // window
    rect(x + 34, y - 11, 2, 2, '#FFE14D');                 // headlight
    wheel(x + 5, y - 6); wheel(x + 15, y - 6); wheel(x + 28, y - 6);
  }
  function wheel(x, y) { rect(x, y, 6, 6, '#0E0E10'); rect(x + 2, y + 2, 2, 2, '#9A9C9F'); }
  function cone(o) {
    var x = o.x, y = GROUND;
    rect(x + 3, y - 12, 2, 2, '#FF5A00'); rect(x + 2, y - 10, 4, 2, '#FFFFFF');
    rect(x + 2, y - 8, 4, 2, '#FF5A00'); rect(x + 1, y - 6, 6, 2, '#FF5A00'); rect(x + 1, y - 4, 6, 2, '#FFFFFF');
    rect(x - 1, y - 2, 10, 2, '#1A1A1E');
  }
  function bubble(o) {
    var x = o.x, y = o.y + Math.round(Math.sin((t + o.x * 0.05) * 4));
    rect(x + 1, y, 12, 9, '#4CD964'); rect(x, y + 1, 14, 7, '#4CD964');
    rect(x + 2, y + 9, 3, 2, '#4CD964');
    rect(x + 3, y + 4, 2, 2, '#FFFFFF'); rect(x + 6, y + 4, 2, 2, '#FFFFFF'); rect(x + 9, y + 4, 2, 2, '#FFFFFF');
  }
  function hud() {
    text('TRIPS ' + String(score).padStart(2, '0'), 6, 6, 8, '#FFFFFF');
    text('HI ' + String(hi).padStart(2, '0'), W - 6, 6, 8, '#FFE14D', 'right');
  }
  function blink() { return still.matches || Math.floor(t * 2) % 2 === 0; }

  function draw() {
    sky();
    ridge(mountainsB, dist * 0.15, GROUND - 6, '#4A2A5C', 8);
    ridge(mountainsA, dist * 0.3, GROUND, '#2A1838', 6);
    road();
    things.forEach(function (o) { if (o.kind === 'cone') cone(o); else if (!o.got) bubble(o); });
    mixer(truck.x, truck.y);
    if (mode === 'play') { hud(); if (paused) { rect(0, 52, W, 30, 'rgba(20,10,30,0.7)'); text('PAUSED', W / 2, 62, 8, '#FFFFFF', 'center'); } }
    if (mode === 'attract' || mode === 'attract-still') {
      rect(0, 26, W, 44, 'rgba(20,10,30,0.55)');
      text('FLEET RUN', W / 2, 32, 16, '#FFE14D', 'center');
      if (blink()) text('PRESS A TO DRIVE', W / 2, 56, 8, '#FFFFFF', 'center');
    }
    if (mode === 'over') {
      rect(0, 24, W, 56, 'rgba(20,10,30,0.7)');
      text('CRASHED', W / 2, 30, 16, '#FF5A00', 'center');
      text('TRIPS ' + score + '   HI ' + hi, W / 2, 52, 8, '#FFFFFF', 'center');
      if (blink()) text('PRESS A', W / 2, 66, 8, '#FFE14D', 'center');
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

    // collisions (truck box: x+2..x+34, y-22..y-2)
    var tx0 = truck.x + 3, tx1 = truck.x + 34, ty0 = truck.y - 22, ty1 = truck.y - 2;
    for (var i = 0; i < things.length; i++) {
      var o = things[i];
      if (o.kind === 'cone') {
        if (demo && o.x - tx1 < 22 && o.x - tx1 > 6) jump();   // the demo driver jumps on its own
        if (o.x + 7 > tx0 && o.x + 1 < tx1 && GROUND - 10 < ty1) {
          if (demo) { o.x = -50; continue; }
          mode = 'over';
          if (score > hi) { hi = score; try { localStorage.setItem('fleetrun-hi', String(hi)); } catch (e) {} }
          return;
        }
      } else if (!o.got && o.x + 13 > tx0 && o.x < tx1 && o.y + 10 > ty0 && o.y < ty1) {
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
  root.querySelector('[data-b]').addEventListener('click', action);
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

  function boot() { draw(); sync(); }
  if (document.fonts && document.fonts.load) document.fonts.load('8px "Press Start 2P"').then(boot, boot); else boot();
})();
