// --- static/auth.js (FULL, CORRECT LOGIC for OTP Verification and Dynamic Dashboard Data) ---

// --- CONFIGURATION ---
const BACKEND_URL = 'http://localhost:5000'; 
const AUTH_PREFIX = '/api/auth';

// --- UTILITY FUNCTIONS ---
function displayMessage(message, type = 'message') {
    const messageArea = document.getElementById('message-area') || document.getElementById('dashboard-message');
    if (messageArea) {
        messageArea.textContent = message;
        messageArea.className = `message ${type}`;
        messageArea.classList.remove('hidden');
    }
}

function handleRoleSelection() {
    // Logic for both login and register pages
    ['login-role-buttons', 'register-role-buttons'].forEach(id => {
        const container = document.getElementById(id);
        if (container) {
            container.addEventListener('click', (e) => {
                if (e.target.classList.contains('role-btn')) {
                    // Remove 'active' from all siblings
                    Array.from(container.children).forEach(btn => btn.classList.remove('active'));
                    // Add 'active' to the clicked button
                    e.target.classList.add('active');
                }
            });
        }
    });
}

// --- API FETCH UTILITY ---
async function apiFetch(endpoint, method, body = null, token = null) {
    const headers = { 'Content-Type': 'application/json' };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
        method: method,
        headers: headers,
    };

    if (body) {
        config.body = JSON.stringify(body);
    }
    
    // All routes are now correctly handled by: BACKEND_URL + AUTH_PREFIX + endpoint
    return fetch(`${BACKEND_URL}${AUTH_PREFIX}${endpoint}`, config);
}

// ----------------------------------------------------
// --- REGISTER HANDLER ---
// ----------------------------------------------------
function handleRegister() {
    const registerForm = document.getElementById('register-form');
    if (!registerForm) return;

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        displayMessage('Registering...', 'message');

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');

        // 💡 FIX: Safely check if elements exist before reading value
        if (!nameInput || !emailInput || !passwordInput) {
            displayMessage('Form fields are missing (name, email, or password).', 'error');
            return;
        }

        const name = nameInput.value;
        const email = emailInput.value;
        const password = passwordInput.value;
        const role = document.querySelector('#register-role-buttons .role-btn.active')?.dataset.role || 'Student'; // Default to Student

        const data = { name, email, password, role };
        
        try {
            // Corrected endpoint: uses /register
            const response = await apiFetch('/register', 'POST', data); 
            const result = await response.json();

            if (response.ok) {
                // On successful registration, redirect to verification page
                localStorage.setItem('verification_email', email);
                displayMessage('✅ Registered! Redirecting to verification.', 'success');
                setTimeout(() => {
                    window.location.href = '/verify';
                }, 1500);
            } else {
                displayMessage(result.error || 'Registration failed.', 'error');
            }
        } catch (error) {
            displayMessage('Network error during registration.', 'error');
        }
    });
}

// ----------------------------------------------------
// --- LOGIN HANDLER ---
// ----------------------------------------------------
function handleLogin() {
    const loginForm = document.getElementById('login-form');
    if (!loginForm) return;

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        displayMessage('Logging in...', 'message');

        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');

        // 💡 FIX: Safely check if elements exist before reading value (Fixes the reported error)
        if (!emailInput || !passwordInput) {
             displayMessage('Form fields are missing (email or password).', 'error');
             return; // Stop execution if elements are missing
        }

        const email = emailInput.value;
        const password = passwordInput.value;
        // Role is selected but not required for API, only used for UI/UX potentially
        // const role = document.querySelector('#login-role-buttons .role-btn.active')?.dataset.role || 'Student'; 

        const data = { email, password };
        
        try {
            // Corrected endpoint: uses /login
            const response = await apiFetch('/login', 'POST', data);
            const result = await response.json();

            if (response.ok) {
                localStorage.setItem('impactlink_jwt', result.token);
                localStorage.setItem('impactlink_role', result.role);
                displayMessage(result.message || 'Login successful!', 'success');
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 1500);
            } else {
                // If verification is needed, prompt user
                if (result.error && result.error.includes('verify your email')) {
                    localStorage.setItem('verification_email', email);
                    displayMessage('Account requires verification. Redirecting...', 'error');
                    setTimeout(() => {
                        window.location.href = '/verify';
                    }, 1000);
                } else {
                    displayMessage(result.error || 'Login failed. Check credentials.', 'error');
                }
            }
        } catch (error) {
            displayMessage('Network error during login request.', 'error');
        }
    });
}

// ----------------------------------------------------
// --- VERIFY OTP HANDLER ---
// ----------------------------------------------------
function handleVerifyOtp() {
    const verifyForm = document.getElementById('verify-otp-form');
    const emailInput = document.getElementById('verification-email');
    const resendButton = document.getElementById('resend-code-btn');

    if (!verifyForm) return;

    const email = localStorage.getItem('verification_email');
    if (email) {
        if(emailInput) {
            emailInput.value = email;
            emailInput.readOnly = true; // Prevent editing
        }
    } else {
        if(emailInput) {
            displayMessage('Please enter the email you registered with.', 'message');
            emailInput.readOnly = false;
        }
    }

    verifyForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        displayMessage('Verifying...', 'message');

        const otpCodeInput = document.getElementById('otp-code');
        
        // 💡 FIX: Safely check if required inputs exist
        if (!emailInput || !otpCodeInput) {
            displayMessage('Verification form fields are missing.', 'error');
            return;
        }

        const otp_code = otpCodeInput.value;

        const data = { email: emailInput.value, otp_code };

        try {
            // Corrected endpoint: uses /verify_otp
            const response = await apiFetch('/verify_otp', 'POST', data);
            const result = await response.json();

            if (response.ok) {
                displayMessage('✅ Verification successful! Redirecting to login...', 'success');
                localStorage.removeItem('verification_email');
                setTimeout(() => {
                    window.location.href = '/login';
                }, 1500);
            } else {
                displayMessage(result.error || 'Verification failed. Check the code.', 'error');
            }
        } catch (error) {
            displayMessage('Network error during verification request.', 'error');
        }
    });

    if (resendButton) {
        resendButton.addEventListener('click', async () => {
            if (!emailInput || !emailInput.value) {
                displayMessage('Please enter your email to resend the code.', 'error');
                return;
            }

            const emailToSend = emailInput.value;
            displayMessage('Sending new code...', 'message');
            
            try {
                // Corrected endpoint: uses /resend_verification
                const response = await apiFetch('/resend_verification', 'POST', { email: emailToSend });
                const data = await response.json();

                if (response.ok) {
                    displayMessage(data.message || 'New code sent! Check your inbox.', 'success');
                } else {
                    displayMessage(`Resend Failed: ${data.error || 'Could not resend code.'}`, 'error');
                }
            } catch (error) {
                displayMessage('Network error during resend request.', 'error');
            }
        });
    }
}


// ----------------------------------------------------
// --- INITIALIZATION (MODIFIED) ---
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    handleRoleSelection();

    const currentPath = window.location.pathname;
    const token = localStorage.getItem('impactlink_jwt');
    
    if (currentPath === '/dashboard') {
        if (!token) {
            // If no token, redirect to login
            window.location.href = '/login';
            return;
        }
    } else if (currentPath === '/login') {
        if (token) {
            // If logged in, redirect away from login page
            window.location.href = '/dashboard';
        }
        handleLogin();
    } else if (currentPath === '/register') {
        handleRegister();
    } else if (currentPath === '/verify') {
        handleVerifyOtp();
    }
});

// Expose apiFetch for potential dashboard calls (optional, but good for testing)
window.apiFetch = apiFetch;