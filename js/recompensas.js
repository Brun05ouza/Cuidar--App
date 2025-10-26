// Recompensas Page JavaScript

function updatePointsDisplay() {
  const points = getUserPoints();
  document.getElementById('userPoints').textContent = points;
}

function addRewardToHistory(rewardName, points) {
  const history = JSON.parse(localStorage.getItem('rewardHistory') || '[]');
  const newEntry = {
    reward: rewardName,
    points: points,
    date: new Date().toLocaleDateString('pt-BR')
  };
  history.unshift(newEntry);
  if (history.length > 5) history.pop(); // Keep only last 5
  localStorage.setItem('rewardHistory', JSON.stringify(history));
  updateHistoryDisplay();
}

function updateHistoryDisplay() {
  const history = JSON.parse(localStorage.getItem('rewardHistory') || '[]');
  const container = document.getElementById('rewardHistory');
  
  if (history.length === 0) {
    container.innerHTML = '<p class="text-center py-4">Nenhum resgate ainda</p>';
    return;
  }
  
  container.innerHTML = history.map(entry => `
    <div class="flex justify-between items-center py-2 border-b border-surface-subtle-light dark:border-surface-subtle-dark last:border-b-0">
      <span>${entry.reward}</span>
      <div class="text-right">
        <span class="text-red-500">-${entry.points} pts</span>
        <div class="text-xs">${entry.date}</div>
      </div>
    </div>
  `).join('');
}

function redeemReward(type, cost) {
  const currentPoints = getUserPoints();
  if (currentPoints >= cost) {
    setUserPoints(currentPoints - cost);
    
    const rewards = {
      'cafe': 'Café Grátis',
      'almoco': 'Desconto 20% no Almoço',
      'academia': 'Academia 1 Semana',
      'vale': 'Vale Presente R$50',
      'homeoffice': 'Home Office 1 Dia',
      'folga': 'Dia de Folga Extra'
    };
    
    addRewardToHistory(rewards[type], cost);
    
    showRedeemNotification(rewards[type], cost);
    updatePointsDisplay();
  } else {
    showErrorNotification(`Você precisa de ${cost} pontos`, `Você tem apenas ${currentPoints} pontos`);
  }
}

function goBack() {
  window.location.href = 'home.html';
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

// Initialize page
window.addEventListener('load', function() {
  updatePointsDisplay();
  updateHistoryDisplay();
});