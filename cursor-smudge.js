const canvas = document.createElement('canvas');
canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.pointerEvents = 'none';
canvas.style.zIndex = '9999';
document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;
let lastX = mouseX;
let lastY = mouseY;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  // lekko przyciemniamy poprzednie ślady, żeby powstawał efekt „zanikania smugi”
  ctx.fillStyle = 'rgba(0,0,0,0)'; // tło nie przyciemnia, można dodać alpha np. 0.05 dla lekkiego rozmycia
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // rysujemy linię między poprzednią a aktualną pozycją kursora
  ctx.strokeStyle = 'rgba(255,105,180,0.5)'; // różowa, półprzezroczysta
  ctx.lineWidth = 8; // grubość smugi
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(mouseX, mouseY);
  ctx.stroke();

  lastX += (mouseX - lastX) * 0.2; // płynna interpolacja
  lastY += (mouseY - lastY) * 0.2;

  requestAnimationFrame(animate);
}

animate();