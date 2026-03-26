// This script handles the authentication logic for the entire site.

document.addEventListener('DOMContentLoaded', () => {
    const loggedIn = isLoggedIn();
    const currentPage = window.location.pathname.split('/').pop();

    // List of pages that require a user to be logged in.
    const protectedPages = ['resume-builder.html', 'ats-checker.html', 'dashboard.html'];

    // --- REDIRECTION LOGIC ---

    // If the user is on a protected page and is not logged in, redirect to the login page.
    if (protectedPages.includes(currentPage) && !loggedIn) {
        window.location.href = 'login.html';
        return; // Stop further script execution
    }

    // If the user is on the login or register page but is already logged in, redirect to the dashboard.
    if ((currentPage === 'login.html' || currentPage === 'register.html') && loggedIn) {
        window.location.href = 'dashboard.html';
        return; // Stop further script execution
    }

    // --- UI UPDATE LOGIC ---

    // Select all navigation bars.
    const navAuthButtons = document.querySelectorAll('.auth-buttons');

    navAuthButtons.forEach(container => {
        if (loggedIn) {
            // User is logged in: Show a "Sign Out" button.
            container.innerHTML = '<a href="#" id="sign-out-btn" class="btn">Sign Out</a>';
        } else {
            // User is not logged in: Show "Login" and "Sign Up" buttons.
            container.innerHTML = `
                <a href="login.html" class="btn">Login</a>
                <a href="register.html" class="btn get-started">Sign Up</a>
            `;
        }
    });
    
    // --- EVENT LISTENERS ---

    // Add event listener for the newly created "Sign Out" button.
    const signOutBtn = document.getElementById('sign-out-btn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
});

/**
 * Checks if the user is logged in by looking for a flag in localStorage.
 * @returns {boolean} True if logged in, false otherwise.
 */
function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

/**
 * Logs the user in by setting a flag in localStorage.
 */
function login() {
    localStorage.setItem('isLoggedIn', 'true');
    window.location.href = 'dashboard.html';
}

/**
 * Logs the user out by removing the flag from localStorage and redirecting to the homepage.
 */
function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'index.html';
}
