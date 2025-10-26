// Questionário Page JavaScript

const questions = [
  // Saúde física e conforto
  { category: "🩺", title: "Saúde física e conforto", question: "Você sentiu algum desconforto físico durante o trabalho hoje?", type: "yesno" },
  { category: "🩺", title: "Saúde física e conforto", question: "O ambiente de trabalho está confortável (iluminação, ruído, temperatura)?", type: "yesno" },
  { category: "🩺", title: "Saúde física e conforto", question: "Você tem feito pausas regulares para descansar ou se alongar?", type: "yesno" },
  { category: "🩺", title: "Saúde física e conforto", question: "Sente alguma dor ou tensão muscular relacionada ao trabalho (pescoço, costas, punhos etc.)?", type: "yesno" },
  { category: "🩺", title: "Saúde física e conforto", question: "Você considera que o seu posto de trabalho está ergonomicamente adequado?", type: "yesno" },
  
  // Saúde mental e emocional
  { category: "💭", title: "Saúde mental e emocional", question: "Como você se sentiu emocionalmente hoje no trabalho?", type: "emotion", options: ["Calmo(a)", "Neutro(a)", "Estressado(a)", "Ansioso(a)", "Cansado(a)"] },
  { category: "💭", title: "Saúde mental e emocional", question: "Você sente que consegue manter o equilíbrio entre trabalho e vida pessoal?", type: "yesno" },
  { category: "💭", title: "Saúde mental e emocional", question: "Nos últimos dias, você tem dormido e descansado bem?", type: "yesno" },
  { category: "💭", title: "Saúde mental e emocional", question: "Você sente que está sobrecarregado(a) ou com muitas tarefas ao mesmo tempo?", type: "yesno" },
  { category: "💭", title: "Saúde mental e emocional", question: "Você sente apoio emocional da equipe e da liderança?", type: "yesno" },
  
  // Relacionamento e clima organizacional
  { category: "👥", title: "Relacionamento e clima organizacional", question: "Você sente que pode expressar suas opiniões sem medo de julgamento?", type: "yesno" },
  { category: "👥", title: "Relacionamento e clima organizacional", question: "O ambiente de trabalho é respeitoso e livre de assédio?", type: "yesno" },
  { category: "👥", title: "Relacionamento e clima organizacional", question: "Você sente que é ouvido(a) quando levanta uma preocupação ou sugestão?", type: "yesno" },
  { category: "👥", title: "Relacionamento e clima organizacional", question: "Como está seu relacionamento com colegas e líderes?", type: "scale", options: ["Muito ruim", "Ruim", "Regular", "Bom", "Muito bom"] },
  { category: "👥", title: "Relacionamento e clima organizacional", question: "Você sente que é tratado(a) com respeito e igualdade no trabalho?", type: "yesno" },
  
  // Segurança e condições de trabalho
  { category: "⚙️", title: "Segurança e condições de trabalho", question: "Você se sente seguro(a) ao realizar suas atividades?", type: "yesno" },
  { category: "⚙️", title: "Segurança e condições de trabalho", question: "Os equipamentos de segurança estão em boas condições e disponíveis?", type: "yesno" },
  { category: "⚙️", title: "Segurança e condições de trabalho", question: "Você recebeu treinamento adequado para suas tarefas?", type: "yesno" },
  { category: "⚙️", title: "Segurança e condições de trabalho", question: "Houve alguma ocorrência de acidente ou quase-acidente recentemente?", type: "yesno" },
  
  // Bem-estar geral
  { category: "🌿", title: "Bem-estar geral", question: "Hoje, em uma escala de 1 a 5, como avalia seu nível geral de bem-estar?", type: "scale", options: ["1 - Muito baixo", "2 - Baixo", "3 - Regular", "4 - Bom", "5 - Muito bom"] }
];

let currentQuestion = 0;
let answers = {};

function goBack() {
  if (currentQuestion === 0) {
    window.location.href = 'home.html';
  } else {
    previousQuestion();
  }
}

function goHome() {
  window.location.href = 'home.html';
}

