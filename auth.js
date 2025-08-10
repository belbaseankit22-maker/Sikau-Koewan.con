// Simple authentication system
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Check for existing user session
        const savedUser = localStorage.getItem('koreanapp_user');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
    }

    async signInWithGoogle() {
        // Simulate Google OAuth (in a real app, you'd use Google's OAuth)
        return new Promise((resolve) => {
            setTimeout(() => {
                const mockUser = {
                    id: 'google_' + Date.now(),
                    name: 'Demo User',
                    email: 'demo@example.com',
                    avatar: 'https://via.placeholder.com/40/667eea/white?text=D',
                    provider: 'google',
                    createdAt: new Date().toISOString()
                };
                
                this.currentUser = mockUser;
                localStorage.setItem('koreanapp_user', JSON.stringify(mockUser));
                resolve(mockUser);
            }, 1000);
        });
    }

    continueAsGuest() {
        const guestUser = {
            id: 'guest_' + Date.now(),
            name: 'Guest User',
            email: 'guest@example.com',
            avatar: '👤',
            provider: 'guest',
            createdAt: new Date().toISOString()
        };
        
        this.currentUser = guestUser;
        localStorage.setItem('koreanapp_user', JSON.stringify(guestUser));
        return guestUser;
    }

    signOut() {
        this.currentUser = null;
        localStorage.removeItem('koreanapp_user');
        localStorage.removeItem('koreanapp_progress');
        localStorage.removeItem('koreanapp_settings');
    }

    isAuthenticated() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// Google Sign-In simulation functions
function signInWithGoogle() {
    const authSystem = new AuthSystem();
    
    // Show loading state
    const loginBtn = document.querySelector('.google-login-btn');
    const originalText = loginBtn.innerHTML;
    loginBtn.innerHTML = '<div style="width: 20px; height: 20px; border: 2px solid #ccc; border-top: 2px solid #333; border-radius: 50%; animation: spin 1s linear infinite;"></div> Signing in...';
    
    // Add spin animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    authSystem.signInWithGoogle().then(user => {
        console.log('Signed in as:', user.name);
        showMainApp(user);
    }).catch(error => {
        console.error('Sign-in failed:', error);
        loginBtn.innerHTML = originalText;
    });
}

function continueAsGuest() {
    const authSystem = new AuthSystem();
    const user = authSystem.continueAsGuest();
    console.log('Continuing as guest:', user.name);
    showMainApp(user);
}

function showMainApp(user) {
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('main-screen').classList.add('active');
    
    // Initialize the app with user data
    if (window.app) {
        window.app.initializeUser(user);
    }
}

// Export for use in other files
if (typeof window !== 'undefined') {
    window.AuthSystem = AuthSystem;
    window.signInWithGoogle = signInWithGoogle;
    window.continueAsGuest = continueAsGuest;
}