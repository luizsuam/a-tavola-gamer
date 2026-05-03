/* 
   LÓGICA DO SITE - A TÁVOLA GAMER
   Sistema Real de Melhora de UX
*/
document.addEventListener('DOMContentLoaded', function() {

  const body = document.body;

  // --- TEMA ---
  const themeBtn = document.getElementById('theme-toggle-menu');

  function updateThemeUI() {
    if (!themeBtn) return;
    const isLight = body.classList.contains('light-mode');
    themeBtn.innerHTML = isLight ? '<i class="fas fa-sun"></i> Modo Claro' : '<i class="fas fa-moon"></i> Modo Escuro';
  }

  function loadTheme() {
    if (localStorage.getItem('theme') === 'light') {
      body.classList.add('light-mode');
    }
    updateThemeUI();
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      body.classList.toggle('light-mode');
      localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
      updateThemeUI();
    });
  }

  // --- MODAIS ---
  const accToggle = document.getElementById('accessibility-toggle');
  const accMenu = document.getElementById('accessibility-menu');
  const closeAcc = accMenu ? accMenu.querySelector('.close-btn') : null;

  if (accToggle && accMenu) {
    accToggle.onclick = () => accMenu.classList.add('active');
    if (closeAcc) closeAcc.onclick = () => accMenu.classList.remove('active');
    accMenu.onclick = (e) => { if(e.target === accMenu) accMenu.classList.remove('active'); };
  }

  // BOAS VINDAS
  const welcome = document.getElementById('welcome-message');
  const closeWelcome = document.getElementById('close-welcome');

  if (welcome && !localStorage.getItem('visto')) {
    setTimeout(() => { welcome.classList.add('active'); }, 1000);
    closeWelcome.onclick = () => {
      welcome.classList.remove('active');
      localStorage.setItem('visto', 'true');
    };
  }

  // --- VALIDAÇÃO ---
  const form = document.getElementById('registration-form');
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const pass = document.getElementById('password').value;
      const cpass = document.getElementById('confirm-password').value;
      const msg = document.getElementById('form-message');

      msg.style.display = 'block';
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        msg.textContent = 'E-mail inválido!';
        msg.className = 'error';
        return;
      }
      if (pass.length < 6) {
        msg.textContent = 'Senha muito curta!';
        msg.className = 'error';
        return;
      }
      if (pass !== cpass) {
        msg.textContent = 'Senhas não combinam!';
        msg.className = 'error';
        return;
      }

      // NOVO: Integração Real com o Back-End (2º Período)
      const username = document.getElementById('username').value;
      
      fetch('/api/registrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password: pass })
      })
      .then(response => response.json())
      .then(data => {
        if (data.message) {
          msg.textContent = data.message;
          msg.className = 'success';
          form.reset();
        } else {
          msg.textContent = 'Erro no servidor: ' + (data.error || 'Tente mais tarde.');
          msg.className = 'error';
        }
      })
      .catch(err => {
        msg.textContent = 'Erro ao conectar com o servidor da Távola.';
        msg.className = 'error';
        console.error('Erro no Fetch:', err);
      });
    };
  }

  loadTheme();
});
