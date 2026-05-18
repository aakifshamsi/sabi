document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = e.target;
    const formMessage = document.getElementById('formMessage');
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    // Reset message
    formMessage.className = 'form-message';
    formMessage.textContent = '';
    
    // Simulate form submission (Formspree handles this)
    // You'll need to replace 'YOUR_FORM_ID' with your actual Formspree form ID
    setTimeout(() => {
        formMessage.textContent = 'Thank you! We will contact you shortly to confirm your booking.';
        formMessage.className = 'form-message success';
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1000);
});

// Smooth scrolling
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