// ==========================================
// ENCHANTED FAIRYTALE NATURE SCENE
// - 7 Soft Animals carrying N - A - B - E - E - H - A
// - Angel descends to crown the first letter 'N'
// - Everyone cheers "I love you Nabeeha"
// ==========================================
const NatureScene = (() => {
  const canvas = document.getElementById('sceneCanvas');
  const ctx = canvas.getContext('2d');

  const W = canvas.width;   // 1200
  const H = canvas.height;  // 750

  // 7 letters of N-A-B-E-E-H-A paired with soft, cute animals
  const animalConfigs = [
    { type: 'rabbit',    letter: 'N', body: '#fffaf2', shade: '#f3e5d0', cheek: '#ff9ebb' },
    { type: 'deer',      letter: 'A', body: '#df9f67', shade: '#c48148', cheek: '#fff2d6' },
    { type: 'butterfly', letter: 'B', body: '#7cc6ff', shade: '#4895ef', cheek: '#ffe082' },
    { type: 'squirrel',  letter: 'E', body: '#d47b3e', shade: '#a85925', cheek: '#ffe6b8' },
    { type: 'bird',      letter: 'E', body: '#90e0ef', shade: '#48cae4', cheek: '#ffb5a7' },
    { type: 'deer',      letter: 'H', body: '#cfa074', shade: '#b07d50', cheek: '#fff5e0' },
    { type: 'butterfly', letter: 'A', body: '#ffb3d9', shade: '#f779b5', cheek: '#fff099' }
  ];

  let animStart = 0;
  let animFrameId = null;
  let fireflies = [];
  let petals = [];

  function initAmbientLife() {
    fireflies = Array.from({ length: 46 }, (_, i) => ({
      x: (i * 97 + 45) % W,
      y: 90 + ((i * 73) % (H * 0.65)),
      r: (i % 3) * 1.1 + 1.6,
      phase: i * 0.7,
      speed: 0.018 + (i % 5) * 0.004,
      driftX: ((i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 4))
    }));

    petals = Array.from({ length: 22 }, (_, i) => ({
      x: (i * 149) % W,
      y: (i * 83) % (H * 0.6),
      size: 4.5 + (i % 3) * 1.8,
      rot: i * 0.5,
      speedY: 0.35 + (i % 4) * 0.14,
      swayPhase: i * 0.9,
      color: i % 2 === 0 ? '#ffd6e7' : '#fff1b8'
    }));
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function drawEnchantedNature(t) {
    // 1. Rich twilight blue-to-golden horizon sky
    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.72);
    sky.addColorStop(0, '#061126');
    sky.addColorStop(0.45, '#123163');
    sky.addColorStop(0.82, '#285a96');
    sky.addColorStop(1, '#5882b5');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // 2. Soft diagonal light beams from upper-left
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const beamGrad = ctx.createLinearGradient(140 + i * 180, 0, 420 + i * 210, H * 0.75);
      beamGrad.addColorStop(0, 'rgba(255, 243, 196, 0.11)');
      beamGrad.addColorStop(1, 'rgba(255, 243, 196, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(80 + i * 190, 0);
      ctx.lineTo(220 + i * 190, 0);
      ctx.lineTo(540 + i * 210, H * 0.75);
      ctx.lineTo(310 + i * 210, H * 0.75);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 3. Glowing Moon & Halo
    const moonX = W * 0.85;
    const moonY = H * 0.18;
    const halo = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 145);
    halo.addColorStop(0, 'rgba(255, 246, 209, 0.96)');
    halo.addColorStop(0.32, 'rgba(246, 201, 107, 0.35)');
    halo.addColorStop(1, 'rgba(246, 201, 107, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 145, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff8dc';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 36, 0, Math.PI * 2);
    ctx.fill();

    // 4. Twinkling stars
    for (let i = 0; i < 42; i++) {
      const sx = ((i * 211 + 29) % (W - 40)) + 20;
      const sy = ((i * 83 + 18) % 235);
      const alpha = 0.25 + 0.75 * Math.abs(Math.sin(t * 0.0022 + i));
      ctx.fillStyle = `rgba(255, 250, 235, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, i % 4 === 0 ? 2.5 : 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Distant misty hills & pine silhouettes
    ctx.fillStyle = '#152e59';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.57);
    ctx.quadraticCurveTo(W * 0.24, H * 0.37, W * 0.5, H * 0.55);
    ctx.quadraticCurveTo(W * 0.76, H * 0.35, W, H * 0.54);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Soft tree cluster on left & right edges
    drawTreeCluster(75, H * 0.56, 1.05, t);
    drawTreeCluster(W - 85, H * 0.56, 1.1, t);

    // 6. Lush layered green valley meadow
    const meadowBack = ctx.createLinearGradient(0, H * 0.52, 0, H * 0.72);
    meadowBack.addColorStop(0, '#226b54');
    meadowBack.addColorStop(1, '#164d3d');
    ctx.fillStyle = meadowBack;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.56);
    ctx.quadraticCurveTo(W * 0.5, H * 0.50, W, H * 0.57);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    const meadowFront = ctx.createLinearGradient(0, H * 0.65, 0, H);
    meadowFront.addColorStop(0, '#185442');
    meadowFront.addColorStop(1, '#0b2923');
    ctx.fillStyle = meadowFront;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.70);
    ctx.quadraticCurveTo(W * 0.5, H * 0.63, W, H * 0.71);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // 7. Swaying grass tufts & blooming wildflowers
    const blossomPalette = ['#ffd166', '#ff8fab', '#90e0ef', '#fff3b0', '#cdb4db'];
    for (let i = 0; i < 36; i++) {
      const fx = 45 + ((i * 127) % (W - 90));
      const fy = H * 0.63 + ((i * 67) % (H * 0.31));
      const sway = Math.sin(t * 0.0026 + i * 0.8) * 4.2;

      ctx.strokeStyle = '#43aa8b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.quadraticCurveTo(fx + sway * 0.5, fy - 7, fx + sway, fy - 14);
      ctx.stroke();

      ctx.fillStyle = blossomPalette[i % blossomPalette.length];
      ctx.beginPath();
      ctx.arc(fx + sway, fy - 16, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawTreeCluster(cx, baseY, scale, t) {
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(scale, scale);
    const sway = Math.sin(t * 0.0018 + cx) * 2.5;

    const layers = [
      { ox: -34, oy: -12, r: 34, col: '#134238' },
      { ox: 34,  oy: -10, r: 32, col: '#123d34' },
      { ox: 0,   oy: -34, r: 42, col: '#195446' }
    ];

    layers.forEach((l) => {
      ctx.fillStyle = l.col;
      ctx.beginPath();
      ctx.arc(l.ox + sway, l.oy, l.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  function drawAnimal(cfg, x, y, hop, t, isFlying) {
    ctx.save();
    ctx.translate(x, y - hop);

    if (cfg.type === 'butterfly') {
      const flap = Math.sin(t * 0.015 + x) * 0.42;
      ctx.save();
      ctx.rotate(-flap);
      ctx.fillStyle = cfg.body;
      ctx.beginPath();
      ctx.ellipse(-15, -6, 16, 10.5, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cfg.cheek;
      ctx.beginPath();
      ctx.arc(-16, -7, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.rotate(flap);
      ctx.fillStyle = cfg.body;
      ctx.beginPath();
      ctx.ellipse(15, -6, 16, 10.5, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cfg.cheek;
      ctx.beginPath();
      ctx.arc(16, -7, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = cfg.shade;
      ctx.beginPath();
      ctx.arc(-10, 5, 8.5, 0, Math.PI * 2);
      ctx.arc(10, 5, 8.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#241936';
      ctx.fillRect(-2.5, -14, 5, 25);
    } else if (cfg.type === 'bird') {
      const wingTilt = Math.sin(t * 0.013 + x) * 0.35;
      // Soft little wing
      ctx.save();
      ctx.translate(-4, 2);
      ctx.rotate(wingTilt);
      ctx.fillStyle = cfg.shade;
      ctx.beginPath();
      ctx.ellipse(-6, 0, 10, 6, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Round chubby body & head
      ctx.fillStyle = cfg.body;
      ctx.beginPath();
      ctx.arc(0, 2, 16, 0, Math.PI * 2);
      ctx.arc(4, -12, 11.5, 0, Math.PI * 2);
      ctx.fill();

      // Cute beak & blush
      ctx.fillStyle = '#ffb703';
      ctx.beginPath();
      ctx.moveTo(15, -13);
      ctx.lineTo(23, -10);
      ctx.lineTo(15, -7);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = cfg.cheek;
      ctx.beginPath();
      ctx.arc(5, -8, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1b263b';
      ctx.beginPath();
      ctx.arc(8, -14, 2.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (cfg.type === 'rabbit') {
      const earWiggle = Math.sin(t * 0.0085 + x) * 0.12;
      ctx.fillStyle = cfg.body;
      ctx.save();
      ctx.translate(-7, -24);
      ctx.rotate(-0.15 + earWiggle);
      ctx.beginPath();
      ctx.ellipse(0, -15, 6.2, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cfg.cheek;
      ctx.beginPath();
      ctx.ellipse(0, -15, 2.8, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(7, -24);
      ctx.rotate(0.15 - earWiggle);
      ctx.beginPath();
      ctx.ellipse(0, -15, 6.2, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cfg.cheek;
      ctx.beginPath();
      ctx.ellipse(0, -15, 2.8, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = cfg.body;
      ctx.beginPath();
      ctx.ellipse(0, 6, 18.5, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -12, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = cfg.cheek;
      ctx.beginPath();
      ctx.arc(-7.5, -9, 3.2, 0, Math.PI * 2);
      ctx.arc(7.5, -9, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1d2438';
      ctx.beginPath();
      ctx.arc(-5, -14, 2.3, 0, Math.PI * 2);
      ctx.arc(5, -14, 2.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (cfg.type === 'deer') {
      ctx.strokeStyle = '#8d5b34';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-7, -24);
      ctx.lineTo(-13, -36);
      ctx.moveTo(-10, -30);
      ctx.lineTo(-4, -35);
      ctx.moveTo(7, -24);
      ctx.lineTo(13, -36);
      ctx.moveTo(10, -30);
      ctx.lineTo(4, -35);
      ctx.stroke();

      ctx.fillStyle = cfg.body;
      ctx.beginPath();
      ctx.ellipse(0, 8, 21, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -12, 13.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = cfg.cheek;
      ctx.beginPath();
      ctx.arc(-6, 7, 2.8, 0, Math.PI * 2);
      ctx.arc(3, 6, 2.8, 0, Math.PI * 2);
      ctx.arc(9, 9, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1d2438';
      ctx.beginPath();
      ctx.arc(-5, -14, 2.3, 0, Math.PI * 2);
      ctx.arc(5, -14, 2.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Fluffy Squirrel
      ctx.fillStyle = cfg.shade;
      ctx.beginPath();
      ctx.ellipse(-15, 0, 13.5, 19.5, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cfg.body;
      ctx.beginPath();
      ctx.ellipse(2, 7, 15, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(4, -10, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = cfg.cheek;
      ctx.beginPath();
      ctx.arc(8, -7, 2.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1d2438';
      ctx.beginPath();
      ctx.arc(1, -12, 2.2, 0, Math.PI * 2);
      ctx.arc(9, -12, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!isFlying) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.beginPath();
      ctx.ellipse(0, 22, 18, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawGoldenCrown(x, y, scale = 1, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    const grad = ctx.createLinearGradient(0, -24, 0, 8);
    grad.addColorStop(0, '#fff3b0');
    grad.addColorStop(0.5, '#f6c96b');
    grad.addColorStop(1, '#b88428');

    ctx.fillStyle = grad;
    ctx.strokeStyle = '#fff8dc';
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(-22, 6);
    ctx.lineTo(-26, -14);
    ctx.lineTo(-11, -3);
    ctx.lineTo(0, -22);
    ctx.lineTo(11, -3);
    ctx.lineTo(26, -14);
    ctx.lineTo(22, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#4ea8ff';
    ctx.beginPath();
    ctx.arc(0, -4, 3.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff5c8a';
    ctx.beginPath();
    ctx.arc(-13, 0, 2.5, 0, Math.PI * 2);
    ctx.arc(13, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawAngel(x, y, t, holdingCrown) {
    ctx.save();
    ctx.translate(x, y);

    const wingFlap = Math.sin(t * 0.0085) * 0.24;

    ctx.fillStyle = 'rgba(244, 250, 255, 0.94)';
    ctx.save();
    ctx.translate(-10, -6);
    ctx.rotate(-0.35 + wingFlap);
    ctx.beginPath();
    ctx.ellipse(-23, -6, 27, 12.5, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(10, -6);
    ctx.rotate(0.35 - wingFlap);
    ctx.beginPath();
    ctx.ellipse(23, -6, 27, 12.5, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const robeGrad = ctx.createLinearGradient(0, -10, 0, 34);
    robeGrad.addColorStop(0, '#ffffff');
    robeGrad.addColorStop(1, '#cfe6ff');
    ctx.fillStyle = robeGrad;
    ctx.beginPath();
    ctx.moveTo(-12, -8);
    ctx.lineTo(12, -8);
    ctx.lineTo(20, 32);
    ctx.lineTo(-20, 32);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffe5cc';
    ctx.beginPath();
    ctx.arc(0, -18, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -33, 14, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#1f2d4d';
    ctx.beginPath();
    ctx.arc(-4, -19, 1.8, 0, Math.PI * 2);
    ctx.arc(4, -19, 1.8, 0, Math.PI * 2);
    ctx.fill();

    if (holdingCrown) {
      drawGoldenCrown(0, -49, 0.85, Math.sin(t * 0.006) * 0.08);
    }

    ctx.restore();
  }

  function drawSpeechBubble(text, x, y, width, alpha, fontSize = 12) {
    const height = 42;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(255, 248, 220, 0.96)';
    ctx.strokeStyle = '#f6c96b';
    ctx.lineWidth = 2;
    roundRect(ctx, -width / 2, -height / 2, width, height, 12);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-7, height / 2 - 1);
    ctx.lineTo(0, height / 2 + 8);
    ctx.lineTo(7, height / 2 - 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#172746';
    ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  function loopScene(now) {
    const elapsed = now - animStart;
    drawEnchantedNature(now);

    const spacing = 112;
    const totalWidth = (animalConfigs.length - 1) * spacing;
    const startX = (W - totalWidth) / 2;
    const letterBaseY = H * 0.67;

    let firstLetterPos = { x: startX, y: letterBaseY };

    animalConfigs.forEach((cfg, idx) => {
      const delay = idx * 240;
      const p = Math.max(0, Math.min(1, (elapsed - delay) / 1100));
      const eased = easeOutCubic(p);

      const targetX = startX + idx * spacing;
      const targetY = letterBaseY;
      if (idx === 0) firstLetterPos = { x: targetX, y: targetY };

      const startXOff = (idx % 2 === 0 ? -160 : W + 160);
      const curX = startXOff + (targetX - startXOff) * eased;
      const curY = targetY + (1 - eased) * -40;
      const isFlying = cfg.type === 'butterfly' || cfg.type === 'bird';
      const hop = isFlying
        ? Math.sin(now * 0.005 + idx) * 14
        : (p >= 1 ? Math.abs(Math.sin(now * 0.0045 + idx * 0.9)) * 11 : 0);

      drawAnimal(cfg, curX, curY + 26, hop, now, isFlying);

      if (p > 0.15) {
        const letterAlpha = Math.min(1, (p - 0.15) / 0.5);
        const popScale = easeOutBack(Math.min(1, (p - 0.15) / 0.85));
        ctx.save();
        ctx.globalAlpha = letterAlpha;
        ctx.translate(targetX, targetY - 24 - (isFlying ? hop * 0.4 : 0));
        ctx.scale(popScale, popScale);

        ctx.fillStyle = 'rgba(10, 22, 48, 0.88)';
        ctx.strokeStyle = '#f6c96b';
        ctx.lineWidth = 3;
        roundRect(ctx, -38, -42, 76, 84, 16);
        ctx.fill();
        ctx.stroke();

        ctx.font = '900 48px "Cinzel Decorative", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffe6a3';
        ctx.fillText(cfg.letter, 0, 3);
        ctx.restore();
      }
    });

    animalConfigs.forEach((cfg, idx) => {
      const delay = idx * 240;
      const p = Math.max(0, Math.min(1, (elapsed - delay) / 1100));
      if (p > 0.72) {
        const alpha = Math.min(1, (p - 0.72) / 0.28);
        const targetX = startX + idx * spacing;
        const bubbleY = 418 + (idx % 2) * 24;
        drawSpeechBubble('I love you Nabeeha!', targetX, bubbleY, 108, alpha, 10);
      }
    });

    const angelP = Math.max(0, Math.min(1, (elapsed - 2100) / 1400));
    const angelEase = easeOutCubic(angelP);
    const crownLanded = angelP >= 0.92;

    if (elapsed > 1900) {
      const angelTargetX = firstLetterPos.x + 6;
      const angelTargetY = firstLetterPos.y - 128;
      const ax = angelTargetX + (1 - angelEase) * 120;
      const ay = -90 + (angelTargetY + 90) * angelEase + Math.sin(now * 0.004) * 6;
      drawAngel(ax, ay, now, !crownLanded);
      if (angelP > 0.35) {
        drawSpeechBubble('I love you Nabeeha!', ax + 100, ay - 45, 170, Math.min(1, (angelP - 0.35) / 0.3), 12);
      }
    }

    if (crownLanded) {
      const bob = Math.sin(now * 0.004) * 3;
      drawGoldenCrown(firstLetterPos.x, firstLetterPos.y - 76 + bob, 1.05, 0);
    }

    const msgP = Math.max(0, Math.min(1, (elapsed - 3100) / 900));
    if (msgP > 0) {
      ctx.save();
      ctx.globalAlpha = msgP;
      ctx.translate(W / 2, H * 0.16);

      ctx.font = '900 46px "Cinzel Decorative", serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff1bd';
      ctx.shadowColor = 'rgba(246, 201, 107, 0.72)';
      ctx.shadowBlur = 22;
      ctx.fillText('I LOVE YOU, NABEEHA', 0, 0);

      ctx.shadowBlur = 0;
      ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#cbe4ff';
      ctx.fillText('“I love you Nabeeha!” — cheered every little friend in the meadow 💙✨', 0, 38);
      ctx.restore();
    }

    // Drifting blossom petals
    petals.forEach((pt) => {
      pt.y += pt.speedY;
      pt.swayPhase += 0.025;
      pt.rot += 0.02;
      if (pt.y > H * 0.95) {
        pt.y = -10;
        pt.x = (pt.x + 120) % W;
      }
      const px = pt.x + Math.sin(pt.swayPhase) * 18;
      ctx.save();
      ctx.translate(px, pt.y);
      ctx.rotate(pt.rot);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.size, pt.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Glowing meadow fireflies
    fireflies.forEach((ff) => {
      ff.phase += ff.speed;
      const alpha = 0.25 + 0.75 * Math.abs(Math.sin(ff.phase));
      const fx = ff.x + Math.sin(ff.phase * 0.5) * ff.driftX;
      const fy = ff.y + Math.cos(ff.phase * 0.7) * 10;
      ctx.fillStyle = `rgba(255, 236, 170, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(fx, fy, ff.r, 0, Math.PI * 2);
      ctx.fill();
    });

    animFrameId = requestAnimationFrame(loopScene);
  }

  function start() {
    stop();
    initAmbientLife();
    animStart = performance.now();
    animFrameId = requestAnimationFrame(loopScene);
  }

  function stop() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  }

  function toDataURL() {
    return canvas.toDataURL('image/png');
  }

  return { start, stop, toDataURL };
})();
