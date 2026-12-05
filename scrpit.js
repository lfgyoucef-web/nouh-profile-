/* ============ Signal Map Canvas Animation ============ */
(function() {
  const canvas = document.getElementById('signalCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let centerX, centerY;
  let angle = 0;
  let orbitDots = [];
  const dotCount = 6;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width - 40;
    height = rect.height - 40;
    canvas.width = width;
    canvas.height = height;
    centerX = width / 2;
    centerY = height / 2;

    orbitDots = [];
    for (let i = 0; i < dotCount; i++) {
      orbitDots.push({
        angle: (i / dotCount) * Math.PI * 2,
        radius: 85 + Math.random() * 15,
        speed: 0.0008 + Math.random() * 0.001,
        size: 2 + Math.random() * 2
      });
    }
  }

  window.addEventListener('resize', resize);
  resize();

  function drawGrid() {
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.08)';
    ctx.lineWidth = 1;

    // Concentric circles
    for (let r = 30; r < Math.min(width, height) / 2; r += 30) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Cross lines
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    // Corner brackets
    const s = 40;
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';

    // TL
    ctx.beginPath();
    ctx.moveTo(30, 30);
    ctx.lineTo(30 + s, 30);
    ctx.moveTo(30, 30);
    ctx.lineTo(30, 30 + s);
    ctx.stroke();

    // TR
    ctx.beginPath();
    ctx.moveTo(width - 30, 30);
    ctx.lineTo(width - 30 - s, 30);
    ctx.moveTo(width - 30, 30);
    ctx.lineTo(width - 30, 30 + s);
    ctx.stroke();

    // BL
    ctx.beginPath();
    ctx.moveTo(30, height - 30);
    ctx.lineTo(30 + s, height - 30);
    ctx.moveTo(30, height - 30);
    ctx.lineTo(30, height - 30 - s);
    ctx.stroke();

    // BR
    ctx.beginPath();
    ctx.moveTo(width - 30, height - 30);
    ctx.lineTo(width - 30 - s, height - 30);
    ctx.moveTo(width - 30, height - 30);
    ctx.lineTo(width - 30, height - 30 - s);
    ctx.stroke();
  }

  function drawHexagon() {
    const r = 42;
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angle * 0.5);

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const x = r * Math.cos(i * Math.PI / 3);
      const y = r * Math.sin(i * Math.PI / 3);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    // Glow
    ctx.shadowColor = 'rgba(212, 175, 55, 0.4)';
    ctx.shadowBlur = 15;
    ctx.stroke();

    ctx.restore();
  }

  function drawOrbitDots() {
    orbitDots.forEach((dot, i) => {
      dot.angle += dot.speed;
      const x = centerX + Math.cos(dot.angle) * dot.radius;
      const y = centerY + Math.sin(dot.angle) * dot.radius;

      // Connection line to center
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(x, y);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Dot
      ctx.beginPath();
      ctx.arc(x, y, dot.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(212, 175, 55, 0.8)';
      ctx.fill();
      ctx.shadowColor = 'rgba(212, 175, 55, 0.6)';
      ctx.shadowBlur = 8;
      ctx.fill();
    });
  }

  function drawCenterLetter() {
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angle * 0.2);

    ctx.font = 'bold 40px "Courier New", monospace';
    ctx.fillStyle = '#050505';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', 0, 0);

    // Gold border around letter
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.6)';
    ctx.lineWidth = 2;
    ctx.strokeText('N', 0, 0);

    ctx.restore();
  }

  function drawScanLine() {
    const gradient = ctx.createLinearGradient(0, -height/2, 0, height/2);
    gradient.addColorStop(0, 'rgba(212, 175, 55, 0)');
    gradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.15)');
    gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');

    const y = (Date.now() % 4000) / 4000 * height - height/2;
    ctx.fillStyle = gradient;
    ctx.fillRect(0, y - 2, width, 4);
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    angle += 0.002;

    drawGrid();
    drawOrbitDots();
    drawHexagon();
    drawCenterLetter();
    drawScanLine();

    requestAnimationFrame(animate);
  }

  animate();
})();
