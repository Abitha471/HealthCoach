// Shared JavaScript functions for Personal Health Coach

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active nav link highlighting
function updateActiveLink() {
    const sections = document.querySelectorAll('[id^="dashboard"], [id^="workouts"], [id^="nutrition"], [id^="progress"], [id^="profile"]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Input validation helpers
const validators = {
    email: (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    password: (password) => {
        return password.length >= 8;
    },

    passwordStrength: (password) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;
        return strength;
    },

    phone: (phone) => {
        const re = /^[\d\s\-\+\(\)]{10,}$/;
        return re.test(phone);
    },

    username: (username) => {
        return username.length >= 3 && /^[a-zA-Z0-9_-]+$/.test(username);
    }
};

// Local storage helpers
const storage = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },

    get: (key, defaultValue = null) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Storage error:', e);
            return defaultValue;
        }
    },

    remove: (key) => {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },

    clear: () => {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    }
};

// User management
const userManager = {
    // Mock user data (in real app, this would come from backend)
    users: [
        {
            id: 1,
            email: 'demo@example.com',
            password: 'password123',
            firstName: 'John',
            lastName: 'Doe',
            age: 28,
            goal: 'weight-loss'
        }
    ],

    register: (userData) => {
        const newUser = {
            id: Date.now(),
            ...userData
        };
        userManager.users.push(newUser);
        storage.set('users', userManager.users);
        return newUser;
    },

    login: (email, password) => {
        const user = userManager.users.find(u => u.email === email && u.password === password);
        if (user) {
            const { password, ...userWithoutPassword } = user;
            storage.set('currentUser', userWithoutPassword);
            storage.set('sessionToken', 'token_' + Date.now());
            return userWithoutPassword;
        }
        return null;
    },

    logout: () => {
        storage.remove('currentUser');
        storage.remove('sessionToken');
    },

    getCurrentUser: () => {
        return storage.get('currentUser');
    },

    isLoggedIn: () => {
        return !!storage.get('currentUser');
    },

    updateProfile: (updates) => {
        const currentUser = userManager.getCurrentUser();
        if (currentUser) {
            const updatedUser = { ...currentUser, ...updates };
            storage.set('currentUser', updatedUser);
            return updatedUser;
        }
        return null;
    }
};

// Health data management
const healthData = {
    initializeUserData: (userId) => {
        const userKey = `health_data_${userId}`;
        if (!storage.get(userKey)) {
            storage.set(userKey, {
                weight: [],
                steps: [],
                calories: [],
                heartRate: [],
                workouts: [],
                meals: []
            });
        }
    },

    addWeightEntry: (userId, weight, date = new Date()) => {
        const userKey = `health_data_${userId}`;
        const data = storage.get(userKey);
        data.weight.push({ weight, date });
        storage.set(userKey, data);
    },

    addWorkout: (userId, workout) => {
        const userKey = `health_data_${userId}`;
        const data = storage.get(userKey);
        data.workouts.push({ ...workout, id: Date.now(), date: new Date() });
        storage.set(userKey, data);
    },

    addMeal: (userId, meal) => {
        const userKey = `health_data_${userId}`;
        const data = storage.get(userKey);
        data.meals.push({ ...meal, id: Date.now(), date: new Date() });
        storage.set(userKey, data);
    },

    getUserData: (userId) => {
        const userKey = `health_data_${userId}`;
        return storage.get(userKey);
    }
};

// Notification system
const notifications = {
    show: (message, type = 'info', duration = 3000) => {
        const notificationContainer = document.getElementById('notification-container') || createNotificationContainer();
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notificationContainer.appendChild(notification);
        
        // Auto-remove after duration
        setTimeout(() => {
            notification.remove();
        }, duration);
    },

    success: (message, duration = 3000) => {
        notifications.show(message, 'success', duration);
    },

    error: (message, duration = 5000) => {
        notifications.show(message, 'error', duration);
    },

    warning: (message, duration = 4000) => {
        notifications.show(message, 'warning', duration);
    }
};

function createNotificationContainer() {
    const container = document.createElement('div');
    container.id = 'notification-container';
    container.className = 'notification-container';
    document.body.appendChild(container);
    return container;
}

// Format helpers
const formatters = {
    date: (date) => {
        const d = new Date(date);
        return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    },

    time: (date) => {
        const d = new Date(date);
        return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    },

    dateTime: (date) => {
        const d = new Date(date);
        return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    },

    calories: (cal) => {
        return cal.toLocaleString() + ' kcal';
    },

    distance: (km) => {
        return km.toFixed(2) + ' km';
    },

    weight: (lbs) => {
        return lbs.toFixed(1) + ' lbs';
    }
};

// API simulation (replace with real API calls in production)
const api = {
    baseURL: '/api',

    // Simulate API call with delay
    call: async (endpoint, method = 'GET', data = null) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    // Mock responses
                    if (method === 'POST' && endpoint === '/login') {
                        const user = userManager.login(data.email, data.password);
                        if (user) {
                            resolve({ success: true, data: user });
                        } else {
                            reject({ success: false, error: 'Invalid credentials' });
                        }
                    } else if (method === 'POST' && endpoint === '/register') {
                        const newUser = userManager.register(data);
                        resolve({ success: true, data: newUser });
                    } else {
                        resolve({ success: true, data: null });
                    }
                } catch (error) {
                    reject({ success: false, error: error.message });
                }
            }, 300);
        });
    }
};

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Check authentication on protected pages
    const protectedPages = ['dashboard.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !userManager.isLoggedIn()) {
        window.location.href = 'login.html';
    }

    // Load user data if logged in
    const currentUser = userManager.getCurrentUser();
    if (currentUser) {
        healthData.initializeUserData(currentUser.id);
        
        // Update UI with user data
        const userNameElements = document.querySelectorAll('#userName');
        userNameElements.forEach(el => {
            el.textContent = currentUser.firstName;
        });

        const profileNameElements = document.querySelectorAll('#profileName');
        profileNameElements.forEach(el => {
            el.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
        });

        const profileEmailElements = document.querySelectorAll('#profileEmail');
        profileEmailElements.forEach(el => {
            el.textContent = currentUser.email;
        });

        const profileAgeElements = document.querySelectorAll('#profileAge');
        profileAgeElements.forEach(el => {
            el.textContent = currentUser.age;
        });

        const profileGoalElements = document.querySelectorAll('#profileGoal');
        profileGoalElements.forEach(el => {
            el.textContent = currentUser.goal.replace('-', ' ').charAt(0).toUpperCase() + currentUser.goal.slice(1);
        });
    }
});

// Export functions for use in HTML
window.validators = validators;
window.storage = storage;
window.userManager = userManager;
window.healthData = healthData;
window.notifications = notifications;
window.formatters = formatters;