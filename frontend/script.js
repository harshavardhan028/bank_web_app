// ============ Configuration ============
// API Base URL - Update port if backend runs on different port
const API_BASE_URL = 'http://localhost:5001/api';

// Current language
let currentLanguage = 'en';

// Translation dictionary
const translations = {
    en: {
        // Index page
        appTitle: 'SecureBank',
        loginTitle: 'Login to Your Account',
        loginEmailLabel: 'Email:',
        loginPasswordLabel: 'Password:',
        loginBtn: 'Login',
        loginToggleText: "Don't have an account?",
        loginToggleLink: 'Sign up here',
        signupTitle: 'Create New Account',
        signupUsernameLabel: 'Username:',
        signupEmailLabel: 'Email:',
        signupPasswordLabel: 'Password:',
        signupBtn: 'Sign Up',
        signupToggleText: 'Already have an account?',
        signupToggleLink: 'Login here',
        
        // Dashboard
        navTitle: 'SecureBank Dashboard',
        voiceBtn: '🎤 Voice Command',
        logoutBtn: 'Logout',
        welcomeText: 'Welcome,',
        balanceTitle: 'Current Balance',
        refreshBalanceBtn: 'Refresh',
        paymentTitle: 'Make Payment',
        recipientLabel: 'Recipient:',
        amountLabel: 'Amount (₹):',
        descriptionLabel: 'Description (Optional):',
        sendPaymentBtn: 'Send Payment',
        transactionsTitle: 'Transaction History',
        refreshTransactionsBtn: 'Refresh',
        thDate: 'Date',
        thType: 'Type',
        thRecipient: 'Recipient',
        thAmount: 'Amount',
        thBalance: 'Balance After',
        thStatus: 'Status',
        noTransactions: 'No transactions yet',
        
        // Voice commands
        voiceListening: '🎤 Listening... Say: "Check Balance", "Show Transactions", or "Make Payment"',
        voiceNotSupported: 'Voice recognition is not supported in this browser'
    },
    hi: {
        // Index page
        appTitle: 'सिक्योरबैंक',
        loginTitle: 'अपने खाते में लॉगिन करें',
        loginEmailLabel: 'ईमेल:',
        loginPasswordLabel: 'पासवर्ड:',
        loginBtn: 'लॉगिन',
        loginToggleText: 'खाता नहीं है?',
        loginToggleLink: 'यहाँ साइन अप करें',
        signupTitle: 'नया खाता बनाएं',
        signupUsernameLabel: 'उपयोगकर्ता नाम:',
        signupEmailLabel: 'ईमेल:',
        signupPasswordLabel: 'पासवर्ड:',
        signupBtn: 'साइन अप करें',
        signupToggleText: 'पहले से खाता है?',
        signupToggleLink: 'यहाँ लॉगिन करें',
        
        // Dashboard
        navTitle: 'सिक्योरबैंक डैशबोर्ड',
        voiceBtn: '🎤 वॉयस कमांड',
        logoutBtn: 'लॉगआउट',
        welcomeText: 'स्वागत है,',
        balanceTitle: 'वर्तमान बैलेंस',
        refreshBalanceBtn: 'रिफ्रेश',
        paymentTitle: 'भुगतान करें',
        recipientLabel: 'प्राप्तकर्ता:',
        amountLabel: 'राशि (₹):',
        descriptionLabel: 'विवरण (वैकल्पिक):',
        sendPaymentBtn: 'भुगतान भेजें',
        transactionsTitle: 'लेनदेन इतिहास',
        refreshTransactionsBtn: 'रिफ्रेश',
        thDate: 'तारीख',
        thType: 'प्रकार',
        thRecipient: 'प्राप्तकर्ता',
        thAmount: 'राशि',
        thBalance: 'बाद में बैलेंस',
        thStatus: 'स्थिति',
        noTransactions: 'अभी तक कोई लेनदेन नहीं',
        
        // Voice commands
        voiceListening: '🎤 सुन रहे हैं... कहें: "बैलेंस चेक करें", "लेनदेन दिखाएं", या "भुगतान करें"',
        voiceNotSupported: 'इस ब्राउज़र में वॉयस पहचान समर्थित नहीं है'
    },
    kn: {
        // Index page
        appTitle: 'ಸೆಕ್ಯೂರ್‌ಬ್ಯಾಂಕ್',
        loginTitle: 'ನಿಮ್ಮ ಖಾತೆಗೆ ಲಾಗಿನ್ ಆಗಿ',
        loginEmailLabel: 'ಇಮೇಲ್:',
        loginPasswordLabel: 'ಪಾಸ್ವರ್ಡ್:',
        loginBtn: 'ಲಾಗಿನ್',
        loginToggleText: 'ಖಾತೆ ಇಲ್ಲವೇ?',
        loginToggleLink: 'ಇಲ್ಲಿ ಸೈನ್ ಅಪ್ ಮಾಡಿ',
        signupTitle: 'ಹೊಸ ಖಾತೆ ರಚಿಸಿ',
        signupUsernameLabel: 'ಬಳಕೆದಾರರ ಹೆಸರು:',
        signupEmailLabel: 'ಇಮೇಲ್:',
        signupPasswordLabel: 'ಪಾಸ್ವರ್ಡ್:',
        signupBtn: 'ಸೈನ್ ಅಪ್',
        signupToggleText: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?',
        signupToggleLink: 'ಇಲ್ಲಿ ಲಾಗಿನ್ ಮಾಡಿ',
        
        // Dashboard
        navTitle: 'ಸೆಕ್ಯೂರ್‌ಬ್ಯಾಂಕ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
        voiceBtn: '🎤 ವಾಯ್ಸ್ ಕಮಾಂಡ್',
        logoutBtn: 'ಲಾಗ್ಔಟ್',
        welcomeText: 'ಸ್ವಾಗತ,',
        balanceTitle: 'ಪ್ರಸ್ತುತ ಬ್ಯಾಲೆನ್ಸ್',
        refreshBalanceBtn: 'ರಿಫ್ರೆಶ್',
        paymentTitle: 'ಪಾವತಿ ಮಾಡಿ',
        recipientLabel: 'ಸ್ವೀಕರಿಸುವವರು:',
        amountLabel: 'ಮೊತ್ತ (₹):',
        descriptionLabel: 'ವಿವರಣೆ (ಐಚ್ಛಿಕ):',
        sendPaymentBtn: 'ಪಾವತಿ ಕಳುಹಿಸಿ',
        transactionsTitle: 'ವಹಿವಾಟು ಇತಿಹಾಸ',
        refreshTransactionsBtn: 'ರಿಫ್ರೆಶ್',
        thDate: 'ದಿನಾಂಕ',
        thType: 'ಪ್ರಕಾರ',
        thRecipient: 'ಸ್ವೀಕರಿಸುವವರು',
        thAmount: 'ಮೊತ್ತ',
        thBalance: 'ನಂತರ ಬ್ಯಾಲೆನ್ಸ್',
        thStatus: 'ಸ್ಥಿತಿ',
        noTransactions: 'ಇನ್ನೂ ಯಾವುದೇ ವಹಿವಾಟು ಇಲ್ಲ',
        
        // Voice commands
        voiceListening: '🎤 ಕೇಳುತ್ತಿದ್ದೇವೆ... ಹೇಳಿ: "ಬ್ಯಾಲೆನ್ಸ್ ತಪಾಸಿಸಿ", "ವಹಿವಾಟು ತೋರಿಸಿ", ಅಥವಾ "ಪಾವತಿ ಮಾಡಿ"',
        voiceNotSupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ವಾಯ್ಸ್ ಗುರುತಿಸುವಿಕೆ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ'
    }
};