function loadQuestion() {
  const q = questions[currentQuestion];
  
  document.getElementById('categoryIcon').textContent = q.category;
  document.getElementById('categoryTitle').textContent = q.title;
  document.getElementById('questionText').textContent = q.question;
  document.getElementById('progress').textContent = `${currentQuestion + 1}/${questions.length}`;
  document.getElementById('progressBar').style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  
  const container = document.getElementById('answersContainer');
  container.innerHTML = '';
  
  if (q.type === 'yesno') {
    container.innerHTML = `
      <button onclick="selectAnswer('sim')" class="answer-btn w-full p-4 rounded-xl border-2 border-surface-subtle-light dark:border-surface-subtle-dark bg-surface-light dark:bg-surface-dark text-left hover:border-primary transition-colors" data-value="sim">
        <div class="flex items-center gap-3">
          <div class="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center">
            <div class="w-2 h-2 rounded-full bg-primary hidden"></div>
          </div>
          <span class="text-text-light dark:text-text-dark">Sim</span>
        </div>
      </button>
      <button onclick="selectAnswer('nao')" class="answer-btn w-full p-4 rounded-xl border-2 border-surface-subtle-light dark:border-surface-subtle-dark bg-surface-light dark:bg-surface-dark text-left hover:border-primary transition-colors" data-value="nao">
        <div class="flex items-center gap-3">
          <div class="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center">
            <div class="w-2 h-2 rounded-full bg-primary hidden"></div>
          </div>
          <span class="text-text-light dark:text-text-dark">Não</span>
        </div>
      </button>
    `;
  } else if (q.options) {
    q.options.forEach((option, index) => {
      container.innerHTML += `
        <button onclick="selectAnswer('${option}')" class="answer-btn w-full p-4 rounded-xl border-2 border-surface-subtle-light dark:border-surface-subtle-dark bg-surface-light dark:bg-surface-dark text-left hover:border-primary transition-colors" data-value="${option}">
          <div class="flex items-center gap-3">
            <div class="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center">
              <div class="w-2 h-2 rounded-full bg-primary hidden"></div>
            </div>
            <span class="text-text-light dark:text-text-dark">${option}</span>
          </div>
        </button>
      `;
    });
  }
  
  // Restore previous answer if exists
  if (answers[currentQuestion]) {
    selectAnswer(answers[currentQuestion], false);
  }
  
  updateButtons();
}

function selectAnswer(value, advance = true) {
  answers[currentQuestion] = value;
  
  // Update UI
  document.querySelectorAll('.answer-btn').forEach(btn => {
    const circle = btn.querySelector('.w-2');
    if (btn.dataset.value === value) {
      btn.classList.add('border-primary', 'bg-primary/5');
      circle.classList.remove('hidden');
    } else {
      btn.classList.remove('border-primary', 'bg-primary/5');
      circle.classList.add('hidden');
    }
  });
  
  document.getElementById('nextBtn').disabled = false;
  
  if (advance) {
    setTimeout(() => {
      nextQuestion();
    }, 500);
  }
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    finishQuestionnaire();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
}

function updateButtons() {
  document.getElementById('prevBtn').disabled = currentQuestion === 0;
  document.getElementById('nextBtn').disabled = !answers[currentQuestion];
  
  if (currentQuestion === questions.length - 1) {
    document.getElementById('nextBtn').textContent = 'Finalizar';
  } else {
    document.getElementById('nextBtn').textContent = 'Próxima';
  }
}

function finishQuestionnaire() {
  // Save answers and completion date
  localStorage.setItem('questionnaireAnswers', JSON.stringify(answers));
  localStorage.setItem('questionnaireDate', new Date().toISOString());
  localStorage.setItem('lastQuestionnaireDate', new Date().toISOString());
  
  // Award points
  addPoints(20);
  
  // Show elegant points notification
  showPointsNotification(20, 'Questionário Concluído!', 'Obrigado por participar');
  
  setTimeout(() => {
    window.location.href = 'home.html';
  }, 2500);
}

// Initialize
window.addEventListener('load', function() {
  if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'login.html';
    return;
  }
  loadQuestion();
});