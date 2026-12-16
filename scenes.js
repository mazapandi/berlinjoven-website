/* ═══════════════════════════════════════════════════════════════════════════
   berlines.es · Pastel Scroll-Choreographed Pixel-Art Berlin Cross-Section
   - Level 1: Pastel dawn skyline + Carlos kayaking left -> right into pink pipe
   - Chute:   Animated bulge sliding along pastel pink pipe tracking scroll
   - Level 2: Carlos pops out on skateboard with beer -> Kreuzberg & Wall -> pipe
   - Level 3: Complete silence (zero pixel art, zero pipe)
   - Level 4: Misty pastel-teal catacombs with warm lanterns + kayaking Carlos
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  function springPop(t) {
    if (REDUCED || t >= 1.15) return 1;
    if (t <= 0) return 0;
    return 1 - Math.exp(-6.2 * t) * Math.cos(9.5 * t);
  }

  function px(c, x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function ditherBand(c, W, y, h, colA, colB) {
    px(c, 0, y, W, h, colA);
    c.fillStyle = colB;
    for (var yy = y; yy < y + h; yy++) {
      var density = (yy - y) / h;
      for (var xx = 0; xx < W; xx += 2) {
        if (((xx + yy) & 1) === 0 && density > 0.25) c.fillRect(xx, yy, 1, 1);
        if (((xx + yy * 2) & 3) === 0 && density > 0.6) c.fillRect(xx + 1, yy, 1, 1);
      }
    }
  }

  function drawCloud(c, x, y, scale, topCol, bodyCol, shadowCol) {
    var s = scale || 1;
    px(c, x + 4 * s, y, 16 * s, 3 * s, topCol);
    px(c, x + 12 * s, y - 3 * s, 12 * s, 4 * s, topCol);
    px(c, x, y + 3 * s, 30 * s, 4 * s, bodyCol);
    px(c, x + 2 * s, y + 6 * s, 26 * s, 2 * s, shadowCol);
  }

  /* Pixel Carlos: long dark wavy hair + beard */
  function drawCarlosHead(c, x, y, facingRight) {
    var hair = '#3A3244';
    var hairHi = '#564B64';
    var skin = '#EAC0A4';
    var beard = '#4A3D49';
    if (facingRight) {
      px(c, x - 3, y + 1, 4, 8, hair);
      px(c, x - 4, y + 4, 3, 6, hair);
      px(c, x - 2, y + 2, 1, 4, hairHi);
    } else {
      px(c, x + 5, y + 1, 4, 8, hair);
      px(c, x + 6, y + 4, 3, 6, hair);
    }
    px(c, x, y - 1, 6, 2, hair);
    px(c, x + 1, y - 1, 3, 1, hairHi);
    px(c, x + 1, y + 1, 5, 5, skin);
    px(c, facingRight ? x + 4 : x + 2, y + 2, 1, 1, '#2B2433');
    px(c, x + 1, y + 4, 5, 2, beard);
    px(c, x + 2, y + 6, 3, 1, beard);
  }

  /* Pixel Carlos kayaking (optional warm bow lantern for catacombs) */
  function drawKayakCarlos(c, kx, ky, tick, speedBoost, withLantern) {
    var bob = REDUCED ? 0 : Math.round(Math.sin(tick * 3.2) * 1.1);
    var y = ky + bob;
    px(c, kx - 10, y + 6, 8, 1, withLantern ? '#6AA6B5' : '#C6E2E8');
    px(c, kx - 5, y + 7, 36, 1, withLantern ? '#518796' : '#B1D3DC');
    // Pastel coral-slate kayak hull
    px(c, kx - 3, y + 2, 32, 3, '#4B485A');
    px(c, kx, y + 5, 26, 2, '#353344');
    px(c, kx - 1, y + 3, 28, 1, '#F7B98A');
    if (withLantern) {
      px(c, kx + 25, y - 1, 3, 3, '#FFE9B8');
      px(c, kx + 26, y, 1, 1, '#FFFFFF');
      px(c, kx + 22, y - 3, 9, 7, 'rgba(251,198,135,0.32)');
      px(c, kx + 20, y + 8, 14, 1, '#F7C286');
    }
    // Pastel jacket
    px(c, kx + 9, y - 4, 7, 6, '#E59B8C');
    px(c, kx + 11, y - 4, 3, 6, '#F4B9AC');
    drawCarlosHead(c, kx + 9, y - 10, true);
    var phase = tick * (4.2 + speedBoost * 6);
    var pad = REDUCED ? 0 : Math.round(Math.sin(phase) * 2.2);
    px(c, kx + 5, y - 2 + pad, 16, 1, '#FFF6EE');
    px(c, kx + 3, y - 1 + pad, 4, 3, '#464154');
    px(c, kx + 19, y - 3 - pad, 4, 3, '#464154');
  }

  /* Pastel RAL 3015 Pink Berlin Groundwater Pipe + traveling bulge */
  function drawPipeH(c, x, y, w, h) {
    var base = '#EE9BB9', hi = '#FFD9E8', sh = '#C46D8D', edge = '#6F4A60';
    px(c, x, y - 1, w, 1, edge);
    px(c, x, y, w, h, base);
    px(c, x, y + 1, w, 2, hi);
    px(c, x, y + h - 2, w, 2, sh);
    px(c, x, y + h, w, 1, edge);
    for (var fx = x + 10; fx < x + w - 6; fx += 22) {
      px(c, fx, y - 2, 3, h + 4, edge);
      px(c, fx + 1, y - 1, 1, h + 2, hi);
    }
  }

  function drawPipeV(c, x, y, w, h) {
    var base = '#EE9BB9', hi = '#FFD9E8', sh = '#C46D8D', edge = '#6F4A60';
    px(c, x - 1, y, 1, h, edge);
    px(c, x, y, w, h, base);
    px(c, x + 1, y, 2, h, hi);
    px(c, x + w - 2, y, 2, h, sh);
    px(c, x + w, y, 1, h, edge);
    for (var fy = y + 8; fy < y + h - 4; fy += 18) {
      px(c, x - 2, fy, w + 4, 3, edge);
      px(c, x - 1, fy + 1, w + 2, 1, hi);
    }
  }

  function drawBulgeH(c, cx, pipeY, pipeH) {
    var bx = Math.round(cx - 10);
    px(c, bx + 2, pipeY - 4, 16, pipeH + 8, '#6F4A60');
    px(c, bx, pipeY - 2, 20, pipeH + 4, '#6F4A60');
    px(c, bx + 3, pipeY - 3, 14, pipeH + 6, '#F4A9C4');
    px(c, bx + 1, pipeY - 1, 18, pipeH + 2, '#F4A9C4');
    px(c, bx + 4, pipeY - 2, 12, 3, '#FFE6F1');
    px(c, bx + 3, pipeY + pipeH + 1, 14, 2, '#C46D8D');
  }

  function drawBulgeV(c, pipeX, pipeW, cy) {
    var by = Math.round(cy - 9);
    px(c, pipeX - 4, by + 2, pipeW + 8, 14, '#6F4A60');
    px(c, pipeX - 2, by, pipeW + 4, 18, '#6F4A60');
    px(c, pipeX - 3, by + 3, pipeW + 6, 12, '#F4A9C4');
    px(c, pipeX - 1, by + 1, pipeW + 2, 16, '#F4A9C4');
    px(c, pipeX - 2, by + 4, 3, 10, '#FFE6F1');
    px(c, pipeX + pipeW + 1, by + 3, 2, 12, '#C46D8D');
  }

  /* ─────────────────────────────────────────────────────────────────────────
     SCENE 1: PASTEL DAWN SKYLINE + SCROLL-DRIVEN KAYAK INTO PINK PIPE
     ───────────────────────────────────────────────────────────────────────── */
  function createSurfaceScene(canvas) {
    var W = 360, H = 132;
    canvas.width = W;
    canvas.height = H;
    var c = canvas.getContext('2d');
    c.imageSmoothingEnabled = false;

    var stars = [
      [22, 11], [58, 7], [95, 16], [141, 9], [188, 13], [244, 8], [298, 14], [336, 9],
      [42, 24], [118, 22], [212, 20], [276, 25], [322, 21]
    ];
    var farTowers = [
      { x: 14, w: 22, h: 42, d: 0.04 },
      { x: 40, w: 18, h: 52, d: 0.10 },
      { x: 108, w: 26, h: 46, d: 0.08 },
      { x: 162, w: 20, h: 38, d: 0.14 },
      { x: 242, w: 24, h: 50, d: 0.12 },
      { x: 318, w: 24, h: 44, d: 0.18 }
    ];

    return function draw(elapsed, tick, scrollP, speed) {
      // Soft cotton-candy pastel sky: powder lavender -> blush pink -> peach cream
      ditherBand(c, W, 0, 22, '#CEC7E6', '#E5C6DC');
      ditherBand(c, W, 22, 24, '#E5C6DC', '#F5D2D3');
      ditherBand(c, W, 46, 24, '#F5D2D3', '#FCE3D2');
      px(c, 0, 70, W, 26, '#FEF0E4');

      for (var s = 0; s < stars.length; s++) {
        px(c, stars[s][0], stars[s][1], 1, 1, Math.sin(tick * 2.2 + s * 1.7) > 0.2 ? '#FFFFFF' : '#E8DCF5');
      }

      var drift = REDUCED ? 0 : (tick * 2.2) % (W + 60);
      drawCloud(c, ((40 + drift) % (W + 50)) - 40, 14, 1.3, '#FFFFFF', '#FCECE8', '#E6CCD6');
      drawCloud(c, ((210 + drift * 0.7) % (W + 50)) - 40, 24, 1.0, '#FFFFFF', '#FDEEE9', '#E9CFD8');
      drawCloud(c, ((300 + drift * 0.5) % (W + 50)) - 40, 10, 0.9, '#FFFFFF', '#FBE9E8', '#E2C6D4');

      var groundY = 92;

      // Soft hazy pastel towers
      for (var i = 0; i < farTowers.length; i++) {
        var ft = farTowers[i];
        var p = springPop(elapsed - ft.d);
        var dy = Math.round((1 - p) * (ft.h + 14));
        var ty = groundY - ft.h + dy;
        px(c, ft.x, ty, ft.w, ft.h, '#C2CCD8');
        px(c, ft.x, ty, 2, ft.h, '#F2DFDB');
        for (var wy = ty + 4; wy < groundY - 4; wy += 5) {
          for (var wx = ft.x + 4; wx < ft.x + ft.w - 3; wx += 4) {
            px(c, wx, wy, 2, 2, ((wx + wy) % 7 === 0) ? '#FFF3D6' : '#A9B6C6');
          }
        }
      }

      // Fernsehturm
      (function () {
        var p = springPop(elapsed - 0.16);
        var dy = Math.round((1 - p) * 86);
        var cx = 202, base = groundY + dy;
        px(c, cx, base - 84, 1, 22, '#9A94AB');
        px(c, cx - 1, base - 72, 3, 2, '#BFB6C9');
        px(c, cx, base - 85, 1, 2, (REDUCED || Math.sin(tick * 3.8) > 0) ? '#F5858A' : '#CC828E');
        px(c, cx - 2, base - 52, 5, 52, '#ACA4B8');
        px(c, cx - 2, base - 52, 2, 52, '#DCD0DA');
        px(c, cx - 4, base - 16, 9, 16, '#968EA4');
        px(c, cx - 5, base - 63, 11, 11, '#BDB4C8');
        px(c, cx - 6, base - 61, 13, 7, '#BDB4C8');
        px(c, cx - 5, base - 62, 5, 5, '#F8DDD2');
        px(c, cx - 6, base - 58, 13, 2, '#6A657A');
        px(c, cx - 4, base - 58, 2, 1, '#FFF0C4');
        px(c, cx + 1, base - 58, 2, 1, '#FFF0C4');
      })();

      // Pastel sage Tiergarten foliage
      (function () {
        var p = springPop(elapsed - 0.08);
        var dy = Math.round((1 - p) * 34);
        var trees = [
          { x: 10, r: 11, c1: '#9AB8A0', c2: '#7C9C89', hi: '#C6D9B8' },
          { x: 26, r: 14, c1: '#8CAB96', c2: '#6F8F80', hi: '#B7CEAF' },
          { x: 46, r: 10, c1: '#A5C1A6', c2: '#84A390', hi: '#D1E0C2' },
          { x: 64, r: 12, c1: '#92B09A', c2: '#759484', hi: '#BFD4B4' }
        ];
        for (var t = 0; t < trees.length; t++) {
          var tr = trees[t], ty = groundY - tr.r + dy;
          px(c, tr.x - 1, groundY - 8 + dy, 3, 10, '#8A7374');
          px(c, tr.x - tr.r, ty - 2, tr.r * 2, tr.r + 2, tr.c2);
          px(c, tr.x - tr.r + 2, ty - 5, tr.r * 2 - 4, tr.r, tr.c1);
          px(c, tr.x - tr.r + 3, ty - 5, tr.r - 2, 3, tr.hi);
        }
      })();

      // Soft sandstone Brandenburger Tor
      (function () {
        var p = springPop(elapsed - 0.22);
        var dy = Math.round((1 - p) * 44);
        var bx = 88, by = groundY - 30 + dy;
        px(c, bx + 16, by - 8, 12, 4, '#8A7F90');
        px(c, bx + 18, by - 11, 2, 3, '#8A7F90');
        px(c, bx + 22, by - 12, 3, 4, '#8A7F90');
        px(c, bx + 26, by - 10, 2, 2, '#8A7F90');
        px(c, bx + 10, by - 4, 24, 5, '#E4C3B2');
        px(c, bx, by + 1, 44, 6, '#EDD0BF');
        px(c, bx, by + 5, 44, 2, '#BA978F');
        for (var col = 0; col < 6; col++) {
          var cx = bx + 3 + col * 7;
          px(c, cx, by + 7, 4, 23, '#E5C6B5');
          px(c, cx, by + 7, 1, 23, '#FAE6D8');
          px(c, cx + 3, by + 7, 1, 23, '#B5938C');
        }
        px(c, bx + 14, by + 22, 16, 8, '#FCE8D8');
      })();

      // Pastel terracotta Oberbaumbrücke + butter-yellow U1 train
      (function () {
        var p = springPop(elapsed - 0.28);
        var dy = Math.round((1 - p) * 56);
        var ox = 236, by = groundY + dy;
        var brick = '#D99488', brickHi = '#F0B6AA', brickSh = '#B06E6A', roof = '#7C919A';
        px(c, ox, by - 16, 94, 16, brick);
        px(c, ox, by - 16, 94, 2, brickHi);
        for (var a = 0; a < 3; a++) {
          var ax = ox + 12 + a * 26;
          px(c, ax, by - 9, 14, 9, '#7CA8B4');
          px(c, ax + 2, by - 11, 10, 2, '#7CA8B4');
        }
        var trainX = REDUCED ? ox + 36 : ox + ((tick * 16) % 90) - 20;
        if (trainX > ox - 18 && trainX < ox + 86) {
          var tx = Math.max(ox + 2, trainX), tw = Math.min(22, ox + 90 - tx);
          if (tw > 4) {
            px(c, tx, by - 21, tw, 5, '#F8DC78');
            px(c, tx, by - 21, tw, 1, '#FFF2B8');
            for (var wx = tx + 2; wx < tx + tw - 2; wx += 4) px(c, wx, by - 19, 2, 2, '#696E7E');
          }
        }
        [ox + 20, ox + 62].forEach(function (tx2) {
          px(c, tx2, by - 40, 12, 40, brick);
          px(c, tx2, by - 40, 3, 40, brickHi);
          px(c, tx2 + 9, by - 40, 3, 40, brickSh);
          px(c, tx2 - 1, by - 43, 14, 3, roof);
          px(c, tx2 + 1, by - 47, 10, 4, roof);
          px(c, tx2 + 3, by - 51, 6, 4, roof);
          px(c, tx2 + 5, by - 55, 2, 4, roof);
          px(c, tx2 + 4, by - 34, 3, 5, '#FFF0C8');
          px(c, tx2 + 4, by - 25, 3, 4, '#7E646C');
        });
      })();

      // Canal bank & luminous pastel Spree river
      px(c, 0, groundY - 2, W, 4, '#8A8394');
      px(c, 0, groundY - 2, W, 1, '#CFC4CA');
      px(c, 0, groundY + 2, W, H - groundY - 2, '#7CA8B4');
      px(c, 0, groundY + 2, W, 3, '#6893A0');
      for (var ry = groundY + 6; ry < H - 2; ry += 3) {
        var shift = REDUCED ? 0 : Math.round(Math.sin(tick * 2 + ry) * 3);
        px(c, 16 + shift, ry, 28, 1, '#A4CAD4');
        px(c, 92 - shift, ry, 42, 1, '#F5C9C8');
        px(c, 186 + shift, ry, 34, 1, '#FCE0CE');
        px(c, 250 - shift, ry, 46, 1, '#A8CDD6');
      }

      // White swans
      var swanBob = REDUCED ? 0 : Math.round(Math.sin(tick * 2.5));
      px(c, 34, groundY + 9 + swanBob, 6, 3, '#FFFFFF');
      px(c, 39, groundY + 6 + swanBob, 2, 4, '#FFFFFF');
      px(c, 41, groundY + 6 + swanBob, 1, 1, '#F29F74');
      px(c, 48, groundY + 13 - swanBob, 5, 2, '#FFF9F4');
      px(c, 52, groundY + 11 - swanBob, 2, 3, '#FFF9F4');

      // SCROLL-DRIVEN KAYAK -> dives into pink pipe
      var pipeMouthX = 286;
      var pipeY = groundY + 11;
      var travelP = clamp(scrollP / 0.86, 0, 1);
      var kayakX = Math.round(24 + travelP * (pipeMouthX - 18));

      if (scrollP < 0.90) {
        c.save();
        c.beginPath();
        c.rect(0, 0, pipeMouthX + 3, H);
        c.clip();
        drawKayakCarlos(c, kayakX, groundY + 13, tick, speed, false);
        c.restore();
      }

      px(c, pipeMouthX + 8, pipeY + 10, 2, 24, '#6A7B86');
      px(c, pipeMouthX + 34, pipeY + 10, 2, 24, '#6A7B86');
      px(c, pipeMouthX - 2, pipeY - 2, 5, 14, '#6F4A60');
      px(c, pipeMouthX - 1, pipeY, 3, 10, '#8A4868');
      drawPipeH(c, pipeMouthX + 2, pipeY, 42, 10);
      drawPipeV(c, 322, pipeY + 2, 10, H - pipeY + 4);
      px(c, 322, pipeY, 10, 10, '#EE9BB9');
      px(c, 323, pipeY + 1, 6, 2, '#FFD9E8');

      if (scrollP > 0.78) {
        var bp = clamp((scrollP - 0.78) / 0.22, 0, 1);
        if (bp < 0.6) {
          drawBulgeH(c, pipeMouthX + 8 + (bp / 0.6) * 28, pipeY, 10);
        } else {
          drawBulgeV(c, 322, 10, pipeY + 4 + ((bp - 0.6) / 0.4) * (H - pipeY));
        }
      }
    };
  }

  /* ─────────────────────────────────────────────────────────────────────────
     SCENE 2: PASTEL PINK PIPE CUTAWAY CHUTE
     ───────────────────────────────────────────────────────────────────────── */
  function createPipeChuteScene(canvas) {
    var W = 360, H = 52;
    canvas.width = W;
    canvas.height = H;
    var c = canvas.getContext('2d');
    c.imageSmoothingEnabled = false;

    return function draw(elapsed, tick, scrollP) {
      px(c, 0, 0, W, 10, '#F8F7F4');
      px(c, 0, 10, W, 2, '#D7CEDB');
      px(c, 0, 12, W, 15, '#9F95AC');
      for (var bx = 6; bx < W; bx += 20) {
        px(c, bx, 15, 12, 2, '#8B8198');
        px(c, bx + 8, 21, 10, 2, '#8B8198');
      }
      px(c, 0, 27, W, H - 27, '#58526C');
      px(c, 0, 27, W, 2, '#78708C');

      drawPipeV(c, 322, 0, 10, 25);
      drawPipeH(c, 38, 17, 294, 10);
      drawPipeV(c, 38, 20, 10, H - 20);
      px(c, 322, 17, 10, 10, '#EE9BB9');
      px(c, 323, 18, 5, 2, '#FFD9E8');
      px(c, 38, 17, 10, 10, '#EE9BB9');
      px(c, 39, 18, 6, 2, '#FFD9E8');

      // Traveling bulge showing Carlos inside the tube from top-right -> left -> down!
      // Only visible while actively traversing the chute (0.01 .. 0.99) so there is never a duplicate Carlos!
      var p = REDUCED ? 0.5 : clamp(scrollP, 0, 1);
      if (p > 0.01 && p < 0.99) {
        if (p < 0.14) {
          drawBulgeV(c, 322, 10, (p / 0.14) * 20);
        } else if (p < 0.86) {
          var hp = (p - 0.14) / 0.72;
          drawBulgeH(c, 324 - hp * 282, 17, 10);
        } else {
          var vp = (p - 0.86) / 0.14;
          drawBulgeV(c, 38, 10, 20 + vp * (H - 18));
        }
      }
    };
  }

  /* ─────────────────────────────────────────────────────────────────────────
     SCENE 3: PASTEL TWILIGHT KREUZBERG + SKATER CARLOS WITH BEER + WALL
     ───────────────────────────────────────────────────────────────────────── */
  function createKreuzbergScene(canvas) {
    var W = 360, H = 122;
    canvas.width = W;
    canvas.height = H;
    var c = canvas.getContext('2d');
    c.imageSmoothingEnabled = false;

    var stars = [[18, 9], [64, 12], [116, 7], [174, 14], [228, 8], [286, 11], [340, 7]];

    return function draw(elapsed, tick, scrollP) {
      ditherBand(c, W, 0, 26, '#58526C', '#716786');
      ditherBand(c, W, 26, 30, '#716786', '#8E7F9F');
      px(c, 0, 56, W, H - 56, '#7E728E');

      for (var s = 0; s < stars.length; s++) {
        px(c, stars[s][0], stars[s][1], 1, 1, (Math.sin(tick * 2 + s) > 0) ? '#FFF4E6' : '#C5B8D4');
      }

      var streetY = 100;

      // Pastel Kreuzberg Altbau & Glowing Späti
      (function () {
        var p = springPop(elapsed - 0.06);
        var dy = Math.round((1 - p) * 62);
        var by = streetY + dy;

        px(c, 52, by - 70, 64, 70, '#9E8798');
        px(c, 50, by - 73, 68, 4, '#6A5B6E');
        for (var r = 0; r < 2; r++) {
          for (var col = 0; col < 4; col++) {
            var wx = 58 + col * 14, wy = by - 62 + r * 18;
            var lit = (r === 0 && col !== 2) || (r === 1 && col !== 1);
            px(c, wx, wy, 8, 11, '#584B5D');
            px(c, wx + 1, wy + 1, 6, 9, lit ? '#FAD29A' : '#736A82');
            if (lit) px(c, wx + 1, wy + 1, 6, 3, '#FFF3D4');
          }
        }
        // SPÄTI storefront
        px(c, 56, by - 24, 56, 24, '#5E5164');
        px(c, 58, by - 22, 52, 5, '#E49085');
        for (var st = 58; st < 110; st += 6) px(c, st, by - 22, 3, 5, '#FFF2E6');
        px(c, 60, by - 15, 28, 13, '#FBD7A0');
        px(c, 62, by - 13, 24, 4, '#FFF7DF');
        px(c, 78, by - 13, 3, 6, (REDUCED || Math.sin(tick * 5) > -0.6) ? '#9EE09B' : '#77A87D');
        px(c, 94, by - 16, 12, 16, '#F4BE80');
        px(c, 96, by - 14, 8, 10, '#FFF1C8');

        // Mural building
        var p2 = springPop(elapsed - 0.14);
        var dy2 = Math.round((1 - p2) * 58);
        var by2 = streetY + dy2;
        px(c, 120, by2 - 58, 70, 58, '#878098');
        px(c, 118, by2 - 61, 74, 3, '#635D74');
        for (var u = 0; u < 4; u++) {
          px(c, 126 + u * 15, by2 - 50, 8, 10, (u === 1 || u === 3) ? '#F7CA96' : '#6A657C');
        }
        px(c, 124, by2 - 32, 62, 30, '#6B657C');
        px(c, 128, by2 - 28, 14, 18, '#F0A493');
        px(c, 132, by2 - 24, 6, 6, '#FFF2E6');
        px(c, 146, by2 - 26, 18, 12, '#F09BBF');
        px(c, 150, by2 - 22, 10, 5, '#FFE0EE');
        px(c, 168, by2 - 28, 14, 20, '#99C99C');
        px(c, 172, by2 - 20, 8, 6, '#F8E09B');
      })();

      // Berlin Wall + Watchtower (soft dove greys)
      (function () {
        var p = springPop(elapsed - 0.22);
        var dy = Math.round((1 - p) * 52);
        var by = streetY + dy;
        var wx = 270;
        px(c, wx + 4, by - 56, 10, 56, '#7E848E');
        px(c, wx, by - 66, 18, 12, '#8F96A0');
        px(c, wx - 2, by - 68, 22, 3, '#6B717A');
        px(c, wx + 2, by - 63, 14, 5, '#525862');
        px(c, wx + 5, by - 62, 3, 2, '#E8EFF0');

        px(c, 198, by - 32, 116, 32, '#B6BCBA');
        px(c, 198, by - 34, 116, 3, '#D2D7D5');
        px(c, 198, by - 31, 116, 1, '#8D9391');
        for (var sx = 218; sx < 314; sx += 22) px(c, sx, by - 31, 1, 31, '#8D9391');
        px(c, 202, by - 22, 12, 8, '#E89D8B');
        px(c, 222, by - 20, 14, 6, '#9AC49C');
        px(c, 242, by - 24, 10, 10, '#F0C486');
      })();

      // Soft twilight sidewalk
      px(c, 0, streetY, W, H - streetY, '#4F4A62');
      px(c, 0, streetY, W, 2, '#78718C');
      px(c, 58, streetY + 2, 50, 4, '#8A746E');

      // LEFT PINK PIPE EXIT
      drawPipeV(c, 38, 0, 10, streetY - 22);
      drawPipeH(c, 38, streetY - 22, 16, 10);
      px(c, 38, streetY - 22, 10, 10, '#EE9BB9');
      px(c, 39, streetY - 21, 5, 2, '#FFD9E8');
      px(c, 53, streetY - 24, 4, 14, '#6F4A60');
      px(c, 54, streetY - 22, 2, 10, '#8A4868');

      // Left pipe arrival bulge ONLY after chute above has handed off (scrollP 0.01 -> 0.16)
      if (scrollP > 0.01 && scrollP < 0.16) {
        drawBulgeV(c, 38, 10, ((scrollP - 0.01) / 0.15) * (streetY - 22));
      }

      // SKATER CARLOS WITH BEER: emerges right as the bulge exits the left pipe mouth (0.14 -> 0.88)
      var rightMouthX = 320;
      if (scrollP >= 0.14 && scrollP < 0.90) {
        var sp = clamp((scrollP - 0.14) / 0.74, 0, 1);
        var cx = Math.round(46 + sp * (rightMouthX - 42));
        var cy = streetY - 2;
        c.save();
        c.beginPath();
        c.rect(52, 0, rightMouthX - 49, H);
        c.clip();
        px(c, cx - 3, cy - 2, 16, 2, '#E89E8A');
        px(c, cx - 1, cy, 2, 2, '#FFF5EC');
        px(c, cx + 9, cy, 2, 2, '#FFF5EC');
        px(c, cx + 1, cy - 8, 2, 6, '#48566E');
        px(c, cx + 6, cy - 8, 2, 6, '#48566E');
        px(c, cx + 1, cy - 15, 7, 7, '#7FA2A8');
        px(c, cx + 3, cy - 15, 3, 7, '#A0C0C6');
        px(c, cx + 8, cy - 13, 3, 2, '#EAC0A4');
        px(c, cx + 10, cy - 17, 2, 5, '#B37B4C');
        px(c, cx + 10, cy - 15, 2, 2, '#FFF6EE');
        drawCarlosHead(c, cx + 1, cy - 21, true);
        c.restore();
      }

      // RIGHT PINK PIPE RE-ENTRY
      px(c, rightMouthX - 2, streetY - 22, 5, 14, '#6F4A60');
      px(c, rightMouthX - 1, streetY - 20, 3, 10, '#8A4868');
      drawPipeH(c, rightMouthX + 2, streetY - 20, 26, 10);
      drawPipeV(c, rightMouthX + 18, streetY - 18, 10, H - (streetY - 20));
      px(c, rightMouthX + 18, streetY - 20, 10, 10, '#EE9BB9');
      px(c, rightMouthX + 19, streetY - 19, 6, 2, '#FFD9E8');

      if (scrollP > 0.84) {
        var ep = clamp((scrollP - 0.84) / 0.16, 0, 1);
        drawBulgeV(c, rightMouthX + 18, 10, streetY - 16 + ep * 38);
      }
    };
  }

  /* ─────────────────────────────────────────────────────────────────────────
     SCENE 4: MISTY PASTEL-TEAL BERLIN CATACOMBS + WARM LANTERNS + KAYAK
     ───────────────────────────────────────────────────────────────────────── */
  function createCatacombsScene(canvas) {
    var W = 360, H = 122;
    canvas.width = W;
    canvas.height = H;
    var c = canvas.getContext('2d');
    c.imageSmoothingEnabled = false;

    return function draw(elapsed, tick, scrollP, speed) {
      px(c, 0, 0, W, H, '#2C3F4A');
      ditherBand(c, W, 0, 30, '#2C3F4A', '#3B525E');

      var waterY = 86;
      var p = springPop(elapsed - 0.05);
      var dy = Math.round((1 - p) * 26);

      // Soft misty blue-slate brickwork
      px(c, 0, 14 + dy, W, waterY - 14, '#445C69');
      for (var by = 20 + dy; by < waterY; by += 8) {
        for (var bx = ((by / 8) % 2) * 8; bx < W; bx += 18) {
          px(c, bx, by, 14, 1, '#344954');
          px(c, bx, by, 1, 7, '#344954');
        }
      }

      // 4 vaulted arches
      var archCenters = [56, 138, 220, 302];
      for (var a = 0; a < archCenters.length; a++) {
        var ac = archCenters[a];
        px(c, ac - 24, 34 + dy, 48, waterY - 34, '#24353E');
        px(c, ac - 20, 26 + dy, 40, 10, '#24353E');
        px(c, ac - 14, 22 + dy, 28, 6, '#24353E');
        px(c, ac - 26, 34 + dy, 2, waterY - 34, '#627E8C');
        px(c, ac + 24, 34 + dy, 2, waterY - 34, '#627E8C');
        px(c, ac - 22, 24 + dy, 44, 2, '#627E8C');
        px(c, ac - 14, 20 + dy, 28, 2, '#7C9AA8');
        for (var gx = ac - 14; gx <= ac + 14; gx += 7) {
          px(c, gx, 38 + dy, 1, waterY - 40, '#364C57');
        }
      }

      // Warm pastel-apricot lanterns
      var lanterns = [94, 178, 262];
      for (var l = 0; l < lanterns.length; l++) {
        var lx = lanterns[l], ly = 36 + dy;
        var flicker = REDUCED ? 0 : Math.sin(tick * 5 + l * 2.3) * 0.06;
        px(c, lx - 12, ly - 6, 25, 22, 'rgba(251, 206, 148, ' + (0.16 + flicker).toFixed(2) + ')');
        px(c, lx - 7, ly - 2, 15, 14, 'rgba(255, 222, 170, ' + (0.26 + flicker).toFixed(2) + ')');
        px(c, lx, 0, 1, ly, '#526873');
        px(c, lx - 3, ly, 7, 2, '#526873');
        px(c, lx - 2, ly + 2, 5, 6, '#FBC788');
        px(c, lx - 1, ly + 3, 3, 4, '#FFF8DF');
        px(c, lx - 3, ly + 8, 7, 2, '#526873');
      }

      px(c, 0, 0, W, 12, '#25353E');
      px(c, 0, 12, W, 2, '#546E7B');

      // Pink pipe emerging from ceiling
      drawPipeV(c, 22, 0, 10, 58);
      px(c, 20, 57, 14, 4, '#6F4A60');
      px(c, 22, 59, 10, 2, '#8A4868');
      var dropY = REDUCED ? 70 : 62 + Math.round((tick * 34) % 24);
      px(c, 25, dropY, 2, 3, '#A6D4DE');
      px(c, 29, 62 + Math.round(((tick * 34 + 12) % 24)), 2, 3, '#7CB5C4');

      // Bulge popping down out of the catacomb ceiling pipe (0.01 -> 0.15)
      if (scrollP > 0.01 && scrollP < 0.16) {
        drawBulgeV(c, 22, 10, ((scrollP - 0.01) / 0.15) * 54);
      }

      // Luminous pastel-teal subterranean canal water
      px(c, 0, waterY - 2, W, 3, '#546D7A');
      px(c, 0, waterY + 1, W, H - waterY - 1, '#3B6472');
      px(c, 0, waterY + 1, W, 3, '#2E525E');
      for (var wy = waterY + 6; wy < H - 3; wy += 4) {
        var sh = REDUCED ? 0 : Math.round(Math.sin(tick * 2.2 + wy) * 3);
        px(c, 18 + sh, wy, 24, 1, '#5D8E9E');
        for (var r2 = 0; r2 < lanterns.length; r2++) {
          var rl = lanterns[r2] - 7 + (r2 % 2 ? sh : -sh);
          px(c, rl, wy, 14, 1, wy < waterY + 18 ? '#FBC788' : '#A98A6C');
        }
      }

      // Carlos emerges from pipe splash (0.14) and rows ALL the way off the right edge until disappearing!
      if (scrollP >= 0.13) {
        var kp = clamp((scrollP - 0.13) / 0.85, 0, 1);
        var kayakX = Math.round(14 + kp * (W + 22));
        if (kayakX < W + 24) {
          drawKayakCarlos(c, kayakX, waterY + 10, tick, speed, true);
        }
      }
    };
  }

  /* ─────────────────────────────────────────────────────────────────────────
     SCENE RUNNER
     ───────────────────────────────────────────────────────────────────────── */
  /* Per-scene scroll windows so Pipe Chute hands off cleanly to Kreuzberg (zero overlap!) */
  function computeScrollProgress(canvas, type) {
    var rect = canvas.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    var startTop = vh * 0.86;
    var endTop = 58;
    if (type === 'pipe') {
      // Finish the horizontal chute early (by upper-mid screen) BEFORE Kreuzberg starts!
      startTop = vh * 0.90;
      endTop = vh * 0.36;
    } else if (type === 'kreuzberg') {
      // Wait until the chute above has handed off, then drop down left pipe & skate across!
      startTop = vh * 0.56;
      endTop = 50;
    } else if (type === 'catacombs') {
      // Row all the way across & off the right edge before leaving viewport
      startTop = vh * 0.85;
      endTop = 64;
    }
    var span = startTop - endTop;
    if (span <= 0) return 0.5;
    return clamp((startTop - rect.top) / span, 0, 1);
  }

  function mountScene(canvas, type) {
    var drawFn = null;
    if (type === 'surface') drawFn = createSurfaceScene(canvas);
    else if (type === 'pipe') drawFn = createPipeChuteScene(canvas);
    else if (type === 'kreuzberg') drawFn = createKreuzbergScene(canvas);
    else if (type === 'catacombs') drawFn = createCatacombsScene(canvas);
    if (!drawFn) return;

    var anchor = canvas;

    var startedAt = null;
    var visible = false;
    var rafId = null;
    var currentP = REDUCED ? 0.45 : computeScrollProgress(anchor, type);
    var lastP = currentP;
    var lastFrame = 0;

    /* Mobile camera slider: auto-tracks Carlos horizontally on narrow screens + supports finger drag */
    var manualPan = null;
    var touchStartX = 0, touchStartY = 0, touchStartPan = 0, draggingHoriz = false;
    if (type !== 'pipe') {
      canvas.addEventListener('touchstart', function (ev) {
        if (!ev.touches || ev.touches.length !== 1) return;
        touchStartX = ev.touches[0].clientX;
        touchStartY = ev.touches[0].clientY;
        touchStartPan = (manualPan !== null) ? manualPan : clamp(currentP / 0.9, 0, 1);
        draggingHoriz = false;
      }, { passive: true });
      canvas.addEventListener('touchmove', function (ev) {
        if (!ev.touches || ev.touches.length !== 1) return;
        var dx = ev.touches[0].clientX - touchStartX;
        var dy = ev.touches[0].clientY - touchStartY;
        if (!draggingHoriz && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
          draggingHoriz = true;
        }
        if (draggingHoriz) {
          manualPan = clamp(touchStartPan - dx / Math.max(160, canvas.clientWidth), 0, 1);
          canvas.style.objectPosition = (manualPan * 100).toFixed(1) + '% center';
        }
      }, { passive: true });
    }

    function updateCameraPan(p) {
      if (type === 'pipe') return;
      var cw = canvas.clientWidth, ch = canvas.clientHeight;
      if (!cw || !ch) return;
      var naturalW = ch * (canvas.width / canvas.height);
      if (cw < naturalW - 4) {
        var autoPan = clamp(p / 0.90, 0, 1);
        var pan = (manualPan !== null) ? manualPan : autoPan;
        canvas.style.objectPosition = (pan * 100).toFixed(1) + '% center';
      } else {
        canvas.style.objectPosition = '';
      }
    }

    function loop(now) {
      if (!visible) { rafId = null; return; }
      if (startedAt === null) startedAt = now;
      var elapsed = (now - startedAt) / 1000;

      var targetP = REDUCED ? 0.45 : computeScrollProgress(anchor, type);
      if (Math.abs(targetP - currentP) > 0.03) manualPan = null;
      currentP += (targetP - currentP) * 0.16;
      var speed = Math.abs(currentP - lastP) * 28;
      lastP = currentP;

      var moving = elapsed < 1.3 || speed > 0.02;
      var interval = moving ? 16 : 66;
      if (now - lastFrame >= interval) {
        lastFrame = now;
        drawFn(elapsed, now / 1000, currentP, clamp(speed, 0, 1.5));
        updateCameraPan(currentP);
      }
      if (!REDUCED) {
        rafId = requestAnimationFrame(loop);
      }
    }

    if (REDUCED || !('IntersectionObserver' in window)) {
      drawFn(2, 0, 0.45, 0);
      updateCameraPan(0.45);
      if (!REDUCED) {
        visible = true;
        rafId = requestAnimationFrame(loop);
      }
      return;
    }

    drawFn(0, 0, currentP, 0);
    updateCameraPan(currentP);

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible && !rafId) {
          rafId = requestAnimationFrame(loop);
        }
      });
    }, { rootMargin: '120px 0px 120px 0px', threshold: 0.01 });

    io.observe(anchor);
    io.observe(canvas);
  }

  window.BerlinesScenes = {
    mount: mountScene,
    mountAll: function (root) {
      var list = (root || document).querySelectorAll('canvas[data-scene]');
      for (var i = 0; i < list.length; i++) {
        if (!list[i].dataset.mounted) {
          list[i].dataset.mounted = '1';
          mountScene(list[i], list[i].dataset.scene);
        }
      }
    }
  };
})();
