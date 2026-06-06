// Form Validation for Registration Page
// 5 types of validation without using regular expressions

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent form submission

        // Reset error messages
        resetErrors();

        // Validate form
        if (validateForm()) {
            // Show success message
            successMessage.textContent = 'Thank you for joining our community! We\'ll be in touch soon.';
            successMessage.style.color = '#2E8B57';
            form.reset();
        }
    });

    // Reset all error messages
    function resetErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(el => {
            el.textContent = '';
            el.style.color = '#DC143C'; // Crimson for errors
        });
        successMessage.textContent = '';
    }

    // Main validation function
    function validateForm() {
        let isValid = true;

        // 1. Required field validation (Full Name)
        const fullName = document.getElementById('fullName').value.trim();
        if (fullName === '') {
            showError('fullNameError', 'Please enter your full name');
            isValid = false;
        } else if (fullName.length < 2) {
            showError('fullNameError', 'Name must be at least 2 characters long');
            isValid = false;
        }

        // 2. Email format validation (without regex)
        const email = document.getElementById('email').value.trim();
        if (email === '') {
            showError('emailError', 'Please enter your email address');
            isValid = false;
        } else if (!validateEmailFormat(email)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }

        // 3. Password strength validation
        const password = document.getElementById('password').value;
        if (password === '') {
            showError('passwordError', 'Please create a password');
            isValid = false;
        } else if (password.length < 8) {
            showError('passwordError', 'Password must be at least 8 characters long');
            isValid = false;
        } else if (!containsNumber(password)) {
            showError('passwordError', 'Password must contain at least one number');
            isValid = false;
        } else if (!containsLetter(password)) {
            showError('passwordError', 'Password must contain at least one letter');
            isValid = false;
        }

        // 4. Confirm password validation
        const confirmPassword = document.getElementById('confirmPassword').value;
        if (confirmPassword === '') {
            showError('confirmPasswordError', 'Please confirm your password');
            isValid = false;
        } else if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Passwords do not match');
            isValid = false;
        }

        // 5. Date of birth validation (age check)
        const dob = document.getElementById('dateOfBirth').value;
        if (dob === '') {
            showError('dateOfBirthError', 'Please select your date of birth');
            isValid = false;
        } else if (!isAgeValid(dob)) {
            showError('dateOfBirthError', 'You must be at least 13 years old to register');
            isValid = false;
        }

        // Gender validation (at least one selected)
        const gender = document.querySelector('input[name="gender"]:checked');
        if (!gender) {
            showError('genderError', 'Please select your gender');
            isValid = false;
        }

        return isValid;
    }

    // Helper function to show error message
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
    }

    // Email validation without regex
    function validateEmailFormat(email) {
        // Check for @ symbol
        const atIndex = email.indexOf('@');
        if (atIndex === -1) return false;

        // Check for dot after @
        const dotIndex = email.lastIndexOf('.');
        if (dotIndex <= atIndex + 1) return false;

        // Check for characters before @, between @ and ., and after .
        const localPart = email.substring(0, atIndex);
        const domainPart = email.substring(atIndex + 1, dotIndex);
        const tldPart = email.substring(dotIndex + 1);

        return localPart.length > 0 &&
               domainPart.length > 0 &&
               tldPart.length >= 2 &&
               tldPart.length <= 3; // Basic TLD length check
    }

    // Check if string contains at least one number
    function containsNumber(str) {
        for (let i = 0; i < str.length; i++) {
            if (!isNaN(str[i]) && str[i] !== ' ') {
                return true;
            }
        }
        return false;
    }

    // Check if string contains at least one letter
    function containsLetter(str) {
        return /[a-zA-Z]/.test(str);
    }

    // Age validation (must be at least 13 years old)
    function isAgeValid(dateString) {
        const today = new Date();
        const birthDate = new Date(dateString);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        return age >= 13;
    }
});