// Change Language Function
function changeLanguage() {
    const select = document.getElementById('languageSelect');
    currentLanguage = select.value;
    localStorage.setItem('preferredLanguage', currentLanguage);
    updatePageText();
}

// Update all text on the page based on current language
function updatePageText() {
    const trans = translations[currentLanguage];
    
    // Update all elements with IDs that have translations
    Object.keys(trans).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            if (element.tagName === 'INPUT' || element.tagName === 'BUTTON') {
                if (element.type === 'submit' || element.tagName === 'BUTTON') {
                    element.textContent = trans[key];
                }
            } else {
                // For welcome text, preserve the username
                if (key === 'welcomeText') {
                    const username = document.getElementById('username')?.textContent || 'User';
                    element.innerHTML = trans[key] + ' <span id="username">' + username + '</span>!';
                } else {
                    element.textContent = trans[key];
                }
            }
        }
    });
}

// Initialize language on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    currentLanguage = savedLanguage;
    const select = document.getElementById('languageSelect');
    if (select) {
        select.value = savedLanguage;
    }
    updatePageText();
    
    // Initialize dashboard if on dashboard page
    if (window.location.pathname.includes('dashboard.html')) {
        initDashboard();
    }
});

// ============ Authentication Functions ============

/**
 * Toggle between login and signup forms
 * This function is called when user clicks "Login here" or "Sign up here" buttons
 * 
 * Features:
 * - Smoothly switches between forms without page reload
 * - Clears all form inputs and validation messages
 * - Hides any error/success messages
 * - Maintains all validation and API integration
 * 
 * Flow:
 * 1. Signup form (default) → Click "Login here" → Login form shows
 * 2. Login form → Click "Sign up here" → Signup form shows
 */
