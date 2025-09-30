// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Initialize page-specific functionality
    const currentPage = getCurrentPage();
    
    switch(currentPage) {
        case 'report':
            initReportPage();
            break;
        case 'adopt':
            initAdoptPage();
            break;
        case 'donate':
            initDonatePage();
            break;
        case 'admin':
            initAdminPage();
            break;
    }
});

// Helper function to get current page
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1);
    
    if (page.includes('report')) return 'report';
    if (page.includes('adopt')) return 'adopt';
    if (page.includes('donate')) return 'donate';
    if (page.includes('admin')) return 'admin';
    return 'home';
}

// Report Page Functionality
function initReportPage() {
    const reportForm = document.getElementById('reportForm');
    
    if (reportForm) {
        reportForm.addEventListener('submit', handleReportSubmit);
    }
}

function handleReportSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const reportData = {
        id: generateReportId(),
        location: formData.get('location'),
        condition: formData.get('condition'),
        description: formData.get('description') || 'No additional description provided',
        reporter: formData.get('reporter') || 'Anonymous',
        contact: formData.get('contact') || 'Not provided',
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    // Validate required fields
    if (!reportData.location || !reportData.condition) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Save to localStorage
    saveReport(reportData);
    
    // Show success message and reset form
    alert('Report submitted successfully! Thank you for helping street dogs.');
    e.target.reset();
}

function generateReportId() {
    return 'RPT-' + Date.now().toString(36).toUpperCase();
}

function saveReport(reportData) {
    const reports = getReports();
    reports.push(reportData);
    localStorage.setItem('streetDogReports', JSON.stringify(reports));
}

function getReports() {
    const reports = localStorage.getItem('streetDogReports');
    return reports ? JSON.parse(reports) : [];
}

// Adopt Page Functionality
function initAdoptPage() {
    loadAdoptableDogs();
}

function loadAdoptableDogs() {
    const dogsContainer = document.getElementById('dogsContainer');
    
    if (!dogsContainer) return;
    
    // Show loading state
    dogsContainer.innerHTML = '<div class="loading">Loading adoptable dogs...</div>';
    
    // Simulate loading delay
    setTimeout(() => {
        const adoptableDogs = getAdoptableDogs();
        displayDogs(adoptableDogs);
    }, 800);
}

function getAdoptableDogs() {
    return [
        {
            id: 1,
            name: "Buddy",
            age: "2 years",
            condition: "Healthy",
            image: "https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=400",
            description: "A friendly and energetic dog who loves playing fetch and going for walks."
        },
        {
            id: 2,
            name: "Luna",
            age: "1.5 years",
            condition: "Healthy",
            image: "https://images.pexels.com/photos/1484696/pexels-photo-1484696.jpeg?auto=compress&cs=tinysrgb&w=400",
            description: "A gentle and calm dog, perfect for families with children."
        },
        {
            id: 3,
            name: "Max",
            age: "3 years",
            condition: "Recovering",
            image: "https://images.pexels.com/photos/1390361/pexels-photo-1390361.jpeg?auto=compress&cs=tinysrgb&w=400",
            description: "A loyal companion who is currently recovering from minor injuries but doing well."
        },
        {
            id: 4,
            name: "Bella",
            age: "4 months",
            condition: "Healthy",
            image: "https://images.pexels.com/photos/1564506/pexels-photo-1564506.jpeg?auto=compress&cs=tinysrgb&w=400",
            description: "A playful puppy who loves attention and learning new tricks."
        },
        {
            id: 5,
            name: "Rocky",
            age: "5 years",
            condition: "Healthy",
            image: "https://images.pexels.com/photos/1490908/pexels-photo-1490908.jpeg?auto=compress&cs=tinysrgb&w=400",
            description: "An older, wise dog who enjoys quiet companionship and gentle walks."
        },
        {
            id: 6,
            name: "Daisy",
            age: "2.5 years",
            condition: "Healthy",
            image: "https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=400",
            description: "A sweet and affectionate dog who gets along well with other pets."
        }
    ];
}

function displayDogs(dogs) {
    const dogsContainer = document.getElementById('dogsContainer');
    
    if (!dogsContainer || dogs.length === 0) {
        dogsContainer.innerHTML = '<p class="no-dogs">No adoptable dogs available at the moment.</p>';
        return;
    }
    
    const dogsHTML = dogs.map(dog => createDogCard(dog)).join('');
    dogsContainer.innerHTML = dogsHTML;
    
    // Add event listeners to adopt buttons
    document.querySelectorAll('.adopt-btn').forEach(btn => {
        btn.addEventListener('click', handleAdoptClick);
    });
}

function createDogCard(dog) {
    const conditionClass = dog.condition.toLowerCase() === 'healthy' ? 'condition-healthy' : 'condition-recovering';
    
    return `
        <div class="dog-card">
            <img src="${dog.image}" alt="${dog.name}" class="dog-image">
            <div class="dog-info">
                <h3>${dog.name}</h3>
                <div class="dog-details">
                    <p><strong>Age:</strong> ${dog.age}</p>
                    <p><strong>Condition:</strong> <span class="${conditionClass}">${dog.condition}</span></p>
                    <p><strong>About:</strong> ${dog.description}</p>
                </div>
                <button class="btn btn-primary adopt-btn" data-dog-id="${dog.id}" data-dog-name="${dog.name}">
                    Adopt ${dog.name}
                </button>
            </div>
        </div>
    `;
}

function handleAdoptClick(e) {
    const dogName = e.target.getAttribute('data-dog-name');
    const confirmed = confirm(`Are you interested in adopting ${dogName}? This will redirect you to our adoption process.`);
    
    if (confirmed) {
        alert(`Thank you for your interest in adopting ${dogName}! In a real application, this would redirect to an adoption form or contact information.`);
    }
}

