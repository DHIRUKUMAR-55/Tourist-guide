document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('registrationForm').addEventListener('submit', function(e) {
      e.preventDefault();
      
      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      
      // Basic validation
      if (!fullName || !email || !phone || !password || !confirmPassword) {
        showToast('Please fill all required fields');
        return;
      }
      
      if (password !== confirmPassword) {
        showToast('Passwords do not match');
        return;
      }
      
      if (password.length < 6) {
        showToast('Password must be at least 6 characters long');
        return;
      }
      
      // Save user profile to localStorage
      const userProfile = {
        fullName: fullName,
        email: email,
        phone: phone,
        registeredAt: new Date().toISOString()
      };
      
      try {
        localStorage.setItem('userProfile', JSON.stringify(userProfile));
        
        // Verify that data was saved
        const saved = JSON.parse(localStorage.getItem('userProfile'));
        if (!saved || !saved.email) {
          showToast('Error: Email could not be saved. Please try again.');
          return;
        }
      } catch (err) {
        showToast('Error: Storage not available. Please enable cookies/storage.');
        return;
      }
      
      // Show success message and redirect
      const btn = document.getElementById('registerBtn');
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Registering...';
      
      setTimeout(() => {
        showToast('✓ Registration successful! Email: ' + email);
        setTimeout(() => {
          window.location.href = 'smart_tourist_guide.html';
        }, 2000);
      }, 1000);
    });
    
    function showToast(message) {
      // Create toast container if it doesn't exist
      let container = document.getElementById('toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 9999;';
        document.body.appendChild(container);
      }
      
      const toast = document.createElement('div');
      toast.style.cssText = `
        background: var(--dark2);
        border: 1px solid var(--gold);
        color: var(--text);
        padding: 12px 20px;
        border-radius: 8px;
        margin-bottom: 10px;
        font-size: 0.9rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease;
      `;
      toast.innerHTML = `<i class="fa-solid fa-info-circle me-2" style="color: var(--gold);"></i>${message}`;
      
      container.appendChild(toast);
      
      setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }
    
    // Add CSS animations for toast
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
});