// Login Page JavaScript

// CPF Input (numbers only)
document.getElementById('cpf').addEventListener('input', function(e) {
  let value = e.target.value.replace(/\D/g, '');
  e.target.value = value;
});

// Password Toggle
function togglePassword() {
  const passwordField = document.getElementById('password');
  const eyeIcon = document.getElementById('eyeIcon');
  
  if (passwordField.type === 'password') {
    passwordField.type = 'text';
    eyeIcon.innerHTML = 'visibility_off';
  } else {
    passwordField.type = 'password';
    eyeIcon.innerHTML = 'visibility';
  }
}

// Form Submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const cpf = document.getElementById('cpf').value;
  const password = document.getElementById('password').value;
  
  // Basic validation
  if (!cpf || !password) {
    showError('Por favor, preencha todos os campos.');
    return;
  }
  
  if (cpf.replace(/\D/g, '').length !== 11) {
    showError('CPF deve ter 11 dígitos.');
    return;
  }
  
  // Demo credentials validation
  const cleanCPF = cpf.replace(/\D/g, '');
  if (cleanCPF !== '12345678900' || password !== 'demo123') {
    showError('Credenciais inválidas. Use as credenciais de demonstração.');
    return;
  }
  
  // Show loading
  document.getElementById('loadingOverlay').classList.remove('hidden');
  
  // Simulate login process
  setTimeout(() => {
    // Store user data
    localStorage.setItem('userCPF', cpf);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', 'Maria');
    
    // Check if password was changed (first access)
    const passwordChanged = localStorage.getItem('passwordChanged');
    
    if (!passwordChanged) {
      // First access - redirect to change password
      window.location.href = 'change-password.html';
      return;
    }
    
    // Check if mood was already checked today
    const today = new Date().toDateString();
    const lastMoodCheck = localStorage.getItem('moodCheckDate');
    
    if (lastMoodCheck === today) {
      // Mood already checked today, go to home or setup
      const hasCompletedSetup = localStorage.getItem('hasCompletedSetup');
      window.location.href = hasCompletedSetup ? 'home.html' : 'mododosite.html';
    } else {
      // Ask about mood first
      window.location.href = 'mood-check.html';
    }
  }, 2000);
});

// Accessibility Functions
function enableVoiceLogin() {
  fillDemoCredentials();
}

let currentFontSize = 16;
function increaseFontSize() {
  fillDemoCredentials();
  currentFontSize += 2;
  if (currentFontSize > 22) currentFontSize = 16;
  document.body.style.fontSize = currentFontSize + 'px';
  const btn = document.querySelector('[onclick="increaseFontSize()"]');
  const sizeText = currentFontSize === 16 ? 'Normal' : currentFontSize === 18 ? 'Grande' : currentFontSize === 20 ? 'Maior' : 'Extra';
  btn.innerHTML = `<span class="material-symbols-outlined text-sm">text_fields</span>Fonte: ${sizeText}`;
}

function forgotPassword() {
  fillDemoCredentials();
}

function getHelp() {
  fillDemoCredentials();
}

function fillDemoCredentials() {
  document.getElementById('cpf').value = '12345678900';
  document.getElementById('password').value = 'demo123';
}

// Utility Functions
function formatCPF(numbers) {
  return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

function showError(message) {
  // Simple error display - could be enhanced with toast notifications
  alert('Erro: ' + message);
}

function showInfo(message) {
  // Info messages removed - no more alerts
}

// Check if user is already logged in
window.addEventListener('load', function() {
  if (localStorage.getItem('isLoggedIn') === 'true') {
    window.location.href = 'home.html';
  }
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const focusedElement = document.activeElement;
    if (focusedElement.tagName === 'BUTTON' && focusedElement.type !== 'submit') {
      focusedElement.click();
    }
  }
});