// Zeichnet das App-Symbol und setzt es als iPhone-Home-Bildschirm-Symbol
(function () {
  const n = 180, k = n / 512, c = document.createElement('canvas');
  c.width = c.height = n;
  const g = c.getContext('2d');
  g.fillStyle = '#1f7a5c'; g.fillRect(0, 0, n, n);
  g.fillStyle = '#f6f4ef'; g.beginPath(); g.arc(256 * k, 270 * k, 170 * k, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#dcd9d1'; g.lineWidth = 10 * k; g.beginPath(); g.arc(256 * k, 270 * k, 120 * k, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#1f7a5c'; g.beginPath(); g.moveTo(200 * k, 300 * k);
  g.bezierCurveTo(200 * k, 200 * k, 290 * k, 170 * k, 330 * k, 180 * k);
  g.bezierCurveTo(330 * k, 260 * k, 280 * k, 320 * k, 200 * k, 300 * k); g.fill();
  g.strokeStyle = '#f6f4ef'; g.lineWidth = 8 * k; g.beginPath(); g.moveTo(205 * k, 297 * k);
  g.bezierCurveTo(250 * k, 260 * k, 290 * k, 220 * k, 325 * k, 185 * k); g.stroke();
  g.fillStyle = '#f29e3d'; g.beginPath(); g.arc(330 * k, 320 * k, 26 * k, 0, Math.PI * 2); g.fill();
  const url = c.toDataURL('image/png');
  for (const rel of ['apple-touch-icon', 'icon']) {
    const l = document.createElement('link'); l.rel = rel; l.href = url; document.head.appendChild(l);
  }
})();
