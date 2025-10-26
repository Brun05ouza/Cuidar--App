// Home Page JavaScript

function openRewards() {
  window.location.href = 'recompensas.html';
}

function closeRewardsModal() {
  document.getElementById('rewardsModal').classList.add('hidden');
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
      'homeoffice': 'Home Office 1 Dia'
    };
    
    showRedeemNotification(rewards[type], cost);
    updatePointsDisplay();
  } else {
    showErrorNotification(`Você precisa de ${cost} pontos`, `Você tem apenas ${currentPoints} pontos`);
  }
}

function startMindfulness() {
  const lastMindfulness = localStorage.getItem('lastMindfulness');
  const now = new Date().getTime();
  const twoHours = 2 * 60 * 60 * 1000; // 2 horas em milliseconds
  
  if (lastMindfulness && (now - parseInt(lastMindfulness)) < twoHours) {
    const timeLeft = twoHours - (now - parseInt(lastMindfulness));
    const minutesLeft = Math.ceil(timeLeft / (60 * 1000));
    showErrorNotification('Aguarde um pouco', `Próxima sessão em ${minutesLeft} minutos`);
    return;
  }
  
  localStorage.setItem('lastMindfulness', now.toString());
  addPoints(5);
  showPointsNotification(5, 'Mindfulness Ativo!', 'Sessão iniciada com sucesso');
}

function openWellness() {
  addPoints(10);
  showPointsNotification(10, 'Bem-estar!', 'Cuidando de você');
  setTimeout(() => {
    window.location.href = 'bem-estar.html';
  }, 1500);
}

function showMotivationalQuote() {
  const quotes = [
    "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
    "Sua saúde mental é uma prioridade. Seu bem-estar é essencial.",
    "Cada pequeno passo em direção ao autocuidado é uma vitória.",
    "Você é mais forte do que imagina e mais capaz do que acredita.",
    "Respire fundo. Você conseguiu chegar até aqui, vai conseguir seguir em frente.",
    "O equilíbrio não é algo que você encontra, é algo que você cria.",
    "Cuidar de si mesmo não é egoísmo, é necessário."
  ];
  
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById('motivationalText').textContent = `"${randomQuote}"`;
  document.getElementById('motivationalModal').classList.remove('hidden');
  
  // Trigger animation
  const modalContent = document.getElementById('modalContent');
  modalContent.classList.remove('modal-enter');
  setTimeout(() => modalContent.classList.add('modal-enter'), 10);
}

function closeMotivationalModal() {
  document.getElementById('motivationalModal').classList.add('hidden');
}

function logout() {
  showLogoutModal();
}

function showLogoutModal() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50';
  modal.innerHTML = `
    <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-fadeIn">
      <div class="text-center">
        <div class="text-6xl mb-4">👋</div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Até logo!</h3>
        <p class="text-gray-600 dark:text-gray-300 mb-6">Obrigado por cuidar do seu bem-estar conosco. Volte sempre!</p>
        <div class="flex gap-3">
          <button onclick="closeLogoutModal()" class="flex-1 py-3 px-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
            Cancelar
          </button>
          <button onclick="confirmLogout()" class="flex-1 py-3 px-4 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors">
            Sair
          </button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function closeLogoutModal() {
  const modal = document.querySelector('.fixed.inset-0');
  if (modal) modal.remove();
}

function confirmLogout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userCPF');
  localStorage.removeItem('userName');
  localStorage.removeItem('todayMood');
  window.location.href = 'login.html';
}

// Check authentication and setup status
window.addEventListener('load', function() {
  // Check if user is logged in
  if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'login.html';
    return;
  }
  
  // Initialize points display
  updatePointsDisplay();
  
  // Initialize questionnaire timer
  updateQuestionnaireTimer();
  
  // Award daily login points
  const today = new Date().toDateString();
  const lastLogin = localStorage.getItem('lastLoginDate');
  if (lastLogin !== today) {
    addPoints(10);
    localStorage.setItem('lastLoginDate', today);
    setTimeout(() => {
      showPointsNotification(10, 'Login Diário!', 'Bem-vindo de volta');
    }, 1000);
  }
});

// Função para calcular e exibir o tempo para o próximo questionário
function updateQuestionnaireTimer() {
  const lastQuestionnaire = localStorage.getItem('lastQuestionnaireDate');
  const now = new Date();
  
  let nextQuestionnaireDate;
  
  if (lastQuestionnaire) {
    // Se já fez um questionário, calcular próxima semana
    const lastDate = new Date(lastQuestionnaire);
    nextQuestionnaireDate = new Date(lastDate.getTime() + 7 * 24 * 60 * 60 * 1000); // +7 dias
  } else {
    // Se nunca fez, pode fazer agora
    nextQuestionnaireDate = now;
  }
  
  const timeDiff = nextQuestionnaireDate.getTime() - now.getTime();
  const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  
  const timerElement = document.getElementById('nextQuestionnaireTime');
  
  if (daysLeft <= 0) {
    timerElement.textContent = 'Disponível agora!';
    timerElement.className = 'text-green-600 dark:text-green-400 text-xs font-medium';
  } else if (daysLeft === 1) {
    timerElement.textContent = 'Próximo amanhã';
  } else {
    timerElement.textContent = `Próximo em ${daysLeft} dias`;
  }
}

// Atualizar o timer a cada minuto
setInterval(updateQuestionnaireTimer, 60000);