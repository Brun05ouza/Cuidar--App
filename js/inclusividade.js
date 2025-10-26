// Inclusividade Page JavaScript

// CSS para animação da notificação
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translate(-50%, -60%) scale(0.9);
    }
    to {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
  }
`;
document.head.appendChild(style);

function goBack() {
  window.location.href = 'setting.html';
}

function setFontSize(size) {
  const sizes = { small: 0.9, medium: 1, large: 1.2 };
  const names = { small: 'Pequeno', medium: 'Médio', large: 'Grande' };
  
  document.body.style.fontSize = `${16 * sizes[size]}px`;
  document.getElementById('currentSize').textContent = names[size];
  localStorage.setItem('fontSize', size);
  
  // Update button styles
  document.querySelectorAll('[onclick^="setFontSize"]').forEach(btn => {
    btn.className = btn.className.replace('btn-primary', 'btn-secondary');
  });
  document.querySelector(`[onclick="setFontSize('${size}')"]`).className = 
    document.querySelector(`[onclick="setFontSize('${size}')"]`).className.replace('btn-secondary', 'btn-primary');
}

function testScreenReader() {
  if ('speechSynthesis' in window) {
    const text = 'Esta é uma demonstração da funcionalidade de leitura de tela. O sistema pode ler todo o conteúdo da aplicação para você.';
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  } else {
    alert('Leitura de tela não suportada neste navegador.');
  }
}

function saveSettings() {
  const contrast = document.getElementById('contrastToggle').checked;
  const voiceNav = document.getElementById('voiceNavToggle').checked;
  const screenReader = document.getElementById('screenReaderToggle').checked;
  
  localStorage.setItem('highContrast', contrast);
  localStorage.setItem('voiceNavigation', voiceNav);
  localStorage.setItem('screenReader', screenReader);
  
  // Apply high contrast
  if (contrast) {
    document.documentElement.classList.add('high-contrast');
  } else {
    document.documentElement.classList.remove('high-contrast');
  }
  
  // Criar notificação personalizada
  const notification = document.createElement('div');
  notification.innerHTML = `
    <div style="
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: linear-gradient(135deg, #1dc962, #16a34a);
      color: white;
      padding: 20px 30px;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(29, 201, 98, 0.3);
      z-index: 1000;
      text-align: center;
      font-weight: 600;
      animation: slideIn 0.3s ease-out;
    ">
      <div style="font-size: 24px; margin-bottom: 8px;">✨</div>
      <div>Configurações salvas!</div>
      <div style="font-size: 14px; opacity: 0.9; margin-top: 4px;">Suas preferências foram aplicadas</div>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 2500);
}

// Load saved settings
window.addEventListener('load', function() {
  const fontSize = localStorage.getItem('fontSize') || 'medium';
  const contrast = localStorage.getItem('highContrast') === 'true';
  const voiceNav = localStorage.getItem('voiceNavigation') === 'true';
  const screenReader = localStorage.getItem('screenReader') === 'true';
  
  // Apply font size
  setFontSize(fontSize);
  
  // Apply settings
  document.getElementById('contrastToggle').checked = contrast;
  document.getElementById('voiceNavToggle').checked = voiceNav;
  document.getElementById('screenReaderToggle').checked = screenReader;
  
  if (contrast) {
    document.documentElement.classList.add('high-contrast');
  }
  
  // Voice navigation listener
  if (voiceNav && 'webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.continuous = true;
    
    recognition.onresult = function(event) {
      const command = event.results[event.results.length - 1][0].transcript.toLowerCase();
      
      if (command.includes('início') || command.includes('home')) {
        window.location.href = 'home.html';
      } else if (command.includes('assistente') || command.includes('chat')) {
        window.location.href = 'assistente.html';
      } else if (command.includes('configurações') || command.includes('perfil')) {
        window.location.href = 'setting.html';
      }
    };
    
    recognition.start();
  }
});