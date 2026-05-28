// ✅ Make showLogin() and showRegister() global
function showLogin() {
  document.getElementById('login').style.display = 'flex';
  document.getElementById('register').style.display = 'none';
}

function showRegister() {
  document.getElementById('register').style.display = 'flex';
  document.getElementById('login').style.display = 'none';
}


window.addEventListener('DOMContentLoaded', () => {
  console.log('👉 DOM fully loaded');

  // Check Firebase initialization
  console.log('Firebase initialized?', !!auth);
  console.log('Auth & DB objects:', auth, db);

  // --- Registration Handler ---
  const regForm = document.getElementById('register');
  console.log('Register form element:', regForm);

  regForm.addEventListener('submit', async (e) => {
    console.log('🔐 Register clicked');
    e.preventDefault();

    const { fullname, dob, gender, email, password, phone } = e.target.elements;
    console.log('Register data:', {
      fullname: fullname.value,
      dob: dob.value,
      gender: gender.value,
      email: email.value,
      password: password.value,
      phone: phone.value
    });

    try {
      // Try registering the user
      const cred = await auth.createUserWithEmailAndPassword(email.value, password.value);
      console.log('✅ User created:', cred.user.uid);

      // Save user data in the database
      await db.ref('users/' + cred.user.uid).set({
        fullname: fullname.value,
        dob: dob.value,
        gender: gender.value,
        phone: phone.value
      });

      console.log('💾 Profile saved');
      alert('Registration successful!');
      showLogin(); // Switch to login after registration

    } catch (err) {
      // Catch any registration errors
      console.error('❌ Registration error:', err);
      if (err.code === 'auth/email-already-in-use') {
        alert('⚠️ This email is already registered! Please login instead.');
        showLogin(); // Switch to login form if email already in use
      } else {
        alert('Registration error: ' + err.message);
      }
    }
  });

  // --- Login Handler ---
  const logForm = document.getElementById('login');
  console.log('Login form element:', logForm);

  logForm.addEventListener('submit', async (e) => {
    console.log('🔑 Login clicked');
    e.preventDefault();

    const { email, password } = e.target.elements;
    console.log('Login data:', { email: email.value, password: password.value });

    try {
      const cred = await auth.signInWithEmailAndPassword(email.value, password.value);
      console.log('✅ Login successful:', cred.user.uid);
      alert('Login successful!');
      window.location.href = "index.html";

    } catch (err) {
      console.error('❌ Login error:', err);
      alert('Login failed: ' + err.message);
    }
  });
});