function toggleForm() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    // Toggle 'active' class to show/hide forms
    // Only one form is visible at a time (controlled by CSS)
    loginForm.classList.toggle('active');
    signupForm.classList.toggle('active');
    
    // Clear all form inputs and error messages for fresh start
    clearFormInputs();
    hideMessage();
    
    // Scroll to top of form for better UX
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Clear all form inputs and validation messages
 */
function clearFormInputs() {
    // Clear login form
    const loginFormElement = document.getElementById('loginFormElement');
    if (loginFormElement) {
        loginFormElement.reset();
    }
    
    // Clear signup form
    const signupFormElement = document.getElementById('signupFormElement');
    if (signupFormElement) {
        signupFormElement.reset();
    }
    
    // Clear validation messages
    const validationMessages = document.querySelectorAll('.validation-message');
    validationMessages.forEach(msg => msg.textContent = '');
    
    // Remove validation classes
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.classList.remove('invalid', 'valid');
    });
}

/**
 * Validate email format
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show validation error for a specific field
 */
function showFieldError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(errorId);
    
    if (field) field.classList.add('invalid');
    if (errorElement) errorElement.textContent = message;
}

/**
 * Clear validation error for a specific field
 */
function clearFieldError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(errorId);
    
    if (field) field.classList.remove('invalid');
    if (errorElement) errorElement.textContent = '';
}

/**
 * Handle Login Form Submission
 * Validates credentials and redirects to dashboard on success
 */
async function handleLogin(event) {
    event.preventDefault();
    
    // Get form values
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Clear previous validation errors
    clearFieldError('loginEmail', 'loginEmailError');
    clearFieldError('loginPassword', 'loginPasswordError');
    hideMessage();
    
    // Validate email format
    if (!validateEmail(email)) {
        showFieldError('loginEmail', 'loginEmailError', 'Please enter a valid email address');
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Validate password length
    if (password.length < 6) {
        showFieldError('loginPassword', 'loginPasswordError', 'Password must be at least 6 characters');
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Show loading state
    const loginBtn = document.getElementById('loginBtn');
    const originalBtnText = loginBtn.textContent;
    loginBtn.textContent = 'Logging in...';
    loginBtn.disabled = true;
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Save authentication token and user info to localStorage
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            showMessage('✅ Login successful! Redirecting to dashboard...', 'success');
            
            // Check PIN status and redirect accordingly
            setTimeout(async () => {
                try {
                    const pinResponse = await fetch(`${API_BASE_URL}/banking/pin-status`, {
                        headers: { 'Authorization': `Bearer ${data.token}` }
                    });
                    const pinData = await pinResponse.json();
                    
                    // Redirect to PIN setup if not set, otherwise to dashboard
                    if (pinData.success && !pinData.pinSet) {
                        window.location.href = 'set-pin.html';
                    } else {
                        window.location.href = 'dashboard-new.html';
                    }
                } catch (error) {
                    // Default to dashboard if check fails
                    window.location.href = 'dashboard-new.html';
                }
            }, 1000);
        } else {
            // Show error message from backend
            showMessage(data.message || 'Login failed. Please check your credentials.', 'error');
            loginBtn.textContent = originalBtnText;
            loginBtn.disabled = false;
        }
    } catch (error) {
        console.error('Login error:', error);
        showMessage('❌ Network error. Please check if the backend server is running on port 5001.', 'error');
        loginBtn.textContent = originalBtnText;
        loginBtn.disabled = false;
    }
}

