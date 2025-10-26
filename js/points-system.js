// Points System JavaScript

// Sistema de Pontos
function getUserPoints() {
  return parseInt(localStorage.getItem('userPoints') || '250');
}

function setUserPoints(points) {
  localStorage.setItem('userPoints', points.toString());
  updatePointsDisplay();
}

function addPoints(points) {
  const current = getUserPoints();
  setUserPoints(current + points);
}

function showPointsNotification(points, title, message) {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = 'points-notification';
  notification.innerHTML = `
    <div class="points-icon">🎆</div>
    <div class="points-amount">+${points} pontos</div>
    <div class="points-message">
      <div style="font-weight: 600; margin-bottom: 4px;">${title}</div>
      <div>${message}</div>
    </div>
  `;
  
  // Add sparkles
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'points-sparkle';
    const angle = (i * 45) * Math.PI / 180;
    const distance = 60;
    sparkle.style.left = `${50 + Math.cos(angle) * distance}%`;
    sparkle.style.top = `${50 + Math.sin(angle) * distance}%`;
    sparkle.style.animationDelay = `${i * 0.1}s`;
    notification.appendChild(sparkle);
  }
  
  document.body.appendChild(notification);
  
  // Show animation
  setTimeout(() => notification.classList.add('show'), 10);
  
  // Hide after delay
  setTimeout(() => {
    notification.classList.add('hide');
    setTimeout(() => document.body.removeChild(notification), 400);
  }, 2000);
}

function showRedeemNotification(rewardName, cost) {
  const notification = document.createElement('div');
  notification.className = 'points-notification';
  notification.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
  notification.innerHTML = `
    <div class="points-icon">🎁</div>
    <div class="points-amount">-${cost} pontos</div>
    <div class="points-message">
      <div style="font-weight: 600; margin-bottom: 4px;">Resgate Realizado!</div>
      <div>${rewardName}</div>
      <div style="font-size: 12px; margin-top: 8px; opacity: 0.9;">Código enviado por email em 24h</div>
    </div>
  `;
  
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'points-sparkle';
    const angle = (i * 45) * Math.PI / 180;
    const distance = 60;
    sparkle.style.left = `${50 + Math.cos(angle) * distance}%`;
    sparkle.style.top = `${50 + Math.sin(angle) * distance}%`;
    sparkle.style.animationDelay = `${i * 0.1}s`;
    notification.appendChild(sparkle);
  }
  
  document.body.appendChild(notification);
  setTimeout(() => notification.classList.add('show'), 10);
  setTimeout(() => {
    notification.classList.add('hide');
    setTimeout(() => document.body.removeChild(notification), 400);
  }, 3000);
}

function showErrorNotification(title, message) {
  const notification = document.createElement('div');
  notification.className = 'points-notification';
  notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
  notification.innerHTML = `
    <div class="points-icon">❌</div>
    <div class="points-amount">Pontos Insuficientes</div>
    <div class="points-message">
      <div style="font-weight: 600; margin-bottom: 4px;">${title}</div>
      <div>${message}</div>
    </div>
  `;
  
  document.body.appendChild(notification);
  setTimeout(() => notification.classList.add('show'), 10);
  setTimeout(() => {
    notification.classList.add('hide');
    setTimeout(() => document.body.removeChild(notification), 400);
  }, 2500);
}

function updatePointsDisplay() {
  const points = getUserPoints();
  const userPointsEl = document.getElementById('userPoints');
  if (userPointsEl) userPointsEl.textContent = points;
  const modalPoints = document.getElementById('modalPoints');
  if (modalPoints) modalPoints.textContent = points;
}