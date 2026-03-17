/* ==========================================
   STUDY PLANNER - JAVASCRIPT
   Handles all functionality including:
   - Task management
   - Dark mode toggle
   - Authentication
   - Progress tracking
   - LocalStorage operations
   ========================================== */

// ========== DOM ELEMENTS ==========

// Navigation elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.getElementById('themeToggle');

// Planner page elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const tasksList = document.getElementById('tasksList');
const searchInput = document.getElementById('searchInput');
const progressFill = document.getElementById('progressFill');
const progressPercent = document.getElementById('progressPercent');
const totalTasksDisplay = document.getElementById('totalTasks');
const completedTasksDisplay = document.getElementById('completedTasks');
const pendingTasksDisplay = document.getElementById('pendingTasks');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const emptyState = document.getElementById('emptyState');

// Progress page elements
const progressFillLarge = document.getElementById('progressFillLarge');
const overallPercent = document.getElementById('overallPercent');
const progressText = document.getElementById('progressText');
const completedTasksList = document.getElementById('completedTasksList');
const noCompletedState = document.getElementById('noCompletedState');
const statsTotal = document.getElementById('statsTotal');
const statsCompleted = document.getElementById('statsCompleted');
const statsPending = document.getElementById('statsPending');
const statsRate = document.getElementById('statsRate');

// Auth page elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginError = document.getElementById('loginError');
const loginSuccess = document.getElementById('loginSuccess');
const signupError = document.getElementById('signupError');
const signupSuccess = document.getElementById('signupSuccess');
const demoLoginBtn = document.getElementById('demoLoginBtn');

// ========== DARK MODE FUNCTIONALITY ==========

// Initialize dark mode from localStorage
function initDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }
}

// Toggle dark mode
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
        themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    });
}

// ========== NAVIGATION FUNCTIONALITY ==========

// Hamburger menu toggle
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Update login/signup links based on user session
function updateNavLinks() {
    const currentUser = localStorage.getItem('currentUser');
    const loginLink = document.getElementById('loginLink');
    const signupLink = document.getElementById('signupLink');

    if (currentUser) {
        if (loginLink) loginLink.textContent = `${currentUser} (Logout)`;
        if (signupLink) signupLink.style.display = 'none';

        // Handle logout
        if (loginLink) {
            loginLink.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('currentUser');
                alert('Logged out successfully!');
                window.location.href = 'index.html';
            });
        }
    }
}

// ========== TASKS MANAGEMENT ==========

// Initialize tasks from localStorage
function initTasks() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) return;
    
    renderTasks();
    updateStats();
    updateProgressBar();
}

// Add a new task
function addTask() {
    const currentUser = localStorage.getItem('currentUser');
}