/**
 * Handle Signup Form Submission
 * Creates new account and redirects to login page on success
 */
async function handleSignup(event) {
    event.preventDefault();
    
    // Get form values
    const username = document.getElementById('signupUsername').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    
    // Clear previous validation errors
    clearFieldError('signupUsername', 'usernameError');
    clearFieldError('signupEmail', 'signupEmailError');
    clearFieldError('signupPassword', 'signupPasswordError');
    hideMessage();
    
    // Validate username length
    if (username.length < 3) {
        showFieldError('signupUsername', 'usernameError', 'Username must be at least 3 characters');
        showMessage('Username must be at least 3 characters', 'error');
        return;
    }
    
    // Validate email format
    if (!validateEmail(email)) {
        showFieldError('signupEmail', 'signupEmailError', 'Please enter a valid email address');
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Validate password length
    if (password.length < 6) {
        showFieldError('signupPassword', 'signupPasswordError', 'Password must be at least 6 characters');
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Show loading state
    const signupBtn = document.getElementById('signupBtn');
    const originalBtnText = signupBtn.textContent;
    signupBtn.textContent = 'Creating account...';
    signupBtn.disabled = true;
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Show success message
            showMessage('✅ Account created successfully! Please login with your credentials.', 'success');
            
            // Clear the signup form
            document.getElementById('signupFormElement').reset();
            
            // Switch to login form after 2 seconds
            setTimeout(() => {
                toggleForm();
                // Pre-fill email in login form for convenience
                document.getElementById('loginEmail').value = email;
                showMessage('Please login with your new account', 'success');
            }, 2000);
        } else {
            // Show error message from backend
            showMessage(data.message || 'Signup failed. Please try again.', 'error');
            signupBtn.textContent = originalBtnText;
            signupBtn.disabled = false;
        }
    } catch (error) {
        console.error('Signup error:', error);
        showMessage('❌ Network error. Please check if the backend server is running on port 5001.', 'error');
        signupBtn.textContent = originalBtnText;
        signupBtn.disabled = false;
    }
}

// ============ Dashboard Functions ============

// Initialize Dashboard
function initDashboard() {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
        return;
    }
    
    // Load user info
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    document.getElementById('username').textContent = user.username || 'User';
    
    // Fetch initial data
    fetchBalance();
    fetchTransactions();
    
    // Initialize voice recognition
    initVoiceRecognition();
}

// Fetch Balance
async function fetchBalance() {
    const token = localStorage.getItem('token');
    
    try {
        const response = await fetch(`${API_BASE_URL}/banking/balance`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('balanceValue').textContent = data.balance.toFixed(2);
            
            // Update user object in localStorage
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            user.balance = data.balance;
            localStorage.setItem('user', JSON.stringify(user));
        } else {
            showMessage(data.message || 'Failed to fetch balance', 'error');
            if (response.status === 401) {
                handleLogout();
            }
        }
    } catch (error) {
        console.error('Balance fetch error:', error);
        showMessage('Network error. Please check if the server is running.', 'error');
    }
}

