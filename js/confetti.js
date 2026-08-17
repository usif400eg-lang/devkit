/**
 * DevKit — Micro Sparkle / Confetti Particle Burst FX
 */

export function triggerSparkles(x, y) {
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.left = `${x || window.innerWidth / 2}px`;
  container.style.top = `${y || window.innerHeight / 2}px`;
  container.style.pointerEvents = 'none';
  container.style.zIndex = '9999';
  document.body.appendChild(container);

  const colors = ['#00f2fe', '#4facfe', '#9d4edd', '#f72585', '#10b981', '#ffffff'];
  const count = 18;

  for (let i = 0; i < count; i++) {
    const spark = document.createElement('div');
    const angle = (i / count) * 2 * Math.PI + (Math.random() - 0.5) * 0.5;
    const distance = Math.random() * 60 + 30;
    const size = Math.random() * 5 + 3;
    const color = colors[Math.floor(Math.random() * colors.length)];

    spark.style.position = 'absolute';
    spark.style.width = `${size}px`;
    spark.style.height = `${size}px`;
    spark.style.borderRadius = '50%';
    spark.style.backgroundColor = color;
    spark.style.boxShadow = `0 0 8px ${color}`;
    spark.style.transform = 'translate(-50%, -50%) scale(1)';
    spark.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    spark.style.opacity = '1';

    container.appendChild(spark);

    setTimeout(() => {
      const destX = Math.cos(angle) * distance;
      const destY = Math.sin(angle) * distance;
      spark.style.transform = `translate(${destX}px, ${destY}px) scale(0)`;
      spark.style.opacity = '0';
    }, 10);
  }

  setTimeout(() => {
    container.remove();
  }, 600);
}
