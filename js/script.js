// Load profile from localStorage when page loads
document.addEventListener('DOMContentLoaded', function() {
  loadUserProfile();
  
  // Load profile again when modal is shown (in case it was updated elsewhere)
  const profileModal = document.getElementById('profileModal');
  profileModal.addEventListener('show.bs.modal', loadUserProfile);
});

// Load and display user profile from localStorage
function loadUserProfile() {
  const userProfile = JSON.parse(localStorage.getItem('userProfile'));
  
  if (userProfile) {
    // Display profile info
    const nameFirstLetter = userProfile.fullName ? userProfile.fullName.charAt(0).toUpperCase() : 'NA';
    document.getElementById('profile-avatar').textContent = nameFirstLetter;
    document.getElementById('profile-display-name').textContent = userProfile.fullName || 'User';
    document.getElementById('profile-email-display').textContent = userProfile.email || 'No email registered';
    
    // Fill edit fields with current data
    document.getElementById('profile-name-edit').value = userProfile.fullName || '';
    document.getElementById('profile-email-edit').value = userProfile.email || '';
    document.getElementById('profile-phone-edit').value = userProfile.phone || '';
  } else {
    // No profile registered
    document.getElementById('profile-avatar').textContent = 'NA';
    document.getElementById('profile-display-name').textContent = 'Not Registered';
    document.getElementById('profile-email-display').textContent = 'Register to see your profile';
    
    document.getElementById('profile-name-edit').value = '';
    document.getElementById('profile-email-edit').value = '';
    document.getElementById('profile-phone-edit').value = '';
  }
}

// Save profile updates to localStorage
function saveProfile() {
  const fullName = document.getElementById('profile-name-edit').value.trim();
  const email = document.getElementById('profile-email-edit').value.trim();
  const phone = document.getElementById('profile-phone-edit').value.trim();
  
  if (!fullName || !email || !phone) {
    alert('Please fill all fields!');
    return;
  }
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email!');
    return;
  }
  
  // Save to localStorage
  const userProfile = {
    fullName: fullName,
    email: email,
    phone: phone,
    registeredAt: new Date().toISOString()
  };
  
  localStorage.setItem('userProfile', JSON.stringify(userProfile));
  
  // Show success message
  const successDiv = document.getElementById('profile-success');
  successDiv.style.display = 'block';
  
  // Reload profile display
  loadUserProfile();
  
  // Hide success message after 3 seconds
  setTimeout(() => {
    successDiv.style.display = 'none';
  }, 3000);
}

// Wishlist functionality
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function toggleWishlist(destinationId) {
  const index = wishlist.indexOf(destinationId);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(destinationId);
  }
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistUI();
}

function updateWishlistUI() {
  document.getElementById('wish-count').textContent = wishlist.length;
  document.querySelectorAll('.dest-wish').forEach(btn => {
    const destId = parseInt(btn.getAttribute('data-id'));
    if (wishlist.includes(destId)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Initialize wishlist on page load
updateWishlistUI();
