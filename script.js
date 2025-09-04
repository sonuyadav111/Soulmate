// Profile data
const profiles = [
    {
        id: 1,
        name: "Emma Johnson",
        age: 28,
        location: "New York, NY",
        distance: "2 miles away",
        bio: "Marketing director who loves weekend hiking trips and trying new restaurants. Looking for someone who appreciates both adventure and quiet movie nights.",
        interests: ["Hiking", "Photography", "Cooking", "Travel"],
        icon: "👩‍💼",
        isOnline: true,
        isPremium: false,
        compatibilityScore: 94,
        matchReasons: ["Shared love of travel", "Similar life goals"],
        lastActive: "Active now"
    },
    {
        id: 2,
        name: "Michael Chen",
        age: 32,
        location: "San Francisco, CA",
        distance: "1,200 miles away",
        bio: "Software engineer with a passion for cooking and music. I believe in deep conversations and meaningful connections.",
        interests: ["Programming", "Cooking", "Guitar", "Coffee"],
        icon: "👨‍💻",
        isOnline: false,
        isPremium: true,
        compatibilityScore: 89,
        matchReasons: ["Both love cooking", "Tech industry"],
        lastActive: "Active 2 hours ago"
    },
    {
        id: 3,
        name: "Sarah Williams",
        age: 26,
        location: "Austin, TX",
        distance: "800 miles away",
        bio: "Yoga instructor and freelance artist. Seeking authentic connections with someone who values mindfulness and creativity.",
        interests: ["Yoga", "Art", "Meditation", "Festivals"],
        icon: "🧘‍♀️",
        isOnline: true,
        isPremium: false,
        compatibilityScore: 91,
        matchReasons: ["Wellness lifestyle", "Creative pursuits"],
        lastActive: "Active now"
    },
    {
        id: 4,
        name: "David Rodriguez",
        age: 30,
        location: "Miami, FL",
        distance: "500 miles away",
        bio: "Marine biologist with a deep love for ocean conservation. Adventure seeker looking for a partner to explore the world's waters with.",
        interests: ["Scuba Diving", "Conservation", "Travel", "Surfing"],
        icon: "🌊",
        isOnline: false,
        isPremium: true,
        compatibilityScore: 87,
        matchReasons: ["Environmental consciousness", "Adventure spirit"],
        lastActive: "Active 1 day ago"
    },
    {
        id: 5,
        name: "Lisa Park",
        age: 29,
        location: "Seattle, WA",
        distance: "950 miles away",
        bio: "Librarian and aspiring novelist. Coffee enthusiast who finds magic in quiet moments and deep conversations about books and life.",
        interests: ["Reading", "Writing", "Coffee", "Museums"],
        icon: "📚",
        isOnline: true,
        isPremium: false,
        compatibilityScore: 92,
        matchReasons: ["Love of literature", "Intellectual curiosity"],
        lastActive: "Active now"
    },
    {
        id: 6,
        name: "James Thompson",
        age: 34,
        location: "Chicago, IL",
        distance: "300 miles away",
        bio: "Personal trainer and nutrition coach. Looking for an active partner who values health, fitness, and pushing each other to be better.",
        interests: ["Fitness", "Nutrition", "CrossFit", "Cycling"],
        icon: "🏋️‍♂️",
        isOnline: false,
        isPremium: true,
        compatibilityScore: 85,
        matchReasons: ["Active lifestyle", "Health-conscious"],
        lastActive: "Active 3 hours ago"
    }
];

// User session management
let currentUser = null;
let isLoggedIn = false;

