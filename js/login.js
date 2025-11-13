// Esperar o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const loginForm = document.getElementById('login');
    const registerForm = document.getElementById('register');
    const loginFormContainer = document.getElementById('loginForm');
    const registerFormContainer = document.getElementById('registerForm');
    const showRegisterLink = document.getElementById('showRegister');
    const showLoginLink = document.getElementById('showLogin');
    const messageDiv = document.getElementById('message');

    // Event Listeners
    showRegisterLink.addEventListener('click', showRegisterForm);
    showLoginLink.addEventListener('click', showLoginForm);
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);

    // Alternar entre formulários
    function showRegisterForm() {
        loginFormContainer.classList.remove('active');
        registerFormContainer.classList.add('active');
        clearMessage();
    }

    function showLoginForm() {
        registerFormContainer.classList.remove('active');
        loginFormContainer.classList.add('active');
        clearMessage();
    }

    // Gerenciar cadastro
    function handleRegister(e) {
        e.preventDefault();
        
        const userData = {
            name: document.getElementById('registerName').value.trim(),
            email: document.getElementById('registerEmail').value.trim(),
            password: document.getElementById('registerPassword').value
        };

        // Validações
        if (!userData.name || !userData.email || !userData.password) {
            showMessage('Por favor, preencha todos os campos!', 'error');
            return;
        }

        if (userData.password.length < 6) {
            showMessage('A senha deve ter pelo menos 6 caracteres!', 'error');
            return;
        }

        if (!isValidEmail(userData.email)) {
            showMessage('Por favor, insira um e-mail válido!', 'error');
            return;
        }

        // Verificar se usuário já existe
        const existingUser = localStorage.getItem(userData.email);
        if (existingUser) {
            showMessage('Este e-mail já está cadastrado!', 'error');
            return;
        }

        // Salvar no localStorage
        localStorage.setItem(userData.email, JSON.stringify(userData));
        
        showMessage('Cadastro realizado com sucesso!', 'success');
        registerForm.reset();
        
        // Redirecionar para login após 2 segundos
        setTimeout(() => {
            showLoginForm();
            // Preencher o email no formulário de login
            document.getElementById('loginEmail').value = userData.email;
        }, 2000);
    }

    // Gerenciar login
    function handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const storedUser = localStorage.getItem(email);

        if (!email || !password) {
            showMessage('Por favor, preencha todos os campos!', 'error');
            return;
        }

        if (!storedUser) {
            showMessage('E-mail não cadastrado!', 'error');
            return;
        }

        const userData = JSON.parse(storedUser);

        if (userData.password === password) {
            showMessage('Login realizado com sucesso!', 'success');
            
            // Salvar sessão do usuário
            sessionStorage.setItem('currentUser', JSON.stringify(userData));
            
            // REDIRECIONAR PARA A PÁGINA HOME
            setTimeout(() => {
                window.location.href = 'pages/home.html';
            }, 1500);
        } else {
            showMessage('Senha incorreta!', 'error');
        }
    }

    // Mostrar mensagens
    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = `message ${type}`;
        
        setTimeout(() => {
            clearMessage();
        }, 4000);
    }

    function clearMessage() {
        messageDiv.textContent = '';
        messageDiv.className = 'message';
    }

    // Validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Preencher email se existir no localStorage (último usuário cadastrado)
    const users = Object.keys(localStorage);
    if (users.length > 0) {
        const lastUserKey = users[users.length - 1];
        if (lastUserKey.includes('@')) {
            document.getElementById('loginEmail').value = lastUserKey;
        }
    }
});