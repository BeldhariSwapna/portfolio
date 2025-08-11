// Mobile menu toggle
        document.addEventListener('DOMContentLoaded', function() {
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('nav-menu');
            
            if (hamburger && navMenu) {
                hamburger.addEventListener('click', function() {
                    navMenu.classList.toggle('active');
                    hamburger.classList.toggle('active');
                });
                
                // Close menu when clicking on a link
                const navLinks = document.querySelectorAll('.nav-link');
                navLinks.forEach(link => {
                    link.addEventListener('click', () => {
                        navMenu.classList.remove('active');
                        hamburger.classList.remove('active');
                    });
                });

                // Close menu when clicking outside
                document.addEventListener('click', function(event) {
                    if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                        navMenu.classList.remove('active');
                        hamburger.classList.remove('active');
                    }
                });
            }

            // Form validation and submission
            const form = document.getElementById('contactForm');
            const submitBtn = document.querySelector('.submit-btn');
            const successMessage = document.getElementById('successMessage');

            // Validation functions
            function validateEmail(email) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            }

            function validatePhone(phone) {
                const re = /^[\+]?[1-9][\d]{0,15}$/;
                return re.test(phone.replace(/\s/g, ''));
            }

            function showError(fieldId, message) {
                const errorElement = document.getElementById(fieldId + 'Error');
                const inputWrapper = document.getElementById(fieldId).parentElement;
                
                errorElement.textContent = message;
                errorElement.classList.add('show');
                inputWrapper.classList.add('invalid');
                inputWrapper.classList.remove('valid');
            }

            function hideError(fieldId) {
                const errorElement = document.getElementById(fieldId + 'Error');
                const inputWrapper = document.getElementById(fieldId).parentElement;
                
                errorElement.classList.remove('show');
                inputWrapper.classList.remove('invalid');
                inputWrapper.classList.add('valid');
            }

            function validateField(field) {
                const value = field.value.trim();
                const fieldId = field.id;

                if (!value) {
                    showError(fieldId, 'This field is required');
                    return false;
                }

                switch (fieldId) {
                    case 'fullName':
                        if (value.length < 2) {
                            showError(fieldId, 'Name must be at least 2 characters');
                            return false;
                        }
                        break;
                    case 'email':
                        if (!validateEmail(value)) {
                            showError(fieldId, 'Please enter a valid email address');
                            return false;
                        }
                        break;
                    case 'phone':
                        if (!validatePhone(value)) {
                            showError(fieldId, 'Please enter a valid phone number');
                            return false;
                        }
                        break;
                    case 'subject':
                        if (value.length < 3) {
                            showError(fieldId, 'Subject must be at least 3 characters');
                            return false;
                        }
                        break;
                    case 'message':
                        if (value.length < 10) {
                            showError(fieldId, 'Message must be at least 10 characters');
                            return false;
                        }
                        break;
                }

                hideError(fieldId);
                return true;
            }

            // Real-time validation
            const formFields = form.querySelectorAll('input, textarea');
            formFields.forEach(field => {
                field.addEventListener('blur', () => validateField(field));
                field.addEventListener('input', () => {
                    if (field.value.trim()) {
                        validateField(field);
                    }
                });
            });

            // Form submission
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                let isValid = true;
                formFields.forEach(field => {
                    if (!validateField(field)) {
                        isValid = false;
                    }
                });

                if (isValid) {
                    // Show loading state
                    submitBtn.classList.add('loading');
                    submitBtn.disabled = true;

                    // Simulate form submission
                    setTimeout(() => {
                        // Hide form and show success message
                        form.style.display = 'none';
                        document.querySelector('.form-header').style.display = 'none';
                        successMessage.classList.add('show');

                        // Reset after 5 seconds
                        setTimeout(() => {
                            form.style.display = 'block';
                            document.querySelector('.form-header').style.display = 'block';
                            successMessage.classList.remove('show');
                            submitBtn.classList.remove('loading');
                            submitBtn.disabled = false;
                            form.reset();
                            
                            // Remove validation classes
                            formFields.forEach(field => {
                                const wrapper = field.parentElement;
                                wrapper.classList.remove('valid', 'invalid');
                                hideError(field.id);
                            });
                        }, 5000);
                    }, 2000);
                }
            });
        });