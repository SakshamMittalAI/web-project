// Main JavaScript file - Beginner friendly code
// This file handles common functionality across all pages

// API Base URL - Change this to your backend server URL
const API_BASE_URL = 'http://localhost:3000/api';

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Setup mobile menu toggle
    setupMobileMenu();
    
    // Setup hero slideshow
    setupHeroSlideshow();
    
    // Load featured properties on homepage
    if (document.getElementById('propertiesGrid')) {
        loadFeaturedProperties();
    }
    
    // Setup hero search form
    const heroSearchForm = document.getElementById('heroSearchForm');
    if (heroSearchForm) {
        heroSearchForm.addEventListener('submit', handleHeroSearch);
    }
    
    // Setup regular search form (if exists)
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }
});

// Mobile menu toggle
function setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });
    }
}

// Hero Slideshow
function setupHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    
    // Change slide every 5 seconds
    setInterval(nextSlide, 5000);
}

// Load featured properties for homepage
async function loadFeaturedProperties() {
    try {
        // Fetch properties from API
        const response = await fetch(`${API_BASE_URL}/properties?featured=true&limit=6`);
        const properties = await response.json();
        
        // Display properties
        displayProperties(properties, 'propertiesGrid');
    } catch (error) {
        console.error('Error loading properties:', error);
        // Show error message or fallback content
        document.getElementById('propertiesGrid').innerHTML = 
            '<p>Unable to load properties. Please try again later.</p>';
    }
}

// Display properties in grid
function displayProperties(properties, containerId) {
    const container = document.getElementById(containerId);
    
    if (!properties || properties.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 3rem; color: #666;">No properties found.</p>';
        return;
    }
    
    container.innerHTML = properties.map(property => {
        // Format price display
        const priceDisplay = property.price > 0 
            ? `₹${property.price.toLocaleString()}` 
            : 'Price Upon Request';
        
        // Format status badge
        const statusBadge = property.status === 'sale' 
            ? '<span class="property-badge">For Sale</span>' 
            : property.status === 'rent' 
            ? '<span class="property-badge">For Rent</span>' 
            : '';
        
        return `
        <div class="property-card" onclick="viewProperty(${property.id})">
            <div class="property-image" style="background-image: url('${property.image || 'https://via.placeholder.com/400x300'}')">
                ${property.featured ? '<span class="property-badge" style="background-color: #d7a405;">Featured</span>' : ''}
                ${statusBadge}
            </div>
            <div class="property-info">
                <h3>${property.title}</h3>
                <p class="property-location">📍 ${property.location}</p>
                <p class="property-price">${priceDisplay}</p>
                <div class="property-details">
                    ${property.bedrooms ? `<span>${property.bedrooms} Beds</span>` : ''}
                    ${property.bathrooms ? `<span>${property.bathrooms} Baths</span>` : ''}
                    ${property.area ? `<span>${property.area} sq ft</span>` : ''}
                </div>
                <span class="property-type-badge">${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</span>
            </div>
        </div>
    `;
    }).join('');
}

// Handle hero search form submission
function handleHeroSearch(event) {
    event.preventDefault();
    
    // Get form values
    const type = document.getElementById('heroType').value;
    const status = document.getElementById('heroStatus').value;
    const location = document.getElementById('heroLocation').value;
    
    // Redirect to properties page with search parameters
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    if (status) params.append('status', status);
    if (location) params.append('location', location);
    
    window.location.href = `properties.html?${params.toString()}`;
}

// Handle regular search form submission
function handleSearch(event) {
    event.preventDefault();
    
    // Get form values
    const type = document.getElementById('propertyType').value;
    const status = document.getElementById('propertyStatus').value;
    const location = document.getElementById('location').value;
    
    // Redirect to properties page with search parameters
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    if (status) params.append('status', status);
    if (location) params.append('location', location);
    
    window.location.href = `properties.html?${params.toString()}`;
}

// View property details
function viewProperty(id) {
    window.location.href = `property-detail.html?id=${id}`;
}

// Helper function to make API calls
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API call error:', error);
        throw error;
    }
}

// Show success message
function showSuccessMessage(message, elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.className = 'form-message success';
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
}

// Show error message
function showErrorMessage(message, elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.className = 'form-message error';
        element.style.display = 'block';
    }
}

