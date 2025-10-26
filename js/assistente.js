// Assistente Page JavaScript

function goBack() {
  window.location.href = 'home.html';
}

function openSettings() {
  window.location.href = 'setting.html';
}

function playMessage(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
  }
}

function startBreathingExercise() {
  if (confirm('Gostaria de iniciar um exercício de respiração de 3 minutos?')) {
    alert('Iniciando exercício de respiração guiada...');
    // Aqui poderia abrir uma tela de exercício de respiração
  }
}

function quickAction(action) {
  const actions = {
    mood: 'Estou me sentindo meio para baixo hoje. O que você sugere?',
    meditation: 'Você pode me guiar em uma meditação rápida?'
  };
  
  if (actions[action]) {
    addUserMessage(actions[action]);
    addPoints(5);
    showPointsNotification(5, 'Ação Rápida!', 'Cuidando do bem-estar');
    setTimeout(() => {
      const responses = {
        mood: 'Entendo como você está se sentindo. Vamos trabalhar juntos para melhorar seu dia. Que tal começarmos com algumas técnicas de relaxamento?',
        meditation: 'Claro! Vou te guiar em uma meditação de 5 minutos. Encontre um local confortável e vamos começar.'
      };
      addAIMessage(responses[action]);
    }, 1000);
  }
}

function sendMessage() {
  const input = document.getElementById('messageInput');
  const message = input.value.trim();
  if (message) {
    // Add user message to chat
    addUserMessage(message);
    input.value = '';
    
    // Award points for interaction
    addPoints(5);
    showPointsNotification(5, 'Conversa Ativa!', 'Continue interagindo');
    
    // Simulate AI response based on message content
    setTimeout(() => {
      let response = 'Entendo sua situação. Como posso ajudá-lo melhor hoje?';
      
      if (message.toLowerCase().includes('ansioso') || message.toLowerCase().includes('estresse')) {
        response = 'Percebo que você está se sentindo ansioso. Vamos tentar algumas técnicas de respiração para te ajudar a se acalmar.';
      } else if (message.toLowerCase().includes('triste') || message.toLowerCase().includes('para baixo')) {
        response = 'Sinto muito que você esteja se sentindo assim. Lembre-se que é normal ter dias difíceis. Que tal conversarmos sobre o que pode estar te incomodando?';
      } else if (message.toLowerCase().includes('medita') || message.toLowerCase().includes('relaxar')) {
        response = 'Excelente ideia! A meditação é uma ferramenta poderosa para o bem-estar. Posso te guiar em um exercício agora mesmo.';
      }
      
      addAIMessage(response);
    }, 1000);
  }
}

function startVoiceInput() {
  if ('webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.continuous = false;
    
    recognition.onresult = function(event) {
      const transcript = event.results[0][0].transcript;
      document.getElementById('messageInput').value = transcript;
    };
    
    recognition.start();
  } else {
    alert('Reconhecimento de voz não suportado neste navegador.');
  }
}

function addUserMessage(message) {
  const chatArea = document.querySelector('main .space-y-4');
  const userMsg = `
    <div class="flex items-start gap-3 justify-end">
      <div class="flex-1 flex flex-col items-end">
        <div class="bg-primary rounded-2xl rounded-tr-md px-4 py-3 shadow-sm max-w-[280px]">
          <p class="text-white text-sm leading-relaxed">${message}</p>
        </div>
        <div class="flex items-center gap-2 mt-2">
          <span class="text-text-muted-light dark:text-text-muted-dark text-xs">Você • Agora</span>
        </div>
      </div>
      <div class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shrink-0 mt-1">
        <span class="text-white font-bold text-xs">M</span>
      </div>
    </div>
  `;
  chatArea.insertAdjacentHTML('beforeend', userMsg);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function addAIMessage(message) {
  const chatArea = document.querySelector('main .space-y-4');
  const aiMsg = `
    <div class="flex items-start gap-3">
      <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-green-400 flex items-center justify-center shrink-0 mt-1">
        <span class="text-white font-bold text-xs">AI</span>
      </div>
      <div class="flex-1">
        <div class="bg-surface-light dark:bg-surface-dark rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
          <p class="text-text-light dark:text-text-dark text-sm leading-relaxed">${message}</p>
        </div>
        <div class="flex items-center gap-2 mt-2">
          <button onclick="playMessage('${message}')" class="flex items-center gap-1 text-text-muted-light dark:text-text-muted-dark hover:text-primary transition-colors text-xs">
            <span class="material-symbols-outlined text-sm">volume_up</span>
            Ouvir
          </button>
          <span class="text-text-muted-light dark:text-text-muted-dark text-xs">Agora</span>
        </div>
      </div>
    </div>
  `;
  chatArea.insertAdjacentHTML('beforeend', aiMsg);
  chatArea.scrollTop = chatArea.scrollHeight;
}

// Enter key to send message
document.addEventListener('DOMContentLoaded', function() {
  const messageInput = document.getElementById('messageInput');
  if (messageInput) {
    messageInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
  }
});