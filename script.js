const form = document.getElementById('contactForm');
const error = document.getElementById('error');
const success = document.getElementById('success');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation
    if (!name || !email || !message) {
        error.textContent = 'All fields are required!';
        success.textContent = '';
        return;
    }

    // Create submission object
    const submission = { name, email, message };

    // Get existing submissions from LocalStorage
    const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
    submissions.push(submission);
    localStorage.setItem('submissions', JSON.stringify(submissions));

    // Show success message
    success.textContent = 'Your message has been submitted successfully!';
    error.textContent = '';

    // Reset form
    form.reset();
});
