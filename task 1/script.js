const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');

// Event listener for the "Sign Up" button (in the overlay)
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

// Event listener for the "Sign In" button (in the overlay)
signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// Logic to handle Sign Up Form Submission
signUpForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page from reloading
    
    // Here you would usually send data to your server
    const inputs = signUpForm.querySelectorAll('input');
    const name = inputs[0].value;
    
    alert(`Account created successfully for ${name}! (Frontend Demo)`);
});

// Logic to handle Sign In Form Submission
signInForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page from reloading
    
    // Here you would usually send data to your server
    const inputs = signInForm.querySelectorAll('input');
    const email = inputs[0].value;

    alert(`Welcome back! Logged in as ${email}`);
});