document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const errorMessageEl = document.getElementById('error-message');

    const displayError = (message) => {
        if (errorMessageEl) {
            errorMessageEl.textContent = message;
            errorMessageEl.style.display = 'block';
        }
    };

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            if (email === 'admin@example.com' && password === 'adminpassword') {
                console.log('Admin login successful. Redirecting to admin panel...');
                window.location.href = 'admin.html';
                return; 
            }

            auth.signInWithEmailAndPassword(email, password)
                .then((userCredential) => {
                    console.log('User login successful. Redirecting to homepage...');
                    window.location.href = 'index.html';
                })
                .catch((error) => {
                    displayError(error.message);
                });
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;

            auth.createUserWithEmailAndPassword(email, password)
                .then((userCredential) => {
                    return userCredential.user.updateProfile({
                        displayName: name
                    });
                })
                .then(() => {
                    window.location.href = 'index.html';
                })
                .catch((error) => {
                    displayError(error.message);
                });
        });
    }
});