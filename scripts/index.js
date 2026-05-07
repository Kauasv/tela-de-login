// Validador de login e senha

const user = document.getElementById('login');
const password = document.getElementById('password');

function validateLogin(event) {
    // Impede o recarregamento da página
    event.preventDefault();

    // Usuário e senha corretos
    const username = "ksvg77828@gmail.com";
    const passwordValue = "1234";

    // Validação
    if (user.value === username && password.value === passwordValue) {
        alert('Login bem-sucedido!');
        window.location.href = "https://www.youtube.com/?gl=BR&hl=pt";
    } else {
        alert('Usuário ou senha incorretos. Tente novamente.');
    }
}

// Escuta o submit do formulário
document
    .getElementById('login-form')
    .addEventListener('submit', validateLogin);