// Fetch Transactions
async function fetchTransactions() {
    const token = localStorage.getItem('token');
    
    try {
        const response = await fetch(`${API_BASE_URL}/banking/transactions`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayTransactions(data.transactions);
        } else {
            showMessage(data.message || 'Failed to fetch transactions', 'error');
            if (response.status === 401) {
                handleLogout();
            }
        }
    } catch (error) {
        console.error('Transaction fetch error:', error);
        showMessage('Network error. Please check if the server is running.', 'error');
    }
}

// Display Transactions in Table
function displayTransactions(transactions) {
    const tbody = document.getElementById('transactionsBody');
    
    if (!transactions || transactions.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="no-data" id="noTransactions">${translations[currentLanguage].noTransactions}</td></tr>`;
        return;
    }
    
    tbody.innerHTML = transactions.map(transaction => {
        const date = new Date(transaction.createdAt).toLocaleString();
        const typeClass = transaction.type === 'debit' ? 'transaction-debit' : 'transaction-credit';
        const statusClass = `status-${transaction.status}`;
        
        return `
            <tr>
                <td>${date}</td>
                <td class="${typeClass}">${transaction.type.toUpperCase()}</td>
                <td>${transaction.recipient}</td>
                <td class="${typeClass}">₹ ${transaction.amount.toFixed(2)}</td>
                <td>₹ ${transaction.balanceAfter.toFixed(2)}</td>
                <td class="${statusClass}">${transaction.status.toUpperCase()}</td>
            </tr>
        `;
    }).join('');
}

// Handle Payment
async function handlePayment(event) {
    event.preventDefault();
    
    const token = localStorage.getItem('token');
    const recipient = document.getElementById('recipient').value;
    const amount = document.getElementById('amount').value;
    const description = document.getElementById('description').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/banking/payment`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ recipient, amount, description })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('Payment successful!', 'success');
            
            // Clear form
            document.getElementById('recipient').value = '';
            document.getElementById('amount').value = '';
            document.getElementById('description').value = '';
            
            // Refresh data
            fetchBalance();
            fetchTransactions();
        } else {
            showMessage(data.message || 'Payment failed', 'error');
            if (response.status === 401) {
                handleLogout();
            }
        }
    } catch (error) {
        console.error('Payment error:', error);
        showMessage('Network error. Please check if the server is running.', 'error');
    }
}

// Handle Logout
function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

// ============ Voice Recognition Functions ============

// Initialize Voice Recognition
function initVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        recognition.onstart = () => {
            isListening = true;
            const voiceBtn = document.getElementById('voiceBtn');
            voiceBtn.classList.add('listening');
            showVoiceStatus(translations[currentLanguage].voiceListening);
        };
        
        recognition.onend = () => {
            isListening = false;
            const voiceBtn = document.getElementById('voiceBtn');
            voiceBtn.classList.remove('listening');
            hideVoiceStatus();
        };
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.toLowerCase();
            console.log('Voice command:', transcript);
            processVoiceCommand(transcript);
        };
        
        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            showMessage('Voice recognition error: ' + event.error, 'error');
        };
    } else {
        console.log('Speech recognition not supported');
    }
}

// Toggle Voice Recognition
function toggleVoiceRecognition() {
    if (!recognition) {
        showMessage(translations[currentLanguage].voiceNotSupported, 'error');
        return;
    }
    
    if (isListening) {
        recognition.stop();
    } else {
        recognition.start();
    }
}

// Process Voice Commands
function processVoiceCommand(command) {
    if (command.includes('balance') || command.includes('check balance')) {
        showVoiceStatus('Showing balance...');
        document.getElementById('balanceSection').scrollIntoView({ behavior: 'smooth' });
        fetchBalance();
    } else if (command.includes('transaction') || command.includes('show transaction')) {
        showVoiceStatus('Showing transactions...');
        document.getElementById('transactionsSection').scrollIntoView({ behavior: 'smooth' });
        fetchTransactions();
    } else if (command.includes('payment') || command.includes('make payment')) {
        showVoiceStatus('Opening payment form...');
        document.getElementById('paymentSection').scrollIntoView({ behavior: 'smooth' });
        document.getElementById('recipient').focus();
    } else {
        showMessage('Command not recognized. Try: "Check Balance", "Show Transactions", or "Make Payment"', 'error');
    }
}

