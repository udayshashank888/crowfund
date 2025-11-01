// Crowdfunding Platform JavaScript
class CrowdfundingPlatform {
    constructor() {
        this.campaigns = [];
        this.currentUser = null;
        this.init();
    }

    init() {
        this.loadSampleCampaigns();
        this.bindEvents();
        this.renderCampaigns();
        this.initScrollEffects();
    }

    // Sample campaign data
    loadSampleCampaigns() {
        this.campaigns = [
            {
                id: 1,
                title: "Revolutionary Solar Panel Technology",
                category: "technology",
                creator: "Dr. Sarah Kim",
                description: "Developing next-generation solar panels with 40% higher efficiency using breakthrough nanotechnology.",
                goal: 150000,
                raised: 87500,
                supporters: 234,
                daysLeft: 15,
                image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                updates: [
                    { date: "2025-01-15", title: "Prototype Testing Complete", content: "Our solar panel prototypes have exceeded efficiency expectations!" },
                    { date: "2025-01-10", title: "Partnership Announcement", content: "Excited to announce our partnership with GreenTech Industries." }
                ],
                featured: true
            },
            {
                id: 2,
                title: "Community Learning Center for Underprivileged Kids",
                category: "social",
                creator: "Maria Rodriguez",
                description: "Building a safe space for children to learn, play, and grow in our underserved community.",
                goal: 75000,
                raised: 62000,
                supporters: 412,
                daysLeft: 8,
                image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                updates: [
                    { date: "2025-01-18", title: "Construction Begins", content: "Ground breaking ceremony was a huge success with community support!" },
                    { date: "2025-01-12", title: "Permits Approved", content: "All necessary permits have been approved by the city council." }
                ],
                featured: true
            },
            {
                id: 3,
                title: "Indie Documentary: Climate Heroes",
                category: "creative",
                creator: "Alex Thompson",
                description: "Following environmental activists around the world fighting climate change on the frontlines.",
                goal: 45000,
                raised: 28000,
                supporters: 156,
                daysLeft: 22,
                image: "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                updates: [
                    { date: "2025-01-16", title: "Filming Update", content: "Just wrapped filming in Costa Rica with amazing activists!" }
                ],
                featured: true
            },
            {
                id: 4,
                title: "Sustainable Fashion Startup",
                category: "business",
                creator: "Emma Chen",
                description: "Launching an eco-friendly clothing line made from recycled ocean plastic and organic materials.",
                goal: 100000,
                raised: 35000,
                supporters: 89,
                daysLeft: 30,
                image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                updates: [
                    { date: "2025-01-14", title: "First Collection Preview", content: "Excited to share our first sustainable collection designs!" }
                ],
                featured: false
            },
            {
                id: 5,
                title: "Smart Home Security System",
                category: "technology",
                creator: "James Wilson",
                description: "AI-powered home security system with facial recognition and smartphone integration.",
                goal: 200000,
                raised: 145000,
                supporters: 321,
                daysLeft: 12,
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                updates: [
                    { date: "2025-01-17", title: "Beta Testing Results", content: "Beta users report 99.8% accuracy in facial recognition!" }
                ],
                featured: false
            },
            {
                id: 6,
                title: "Mobile Health Clinic for Rural Areas",
                category: "social",
                creator: "Dr. Michael Patel",
                description: "Bringing essential healthcare services to remote communities through mobile medical units.",
                goal: 250000,
                raised: 180000,
                supporters: 567,
                daysLeft: 5,
                image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                updates: [
                    { date: "2025-01-19", title: "Medical Equipment Ordered", content: "All medical equipment has been ordered and will arrive next week!" }
                ],
                featured: false
            }
        ];
    }

    // Event binding
    bindEvents() {
        // Navigation
        document.getElementById('mobileMenuBtn').addEventListener('click', this.toggleMobileMenu);
        
        // Modal events
        document.getElementById('loginBtn').addEventListener('click', () => this.showModal('loginModal'));
        document.getElementById('createCampaignBtn').addEventListener('click', () => this.showModal('campaignModal'));
        document.getElementById('heroStartBtn').addEventListener('click', () => this.showModal('campaignModal'));
        document.getElementById('ctaStartBtn').addEventListener('click', () => this.showModal('campaignModal'));
        
        // Hero explore button
        document.getElementById('heroExploreBtn').addEventListener('click', () => {
            document.getElementById('campaigns').scrollIntoView({ behavior: 'smooth' });
        });
        document.getElementById('ctaBrowseBtn').addEventListener('click', () => {
            document.getElementById('campaigns').scrollIntoView({ behavior: 'smooth' });
        });

        // Modal close events
        document.getElementById('closeLoginModal').addEventListener('click', () => this.hideModal('loginModal'));
        document.getElementById('closeCampaignModal').addEventListener('click', () => this.hideModal('campaignModal'));
        document.getElementById('closeCampaignDetailModal').addEventListener('click', () => this.hideModal('campaignDetailModal'));

        // Form submissions
        document.getElementById('loginForm').addEventListener('submit', this.handleLogin.bind(this));
        document.getElementById('campaignForm').addEventListener('submit', this.handleCampaignCreation.bind(this));

        // Campaign filters
        document.querySelectorAll('.campaign-filter').forEach(btn => {
            btn.addEventListener('click', (e) => this.filterCampaigns(e.target.dataset.category));
        });

        // Load more button
        document.getElementById('loadMoreBtn').addEventListener('click', this.loadMoreCampaigns.bind(this));

        // Smooth scrolling for navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('fixed') && e.target.classList.contains('inset-0')) {
                const modals = ['loginModal', 'campaignModal', 'campaignDetailModal'];
                modals.forEach(modal => {
                    if (!document.getElementById(modal).classList.contains('hidden')) {
                        this.hideModal(modal);
                    }
                });
            }
        });
    }

    // Mobile menu toggle
    toggleMobileMenu() {
        const mobileMenu = document.getElementById('mobileMenu');
        mobileMenu.classList.toggle('hidden');
    }

    // Modal management
    showModal(modalId) {
        document.getElementById(modalId).classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    hideModal(modalId) {
        document.getElementById(modalId).classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    // Login handling
    handleLogin(e) {
        e.preventDefault();
        // Simulate login
        this.currentUser = {
            name: 'Demo User',
            email: 'demo@fundrise.com'
        };
        
        // Update UI
        document.getElementById('loginBtn').textContent = 'Demo User';
        this.hideModal('loginModal');
        this.showNotification('Login successful! Welcome to FundRise.', 'success');
    }

    // Campaign creation
    handleCampaignCreation(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const newCampaign = {
            id: this.campaigns.length + 1,
            title: document.getElementById('campaignTitle').value,
            category: document.getElementById('campaignCategory').value,
            creator: this.currentUser ? this.currentUser.name : 'Anonymous',
            description: document.getElementById('campaignDescription').value,
            goal: parseInt(document.getElementById('campaignGoal').value),
            raised: 0,
            supporters: 0,
            daysLeft: parseInt(document.getElementById('campaignDuration').value),
            image: document.getElementById('campaignImage').value || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            updates: [],
            featured: false
        };

        this.campaigns.unshift(newCampaign);
        this.renderCampaigns();
        this.hideModal('campaignModal');
        this.showNotification('Campaign created successfully! Good luck with your funding goal.', 'success');
        
        // Reset form
        document.getElementById('campaignForm').reset();
    }

    // Campaign filtering
    filterCampaigns(category) {
        // Update active filter button
        document.querySelectorAll('.campaign-filter').forEach(btn => {
            btn.classList.remove('active', 'bg-primary', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        });
        
        const activeBtn = document.querySelector(`[data-category="${category}"]`);
        activeBtn.classList.add('active', 'bg-primary', 'text-white');
        activeBtn.classList.remove('bg-gray-200', 'text-gray-700');

        this.renderCampaigns(category);
    }

    // Render campaigns
    renderCampaigns(filterCategory = 'all') {
        const campaignGrid = document.getElementById('campaignGrid');
        const filteredCampaigns = filterCategory === 'all' 
            ? this.campaigns 
            : this.campaigns.filter(campaign => campaign.category === filterCategory);

        campaignGrid.innerHTML = filteredCampaigns.map(campaign => this.createCampaignCard(campaign)).join('');

        // Add click events to campaign cards
        campaignGrid.querySelectorAll('.campaign-card').forEach(card => {
            card.addEventListener('click', () => {
                const campaignId = parseInt(card.dataset.campaignId);
                this.showCampaignDetail(campaignId);
            });
        });
    }

    // Create campaign card HTML
    createCampaignCard(campaign) {
        const progressPercentage = Math.round((campaign.raised / campaign.goal) * 100);
        const formattedGoal = this.formatCurrency(campaign.goal);
        const formattedRaised = this.formatCurrency(campaign.raised);

        return `
            <div class="campaign-card bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer" data-campaign-id="${campaign.id}">
                <div class="relative">
                    <img src="${campaign.image}" alt="${campaign.title}" class="w-full h-48 object-cover">
                    <div class="absolute top-4 right-4">
                        <span class="bg-${this.getCategoryColor(campaign.category)} text-white px-2 py-1 rounded-full text-xs font-medium">
                            ${this.capitalizeFirst(campaign.category)}
                        </span>
                    </div>
                    ${campaign.featured ? '<div class="absolute top-4 left-4"><span class="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">Featured</span></div>' : ''}
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2 text-gray-900 line-clamp-2">${campaign.title}</h3>
                    <p class="text-gray-600 mb-4 text-sm line-clamp-3">${campaign.description}</p>
                    
                    <div class="mb-4">
                        <div class="flex justify-between items-center mb-2">
                            <span class="text-lg font-bold text-primary">${formattedRaised}</span>
                            <span class="text-sm text-gray-500">of ${formattedGoal}</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2">
                            <div class="bg-primary h-2 rounded-full transition-all duration-300" style="width: ${progressPercentage}%"></div>
                        </div>
                        <div class="flex justify-between items-center mt-2 text-sm text-gray-600">
                            <span>${progressPercentage}% funded</span>
                            <span>${campaign.supporters} supporters</span>
                        </div>
                    </div>
                    
                    <div class="flex justify-between items-center">
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-user-circle mr-2"></i>
                            <span>by ${campaign.creator}</span>
                        </div>
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-clock mr-1"></i>
                            <span>${campaign.daysLeft} days left</span>
                        </div>
                    </div>
                    
                    <button class="w-full mt-4 bg-primary text-white py-2 rounded-md hover:bg-blue-700 transition duration-300">
                        View Campaign
                    </button>
                </div>
            </div>
        `;
    }

    // Show campaign detail modal
    showCampaignDetail(campaignId) {
        const campaign = this.campaigns.find(c => c.id === campaignId);
        if (!campaign) return;

        const progressPercentage = Math.round((campaign.raised / campaign.goal) * 100);
        const formattedGoal = this.formatCurrency(campaign.goal);
        const formattedRaised = this.formatCurrency(campaign.raised);

        document.getElementById('detailCampaignTitle').textContent = campaign.title;
        document.getElementById('campaignDetailContent').innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                    <img src="${campaign.image}" alt="${campaign.title}" class="w-full rounded-lg mb-6">
                    <div class="bg-gray-50 p-6 rounded-lg">
                        <h4 class="text-lg font-bold mb-4">Campaign Progress</h4>
                        <div class="space-y-4">
                            <div>
                                <div class="flex justify-between items-center mb-2">
                                    <span class="text-2xl font-bold text-primary">${formattedRaised}</span>
                                    <span class="text-gray-500">of ${formattedGoal}</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-3">
                                    <div class="bg-primary h-3 rounded-full" style="width: ${progressPercentage}%"></div>
                                </div>
                                <div class="flex justify-between mt-2 text-sm text-gray-600">
                                    <span>${progressPercentage}% funded</span>
                                    <span>${campaign.supporters} supporters</span>
                                    <span>${campaign.daysLeft} days left</span>
                                </div>
                            </div>
                            <div class="pt-4 border-t">
                                <canvas id="progressChart" width="300" height="150"></canvas>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div>
                    <div class="mb-6">
                        <div class="flex items-center mb-4">
                            <span class="bg-${this.getCategoryColor(campaign.category)} text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
                                ${this.capitalizeFirst(campaign.category)}
                            </span>
                            <span class="text-gray-500">by ${campaign.creator}</span>
                        </div>
                        <p class="text-gray-700 leading-relaxed">${campaign.description}</p>
                    </div>
                    
                    <div class="bg-blue-50 p-6 rounded-lg mb-6">
                        <h4 class="text-lg font-bold mb-4">Support This Campaign</h4>
                        <div class="grid grid-cols-3 gap-3 mb-4">
                            <button class="donation-btn bg-white border-2 border-primary text-primary py-2 px-4 rounded-md hover:bg-primary hover:text-white transition duration-300" data-amount="25">
                                $25
                            </button>
                            <button class="donation-btn bg-white border-2 border-primary text-primary py-2 px-4 rounded-md hover:bg-primary hover:text-white transition duration-300" data-amount="50">
                                $50
                            </button>
                            <button class="donation-btn bg-white border-2 border-primary text-primary py-2 px-4 rounded-md hover:bg-primary hover:text-white transition duration-300" data-amount="100">
                                $100
                            </button>
                        </div>
                        <div class="flex gap-2">
                            <input type="number" id="customAmount" placeholder="Custom amount" class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-primary">
                            <button id="donateBtn" class="bg-secondary text-white px-6 py-2 rounded-md hover:bg-green-600 transition duration-300">
                                Donate
                            </button>
                        </div>
                    </div>
                    
                    <div>
                        <h4 class="text-lg font-bold mb-4">Campaign Updates</h4>
                        <div class="space-y-4 max-h-60 overflow-y-auto">
                            ${campaign.updates.length > 0 
                                ? campaign.updates.map(update => `
                                    <div class="border-l-4 border-primary pl-4 py-2">
                                        <div class="flex justify-between items-start mb-1">
                                            <h5 class="font-semibold text-gray-900">${update.title}</h5>
                                            <span class="text-xs text-gray-500">${update.date}</span>
                                        </div>
                                        <p class="text-gray-600 text-sm">${update.content}</p>
                                    </div>
                                `).join('')
                                : '<p class="text-gray-500 italic">No updates yet. Check back soon!</p>'
                            }
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add donation button events
        document.querySelectorAll('.donation-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.getElementById('customAmount').value = btn.dataset.amount;
            });
        });

        document.getElementById('donateBtn').addEventListener('click', () => {
            this.handleDonation(campaignId);
        });

        this.showModal('campaignDetailModal');

        // Create progress chart
        setTimeout(() => {
            this.createProgressChart(campaign);
        }, 100);
    }

    // Handle donation
    handleDonation(campaignId) {
        const amount = parseInt(document.getElementById('customAmount').value);
        if (!amount || amount <= 0) {
            this.showNotification('Please enter a valid donation amount.', 'error');
            return;
        }

        const campaign = this.campaigns.find(c => c.id === campaignId);
        if (campaign) {
            campaign.raised += amount;
            campaign.supporters += 1;
            
            this.renderCampaigns();
            this.hideModal('campaignDetailModal');
            this.showNotification(`Thank you for your $${amount} donation! You're making a difference.`, 'success');
        }
    }

    // Create progress chart
    createProgressChart(campaign) {
        const ctx = document.getElementById('progressChart');
        if (!ctx) return;

        const progressPercentage = Math.round((campaign.raised / campaign.goal) * 100);
        const remainingPercentage = 100 - progressPercentage;

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Funded', 'Remaining'],
                datasets: [{
                    data: [progressPercentage, remainingPercentage],
                    backgroundColor: ['#3B82F6', '#E5E7EB'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }

    // Load more campaigns (simulate)
    loadMoreCampaigns() {
        const additionalCampaigns = [
            {
                id: this.campaigns.length + 1,
                title: "Urban Vertical Farm Initiative",
                category: "social",
                creator: "Green City Collective",
                description: "Creating sustainable food sources in urban environments through innovative vertical farming techniques.",
                goal: 85000,
                raised: 32000,
                supporters: 127,
                daysLeft: 18,
                image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                updates: [],
                featured: false
            },
            {
                id: this.campaigns.length + 2,
                title: "AI-Powered Language Learning App",
                category: "technology",
                creator: "LinguaTech Team",
                description: "Revolutionary language learning app using AI to personalize education for faster, more effective learning.",
                goal: 120000,
                raised: 78000,
                supporters: 203,
                daysLeft: 25,
                image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                updates: [],
                featured: false
            }
        ];

        this.campaigns = [...this.campaigns, ...additionalCampaigns];
        this.renderCampaigns();
        this.showNotification('More campaigns loaded!', 'info');
    }

    // Utility functions
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }

    getCategoryColor(category) {
        const colors = {
            technology: 'blue-500',
            social: 'green-500',
            creative: 'purple-500',
            business: 'orange-500'
        };
        return colors[category] || 'gray-500';
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Notification system
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = {
            success: 'bg-green-500',
            error: 'bg-red-500',
            info: 'bg-blue-500',
            warning: 'bg-yellow-500'
        }[type] || 'bg-blue-500';

        notification.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Scroll effects
    initScrollEffects() {
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('nav');
            if (window.scrollY > 100) {
                navbar.classList.add('bg-white', 'shadow-lg');
            } else {
                navbar.classList.remove('shadow-lg');
            }
        });

        // Animate elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.campaign-card').forEach(card => {
            observer.observe(card);
        });
    }
}

// Initialize the platform
document.addEventListener('DOMContentLoaded', () => {
    new CrowdfundingPlatform();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    
    .line-clamp-3 {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    
    .animate-fade-in {
        animation: fadeIn 0.6s ease-in-out;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .campaign-card {
        transition: all 0.3s ease;
    }
    
    .campaign-card:hover {
        transform: translateY(-4px);
    }
    
    /* Custom scrollbar for updates */
    .max-h-60::-webkit-scrollbar {
        width: 4px;
    }
    
    .max-h-60::-webkit-scrollbar-track {
        background: #f1f5f9;
        border-radius: 10px;
    }
    
    .max-h-60::-webkit-scrollbar-thumb {
        background: #3b82f6;
        border-radius: 10px;
    }
    
    .max-h-60::-webkit-scrollbar-thumb:hover {
        background: #2563eb;
    }
`;
document.head.appendChild(style);