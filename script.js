// Configuration
const CONFIG = {
    psychicEmail: "managementpsychicsays@gmail.com",
    autoDeclineMinutes: 10,
    maxScale: 1.0
};

// Scale prevention
function preventZoom() {
    document.addEventListener('wheel', function(e) {
        if(e.ctrlKey) {
            e.preventDefault();
        }
    }, { passive: false });
}

// Initialize star background
function initStars() {
    const stars = document.querySelector('.stars');
    if (!stars) return;
    
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.backgroundColor = '#fff';
        star.style.borderRadius = '50%';
        star.style.opacity = Math.random() * 0.7 + 0.3;
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`;
        stars.appendChild(star);
    }
}

// Form validation
function validateForm(formData) {
    for (let key in formData) {
        if (!formData[key] || formData[key].trim() === '') {
            alert(`Please fill in ${key}`);
            return false;
        }
    }
    return true;
}

// Simulate email sending
function sendEmail(to, subject, body) {
    console.log(`Email to ${to}: ${subject} - ${body}`);
    // In production, integrate with EmailJS or Supabase Edge Functions
    return true;
}

// Psychic authentication
function psychicLogin(username, password) {
    return username === "|lklldskfkmk" && password === "52874953*1";
}

// Session management
class SessionManager {
    constructor() {
        this.sessions = JSON.parse(localStorage.getItem('psychic_sessions') || '{}');
    }
    
    createSession(userId, duration) {
        const sessionId = 'session_' + Date.now();
        const oneTimeLink = `chat.html?session=${sessionId}&user=${userId}&token=${Math.random().toString(36).substr(2)}`;
        
        this.sessions[sessionId] = {
            id: sessionId,
            userId,
            duration,
            status: 'pending',
            link: oneTimeLink,
            createdAt: new Date().toISOString(),
            messages: []
        };
        
        this.saveSessions();
        return oneTimeLink;
    }
    
    saveSessions() {
        localStorage.setItem('psychic_sessions', JSON.stringify(this.sessions));
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    preventZoom();
    initStars();
    
    // Initialize session manager
    window.sessionManager = new SessionManager();
    
    // Add shooting star occasionally
    setInterval(() => {
        if (Math.random() > 0.7) {
            createShootingStar();
        }
    }, 10000);
});

function createShootingStar() {
    const star = document.createElement('div');
    star.style.position = 'fixed';
    star.style.top = '0';
    star.style.left = Math.random() * 100 + '%';
    star.style.width = '2px';
    star.style.height = '2px';
    star.style.background = 'linear-gradient(45deg, #fff, transparent)';
    star.style.borderRadius = '50%';
    star.style.zIndex = '9999';
    document.body.appendChild(star);
    
    const animation = star.animate([
        { transform: 'translate(0, 0)', opacity: 0 },
        { transform: 'translate(-100px, 100px)', opacity: 1 },
        { transform: 'translate(-200px, 200px)', opacity: 0 }
    ], {
        duration: 1000,
        iterations: 1
    });
    
    animation.onfinish = () => star.remove();
}

// Export for use in HTML
window.validateForm = validateForm;
window.sendEmail = sendEmail;
window.psychicLogin = psychicLogin;