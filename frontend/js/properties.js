// Properties page JavaScript - Beginner friendly code
// This file handles property listing and filtering

document.addEventListener('DOMContentLoaded', function() {
    // Load all properties
    loadAllProperties();
    
    // Check for URL search parameters
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('type') || urlParams.has('status') || urlParams.has('location')) {
        // Apply filters from URL
        setTimeout(() => {
            filterProperties();
        }, 500);
    }
});

// Load all properties
async function loadAllProperties() {
    const loading = document.getElementById('loading');
    const container = document.getElementById('allPropertiesGrid');
    
    try {
        loading.style.display = 'block';
        
        // Get properties from API
        const response = await fetch(`${API_BASE_URL}/properties`);
        const properties = await response.json();
        
        loading.style.display = 'none';
        
        // Display properties
        displayProperties(properties, 'allPropertiesGrid');
        
        if (properties.length === 0) {
            document.getElementById('noResults').style.display = 'block';
        }
    } catch (error) {
        console.error('Error loading properties:', error);
        loading.style.display = 'none';
        container.innerHTML = '<p>Unable to load properties. Please try again later.</p>';
    }
}

// Filter properties
async function filterProperties() {
    const loading = document.getElementById('loading');
    const container = document.getElementById('allPropertiesGrid');
    const noResults = document.getElementById('noResults');
    
    // Get filter values
    const type = document.getElementById('filterType')?.value || '';
    const status = document.getElementById('filterStatus')?.value || '';
    const location = document.getElementById('filterLocation')?.value || '';
    
    // Also check URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const urlType = urlParams.get('type') || type;
    const urlStatus = urlParams.get('status') || status;
    const urlLocation = urlParams.get('location') || location;
    
    // Update filter inputs if URL params exist
    if (urlParams.has('type')) document.getElementById('filterType').value = urlType;
    if (urlParams.has('status')) document.getElementById('filterStatus').value = urlStatus;
    if (urlParams.has('location')) document.getElementById('filterLocation').value = urlLocation;
    
    try {
        loading.style.display = 'block';
        noResults.style.display = 'none';
        
        // Build query string
        const params = new URLSearchParams();
        if (urlType) params.append('type', urlType);
        if (urlStatus) params.append('status', urlStatus);
        if (urlLocation) params.append('location', urlLocation);
        
        // Fetch filtered properties
        const response = await fetch(`${API_BASE_URL}/properties?${params.toString()}`);
        const properties = await response.json();
        
        loading.style.display = 'none';
        
        // Display filtered properties
        displayProperties(properties, 'allPropertiesGrid');
        
        if (properties.length === 0) {
            noResults.style.display = 'block';
        }
    } catch (error) {
        console.error('Error filtering properties:', error);
        loading.style.display = 'none';
        container.innerHTML = '<p>Unable to filter properties. Please try again later.</p>';
    }
}

