// Bem-estar Page JavaScript

let currentExercise = null;
let exerciseInterval = null;

function goBack() {
  window.location.href = 'home.html';
}

function selectStress(level) {
  // Update button styles
  document.querySelectorAll('.stress-btn').forEach(btn => {
    btn.classList.remove('bg-primary', 'text-white', 'border-primary');
  });
  
  const selectedBtn = document.querySelector(`[data-level="${level}"]`);
  selectedBtn.classList.add('bg-primary', 'text-white', 'border-primary');
  
  // Show advice
  const advice = {
    'low': 'Ótimo! Continue mantendo esse equilíbrio. Pratique técnicas preventivas.',
    'medium': 'Momento ideal para praticar técnicas de relaxamento preventivas.',
    'high': 'Recomendo a técnica 5-4-3-2-1 ou respiração 4-7-8 agora.',
    'very-high': 'Pare o que está fazendo e pratique a respiração 4-7-8 imediatamente.'
  };
  
  const adviceEl = document.getElementById('stressAdvice');
  adviceEl.querySelector('p').textContent = advice[level];
  adviceEl.classList.remove('hidden');
}

function startBreathing() {
  showExerciseModal('🫁', 'Respiração 4-7-8', 'breathing');
}

function startGrounding() {
  showExerciseModal('👁️', 'Técnica 5-4-3-2-1', 'grounding');
}

function startRelaxation() {
  showExerciseModal('💆', 'Relaxamento Muscular', 'relaxation');
}

function showExerciseModal(icon, title, type) {
  document.getElementById('exerciseIcon').textContent = icon;
  document.getElementById('exerciseTitle').textContent = title;
  document.getElementById('exerciseModal').classList.remove('hidden');
  
  currentExercise = type;
  startExerciseSequence(type);
}

function startExerciseSequence(type) {
  if (type === 'breathing') {
    runBreathingExercise();
  } else if (type === 'grounding') {
    runGroundingExercise();
  } else if (type === 'relaxation') {
    runRelaxationExercise();
  }
}

function runBreathingExercise() {
  const phases = [
    { instruction: 'Inspire pelo nariz', duration: 4 },
    { instruction: 'Segure a respiração', duration: 7 },
    { instruction: 'Expire pela boca', duration: 8 },
    { instruction: 'Pausa', duration: 2 }
  ];
  
  let phaseIndex = 0;
  let timeLeft = phases[0].duration;
  
  updateExerciseDisplay(phases[0].instruction, timeLeft);
  
  exerciseInterval = setInterval(() => {
    timeLeft--;
    updateExerciseDisplay(phases[phaseIndex].instruction, timeLeft);
    
    if (timeLeft <= 0) {
      phaseIndex = (phaseIndex + 1) % phases.length;
      timeLeft = phases[phaseIndex].duration;
      
      if (phaseIndex === 0) {
        // Completed one cycle, could add cycle counter here
      }
    }
  }, 1000);
}

function runGroundingExercise() {
  const steps = [
    'Identifique 5 coisas que você pode VER',
    'Identifique 4 coisas que você pode TOCAR',
    'Identifique 3 coisas que você pode OUVIR',
    'Identifique 2 coisas que você pode CHEIRAR',
    'Identifique 1 coisa que você pode SABOREAR'
  ];
  
  let stepIndex = 0;
  updateExerciseDisplay(steps[0], '');
  
  exerciseInterval = setInterval(() => {
    stepIndex++;
    if (stepIndex < steps.length) {
      updateExerciseDisplay(steps[stepIndex], '');
    } else {
      updateExerciseDisplay('Exercício concluído!', '✓');
      setTimeout(stopExercise, 2000);
    }
  }, 15000); // 15 seconds per step
}

function runRelaxationExercise() {
  const muscles = [
    'Relaxe os músculos do rosto',
    'Relaxe os ombros e pescoço',
    'Relaxe os braços e mãos',
    'Relaxe o peito e abdômen',
    'Relaxe as pernas e pés'
  ];
  
  let muscleIndex = 0;
  updateExerciseDisplay(muscles[0], '');
  
  exerciseInterval = setInterval(() => {
    muscleIndex++;
    if (muscleIndex < muscles.length) {
      updateExerciseDisplay(muscles[muscleIndex], '');
    } else {
      updateExerciseDisplay('Relaxamento concluído!', '✓');
      setTimeout(stopExercise, 2000);
    }
  }, 10000); // 10 seconds per muscle group
}

function updateExerciseDisplay(instruction, timer) {
  document.getElementById('exerciseInstruction').textContent = instruction;
  document.getElementById('exerciseTimer').textContent = timer;
}

function stopExercise() {
  if (exerciseInterval) {
    clearInterval(exerciseInterval);
    exerciseInterval = null;
  }
  document.getElementById('exerciseModal').classList.add('hidden');
  currentExercise = null;
}

// Load page
window.addEventListener('load', function() {
  // Check authentication
  if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'login.html';
  }
});