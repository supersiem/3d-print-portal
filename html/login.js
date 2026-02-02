import { user } from "./local";

const form = document.querySelector('form');
const apiInput = document.querySelector('input[type="url"]');
const emailInput = document.getElementById('floatingInput');
const passwordInput = document.getElementById('floatingPassword');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = emailInput.value;
    const password = passwordInput.value;
    const apiUrl = apiInput.value;

    await save(email, password, apiUrl);
});

async function save(email, password, apiUrl) {
    console.log('Login attempt:', { email, apiUrl });

    try {
        // Example API call structure:
        // const response = await fetch(`${apiUrl}/login`, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ email, password })
        // });
        // const data = await response.json();
        // localStorage.setItem('token', data.token);
        // window.location.href = '/index.html';

        user.setUser('Demo User', email, false, apiUrl);
        user.setAuthToken('demo-token', Math.floor(Date.now() / 1000) + 3600); // token valid for 1 hour

    } catch (error) {
        console.error('Login failed:', error);
    }
}

// Pre-fill API URL from localStorage if available
const savedApiUrl = localStorage.getItem('apiUrl');
if (savedApiUrl && apiInput) {
    apiInput.value = savedApiUrl;
}
