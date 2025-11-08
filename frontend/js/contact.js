// Contact page JavaScript - Beginner friendly code
// This file handles contact form submission

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', async function(event) {
            event.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                phone: document.getElementById('contactPhone').value,
                message: document.getElementById('contactMessage').value
            };
            
            try {
                // Send contact form to API
                const response = await fetch(`${API_BASE_URL}/contact`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });
                
                if (response.ok) {
                    showSuccessMessage('Your message has been sent successfully! We will get back to you soon.', 'contactMessage');
                    form.reset();
                } else {
                    showErrorMessage('Failed to send message. Please try again.', 'contactMessage');
                }
            } catch (error) {
                console.error('Error sending message:', error);
                showErrorMessage('Failed to send message. Please try again.', 'contactMessage');
            }
        });
    }
});

