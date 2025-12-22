const passwordInput = document.querySelector('.password-input');
const btn = document.querySelector('.enter-btn');
const padlock = document.querySelector('.padlock');
const face = document.querySelector('.padlock__face');

const CORRECT_PASSWORD = 'admin123';

function checkPassword() {
  const password = passwordInput.value;
  
  // Remove classes para poder reiniciar animação se clicar de novo
  padlock.classList.remove('sad', 'open');
  
  // Pequeno hack: força o navegador a "recalcular" o CSS para permitir reiniciar a animação
  void padlock.offsetWidth; 

  if (password === CORRECT_PASSWORD) {
    padlock.classList.add('open');
    passwordInput.blur(); 
  } else {
    padlock.classList.add('sad');
    
    // Animação de erro (tremida)
    padlock.style.transform = 'translateX(5px)';
    setTimeout(() => { padlock.style.transform = 'translateX(-5px)'; }, 100);
    setTimeout(() => { padlock.style.transform = 'translateX(0)'; }, 200);
  }
}

btn.addEventListener('click', checkPassword);

passwordInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') checkPassword();
});

passwordInput.addEventListener('focus', () => {
  face.style.transform = 'translateY(-2px)';
  padlock.classList.remove('sad', 'open');
});

passwordInput.addEventListener('blur', () => {
  face.style.transform = 'translateY(0)';
});