
document.getElementById('cake-container').addEventListener('click', () => {
  document.querySelectorAll('.flame').forEach(f => f.style.display = 'none');
  document.getElementById('surprise').classList.remove('hidden');
  startHearts();
});

// Kalpler
function startHearts() {
  const canvas = document.getElementById("hearts");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let hearts = [];
  function Heart() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + Math.random() * 100;
    this.size = Math.random() * 20 + 10;
    this.speed = Math.random() * 2 + 1;
    this.alpha = 1;
  }

  function drawHeart(x, y, size, alpha) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x, y - size / 2, x - size, y - size, x, y - size * 1.5);
    ctx.bezierCurveTo(x + size, y - size, x, y - size / 2, x, y);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach((heart, i) => {
      heart.y -= heart.speed;
      heart.alpha -= 0.005;
      drawHeart(heart.x, heart.y, heart.size, heart.alpha);
      if (heart.alpha <= 0) {
        hearts[i] = new Heart();
      }
    });
    requestAnimationFrame(animate);
  }

  for (let i = 0; i < 100; i++) {
    hearts.push(new Heart());
  }
  animate();
}

function showNote() {
  document.getElementById('gift-box').classList.add('hidden');
  document.getElementById('note').classList.remove('hidden');
  setTimeout(() => {
    document.getElementById('note').classList.add('hidden');
    document.getElementById('surprise').classList.remove('hidden');
  }, 6000);
}

// Değişiklik: mumlar sönünce önce hediye kutusu gösterilecek
document.getElementById('cake-container').addEventListener('click', () => {
  document.querySelectorAll('.flame').forEach(f => f.style.display = 'none');
  document.getElementById('cake-container').classList.add('hidden');
  document.getElementById('gift-box').classList.remove('hidden');
  startHearts();
});
