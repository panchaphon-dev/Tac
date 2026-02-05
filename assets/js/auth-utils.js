const COLLECTION_NAME = 'users';
const STORAGE_KEYS = {
    IS_LOGGED_IN: 'isLoggedIn',
    CURRENT_USER: 'current_user',
    USERS_DB: 'db_users' // Mock DB in localStorage
};

let userListeners = [];

// Initialize admin if not exists
async function initAuthSystem() {
    // Simulate slight delay to behave like a real async op if needed, 
    // or just allow it to return a Promise.
    await new Promise(resolve => setTimeout(resolve, 0));

    let users = getUsersDB();
    const adminExists = users.some(u => u.username === 'admin');

    if (!adminExists) {
        const adminUser = {
            id: 'admin-' + Date.now(),
            username: 'admin',
            surname: 'admin',
            password: '123',
            email: 'admin@bbgun.com',
            phone: '000-000-0000',
            role: 'admin',
            createdAt: new Date().toISOString()
        };
        users.push(adminUser);
        saveUsersDB(users);
        console.log("Admin seeded to LocalStorage");
    }
}

// Mock Real-time listener using a simple subscription array
function initUserListener(onUpdate) {
    // Call immediately with current data
    onUpdate(getUsersDB());

    // Subscribe
    userListeners.push(onUpdate);

    // Return unsubscribe function
    return () => {
        userListeners = userListeners.filter(l => l !== onUpdate);
    };
}

function notifyUserListeners() {
    const users = getUsersDB();
    userListeners.forEach(listener => listener(users));
}

function getUsersDB() {
    const usersRaw = localStorage.getItem(STORAGE_KEYS.USERS_DB);
    return usersRaw ? JSON.parse(usersRaw) : [];
}

function saveUsersDB(users) {
    localStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify(users));
    notifyUserListeners();
}

async function registerUser(userData) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const users = getUsersDB();

    // Check if username exists
    if (users.some(u => u.username === userData.username)) {
        throw new Error('Username already exists');
    }

    if (userData.username === 'admin') {
        throw new Error('Username "admin" is reserved');
    }

    const newUser = {
        id: 'user-' + Date.now(),
        ...userData,
        role: 'member',
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsersDB(users);

    // Auto login after register? The original code didn't, but returned the user.
    return newUser;
}

async function loginUser(usernameInput, password) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const users = getUsersDB();

    // 1. Try to find by username
    let user = users.find(u => u.username === usernameInput && u.password === password);

    // 2. If not found, try to find by email
    if (!user) {
        user = users.find(u => u.email === usernameInput && u.password === password);
    }

    if (user) {
        saveSession(user);
        updateAuthUI(); // Ensure UI updates immediately
        return user;
    }

    return null;
}

function saveSession(user) {
    localStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN, 'true');
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
}

function getCurrentUser() {
    const userRaw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return userRaw ? JSON.parse(userRaw) : null;
}

function updateAuthUI() {
    const isLoggedIn = localStorage.getItem(STORAGE_KEYS.IS_LOGGED_IN);
    const currentUser = getCurrentUser();
    const authContainer = document.getElementById('auth-buttons');

    if (isLoggedIn === 'true' && currentUser && authContainer) {
        const isAdmin = currentUser.role === 'admin';

        authContainer.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="hidden md:flex flex-col items-end mr-2">
                    <span class="text-sm font-bold text-primary dark:text-white">${currentUser.username} ${currentUser.surname}</span>
                    <span class="text-[10px] text-gray-500 uppercase tracking-wider flex items-center gap-1 justify-end">
                        ${isAdmin ? '<span class="text-red-500 font-bold">ADMIN</span>' : 'Member'}
                    </span>
                </div>

                <div class="h-9 w-9 rounded-full ${isAdmin ? 'bg-red-600' : 'bg-primary'} text-white flex items-center justify-center font-bold text-lg shadow-sm">
                    ${currentUser.username ? currentUser.username.charAt(0).toUpperCase() : '?'}
                </div>

                <div class="relative group">
                     <button class="flex items-center justify-center h-9 w-9 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
                        <span class="material-symbols-outlined">more_vert</span>
                     </button>
                     <div class="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-800 rounded-lg shadow-xl border border-gray-100 dark:border-neutral-700 py-1 hidden group-hover:block z-50">
                        ${isAdmin ? `
                        <a href="admin.html" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-700 flex items-center gap-2">
                            <span class="material-symbols-outlined text-lg">admin_panel_settings</span>
                            จัดการระบบ
                        </a>
                        <div class="border-t border-gray-100 dark:border-neutral-700 my-1"></div>
                        ` : ''}
                        <button onclick="logout()" class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                            <span class="material-symbols-outlined text-lg">logout</span>
                            ออกจากระบบ
                        </button>
                     </div>
                </div>
            </div>
        `;
    } else if (authContainer) {
        authContainer.innerHTML = `
            <a href="login.html" class="btn-primary">เข้าสู่ระบบ</a>
            <a href="register.html" class="btn-secondary">สมัครสมาชิก</a>
        `;
    }
}

function logout() {
    if (confirm('ต้องการออกจากระบบใช่หรือไม่?')) {
        localStorage.removeItem(STORAGE_KEYS.IS_LOGGED_IN);
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        window.location.href = 'index.html';
    }
}

// Make globally available (keep for backward compatibility or simple console testing)
window.logout = logout;
window.authSystem = {
    initAuthSystem,
    initUserListener,
    registerUser,
    loginUser,
    getCurrentUser,
    updateAuthUI
};

export { initAuthSystem, initUserListener, registerUser, loginUser, getCurrentUser, updateAuthUI, logout };

