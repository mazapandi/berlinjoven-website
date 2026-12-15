/* ═══════════════════════════════════════════════════════════════════════════
   berlines.es · Scroll-Choreographed HD Pixel-Art Berlin Cross-Section
   - Level -1: Waneella peach-dusk skyline + Carlos kayaking left -> right into pink pipe
   - Chute:    Animated bulge sliding along RAL 3015 pink pipe tracking scroll
   - Level -2: Carlos pops out as skater with beer -> skates past Kreuzberg & Wall -> back into pipe
   - Level -3: Complete silence (zero pixel art, zero pipe)
   - Level -4: Carlos re-emerges kayaking through lantern-lit Berlin catacombs!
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
    var hair = '#1B1822';
    var hairHi = '#342E42';
    var skin = '#D9A17E';
    var beard = '#2B2228';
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
    px(c, facingRight ? x + 4 : x + 2, y + 2, 1, 1, '#1B1822');
    px(c, x + 1, y + 4, 5, 2, beard);
    px(c, x + 2, y + 6, 3, 1, beard);
  }

  /* Pixel Carlos in his "WILDE" kayak (optional warm bow lantern for catacombs!) */
  function drawKayakCarlos(c, kx, ky, tick, speedBoost, withLantern) {
    var bob = REDUCED ? 0 : Math.round(Math.sin(tick * 3.2) * 1.1);
    var y = ky + bob;
    // Water ripple wake behind kayak
    px(c, kx - 10, y + 6, 8, 1, withLantern ? '#396E78' : '#96B8BE');
    px(c, kx - 5, y + 7, 36, 1, withLantern ? '#2B5963' : '#84A8B0');
    // Kayak hull
    px(c, kx - 3, y + 2, 32, 3, '#2B2832');
    px(c, kx, y + 5, 26, 2, '#17151D');
    px(c, kx - 1, y + 3, 28, 1, '#E69A52');
    // Optional bow lantern in the dark catacombs
    if (withLantern) {
      px(c, kx + 25, y - 1, 3, 3, '#FCE0A6');
      px(c, kx + 26, y, 1, 1, '#FFFFFF');
      px(c, kx + 22, y - 3, 9, 7, 'rgba(230,154,82,0.28)');
      px(c, kx + 20, y + 8, 14, 1, '#E69A52');
    }
    // Torso
    px(c, kx + 9, y - 4, 7, 6, '#C97860');
    px(c, kx + 11, y - 4, 3, 6, '#E2987C');
    // Head (long wavy dark hair & beard)
    drawCarlosHead(c, kx + 9, y - 10, true);
    // Animated paddle dipping (faster when scrolling!)
    var phase = tick * (4.2 + speedBoost * 6);
    var pad = REDUCED ? 0 : Math.round(Math.sin(phase) * 2.2);
    px(c, kx + 5, y - 2 + pad, 16, 1, '#F2E7DC');
    px(c, kx + 3, y - 1 + pad, 4, 3, '#1B1922');
    px(c, kx + 19, y - 3 - pad, 4, 3, '#1B1922');
  }

  /* RAL 3015 Pink Berlin Groundwater Pipe helpers + traveling Carlos bulge! */
  function drawPipeH(c, x, y, w, h) {
    var base = '#DE6B96', hi = '#F6ACC8', sh = '#8C385A', edge = '#2A1D28';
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
    var base = '#DE6B96', hi = '#F6ACC8', sh = '#8C385A', edge = '#2A1D28';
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

  /* Cute cartoon-style pipe bulge showing Carlos traveling inside the pink tube! */
  function drawBulgeH(c, cx, pipeY, pipeH) {
    var bx = Math.round(cx - 10);
    px(c, bx + 2, pipeY - 4, 16, pipeH + 8, '#2A1D28');
    px(c, bx, pipeY - 2, 20, pipeH + 4, '#2A1D28');
    px(c, bx + 3, pipeY - 3, 14, pipeH + 6, '#E878A2');
    px(c, bx + 1, pipeY - 1, 18, pipeH + 2, '#E878A2');
    px(c, bx + 4, pipeY - 2, 12, 3, '#FFD1E4');
    px(c, bx + 3, pipeY + pipeH + 1, 14, 2, '#8C385A');
  }

  function drawBulgeV(c, pipeX, pipeW, cy) {
    var by = Math.round(cy - 9);
    px(c, pipeX - 4, by + 2, pipeW + 8, 14, '#2A1D28');
    px(c, pipeX - 2, by, pipeW + 4, 18, '#2A1D28');
    px(c, pipeX - 3, by + 3, pipeW + 6, 12, '#E878A2');
    px(c, pipeX - 1, by + 1, pipeW + 2, 16, '#E878A2');
    px(c, pipeX - 2, by + 4, 3, 10, '#FFD1E4');
    px(c, pipeX + pipeW + 1, by + 3, 2, 12, '#8C385A');
  }

  /* ─────────────────────────────────────────────────────────────────────────
     SCENE 1: LEVEL -1 · WANEELLA PEACH-DUSK SKYLINE + SCROLL-DRIVEN KAYAK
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
      ditherBand(c, W, 0, 22, '#B6838A', '#CE9692');
      ditherBand(c, W, 22, 24, '#CE9692', '#E4AF9B');
      ditherBand(c, W, 46, 24, '#E4AF9B', '#F2C9B2');
      px(c, 0, 70, W, 26, '#F5D6C0');

      for (var s = 0; s < stars.length; s++) {
        px(c, stars[s][0], stars[s][1], 1, 1, Math.sin(tick * 2.2 + s * 1.7) > 0.2 ? '#FFF3E6' : '#E7BCB0');
      }

      var drift = REDUCED ? 0 : (tick * 2.4) % (W + 60);
      drawCloud(c, ((40 + drift) % (W + 50)) - 40, 14, 1.3, '#FAE6D8', '#EABFA9', '#D19D94');
      drawCloud(c, ((210 + drift * 0.7) % (W + 50)) - 40, 24, 1.0, '#FAE6D8', '#ECC3AE', '#D4A298');
      drawCloud(c, ((300 + drift * 0.5) % (W + 50)) - 40, 10, 0.9, '#FAE6D8', '#E6B7A5', '#CB9590');

      var groundY = 92;

      // Far hazy towers
      for (var i = 0; i < farTowers.length; i++) {
        var ft = farTowers[i];
        var p = springPop(elapsed - ft.d);
        var dy = Math.round((1 - p) * (ft.h + 14));
        var ty = groundY - ft.h + dy;
        px(c, ft.x, ty, ft.w, ft.h, '#9AA6AA');
        px(c, ft.x, ty, 2, ft.h, '#D9C0B5');
        for (var wy = ty + 4; wy < groundY - 4; wy += 5) {
          for (var wx = ft.x + 4; wx < ft.x + ft.w - 3; wx += 4) {
            px(c, wx, wy, 2, 2, ((wx + wy) % 7 === 0) ? '#FCE4C4' : '#7E8D93');
          }
        }
      }

      // Fernsehturm
      (function () {
        var p = springPop(elapsed - 0.16);
        var dy = Math.round((1 - p) * 86);
        var cx = 202, base = groundY + dy;
        px(c, cx, base - 84, 1, 22, '#6A6574');
        px(c, cx - 1, base - 72, 3, 2, '#9A8C96');
        px(c, cx, base - 85, 1, 2, (REDUCED || Math.sin(tick * 3.8) > 0) ? '#F05A5B' : '#964750');
        px(c, cx - 2, base - 52, 5, 52, '#7D7684');
        px(c, cx - 2, base - 52, 2, 52, '#B6A5A8');
        px(c, cx - 4, base - 16, 9, 16, '#655E6E');
        px(c, cx - 5, base - 63, 11, 11, '#8D8391');
        px(c, cx - 6, base - 61, 13, 7, '#8D8391');
        px(c, cx - 5, base - 62, 5, 5, '#E9C3B0');
        px(c, cx - 6, base - 58, 13, 2, '#3D3A47');
        px(c, cx - 4, base - 58, 2, 1, '#FCE0A6');
        px(c, cx + 1, base - 58, 2, 1, '#FCE0A6');
      })();

      // Tiergarten foliage
      (function () {
        var p = springPop(elapsed - 0.08);
        var dy = Math.round((1 - p) * 34);
        var trees = [
          { x: 10, r: 11, c1: '#6D7A63', c2: '#505E4E', hi: '#A6A47E' },
          { x: 26, r: 14, c1: '#5E6E58', c2: '#424F43', hi: '#8C9674' },
          { x: 46, r: 10, c1: '#758268', c2: '#546251', hi: '#B4AE86' },
          { x: 64, r: 12, c1: '#63715B', c2: '#475548', hi: '#989D7A' }
        ];
        for (var t = 0; t < trees.length; t++) {
          var tr = trees[t], ty = groundY - tr.r + dy;
          px(c, tr.x - 1, groundY - 8 + dy, 3, 10, '#4E3C3C');
          px(c, tr.x - tr.r, ty - 2, tr.r * 2, tr.r + 2, tr.c2);
          px(c, tr.x - tr.r + 2, ty - 5, tr.r * 2 - 4, tr.r, tr.c1);
          px(c, tr.x - tr.r + 3, ty - 5, tr.r - 2, 3, tr.hi);
        }
      })();

      // Brandenburger Tor
      (function () {
        var p = springPop(elapsed - 0.22);
        var dy = Math.round((1 - p) * 44);
        var bx = 88, by = groundY - 30 + dy;
        px(c, bx + 16, by - 8, 12, 4, '#5B515C');
        px(c, bx + 18, by - 11, 2, 3, '#5B515C');
        px(c, bx + 22, by - 12, 3, 4, '#5B515C');
        px(c, bx + 26, by - 10, 2, 2, '#5B515C');
        px(c, bx + 10, by - 4, 24, 5, '#C89B87');
        px(c, bx, by + 1, 44, 6, '#D5A792');
        px(c, bx, by + 5, 44, 2, '#8F6A64');
        for (var col = 0; col < 6; col++) {
          var cx = bx + 3 + col * 7;
          px(c, cx, by + 7, 4, 23, '#C79985');
          px(c, cx, by + 7, 1, 23, '#ECC7B2');
          px(c, cx + 3, by + 7, 1, 23, '#84605C');
        }
        px(c, bx + 14, by + 22, 16, 8, '#F4CBAE');
      })();

      // Oberbaumbrücke + yellow U1 train
      (function () {
        var p = springPop(elapsed - 0.28);
        var dy = Math.round((1 - p) * 56);
        var ox = 236, by = groundY + dy;
        var brick = '#B86A59', brickHi = '#DC8E78', brickSh = '#7D413D', roof = '#4B5B60';
        px(c, ox, by - 16, 94, 16, brick);
        px(c, ox, by - 16, 94, 2, brickHi);
        for (var a = 0; a < 3; a++) {
          var ax = ox + 12 + a * 26;
          px(c, ax, by - 9, 14, 9, '#385763');
          px(c, ax + 2, by - 11, 10, 2, '#385763');
        }
        var trainX = REDUCED ? ox + 36 : ox + ((tick * 16) % 90) - 20;
        if (trainX > ox - 18 && trainX < ox + 86) {
          var tx = Math.max(ox + 2, trainX), tw = Math.min(22, ox + 90 - tx);
          if (tw > 4) {
            px(c, tx, by - 21, tw, 5, '#F0C445');
            px(c, tx, by - 21, tw, 1, '#FCE79A');
            for (var wx = tx + 2; wx < tx + tw - 2; wx += 4) px(c, wx, by - 19, 2, 2, '#353A44');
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
          px(c, tx2 + 4, by - 34, 3, 5, '#F8D49E');
          px(c, tx2 + 4, by - 25, 3, 4, '#453237');
        });
      })();

      // Canal bank & Spree river
      px(c, 0, groundY - 2, W, 4, '#56505B');
      px(c, 0, groundY - 2, W, 1, '#9E8C89');
      px(c, 0, groundY + 2, W, H - groundY - 2, '#395A67');
      px(c, 0, groundY + 2, W, 3, '#2D4854');
      for (var ry = groundY + 6; ry < H - 2; ry += 3) {
        var shift = REDUCED ? 0 : Math.round(Math.sin(tick * 2 + ry) * 3);
        px(c, 16 + shift, ry, 28, 1, '#587E8A');
        px(c, 92 - shift, ry, 42, 1, '#D7A392');
        px(c, 186 + shift, ry, 34, 1, '#EAB99F');
        px(c, 250 - shift, ry, 46, 1, '#6C848E');
      }

      // Swans
      var swanBob = REDUCED ? 0 : Math.round(Math.sin(tick * 2.5));
      px(c, 34, groundY + 9 + swanBob, 6, 3, '#FBF6F0');
      px(c, 39, groundY + 6 + swanBob, 2, 4, '#FBF6F0');
      px(c, 41, groundY + 6 + swanBob, 1, 1, '#E07C4A');
      px(c, 48, groundY + 13 - swanBob, 5, 2, '#F3ECE4');
      px(c, 52, groundY + 11 - swanBob, 2, 3, '#F3ECE4');

      // SCROLL-DRIVEN KAYAK: paddles left -> right (x=24 -> x=292), then dives straight INTO the pink pipe!
      var pipeMouthX = 286;
      var pipeY = groundY + 11;
      var travelP = clamp(scrollP / 0.86, 0, 1);
      var kayakX = Math.round(24 + travelP * (pipeMouthX - 18));

      // Draw kayak clipped cleanly at pipe mouth so he disappears right inside!
      if (scrollP < 0.90) {
        c.save();
        c.beginPath();
        c.rect(0, 0, pipeMouthX + 3, H);
        c.clip();
        drawKayakCarlos(c, kayakX, groundY + 13, tick, speed, false);
        c.restore();
      }

      // RAL 3015 Pink Pipe intake arch right at water level -> drops straight down at x=322!
      px(c, pipeMouthX + 8, pipeY + 10, 2, 24, '#50565E');
      px(c, pipeMouthX + 34, pipeY + 10, 2, 24, '#50565E');
      // Dark open circular intake mouth
      px(c, pipeMouthX - 2, pipeY - 2, 5, 14, '#2A1D28');
      px(c, pipeMouthX - 1, pipeY, 3, 10, '#4E1D34');
      drawPipeH(c, pipeMouthX + 2, pipeY, 42, 10);
      drawPipeV(c, 322, pipeY + 2, 10, H - pipeY + 4);
      px(c, 322, pipeY, 10, 10, '#DE6B96');
      px(c, 323, pipeY + 1, 6, 2, '#F6ACC8');

      // Animated bulge swelling into the intake elbow right as Carlos enters (scrollP 0.80 -> 1.0)!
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
     SCENE 2: PINK PIPE CUTAWAY CHUTE (Animated Bulge Tracking Scroll!)
     ───────────────────────────────────────────────────────────────────────── */
  function createPipeChuteScene(canvas) {
    var W = 360, H = 52;
    canvas.width = W;
    canvas.height = H;
    var c = canvas.getContext('2d');
    c.imageSmoothingEnabled = false;

    return function draw(elapsed, tick, scrollP) {
      px(c, 0, 0, W, 10, '#EFE7DE');
      px(c, 0, 10, W, 2, '#24222D');
      px(c, 0, 12, W, 15, '#5B535D');
      for (var bx = 6; bx < W; bx += 20) {
        px(c, bx, 15, 12, 2, '#4A434E');
        px(c, bx + 8, 21, 10, 2, '#4A434E');
      }
      px(c, 0, 27, W, H - 27, '#3C3A47');
      px(c, 0, 27, W, 2, '#2B2834');

      // Continuous RAL 3015 Pink Pipe: x=322 -> across to x=38 -> down into Kreuzberg!
      drawPipeV(c, 322, 0, 10, 25);
      drawPipeH(c, 38, 17, 294, 10);
      drawPipeV(c, 38, 20, 10, H - 20);
      px(c, 322, 17, 10, 10, '#DE6B96');
      px(c, 323, 18, 5, 2, '#F6ACC8');
      px(c, 38, 17, 10, 10, '#DE6B96');
      px(c, 39, 18, 6, 2, '#F6ACC8');

      // Traveling bulge showing Carlos inside the tube from top-right -> left -> down!
      var p = REDUCED ? 0.5 : clamp(scrollP, 0, 1);
      if (p < 0.14) {
        drawBulgeV(c, 322, 10, (p / 0.14) * 20);
      } else if (p < 0.86) {
        var hp = (p - 0.14) / 0.72;
        drawBulgeH(c, 324 - hp * 282, 17, 10);
      } else {
        var vp = (p - 0.86) / 0.14;
        drawBulgeV(c, 38, 10, 20 + vp * (H - 18));
      }
    };
  }

  /* ─────────────────────────────────────────────────────────────────────────
     SCENE 3: LEVEL -2 · SKATER CARLOS WITH BEER -> WALL -> BACK INTO PIPE!
     ───────────────────────────────────────────────────────────────────────── */
  function createKreuzbergScene(canvas) {
    var W = 360, H = 122;
    canvas.width = W;
    canvas.height = H;
    var c = canvas.getContext('2d');
    c.imageSmoothingEnabled = false;

    var stars = [[18, 9], [64, 12], [116, 7], [174, 14], [228, 8], [286, 11], [340, 7]];

    return function draw(elapsed, tick, scrollP) {
      ditherBand(c, W, 0, 26, '#272634', '#383446');
      ditherBand(c, W, 26, 30, '#383446', '#4E4658');
      px(c, 0, 56, W, H - 56, '#3C3A47');

      for (var s = 0; s < stars.length; s++) {
        px(c, stars[s][0], stars[s][1], 1, 1, (Math.sin(tick * 2 + s) > 0) ? '#F7DEC8' : '#7E768A');
      }

      var streetY = 100;

      // Kreuzberg Altbau & Glowing Späti
      (function () {
        var p = springPop(elapsed - 0.06);
        var dy = Math.round((1 - p) * 62);
        var by = streetY + dy;

        px(c, 52, by - 70, 64, 70, '#5E4E5A');
        px(c, 50, by - 73, 68, 4, '#362D38');
        for (var r = 0; r < 2; r++) {
          for (var col = 0; col < 4; col++) {
            var wx = 58 + col * 14, wy = by - 62 + r * 18;
            var lit = (r === 0 && col !== 2) || (r === 1 && col !== 1);
            px(c, wx, wy, 8, 11, '#26212B');
            px(c, wx + 1, wy + 1, 6, 9, lit ? '#F2B06B' : '#3C394A');
            if (lit) px(c, wx + 1, wy + 1, 6, 3, '#FCE0A6');
          }
        }
        // SPÄTI storefront
        px(c, 56, by - 24, 56, 24, '#2B242D');
        px(c, 58, by - 22, 52, 5, '#C96857');
        for (var st = 58; st < 110; st += 6) px(c, st, by - 22, 3, 5, '#F2DEC8');
        px(c, 60, by - 15, 28, 13, '#F4BA74');
        px(c, 62, by - 13, 24, 4, '#FFF0C8');
        px(c, 78, by - 13, 3, 6, (REDUCED || Math.sin(tick * 5) > -0.6) ? '#7EC97A' : '#4E7052');
        px(c, 94, by - 16, 12, 16, '#E69A52');
        px(c, 96, by - 14, 8, 10, '#FCE0A6');

        // Mural wall building
        var p2 = springPop(elapsed - 0.14);
        var dy2 = Math.round((1 - p2) * 58);
        var by2 = streetY + dy2;
        px(c, 120, by2 - 58, 70, 58, '#4C4957');
        px(c, 118, by2 - 61, 74, 3, '#2E2C38');
        for (var u = 0; u < 4; u++) {
          px(c, 126 + u * 15, by2 - 50, 8, 10, (u === 1 || u === 3) ? '#E6A264' : '#33313F');
        }
        px(c, 124, by2 - 32, 62, 30, '#363440');
        px(c, 128, by2 - 28, 14, 18, '#D97B62');
        px(c, 132, by2 - 24, 6, 6, '#F4DFC8');
        px(c, 146, by2 - 26, 18, 12, '#E06C98');
        px(c, 150, by2 - 22, 10, 5, '#F6C2D6');
        px(c, 168, by2 - 28, 14, 20, '#6B9964');
        px(c, 172, by2 - 20, 8, 6, '#E6C265');
      })();

      // Berlin Wall + DDR Watchtower
      (function () {
        var p = springPop(elapsed - 0.22);
        var dy = Math.round((1 - p) * 52);
        var by = streetY + dy;
        var wx = 270;
        px(c, wx + 4, by - 56, 10, 56, '#4A4E52');
        px(c, wx, by - 66, 18, 12, '#575C60');
        px(c, wx - 2, by - 68, 22, 3, '#383C40');
        px(c, wx + 2, by - 63, 14, 5, '#262A2D');
        px(c, wx + 5, by - 62, 3, 2, '#D7DFDF');

        px(c, 198, by - 32, 116, 32, '#828683');
        px(c, 198, by - 34, 116, 3, '#A2A6A2');
        px(c, 198, by - 31, 116, 1, '#585C5A');
        for (var sx = 218; sx < 314; sx += 22) px(c, sx, by - 31, 1, 31, '#555956');
        px(c, 202, by - 22, 12, 8, '#C97860');
        px(c, 222, by - 20, 14, 6, '#6B9668');
        px(c, 242, by - 24, 10, 10, '#D49A56');
      })();

      // Cobblestone sidewalk
      px(c, 0, streetY, W, H - streetY, '#26242E');
      px(c, 0, streetY, W, 2, '#4E4A59');
      px(c, 58, streetY + 2, 50, 4, '#59453B');

      // LEFT PINK PIPE EXIT (at x=38, drops down onto street level so skater Carlos pops right out!)
      drawPipeV(c, 38, 0, 10, streetY - 22);
      drawPipeH(c, 38, streetY - 22, 16, 10);
      px(c, 38, streetY - 22, 10, 10, '#DE6B96');
      px(c, 39, streetY - 21, 5, 2, '#F6ACC8');
      px(c, 53, streetY - 24, 4, 14, '#2A1D28');
      px(c, 54, streetY - 22, 2, 10, '#4E1D34');

      // Left pipe arrival bulge (scrollP 0.0 -> 0.14)
      if (scrollP < 0.14) {
        drawBulgeV(c, 38, 10, (scrollP / 0.14) * (streetY - 24));
      }

      // SCROLL-DRIVEN SKATER CARLOS WITH BEER: exits left pipe -> skates past Kreuzberg & Wall -> enters right pipe!
      var rightMouthX = 320;
      if (scrollP > 0.08 && scrollP < 0.90) {
        var sp = clamp((scrollP - 0.08) / 0.80, 0, 1);
        var cx = Math.round(48 + sp * (rightMouthX - 44));
        var cy = streetY - 2;
        c.save();
        c.beginPath();
        c.rect(52, 0, rightMouthX - 49, H);
        c.clip();
        // Skateboard + spinning wheels
        px(c, cx - 3, cy - 2, 16, 2, '#C97860');
        px(c, cx - 1, cy, 2, 2, '#EFE7DE');
        px(c, cx + 9, cy, 2, 2, '#EFE7DE');
        // Legs
        px(c, cx + 1, cy - 8, 2, 6, '#2A3342');
        px(c, cx + 6, cy - 8, 2, 6, '#2A3342');
        // Jacket
        px(c, cx + 1, cy - 15, 7, 7, '#4F6B6E');
        px(c, cx + 3, cy - 15, 3, 7, '#6A8B8E');
        // Hand holding Späti beer bottle!
        px(c, cx + 8, cy - 13, 3, 2, '#D9A17E');
        px(c, cx + 10, cy - 17, 2, 5, '#8A5A32');
        px(c, cx + 10, cy - 15, 2, 2, '#F2E7DC');
        drawCarlosHead(c, cx + 1, cy - 21, true);
        c.restore();
      }

      // RIGHT PINK PIPE RE-ENTRY (at x=320, past the Berlin Wall -> dives down, skipping Level -3!)
      px(c, rightMouthX - 2, streetY - 22, 5, 14, '#2A1D28');
      px(c, rightMouthX - 1, streetY - 20, 3, 10, '#4E1D34');
      drawPipeH(c, rightMouthX + 2, streetY - 20, 26, 10);
      drawPipeV(c, rightMouthX + 18, streetY - 18, 10, H - (streetY - 20));
      px(c, rightMouthX + 18, streetY - 20, 10, 10, '#DE6B96');
      px(c, rightMouthX + 19, streetY - 19, 6, 2, '#F6ACC8');

      // Right pipe exit bulge as he ducks back underground (scrollP 0.84 -> 1.0)
      if (scrollP > 0.84) {
        var ep = clamp((scrollP - 0.84) / 0.16, 0, 1);
        drawBulgeV(c, rightMouthX + 18, 10, streetY - 16 + ep * 38);
      }
    };
  }

  /* ─────────────────────────────────────────────────────────────────────────
     SCENE 4: LEVEL -4 · SUBTERRANEAN BERLIN CATACOMBS KAYAK -> PRIVATE TOURS!
     ───────────────────────────────────────────────────────────────────────── */
  function createCatacombsScene(canvas) {
    var W = 360, H = 122;
    canvas.width = W;
    canvas.height = H;
    var c = canvas.getContext('2d');
    c.imageSmoothingEnabled = false;

    return function draw(elapsed, tick, scrollP, speed) {
      // Deep underground stone background
      px(c, 0, 0, W, H, '#11181C');
      ditherBand(c, W, 0, 30, '#141D22', '#1A262D');

      var waterY = 86;

      // Vaulted brick catacomb arches spanning across the tunnel (rising gently on entry)
      var p = springPop(elapsed - 0.05);
      var dy = Math.round((1 - p) * 26);

      // Back masonry wall with visible pixel brick courses
      px(c, 0, 14 + dy, W, waterY - 14, '#1F2D35');
      for (var by = 20 + dy; by < waterY; by += 8) {
        for (var bx = ((by / 8) % 2) * 8; bx < W; bx += 18) {
          px(c, bx, by, 14, 1, '#141E24');
          px(c, bx, by, 1, 7, '#141E24');
        }
      }

      // 4 deep vaulted subterranean arches + heavy brick pillars
      var archCenters = [56, 138, 220, 302];
      for (var a = 0; a < archCenters.length; a++) {
        var ac = archCenters[a];
        // Dark recessed vault niche
        px(c, ac - 24, 34 + dy, 48, waterY - 34, '#0D1418');
        px(c, ac - 20, 26 + dy, 40, 10, '#0D1418');
        px(c, ac - 14, 22 + dy, 28, 6, '#0D1418');
        // Brick arch voussoir rim
        px(c, ac - 26, 34 + dy, 2, waterY - 34, '#364A54');
        px(c, ac + 24, 34 + dy, 2, waterY - 34, '#364A54');
        px(c, ac - 22, 24 + dy, 44, 2, '#364A54');
        px(c, ac - 14, 20 + dy, 28, 2, '#47616D');

        // Subtle arched iron grate bars inside the deep niches
        for (var gx = ac - 14; gx <= ac + 14; gx += 7) {
          px(c, gx, 38 + dy, 1, waterY - 40, '#1B282F');
        }
      }

      // Hanging warm amber catacomb lanterns between arches!
      var lanterns = [94, 178, 262];
      for (var l = 0; l < lanterns.length; l++) {
        var lx = lanterns[l], ly = 36 + dy;
        var flicker = REDUCED ? 0 : Math.sin(tick * 5 + l * 2.3) * 0.08;
        // Soft pixel glow halo
        px(c, lx - 12, ly - 6, 25, 22, 'rgba(230, 154, 82, ' + (0.12 + flicker).toFixed(2) + ')');
        px(c, lx - 7, ly - 2, 15, 14, 'rgba(230, 154, 82, ' + (0.22 + flicker).toFixed(2) + ')');
        // Iron chain + lantern cage
        px(c, lx, 0, 1, ly, '#2B363C');
        px(c, lx - 3, ly, 7, 2, '#2B363C');
        px(c, lx - 2, ly + 2, 5, 6, '#E69A52');
        px(c, lx - 1, ly + 3, 3, 4, '#FFF0C2');
        px(c, lx - 3, ly + 8, 7, 2, '#2B363C');
      }

      // Ceiling rib beam across top
      px(c, 0, 0, W, 12, '#0E1418');
      px(c, 0, 12, W, 2, '#28373F');

      // Pink pipe re-emerging from the catacomb ceiling on the left (x=22)!
      drawPipeV(c, 22, 0, 10, 58);
      px(c, 20, 57, 14, 4, '#2A1D28');
      px(c, 22, 59, 10, 2, '#4E1D34');
      // Subtle animated water droplets splashing from pink pipe into underground canal
      var dropY = REDUCED ? 70 : 62 + Math.round((tick * 34) % 24);
      px(c, 25, dropY, 2, 3, '#72B0BC');
      px(c, 29, 62 + Math.round(((tick * 34 + 12) % 24)), 2, 3, '#4B8694');

      // Bulge popping down out of the catacomb pipe (scrollP 0.0 -> 0.16)
      if (scrollP < 0.16) {
        drawBulgeV(c, 22, 10, (scrollP / 0.16) * 52);
      }

      // Subterranean canal water (deep midnight teal + warm amber lantern reflections)
      px(c, 0, waterY - 2, W, 3, '#2D3E46');
      px(c, 0, waterY + 1, W, H - waterY - 1, '#16323B');
      px(c, 0, waterY + 1, W, 3, '#0F242B');
      for (var wy = waterY + 6; wy < H - 3; wy += 4) {
        var sh = REDUCED ? 0 : Math.round(Math.sin(tick * 2.2 + wy) * 3);
        px(c, 18 + sh, wy, 24, 1, '#265361');
        // Shimmering golden lantern reflections directly beneath each lantern!
        for (var r2 = 0; r2 < lanterns.length; r2++) {
          var rl = lanterns[r2] - 7 + (r2 % 2 ? sh : -sh);
          px(c, rl, wy, 14, 1, wy < waterY + 18 ? '#E69A52' : '#7D5836');
        }
      }

      // SCROLL-DRIVEN KAYAK RE-EMERGENCE: Carlos kayaks through the lantern-lit catacombs!
      var kp = clamp((scrollP - 0.06) / 0.84, 0, 1);
      var kayakX = Math.round(28 + kp * 218);
      drawKayakCarlos(c, kayakX, waterY + 10, tick, speed, true);
    };
  }

  /* ─────────────────────────────────────────────────────────────────────────
     SCENE RUNNER: Smooth scroll-linked progress + IntersectionObserver pause
     ───────────────────────────────────────────────────────────────────────── */
  function computeScrollProgress(anchor) {
    var rect = anchor.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    // 0 when section top sits near 75% viewport; 1 as section bottom passes ~25% viewport
    var total = rect.height + vh * 0.35;
    if (total <= 0) return 0.5;
    var progressed = (vh * 0.72) - rect.top;
    return clamp(progressed / total, 0, 1);
  }

  function mountScene(canvas, type) {
    var drawFn = null;
    if (type === 'surface') drawFn = createSurfaceScene(canvas);
    else if (type === 'pipe') drawFn = createPipeChuteScene(canvas);
    else if (type === 'kreuzberg') drawFn = createKreuzbergScene(canvas);
    else if (type === 'catacombs') drawFn = createCatacombsScene(canvas);
    if (!drawFn) return;

    var anchorSel = canvas.dataset.anchor;
    var anchor = (anchorSel && document.querySelector(anchorSel)) || canvas.closest('section') || canvas;

    var startedAt = null;
    var visible = false;
    var rafId = null;
    var currentP = REDUCED ? 0.45 : computeScrollProgress(anchor);
    var lastP = currentP;
    var lastFrame = 0;

    function loop(now) {
      if (!visible) { rafId = null; return; }
      if (startedAt === null) startedAt = now;
      var elapsed = (now - startedAt) / 1000;

      var targetP = REDUCED ? 0.45 : computeScrollProgress(anchor);
      currentP += (targetP - currentP) * 0.16;
      var speed = Math.abs(currentP - lastP) * 28;
      lastP = currentP;

      var moving = elapsed < 1.3 || speed > 0.02;
      var interval = moving ? 16 : 66;
      if (now - lastFrame >= interval) {
        lastFrame = now;
        drawFn(elapsed, now / 1000, currentP, clamp(speed, 0, 1.5));
      }
      if (!REDUCED) {
        rafId = requestAnimationFrame(loop);
      }
    }

    if (REDUCED || !('IntersectionObserver' in window)) {
      drawFn(2, 0, 0.45, 0);
      if (!REDUCED) {
        visible = true;
        rafId = requestAnimationFrame(loop);
      }
      return;
    }

    drawFn(0, 0, currentP, 0);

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