// Show voice status
function showVoiceStatus(message) {
    const statusElement = document.getElementById('voiceStatus');
    if (statusElement) {
        statusElement.textContent = message;
    }
}

// Hide voice status
function hideVoiceStatus() {
    const statusElement = document.getElementById('voiceStatus');
    if (statusElement) {
        setTimeout(() => {
            statusElement.textContent = '';
        }, 2000);
    }
}

// ============ UI Helper Functions ============

// Show Message
function showMessage(message, type) {
    const messageBox = document.getElementById('messageBox');
    messageBox.textContent = message;
    messageBox.className = `message-box ${type}`;
    messageBox.style.display = 'block';
    
    setTimeout(() => {
        hideMessage();
    }, 5000);
}

// Hide Message
function hideMessage() {
    const messageBox = document.getElementById('messageBox');
    messageBox.style.display = 'none';
    messageBox.className = 'message-box';
}

// ============ Voice Assist Functionality ============

let isVoiceListening = false;
let recognition = null;

/**
 * Initialize Web Speech API
 */
function initVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        recognition.onstart = function() {
            console.log('Voice recognition started');
            showVoiceFeedback('🎤 Listening...', 'listening');
        };
        
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript.toLowerCase();
            console.log('Voice input:', transcript);
            processVoiceCommand(transcript);
        };
        
        recognition.onerror = function(event) {
            console.error('Voice recognition error:', event.error);
            showVoiceFeedback('❌ Voice error. Try again.', 'error');
            stopVoiceListening();
        };
        
        recognition.onend = function() {
            stopVoiceListening();
        };
    } else {
        console.warn('Speech recognition not supported');
    }
}

/**
 * Toggle voice assist on/off
 */
function toggleVoiceAssist() {
    if (!recognition) {
        initVoiceRecognition();
    }
    
    if (!recognition) {
        showVoiceFeedback('❌ Voice assist not supported in this browser', 'error');
        return;
    }
    
    if (isVoiceListening) {
        stopVoiceListening();
    } else {
        startVoiceListening();
    }
}

/**
 * Start voice listening
 */
function startVoiceListening() {
    if (!recognition) return;
    
    isVoiceListening = true;
    const btn = document.getElementById('voiceAssistBtn');
    if (btn) {
        btn.classList.add('listening');
    }
    
    try {
        recognition.start();
    } catch (e) {
        console.error('Recognition start error:', e);
        stopVoiceListening();
    }
}

/**
 * Stop voice listening
 */
function stopVoiceListening() {
    isVoiceListening = false;
    const btn = document.getElementById('voiceAssistBtn');
    if (btn) {
        btn.classList.remove('listening');
    }
    
    setTimeout(() => {
        hideVoiceFeedback();
    }, 3000);
}

/**
 * Process voice command
 */