// Donate Page Functionality
function initDonatePage() {
    const donationForm = document.getElementById('donationForm');
    const amountButtons = document.querySelectorAll('.amount-btn');
    const donationAmount = document.getElementById('donationAmount');
    
    if (donationForm) {
        donationForm.addEventListener('submit', handleDonationSubmit);
    }
    
    // Quick amount selection
    amountButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const amount = this.getAttribute('data-amount');
            donationAmount.value = amount;
            
            // Update active state
            amountButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function handleDonationSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const donationData = {
        name: formData.get('donorName'),
        email: formData.get('donorEmail'),
        amount: parseFloat(formData.get('donationAmount')),
        message: formData.get('message') || '',
        newsletter: formData.get('newsletter') === 'on',
        date: new Date().toISOString()
    };
    
    // Validate required fields
    if (!donationData.name || !donationData.email || !donationData.amount) {
        alert('Please fill in all required fields.');
        return;
    }
    
    if (donationData.amount <= 0) {
        alert('Please enter a valid donation amount.');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(donationData.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Save donation (in real app, this would process payment)
    saveDonation(donationData);
    
    // Show success message
    alert(`Thank you for your donation of $${donationData.amount.toFixed(2)}, ${donationData.name}! Your contribution helps us care for street dogs.`);
    
    // Reset form
    e.target.reset();
    document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
}

function saveDonation(donationData) {
    const donations = getDonations();
    donations.push(donationData);
    localStorage.setItem('streetDogDonations', JSON.stringify(donations));
}

function getDonations() {
    const donations = localStorage.getItem('streetDogDonations');
    return donations ? JSON.parse(donations) : [];
}

// Admin Dashboard Functionality
function initAdminPage() {
    loadDashboardData();
    initDashboardControls();
}

function loadDashboardData() {
    const reports = getReports();
    updateDashboardStats(reports);
    displayReportsTable(reports);
}

function updateDashboardStats(reports) {
    const totalReports = reports.length;
    const pendingReports = reports.filter(r => r.status === 'pending').length;
    const resolvedReports = reports.filter(r => r.status === 'resolved').length;
    
    document.getElementById('totalReports').textContent = totalReports;
    document.getElementById('pendingReports').textContent = pendingReports;
    document.getElementById('resolvedReports').textContent = resolvedReports;
}

function displayReportsTable(reports) {
    const tableBody = document.getElementById('reportsTableBody');
    const noReports = document.getElementById('noReports');
    
    if (!tableBody) return;
    
    if (reports.length === 0) {
        tableBody.innerHTML = '';
        noReports.style.display = 'block';
        return;
    }
    
    noReports.style.display = 'none';
    
    const reportsHTML = reports.map(report => createReportRow(report)).join('');
    tableBody.innerHTML = reportsHTML;
    
    // Add event listeners to action buttons
    document.querySelectorAll('.resolve-btn').forEach(btn => {
        btn.addEventListener('click', handleResolveReport);
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', handleDeleteReport);
    });
}

function createReportRow(report) {
    const date = new Date(report.date).toLocaleDateString();
    const statusClass = report.status === 'resolved' ? 'status-resolved' : 'status-pending';
    
    return `
        <tr>
            <td>${report.id}</td>
            <td>${report.location}</td>
            <td>${report.condition.charAt(0).toUpperCase() + report.condition.slice(1)}</td>
            <td>${report.reporter}</td>
            <td>${date}</td>
            <td><span class="${statusClass}">${report.status.charAt(0).toUpperCase() + report.status.slice(1)}</span></td>
            <td>
                ${report.status === 'pending' ? 
                    `<button class="btn btn-secondary resolve-btn" data-report-id="${report.id}">Mark Resolved</button>` : 
                    '<span class="resolved-text">✓ Resolved</span>'
                }
                <button class="btn btn-danger delete-btn" data-report-id="${report.id}" style="margin-left: 10px; padding: 8px 12px; font-size: 0.9rem;">Delete</button>
            </td>
        </tr>
    `;
}

function handleResolveReport(e) {
    const reportId = e.target.getAttribute('data-report-id');
    const confirmed = confirm('Mark this report as resolved?');
    
    if (confirmed) {
        updateReportStatus(reportId, 'resolved');
        loadDashboardData();
        alert('Report marked as resolved!');
    }
}

function handleDeleteReport(e) {
    const reportId = e.target.getAttribute('data-report-id');
    const confirmed = confirm('Are you sure you want to delete this report? This action cannot be undone.');
    
    if (confirmed) {
        deleteReport(reportId);
        loadDashboardData();
        alert('Report deleted successfully!');
    }
}

function updateReportStatus(reportId, newStatus) {
    const reports = getReports();
    const reportIndex = reports.findIndex(r => r.id === reportId);
    
    if (reportIndex !== -1) {
        reports[reportIndex].status = newStatus;
        localStorage.setItem('streetDogReports', JSON.stringify(reports));
    }
}

function deleteReport(reportId) {
    const reports = getReports();
    const filteredReports = reports.filter(r => r.id !== reportId);
    localStorage.setItem('streetDogReports', JSON.stringify(filteredReports));
}

function initDashboardControls() {
    const clearAllBtn = document.getElementById('clearAllBtn');
    const refreshBtn = document.getElementById('refreshBtn');
    
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', function() {
            const confirmed = confirm('Are you sure you want to clear all reports? This action cannot be undone.');
            if (confirmed) {
                localStorage.removeItem('streetDogReports');
                loadDashboardData();
                alert('All reports cleared!');
            }
        });
    }
    
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            loadDashboardData();
            alert('Data refreshed!');
        });
    }
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('Street Dog Management Prototype loaded successfully!');
});