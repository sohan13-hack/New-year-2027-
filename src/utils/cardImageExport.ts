/**
 * Renders a personalized high-resolution PNG "2026 Funny Rewind" greeting card
 * onto an offscreen HTML5 Canvas and downloads it as "happy-new-year-2027-rewind.png".
 */

interface CardExportOptions {
  receiverName: string;
  senderName: string;
}

export function saveGreetingCardAsImage({
  receiverName,
  senderName,
}: CardExportOptions): void {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const safeReceiver = receiverName.trim() || 'Friend';
  const safeSender = senderName.trim() || 'Your Friend';

  // 1. Loud Neon Scrapbook Background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0C0924');
  bg.addColorStop(0.5, '#1D104A');
  bg.addColorStop(1, '#2D1042');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Ambient Neon Glows
  const glowPink = ctx.createRadialGradient(200, 260, 20, 200, 260, 440);
  glowPink.addColorStop(0, 'rgba(255, 77, 141, 0.32)');
  glowPink.addColorStop(1, 'rgba(255, 77, 141, 0)');
  ctx.fillStyle = glowPink;
  ctx.fillRect(0, 0, width, height);

  const glowMint = ctx.createRadialGradient(860, 1020, 20, 860, 1020, 420);
  glowMint.addColorStop(0, 'rgba(52, 211, 153, 0.25)');
  glowMint.addColorStop(1, 'rgba(52, 211, 153, 0)');
  ctx.fillStyle = glowMint;
  ctx.fillRect(0, 0, width, height);

  // 2. Confetti & Fireworks Accents
  const colors = ['#FF4D8D', '#FFD166', '#34D399', '#38BDF8', '#A78BFA'];
  for (let i = 0; i < 85; i++) {
    const cx = ((i * 313) % 1020) + 30;
    const cy = ((i * 547) % 1290) + 30;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((i * 37) % 360);
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(-10, -5, 20, 10);
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  // Firework starbursts
  const bursts = [
    { x: 180, y: 190, c: '#FFD166' },
    { x: 900, y: 210, c: '#34D399' },
    { x: 880, y: 520, c: '#FF4D8D' },
  ];
  bursts.forEach((b) => {
    for (let k = 0; k < 16; k++) {
      const a = (Math.PI * 2 * k) / 16;
      const len = k % 2 === 0 ? 58 : 34;
      ctx.strokeStyle = b.c;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(b.x + Math.cos(a) * 12, b.y + Math.sin(a) * 12);
      ctx.lineTo(b.x + Math.cos(a) * len, b.y + Math.sin(a) * len);
      ctx.stroke();
    }
  });

  // 3. Scrapbook Mini Sticker Row at Top
  const stickers = [
    { text: 'HUSS!', bg: '#FF6B35', fg: '#FFFFFF', x: 250, y: 310, rot: -0.14 },
    { text: '6... 7', bg: '#34D399', fg: '#064E3B', x: 540, y: 270, rot: 0.06 },
    { text: 'CAMPEONES', bg: '#FFD166', fg: '#5C0915', x: 830, y: 320, rot: 0.12 },
  ];
  stickers.forEach((st) => {
    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.rotate(st.rot);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(-122, -40, 244, 80, 24);
    ctx.fill();

    ctx.fillStyle = st.bg;
    ctx.beginPath();
    ctx.roundRect(-114, -32, 228, 64, 18);
    ctx.fill();

    ctx.fillStyle = st.fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 30px "Fredoka", system-ui, sans-serif';
    ctx.fillText(st.text, 0, 2);
    ctx.restore();
  });

  // 4. Main Glass Card Frame
  const cardX = 84;
  const cardY = 440;
  const cardW = width - 168;
  const cardH = 770;

  ctx.fillStyle = 'rgba(20, 15, 52, 0.86)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 42);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#38BDF8';
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('2026 FUNNY REWIND · WELCOME 2027', width / 2, cardY + 86);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 66px "Fredoka", system-ui, sans-serif';
  ctx.fillText('Happy New Year 2027,', width / 2, cardY + 205);

  ctx.fillStyle = '#FFD166';
  ctx.font = '700 72px "Fredoka", system-ui, sans-serif';
  ctx.fillText(`${safeReceiver}!`, width / 2, cardY + 295);

  // Highlighted Punchline Sticker
  ctx.save();
  ctx.translate(width / 2, cardY + 425);
  ctx.rotate(-0.025);
  ctx.fillStyle = '#FF4D8D';
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(-295, -52, 590, 104, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 42px "Fredoka", system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('Less huss, more party.', 0, 2);
  ctx.restore();

  // Golden Boot / Trophy note
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Here’s to 10-goal energy & championship nights!', width / 2, cardY + 575);

  ctx.fillStyle = '#34D399';
  ctx.font = '700 32px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`With love from ${safeSender}`, width / 2, cardY + 675);

  // Download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `2026-funny-rewind-${safeReceiver.toLowerCase().replace(/[^a-z0-9]+/g, '-') || '2027'}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