function processVoiceCommand(command) {
    showVoiceFeedback('🔄 Processing...', 'processing');
    
    // Navigation commands
    if (command.includes('dashboard') || command.includes('home')) {
        showVoiceFeedback('✅ Going to dashboard', 'success');
        setTimeout(() => window.location.href = 'dashboard-new.html', 1000);
    }
    else if (command.includes('make payment') || command.includes('send money')) {
        showVoiceFeedback('✅ Opening payment page', 'success');
        setTimeout(() => window.location.href = 'make-payment.html', 1000);
    }
    else if (command.includes('check balance') || command.includes('show balance') || command.includes('my balance')) {
        showVoiceFeedback('✅ Opening balance page', 'success');
        setTimeout(() => window.location.href = 'check-balance.html', 1000);
    }
    else if (command.includes('transaction') || command.includes('history')) {
        showVoiceFeedback('✅ Opening transactions', 'success');
        setTimeout(() => window.location.href = 'transactions.html', 1000);
    }
    else if (command.includes('manage pin') || command.includes('change pin')) {
        showVoiceFeedback('✅ Opening PIN management', 'success');
        setTimeout(() => window.location.href = 'manage-pin.html', 1000);
    }
    // Payment action command: "send 500 to john" or "send 100 rupees to alice"
    else if (command.match(/send\s+(\d+)\s+(rupees\s+)?to\s+(\w+)/i)) {
        const match = command.match(/send\s+(\d+)\s+(rupees\s+)?to\s+(\w+)/i);
        const amount = match[1];
        const recipient = match[3];
        
        // Check if we're on the payment page
        if (window.location.pathname.includes('make-payment.html')) {
            document.getElementById('recipient').value = recipient;
            document.getElementById('amount').value = amount;
            showVoiceFeedback(`✅ Ready to send ₹${amount} to ${recipient}. Enter PIN to confirm.`, 'success');
        } else {
            showVoiceFeedback('✅ Opening payment page...', 'success');
            setTimeout(() => {
                window.location.href = `make-payment.html?recipient=${recipient}&amount=${amount}`;
            }, 1000);
        }
    }
    // Logout command
    else if (command.includes('logout') || command.includes('sign out')) {
        showVoiceFeedback('✅ Logging out...', 'success');
        setTimeout(() => handleLogout(), 1000);
    }
    else {
        showVoiceFeedback('❌ Command not recognized. Try: "check balance", "make payment", "show transactions"', 'error');
    }
}

/**
 * Show voice feedback message
 */
function showVoiceFeedback(message, type = 'default') {
    const feedback = document.getElementById('voiceFeedback');
    if (feedback) {
        feedback.textContent = message;
        feedback.className = `voice-feedback ${type}`;
        feedback.style.display = 'block';
    }
}

/**
 * Hide voice feedback
 */
function hideVoiceFeedback() {
    const feedback = document.getElementById('voiceFeedback');
    if (feedback) {
        feedback.style.display = 'none';
        feedback.className = 'voice-feedback';
    }
}

// ============ PIN Management Functions ============

/**
 * Handle Set PIN Form Submission
 * Called from set-pin.html page
 * Sets user's security PIN for the first time
 */
async function handleSetPin(event) {
    event.preventDefault();
    
    const pin = document.getElementById('pin').value;
    const confirmPin = document.getElementById('confirmPin').value;
    const token = localStorage.getItem('token');
    
    // Clear previous errors
    document.getElementById('pinError').textContent = '';
    document.getElementById('confirmPinError').textContent = '';
    hideMessage();
    
    // Validate PIN format (must be 4 digits)
    if (!/^\d{4}$/.test(pin)) {
        document.getElementById('pinError').textContent = 'PIN must be exactly 4 digits';
        showMessage('❌ PIN must be exactly 4 digits', 'error');
        return;
    }
    
    // Check if PINs match
    if (pin !== confirmPin) {
        document.getElementById('confirmPinError').textContent = 'PINs do not match';
        showMessage('❌ PINs do not match. Please try again.', 'error');
        return;
    }
    
    // Show loading state
    const setPinBtn = document.getElementById('setPinBtn');
    const originalBtnText = setPinBtn.textContent;
    setPinBtn.textContent = 'Setting PIN...';
    setPinBtn.disabled = true;
    
    try {
        const response = await fetch(`${API_BASE_URL}/banking/set-pin`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ pin })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('✅ PIN set successfully! Redirecting to dashboard...', 'success');
            
            // Clear form
            document.getElementById('setPinForm').reset();
            
            // Redirect to dashboard after 2 seconds
            setTimeout(() => {
                window.location.href = 'dashboard-new.html';
            }, 2000);
        } else {
            showMessage(data.message || '❌ Failed to set PIN', 'error');
            setPinBtn.textContent = originalBtnText;
            setPinBtn.disabled = false;
        }
    } catch (error) {
        console.error('Set PIN error:', error);
        showMessage('❌ Network error. Please check if the backend server is running.', 'error');
        setPinBtn.textContent = originalBtnText;
        setPinBtn.disabled = false;
    }
}
