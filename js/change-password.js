// Change Password Page JavaScript

function togglePassword(fieldId, iconId) {
  const field = document.getElementById(fieldId);
  const icon = document.getElementById(iconId);
  
  if (field.type === 'password') {
    field.type = 'text';
    icon.textContent = 'visibility_off';
  } else {
    field.type = 'password';
    icon.textContent = 'visibility';
  }
}

function validatePassword(password) {
  const checks = {
    length: password.length >= 6,
    letter: /[a-zA-Z]/.test(password),
    number: /\d/.test(password)
  };
  
  // Update visual indicators
  document.getElementById('lengthCheck').textContent = checks.length ? 'check' : 'close';
  document.getElementById('lengthCheck').style.color = checks.length ? '#1dc962' : '#ef4444';
  
  document.getElementById('letterCheck').textContent = checks.letter ? 'check' : 'close';
  document.getElementById('letterCheck').style.color = checks.letter ? '#1dc962' : '#ef4444';
  
  document.getElementById('numberCheck').textContent = checks.number ? 'check' : 'close';
  document.getElementById('numberCheck').style.color = checks.number ? '#1dc962' : '#ef4444';
  
  return checks.length && checks.letter && checks.number;
}

// Real-time password validation
document.getElementById('newPassword').addEventListener('input', function(e) {
  validatePassword(e.target.value);
});

document.getElementById('changePasswordForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const currentPassword = document.getElementById('currentPassword').value;
  const newPassword = document.getElementById('newPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  
  // Validate current password
  if (currentPassword !== 'demo123') {
    alert('Senha atual incorreta!');
    return;
  }
  
  // Validate new password
  if (!validatePassword(newPassword)) {
    alert('A nova senha não atende aos requisitos!');
    return;
  }
  
  // Check if passwords match
  if (newPassword !== confirmPassword) {
    alert('As senhas não coincidem!');
    return;
  }
  
  // Save new password and mark as changed
  localStorage.setItem('userPassword', newPassword);
  localStorage.setItem('passwordChanged', 'true');
  
  alert('Senha alterada com sucesso!');
  
  // Continue to mood check or home
  const today = new Date().toDateString();
  const lastMoodCheck = localStorage.getItem('moodCheckDate');
  
  if (lastMoodCheck === today) {
    window.location.href = 'home.html';
  } else {
    window.location.href = 'mood-check.html';
  }
});

// Check if user should be here
window.addEventListener('load', function() {
  if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'login.html';
    return;
  }
  
  if (localStorage.getItem('passwordChanged') === 'true') {
    window.location.href = 'home.html';
  }
});