// Example of checking if user is logged in and showing their name
document.addEventListener('DOMContentLoaded', function() {
  // Simulate a logged-in user with a name stored in localStorage
  let userName = localStorage.getItem('userName'); // Store user's name after registration/login

  if (userName) {
    // Update the welcome message with the user's name
    document.getElementById('welcome-message').innerHTML = `Welcome, ${userName}!`;
  } else {
    // If no user is logged in, show a default message
    document.getElementById('welcome-message').innerHTML = `Welcome, Scholar!`;
  }

  // Redirect to RIASEC Test page when button is clicked
  document.getElementById('start-test-btn').addEventListener('click', function() {
    // Redirect to the RIASEC test page (you can change the URL as needed)
    window.location.href = "test-page.html";
  });
});

// This function simulates the user logging in and storing their name
function loginUser(name) {
  localStorage.setItem('userName', name);
  document.getElementById('welcome-message').innerHTML = `Welcome, ${name}!`;
}