// Generate profile cards
function generateProfiles() {
    const grid = document.getElementById('profilesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    profiles.forEach((profile, index) => {
        const card = document.createElement('div');
        card.className = `profile-card ${profile.isPremium ? 'premium-profile' : ''}`;
        
        card.innerHTML = `
            <div class="profile-image">
                ${profile.isPremium ? '<div class="premium-crown">👑</div>' : ''}
                <div class="compatibility-score">${profile.compatibilityScore}% Match</div>
                ${profile.isOnline ? '<div class="online-indicator"></div>' : ''}
                ${profile.icon}
            </div>
            <div class="profile-info">
                <div class="profile-name">${profile.name}</div>
                <div class="profile-details">${profile.age} • ${profile.distance}</div>
                <div class="profile-details" style="font-size: 0.85rem; color: #888;">${profile.lastActive}</div>
                <div class="match-reasons">
                    ${profile.matchReasons.map(reason => 
                        `<span class="match-tag">${reason}</span>`
                    ).join('')}
                </div>
                <div class="profile-interests">
                    ${profile.interests.slice(0, 3).map(interest => 
                        `<span class="interest-tag">${interest}</span>`
                    ).join('')}
                    ${profile.interests.length > 3 ? `<span class="interest-tag">+${profile.interests.length - 3} more</span>` : ''}
                </div>
                <div class="profile-actions">
                    <button class="action-btn pass-btn" onclick="event.stopPropagation(); passProfile(${profile.id})">❌</button>
                    <button class="action-btn message-btn" onclick="event.stopPropagation(); startChat('${profile.name}')">💬</button>
                    <button class="action-btn like-btn" onclick="event.stopPropagation(); likeProfile(${profile.id})">❤️</button>
                </div>
            </div>
        `;
        
        // Add click event to show profile details
        card.addEventListener('click', () => showProfile(profile));
        
        grid.appendChild(card);
    });
}

// Show detailed profile view
function showProfile(profile) {
    const modalHTML = `
        <div class="modal active" id="profileDetailModal">
            <div class="modal-content" style="max-width: 600px;">
                <span class="close" onclick="closeModal('profileDetailModal')">&times;</span>
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div style="position: relative; display: inline-block;">
                        <div style="font-size: 5rem; margin-bottom: 1rem;">${profile.icon}</div>
                        ${profile.isPremium ? '<div style="position: absolute; top: 0; right: -10px; font-size: 1.5rem;">👑</div>' : ''}
                        ${profile.isOnline ? '<div style="position: absolute; bottom: 0; right: 0; width: 20px; height: 20px; background: #4CAF50; border: 3px solid white; border-radius: 50%;"></div>' : ''}
                    </div>
                    <h2>${profile.name}</h2>
                    <p style="color: #666; margin-bottom: 0.5rem;">${profile.age} • ${profile.location}</p>
                    <p style="color: #888; font-size: 0.9rem;">${profile.distance} • ${profile.lastActive}</p>
                    <div style="background: linear-gradient(45deg, #4CAF50, #45a049); color: white; padding: 0.5rem 1rem; border-radius: 20px; display: inline-block; margin: 1rem 0;">
                        ${profile.compatibilityScore}% Compatibility Match
                    </div>
                </div>
                <div style="margin-bottom: 2rem;">
                    <h4 style="margin-bottom: 1rem; color: #333;">About ${profile.name.split(' ')[0]}</h4>
                    <p style="line-height: 1.6; margin-bottom: 1rem;">${profile.bio}</p>
                </div>
                <div style="margin-bottom: 2rem;">
                    <h4 style="margin-bottom: 1rem; color: #333;">Why You Match</h4>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem;">
                        ${profile.matchReasons.map(reason => 
                            `<span style="background: #e3f2fd; color: #1976d2; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.9rem;">${reason}</span>`
                        ).join('')}
                    </div>
                </div>
                <div style="margin-bottom: 2rem;">
                    <h4 style="margin-bottom: 1rem; color: #333;">Interests & Hobbies</h4>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        ${profile.interests.map(interest => 
                            `<span class="interest-tag">${interest}</span>`
                        ).join('')}
                    </div>
                </div>
                <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                    <button class="btn btn-secondary" onclick="passProfile(${profile.id}); closeModal('profileDetailModal');">❌ Pass</button>
                    <button class="btn btn-primary" onclick="startChat('${profile.name}'); closeModal('profileDetailModal');">💬 Start Chat</button>
                    <button class="btn btn-premium" onclick="likeProfile(${profile.id}); closeModal('profileDetailModal');">❤️ Like</button>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('profileDetailModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add new modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Search profiles function
function searchProfiles() {
    const minAge = document.getElementById('minAge').value;
    const maxAge = document.getElementById('maxAge').value;
    const location = document.getElementById('location').value;
    
    // Show loading
    const grid = document.getElementById('profilesGrid');
    if (!grid) return;
    
    grid.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: white; grid-column: 1 / -1;">
            <div class="loading" style="width: 50px; height: 50px; margin: 0 auto;"></div>
            <p style="margin-top: 1rem;">Finding your perfect matches...</p>
        </div>
    `;
    
    setTimeout(() => {
        let filteredProfiles = profiles;
        
        if (minAge) {
            filteredProfiles = filteredProfiles.filter(p => p.age >= parseInt(minAge));
        }
        if (maxAge) {
            filteredProfiles = filteredProfiles.filter(p => p.age <= parseInt(maxAge));
        }
        
        if (filteredProfiles.length === 0) {
            grid.innerHTML = `
                <div style="text-align: center; color: white; padding: 2rem; grid-column: 1 / -1;">
                    <h3>No matches found</h3>
                    <p>Try adjusting your search criteria</p>
                </div>
            `;
        } else {
            renderFilteredProfiles(filteredProfiles);
        }
        
        document.getElementById('matches').scrollIntoView({ behavior: 'smooth' });
    }, 2000);
}

