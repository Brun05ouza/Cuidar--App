// Mood Check Page JavaScript

// Set dynamic greeting based on time
window.addEventListener('load', function() {
  const hour = new Date().getHours();
  const greetingElement = document.getElementById('greeting');
  
  if (hour < 12) {
    greetingElement.textContent = 'Bom dia, Maria!';
  } else if (hour < 18) {
    greetingElement.textContent = 'Boa tarde, Maria!';
  } else {
    greetingElement.textContent = 'Boa noite, Maria!';
  }
});

function setMood(mood) {
  // Save mood for the day
  localStorage.setItem('todayMood', mood);
  localStorage.setItem('moodCheckDate', new Date().toDateString());
  
  // Award points for daily mood check
  addPoints(30);
  
  // Provide feedback
  const messages = {
    great: 'Que ótimo! Vamos manter essa energia positiva! +30 pontos ganhos!',
    good: 'Que bom saber! Vamos cuidar do seu bem-estar. +30 pontos ganhos!',
    tired: 'Entendo. Que tal uma pausa relaxante? +30 pontos ganhos!',
    stressed: 'Vamos trabalhar juntos para reduzir esse estresse. +30 pontos ganhos!'
  };
  
  // Show elegant points notification
  const titles = {
    great: 'Que ótimo!',
    good: 'Que bom saber!',
    tired: 'Entendemos você',
    stressed: 'Vamos te ajudar'
  };
  
  showPointsNotification(30, titles[mood], 'Check-in diário completo');
  
  // Voice feedback if enabled
  if ('speechSynthesis' in window && localStorage.getItem('voiceMode') === 'true') {
    const utterance = new SpeechSynthesisUtterance(messages[mood]);
    utterance.lang = 'pt-BR';
    speechSynthesis.speak(utterance);
  }
  
  // Navigate to home after short delay
  setTimeout(() => {
    navigateToHome();
  }, 1500);
}

function skipMoodCheck() {
  navigateToHome();
}

function navigateToHome() {
  // Mark setup as completed and go to home
  localStorage.setItem('hasCompletedSetup', 'true');
  window.location.href = 'home.html';
}