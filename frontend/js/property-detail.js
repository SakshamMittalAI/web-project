// Property detail page JavaScript - Beginner friendly code
// This file handles displaying individual property details

document.addEventListener('DOMContentLoaded', function() {
    // Get property ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = urlParams.get('id');
    
    if (propertyId) {
        loadPropertyDetail(propertyId);
        setupInquiryForm(propertyId);
    } else {
        document.getElementById('propertyDetail').innerHTML = 
            '<p>Property not found. Please go back to <a href="properties.html">properties page</a>.</p>';
    }
});

// Load property detail
async function loadPropertyDetail(id) {
    const container = document.getElementById('propertyDetail');
    
    try {
        // Fetch property from API
        const response = await fetch(`${API_BASE_URL}/properties/${id}`);
        const property = await response.json();
        
        // Display property detail
        displayPropertyDetail(property);
    } catch (error) {
        console.error('Error loading property:', error);
        container.innerHTML = 
            '<p>Unable to load property details. Please try again later.</p>';
    }
}

// Display property detail
function displayPropertyDetail(property) {
    const container = document.getElementById('propertyDetail');
    
    container.innerHTML = `
        <div class="property-detail">
            <div class="property-detail-image" style="background-image: url('${property.image || 'https://via.placeholder.com/800x400'}')"></div>
            <div class="property-detail-info">
                <h1>${property.title}</h1>
                <p class="property-detail-price">₹${property.price.toLocaleString()}</p>
                <p class="property-location">📍 ${property.location}</p>
                
                <div class="property-detail-meta">
                    <div>
                        <strong>Type</strong>
                        <span>${property.type}</span>
                    </div>
                    <div>
                        <strong>Status</strong>
                        <span>${property.status}</span>
                    </div>
                    <div>
                        <strong>Bedrooms</strong>
                        <span>${property.bedrooms || 'N/A'}</span>
                    </div>
                    <div>
                        <strong>Bathrooms</strong>
                        <span>${property.bathrooms || 'N/A'}</span>
                    </div>
                    <div>
                        <strong>Area</strong>
                        <span>${property.area || 'N/A'} sq ft</span>
                    </div>
                </div>
                
                <div class="property-description">
                    <h3>Description</h3>
                    <p>${property.description || 'No description available.'}</p>
                </div>
            </div>
        </div>
    `;
}

// Setup inquiry form
function setupInquiryForm(propertyId) {
    const form = document.getElementById('inquiryForm');
    const propertyIdInput = document.getElementById('propertyId');
    
    if (propertyIdInput) {
        propertyIdInput.value = propertyId;
    }
    
    if (form) {
        form.addEventListener('submit', async function(event) {
            event.preventDefault();
            
            // Get form data
            const formData = {
                propertyId: propertyId,
                name: document.getElementById('inquiryName').value,
                email: document.getElementById('inquiryEmail').value,
                phone: document.getElementById('inquiryPhone').value,
                message: document.getElementById('inquiryMessage').value
            };
            
            try {
                // Send inquiry to API
                const response = await fetch(`${API_BASE_URL}/inquiries`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });
                
                if (response.ok) {
                    showSuccessMessage('Your inquiry has been sent successfully!', 'contactMessage');
                    form.reset();
                } else {
                    showErrorMessage('Failed to send inquiry. Please try again.', 'contactMessage');
                }
            } catch (error) {
                console.error('Error sending inquiry:', error);
                showErrorMessage('Failed to send inquiry. Please try again.', 'contactMessage');
            }
        });
    }
}

