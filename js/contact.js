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
      btn.innerHTML = '<span>Sending...</span>';
      btn.disabled = true;

      // Status message element
      let statusMsg = form.querySelector('.form-status');
      if (!statusMsg) {
        statusMsg = document.createElement('p');
        statusMsg.className = 'form-status';
        statusMsg.style.marginTop = '1rem';
        statusMsg.style.fontSize = '0.85rem';
        statusMsg.style.fontWeight = '600';
        statusMsg.style.textAlign = 'center';
        form.appendChild(statusMsg);
      }
      statusMsg.textContent = '';

      // 2. Prepare EmailJS parameters
      // REPLACE THESE WITH YOUR ACTUAL EMAILJS SERVICE ID AND TEMPLATE ID
      const serviceID = 'service_wyxf0vl';
      const templateID = 'template_cp7f9en';

      // 3. Send the form
      emailjs.sendForm(serviceID, templateID, form)
        .then(() => {
          // Success
          btn.innerHTML = '<span>Message Sent</span>';
          btn.style.background = 'linear-gradient(135deg, #10b981, #34d399)';
          
          statusMsg.textContent = 'Thank you! Your message has been sent.';
          statusMsg.style.color = '#10b981';
          
          form.reset();
          
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.disabled = false;
            statusMsg.textContent = '';
          }, 5000);
        }, (err) => {
          // Error
          console.error('EmailJS Error:', err);
          btn.innerHTML = '<span>Failed</span>';
          btn.style.background = '#ef4444';
          
          statusMsg.textContent = 'Failed to send. Please check your connection or try again.';
          statusMsg.style.color = '#ef4444';
          
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.disabled = false;
            // statusMsg.textContent = ''; // Keep error visible a bit longer or clear? Let's keep it until they try again
          }, 3000);
        });
    });
  }
}
