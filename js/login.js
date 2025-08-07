document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginContainer = document.getElementById('login-container');
    const appContainer = document.getElementById('app-container');
    const errorMessage = document.getElementById('error-message');
    const logoutBtn = document.getElementById('logout-btn');

    // Objeto con usuarios y contraseñas (puedes agregar más aquí)
    const users = {
        'admin': '12345',
        'profesor1': 'pass123',
        'director': 'superpass'
    };

    // Cargar el estado de la sesión al iniciar
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    if (loggedInUser) {
        showApp(loggedInUser);
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Validar si el usuario existe en el objeto y si la contraseña es correcta
        if (users[username] && users[username] === password) {
            sessionStorage.setItem('loggedInUser', username);
            showApp(username);
        } else {
            errorMessage.style.display = 'block';
        }
    });

    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('loggedInUser');
        showLogin();
    });

    function showApp(username) {
        loginContainer.style.display = 'none';
        appContainer.style.display = 'block';
        errorMessage.style.display = 'none';
        if (window.cargarNotasDeUsuario) {
            window.cargarNotasDeUsuario(username);
        }
    }

    function showLogin() {
        loginContainer.style.display = 'flex';
        appContainer.style.display = 'none';
        // Línea añadida: resetea el formulario de login
        loginForm.reset(); 
    }
});