// Render filtered profiles
function renderFilteredProfiles(filteredProfiles) {
    const grid = document.getElementById('profilesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    filteredProfiles.forEach((profile) => {
        const card = document.createElement('div');
        card.className = `profile-card ${profile.isPremium ? 'premium-profile' : ''}`;
        
        card.innerHTML = `
            <div class="profile-image">
                ${profile.isPremium ? '<div class="premium-crown">👑</div>' : ''}
                <div class="compatibility-score">${profile.compatibilityScore}% Match</div>
                ${profile.isOnline ? '<div class="online-indicator"></div>' : ''}
                ${profile.icon}
            </div>
            <div class="profile-info">
                <div class="profile-name">${profile.name}</div>
                <div class="profile-details">${profile.age} • ${profile.distance}</div>
                <div class="profile-details" style="font-size: 0.85rem; color: #888;">${profile.lastActive}</div>
                <div class="match-reasons">
                    ${profile.matchReasons.map(reason => 
                        `<span class="match-tag">${reason}</span>`
                    ).join('')}
                </div>
                <div class="profile-interests">
                    ${profile.interests.slice(0, 3).map(interest => 
                        `<span class="interest-tag">${interest}</span>`
                    ).join('')}
                    ${profile.interests.length > 3 ? `<span class="interest-tag">+${profile.interests.length - 3} more</span>` : ''}
                </div>
                <div class="profile-actions">
                    <button class="action-btn pass-btn" onclick="event.stopPropagation(); passProfile(${profile.id})">❌</button>
                    <button class="action-btn message-btn" onclick="event.stopPropagation(); startChat('${profile.name}')">💬</button>
                    <button class="action-btn like-btn" onclick="event.stopPropagation(); likeProfile(${profile.id})">❤️</button>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => showProfile(profile));
        grid.appendChild(card);
    });
}

// Toggle advanced search
function toggleAdvancedSearch() {
    const advancedSearch = document.getElementById('advancedSearch');
    if (advancedSearch) {
        advancedSearch.classList.toggle('active');
    }
}

// Filter profiles
function filterProfiles(type, button) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (button) {
        button.classList.add('active');
    }
    
    let filteredProfiles = profiles;
    
    switch(type) {
        case 'online':
            filteredProfiles = profiles.filter(p => p.isOnline);
            break;
        case 'new':
            filteredProfiles = profiles.slice(0, 3);
            break;
        case 'premium':
            filteredProfiles = profiles.filter(p => p.isPremium);
            break;
        default:
            filteredProfiles = profiles;
    }
    
    renderFilteredProfiles(filteredProfiles);
}

// Authentication functions
function login() {
    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');
    
    if (!email || !password) return;
    
    if (!email.value || !password.value) {
        alert('Please fill in all fields');
        return;
    }
    
    // Show loading
    const loginLoader = document.getElementById('loginLoader');
    const loginText = document.getElementById('loginText');
    
    if (loginLoader) loginLoader.style.display = 'inline-block';
    if (loginText) loginText.textContent = 'Logging in...';
    
    setTimeout(() => {
        // Reset loading state
        if (loginLoader) loginLoader.style.display = 'none';
        if (loginText) loginText.textContent = 'Login';
        
        // Update user state
        currentUser = { name: 'Alex Johnson', email: email.value, isPremium: false };
        isLoggedIn = true;
        
        // Update UI
        const authButtons = document.getElementById('authButtons');
        const userStatus = document.getElementById('userStatus');
        const userName = document.getElementById('userName');
        
        if (authButtons) authButtons.style.display = 'none';
        if (userStatus) userStatus.classList.add('active');
        if (userName) userName.textContent = `Welcome, ${currentUser.name.split(' ')[0]}!`;
        
        // Clear form
        email.value = '';
        password.value = '';
        
        closeModal('loginModal');
        showSuccessMessage('Successfully logged in!');
    }, 1500);
}

function signup() {
    const name = document.getElementById('signupName');
    const email = document.getElementById('signupEmail');
    const password = document.getElementById('signupPassword');
    
    if (!name || !email || !password) return;
    
    if (!name.value || !email.value || !password.value) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Show loading
    const signupLoader = document.getElementById('signupLoader');
    const signupText = document.getElementById('signupText');
    
    if (signupLoader) signupLoader.style.display = 'inline-block';
    if (signupText) signupText.textContent = 'Creating account...';
    
    setTimeout(() => {
        // Reset loading state
        if (signupLoader) signupLoader.style.display = 'none';
        if (signupText) signupText.textContent = 'Create Account';
        
        // Update user state
        currentUser = { name: name.value, email: email.value, isPremium: false };
        isLoggedIn = true;
        
        // Update UI
        const authButtons = document.getElementById('authButtons');
        const userStatus = document.getElementById('userStatus');
        const userName = document.getElementById('userName');
        
        if (authButtons) authButtons.style.display = 'none';
        if (userStatus) userStatus.classList.add('active');
        if (userName) userName.textContent = `Welcome, ${currentUser.name.split(' ')[0]}!`;
        
        // Clear form
        name.value = '';
        email.value = '';
        password.value = '';
        
        const dob = document.getElementById('signupDob');
        const gender = document.getElementById('signupGender');
        if (dob) dob.value = '';
        if (gender) gender.value = '';
        
        closeModal('signupModal');
        showSuccessMessage('Account created successfully! Welcome to SoulMate!');
    }, 2000);
}

function logout() {
    currentUser = null;
    isLoggedIn = false;
    
    // Update UI
    const authButtons = document.getElementById('authButtons');
    const userStatus = document.getElementById('userStatus');
    
    if (authButtons) authButtons.style.display = 'flex';
    if (userStatus) userStatus.classList.remove('active');
    
    showSuccessMessage('Successfully logged out');
}

// Profile actions
function likeProfile(profileId) {
    if (!isLoggedIn) {
        alert('Please login to like profiles');
        openModal('loginModal');
        return;
    }
    
    const profile = profiles.find(p => p.id === profileId);
    if (profile) {
        showSuccessMessage(`You liked ${profile.name}! 💖`);
        
        // Simulate match notification (30% chance)
        if (Math.random() < 0.3) {
            setTimeout(() => {
                showMatchNotification(profile);
            }, 1500);
        }
    }
}

function passProfile(profileId) {
    if (!isLoggedIn) {
        alert('Please login to pass profiles');
        openModal('loginModal');
        return;
    }
    
    const profile = profiles.find(p => p.id === profileId);
    if (profile) {
        showSuccessMessage(`Passed on ${profile.name}`);
    }
}

function startChat(partnerName) {
    if (!isLoggedIn) {
        alert('Please login to start chatting');
        openModal('loginModal');
        return;
    }
    
    showSuccessMessage(`Started chat with ${partnerName}! 💬`);
}

// Show match notification
function showMatchNotification(profile) {
    const modalHTML = `
        <div class="modal active" id="matchModal" style="background: rgba(0,0,0,0.9);">
            <div style="background: linear-gradient(45deg, #ff6b6b, #ee5a52); color: white; padding: 3rem; border-radius: 20px; text-align: center; max-width: 400px; animation: matchAnimation 0.5s ease-out;">
                <h2 style="margin-bottom: 1rem; font-size: 2.5rem;">🎉 It's a Match!</h2>
                <p style="margin-bottom: 2rem; font-size: 1.1rem;">You and ${profile.name} liked each other!</p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button class="btn btn-premium" onclick="startChat('${profile.name}'); closeModal('matchModal');">Start Chatting</button>
                    <button class="btn btn-secondary" onclick="closeModal('matchModal');">Maybe Later</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add animation keyframes if not exists
    if (!document.getElementById('matchAnimationStyles')) {
        const style = document.createElement('style');
        style.id = 'matchAnimationStyles';
        style.textContent = `
            @keyframes matchAnimation {
                0% { transform: scale(0.5); opacity: 0; }
                50% { transform: scale(1.1); opacity: 1; }
                100% { transform: scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        const matchModal = document.getElementById('matchModal');
        if (matchModal) {
            matchModal.remove();
        }
    }, 8000);
}

// Premium features
function selectPlan(planType) {
    if (!isLoggedIn) {
        alert('Please login to upgrade to premium');
        openModal('loginModal');
        return;
    }
    
    const planNames = {
        basic: 'Basic Premium ($9.99/month)',
        premium: 'Premium Plus ($19.99/month)',
        vip: 'VIP Elite ($39.99/month)'
    };
    
    showSuccessMessage(`Selected ${planNames[planType]}! Redirecting to payment...`);
    
    // Simulate upgrade after 2 seconds
    setTimeout(() => {
        if (currentUser) {
            currentUser.isPremium = true;
            showSuccessMessage('Welcome to Premium! 🌟 Your subscription is now active!');
        }
    }, 2000);
}

// Utility functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        
        // Remove dynamically created modals
        if (modalId === 'profileDetailModal' || modalId === 'matchModal') {
            modal.remove();
        }
    }
}

function showSuccessMessage(message) {
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span>✅</span>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; font-size: 1.2rem; cursor: pointer; margin-left: auto; color: #155724;">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 4000);
}

function toggleNotifications() {
    alert('Notifications:\n\n🔔 Emma Johnson liked your profile!\n💬 New message from Sarah Williams\n⭐ Michael Chen viewed your profile\n🎯 You have 2 new matches!');
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    generateProfiles();
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            const modalId = event.target.id;
            closeModal(modalId);
        }
    });
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ESC key to close modals
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                closeModal(modal.id);
            });
        }
    });
});

// Simulate real-time updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Randomly update online status
        profiles.forEach(profile => {
            if (Math.random() < 0.1) {
                profile.isOnline = !profile.isOnline;
            }
        });
        
        // Update notification count occasionally
        if (Math.random() < 0.05) {
            const notificationCounts = document.querySelectorAll('.notification-count');
            notificationCounts.forEach(badge => {
                const currentCount = parseInt(badge.textContent);
                badge.textContent = Math.max(0, currentCount + Math.floor(Math.random() * 3) - 1);
            });
        }
    }, 10000); // Update every 10 seconds
}

// Start real-time updates when page loads
document.addEventListener('DOMContentLoaded', function() {
    simulateRealTimeUpdates();
});