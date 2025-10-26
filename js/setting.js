// Setting Page JavaScript

let currentFontSize = 'medium';

function goBack() {
  window.location.href = 'home.html';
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

function changeFontSize() {
  const sizes = ['small', 'medium', 'large'];
  const sizeNames = ['Pequeno', 'Médio', 'Grande'];
  const currentIndex = sizes.indexOf(currentFontSize);
  const nextIndex = (currentIndex + 1) % sizes.length;
  
  currentFontSize = sizes[nextIndex];
  localStorage.setItem('fontSize', currentFontSize);
  
  document.getElementById('fontSizeBtn').innerHTML = `${sizeNames[nextIndex]} <span class="material-symbols-outlined text-xl">expand_more</span>`;
  
  // Apply font size change
  const multipliers = { small: 0.9, medium: 1, large: 1.2 };
  document.body.style.fontSize = `${16 * multipliers[currentFontSize]}px`;
}

function configureAccessibility() {
  // Navigate to inclusivity setup
  window.location.href = 'inclusividade.html';
}

function editProfile() {
  alert('Funcionalidade de edição de perfil em desenvolvimento');
}

function changePassword() {
  if (confirm('Deseja alterar sua senha?')) {
    window.location.href = 'change-password.html';
  }
}

function getUserPoints() {
  return parseInt(localStorage.getItem('userPoints') || '250');
}

function updateUserStats() {
  document.getElementById('userPoints').textContent = getUserPoints();
}

function toggleDarkMode(enabled) {
  if (enabled) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('darkMode', 'true');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('darkMode', 'false');
  }
}

// Load saved preferences
window.addEventListener('load', function() {
  const fontSize = localStorage.getItem('fontSize') || 'medium';
  const voiceMode = localStorage.getItem('voiceMode') === 'true';
  const darkMode = localStorage.getItem('darkMode') === 'true';
  
  // Update font size
  currentFontSize = fontSize;
  const sizeNames = { small: 'Pequeno', medium: 'Médio', large: 'Grande' };
  document.getElementById('fontSizeBtn').innerHTML = `${sizeNames[fontSize]} <span class="material-symbols-outlined text-xl">expand_more</span>`;
  
  // Update toggles
  document.getElementById('voiceToggle').checked = voiceMode;
  document.getElementById('darkModeToggle').checked = darkMode;
  
  // Apply dark mode
  toggleDarkMode(darkMode);
  
  // Update user stats
  updateUserStats();
  
  // Add event listeners
  document.getElementById('voiceToggle').addEventListener('change', function() {
    localStorage.setItem('voiceMode', this.checked);
  });
  
  document.getElementById('darkModeToggle').addEventListener('change', function() {
    toggleDarkMode(this.checked);
  });
});