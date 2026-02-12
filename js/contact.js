/**
 * contact.js — Form handler with EmailJS integration
 */
export function initContact() {
  const form = document.getElementById('contact-form');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button');
      const originalText = btn.innerHTML;
      
      // 1. Show loading state
      btn.innerHTML = '<span>Sending... ⏳</span>';
      btn.disabled = true;

      // 2. Prepare EmailJS parameters
      // REPLACE THESE WITH YOUR ACTUAL EMAILJS SERVICE ID AND TEMPLATE ID
      const serviceID = 'YOUR_SERVICE_ID';
      const templateID = 'YOUR_TEMPLATE_ID';

      // 3. Send the form
      emailjs.sendForm(serviceID, templateID, form)
        .then(() => {
          // Success
          btn.innerHTML = '<span>Message Sent! ✨</span>';
          btn.style.background = 'linear-gradient(135deg, #10b981, #34d399)';
          form.reset();
          
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.disabled = false;
          }, 3000);
        }, (err) => {
          // Error
          console.error('EmailJS Error:', err);
          btn.innerHTML = '<span>Failed. Try again? ❌</span>';
          btn.style.background = '#ef4444';
          
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.disabled = false;
          }, 3000);
          
          alert('Failed to send message. Please check your EmailJS configuration or try again later.');
        });
    });
  }
}
