/** document.addEventListener('DOMContentLoaded', function () {
    const blogForm = document.getElementById('blogForm');
    const blogPosts = document.getElementById('blogPosts');
    const blogTitle = document.getElementById('blogTitle');
    const blogContent = document.getElementById('blogContent');

    // Load existing blog posts from localStorage
    function loadBlogPosts() {
        const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
        displayBlogPosts(posts);
    }

    // Save blog posts to localStorage
    function saveBlogPosts(posts) {
        localStorage.setItem('blogPosts', JSON.stringify(posts));
    }

    // Get blog posts from localStorage
    function getBlogPosts() {
        return JSON.parse(localStorage.getItem('blogPosts')) || [];
    }

    // Create blog post HTML with enhanced formatting
    function createBlogPostHTML(post, index) {
        return `
            <article class="blog-post" data-index="${index}">
                <button class="delete-btn" onclick="deleteBlogPost(${index})"><i class="fas fa-trash"></i></button>
                <h3>${escapeHtml(post.title)}</h3>
                <div class="blog-post-meta">
                    <span>${post.date}</span>
                </div>
                <p>${formatContent(escapeHtml(post.content))}</p>
            </article>
        `;
    }

    // Format content with paragraph breaks
    function formatContent(content) {
        return content.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>');
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, function (m) { return map[m]; });
    }

    // Display blog posts with animation
    function displayBlogPosts(posts) {
        if (posts.length === 0) {
            blogPosts.innerHTML = '<p class="no-posts"><i class="fas fa-feather-alt"></i> No blog posts yet. Add your first post above!</p>';
            return;
        }
        
        // Clear current posts
        blogPosts.innerHTML = '';
        
        // Add posts with staggered animation
        posts.forEach((post, index) => {
            const postElement = document.createElement('div');
            postElement.innerHTML = createBlogPostHTML(post, index);
            postElement.firstElementChild.style.animationDelay = `${index * 0.1}s`;
            blogPosts.appendChild(postElement.firstElementChild);
        });
    }

    // Add new blog post with enhanced feedback
    function addBlogPost(title, content) {
        const posts = getBlogPosts();
        const newPost = {
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })
        };
        posts.unshift(newPost);
        saveBlogPosts(posts);
        displayBlogPosts(posts);
    }

    // Delete blog post with confirmation
    window.deleteBlogPost = function (index) {
        if (confirm('Are you sure you want to delete this blog post?')) {
            const posts = getBlogPosts();
            posts.splice(index, 1);
            saveBlogPosts(posts);

            const postElement = document.querySelector(`[data-index="${index}"]`);
            if (postElement) {
                postElement.style.animation = 'fadeOut 0.3s ease-out forwards';
                setTimeout(() => {
                    displayBlogPosts(posts);
                }, 300);
            } else {
                displayBlogPosts(posts);
            }
        }
    };

    // Form validation with enhanced feedback
    function validateBlogForm(title, content) {
        let isValid = true;

        // Reset styling
        blogTitle.style.borderColor = '';
        blogContent.style.borderColor = '';
        
        // Remove any existing error messages
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());

        // Validate title
        if (title.trim().length < 3) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.innerHTML = '<i class="fas fa-exclamation-circle"></i> Title must be at least 3 characters long';
            errorMsg.style.color = '#e74c3c';
            errorMsg.style.fontSize = '0.85rem';
            errorMsg.style.marginTop = '5px';
            
            blogTitle.style.borderColor = '#e74c3c';
            blogTitle.parentNode.appendChild(errorMsg);
            isValid = false;
        }

        // Validate content
        if (content.trim().length < 10) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.innerHTML = '<i class="fas fa-exclamation-circle"></i> Content must be at least 10 characters long';
            errorMsg.style.color = '#e74c3c';
            errorMsg.style.fontSize = '0.85rem';
            errorMsg.style.marginTop = '5px';
            
            blogContent.style.borderColor = '#e74c3c';
            blogContent.parentNode.appendChild(errorMsg);
            isValid = false;
        }

        return isValid;
    }

    // Handle form submission with enhanced feedback
    blogForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const title = blogTitle.value.trim();
        const content = blogContent.value.trim();

        if (validateBlogForm(title, content)) {
            addBlogPost(title, content);
            blogForm.reset();

            const submitButton = blogForm.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-check"></i> Post Added!';
            submitButton.style.background = '#27ae60';

            // Show success message
            const successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Your post has been published successfully!';
            successMsg.style.color = '#27ae60';
            successMsg.style.fontSize = '0.9rem';
            successMsg.style.marginTop = '15px';
            successMsg.style.padding = '10px';
            successMsg.style.backgroundColor = 'rgba(39, 174, 96, 0.1)';
            successMsg.style.borderRadius = '4px';
            successMsg.style.textAlign = 'center';
            
            blogForm.appendChild(successMsg);

            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.style.background = '';
                
                // Remove success message with fade out
                successMsg.style.opacity = '0';
                successMsg.style.transition = 'opacity 0.5s';
                setTimeout(() => {
                    successMsg.remove();
                }, 500);
            }, 2000);
        }
    });

    // Load posts on page load
    loadBlogPosts();

    // Add sample posts if none exist
    if (getBlogPosts().length === 0) {
        const samplePosts = [
            {
                id: 1,
                title: "Welcome to My Professional Blog",
                content: "This is my first blog post! I'm excited to share my thoughts and experiences about web development, programming, and technology in general.\n\nThis blog will be a place where I document my journey, share tips and tricks, and connect with like-minded individuals.",
                date: new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })
            },
            {
                id: 2,
                title: "Getting Started with Modern JavaScript",
                content: "JavaScript is an amazing programming language that powers the modern web. In this post, I'll share some tips for beginners who are just starting their JavaScript journey.\n\nHere are some key concepts to understand:\n\n1. Variables and data types\n2. Functions and scope\n3. DOM manipulation\n4. Asynchronous programming",
                date: new Date(Date.now() - 86400000).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })
            }
        ];
        saveBlogPosts(samplePosts);
        displayBlogPosts(samplePosts);
    }
    
    // Focus on title field when page loads
    blogTitle.focus();
});  **/
document.addEventListener('DOMContentLoaded', function () {
    const blogForm = document.getElementById('blogForm');
    const blogPosts = document.getElementById('blogPosts');
    const blogTitle = document.getElementById('blogTitle');
    const blogContent = document.getElementById('blogContent');

    // Load existing blog posts from localStorage
    function loadBlogPosts() {
        const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
        displayBlogPosts(posts);
    }

    // Save blog posts to localStorage
    function saveBlogPosts(posts) {
        localStorage.setItem('blogPosts', JSON.stringify(posts));
    }

    // Get blog posts from localStorage
    function getBlogPosts() {
        return JSON.parse(localStorage.getItem('blogPosts')) || [];
    }

    // Create blog post HTML with enhanced formatting and animations
    function createBlogPostHTML(post, index) {
        return `
            <article class="blog-post" data-index="${index}" style="animation-delay: ${index * 0.1}s">
                <button class="delete-btn" onclick="deleteBlogPost(${index})"><i class="fas fa-trash-alt"></i></button>
                <h3>${escapeHtml(post.title)}</h3>
                <div class="blog-post-meta">
                    <span><i class="far fa-calendar-alt"></i> ${post.date}</span>
                </div>
                <p>${formatContent(escapeHtml(post.content))}</p>
            </article>
        `;
    }

    // Format content with paragraph breaks and styling
    function formatContent(content) {
        // Convert paragraphs (double line breaks)
        let formatted = content.replace(/\n\n/g, '</p><p>');
        
        // Convert single line breaks to <br>
        formatted = formatted.replace(/\n/g, '<br>');
        
        // Wrap in paragraph tags if not already
        if (!formatted.startsWith('<p>')) {
            formatted = '<p>' + formatted + '</p>';
        }
        
        return formatted;
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, function (m) { return map[m]; });
    }

    // Display blog posts with staggered animation
    function displayBlogPosts(posts) {
        if (posts.length === 0) {
            blogPosts.innerHTML = '<p class="no-posts"><i class="fas fa-feather-alt"></i> No blog posts yet. Add your first post above!</p>';
            return;
        }
        
        // Clear current posts
        blogPosts.innerHTML = '';
        
        // Add posts with staggered animation
        posts.forEach((post, index) => {
            const postElement = document.createElement('div');
            postElement.innerHTML = createBlogPostHTML(post, index);
            blogPosts.appendChild(postElement.firstElementChild);
        });
    }

    // Add new blog post with enhanced feedback
    function addBlogPost(title, content) {
        const posts = getBlogPosts();
        const newPost = {
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })
        };
        posts.unshift(newPost);
        saveBlogPosts(posts);
        displayBlogPosts(posts);
    }

    // Delete blog post with confirmation and animation
    window.deleteBlogPost = function (index) {
        if (confirm('Are you sure you want to delete this blog post?')) {
            const posts = getBlogPosts();
            posts.splice(index, 1);
            saveBlogPosts(posts);

            const postElement = document.querySelector(`[data-index="${index}"]`);
            if (postElement) {
                postElement.style.animation = 'fadeOut 0.5s ease-out forwards';
                setTimeout(() => {
                    displayBlogPosts(posts);
                }, 500);
            } else {
                displayBlogPosts(posts);
            }
        }
    };

    // Form validation with enhanced feedback
    function validateBlogForm(title, content) {
        let isValid = true;

        // Reset styling
        blogTitle.style.borderColor = '';
        blogContent.style.borderColor = '';
        
        // Remove any existing error messages
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());

        // Validate title
        if (title.trim().length < 3) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.innerHTML = '<i class="fas fa-exclamation-circle"></i> Title must be at least 3 characters long';
            
            blogTitle.style.borderColor = '#e74c3c';
            blogTitle.parentNode.appendChild(errorMsg);
            isValid = false;
        }

        // Validate content
        if (content.trim().length < 10) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.innerHTML = '<i class="fas fa-exclamation-circle"></i> Content must be at least 10 characters long';
            
            blogContent.style.borderColor = '#e74c3c';
            blogContent.parentNode.appendChild(errorMsg);
            isValid = false;
        }

        return isValid;
    }

    // Handle form submission with enhanced feedback and animations
    blogForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const title = blogTitle.value.trim();
        const content = blogContent.value.trim();

        if (validateBlogForm(title, content)) {
            addBlogPost(title, content);
            blogForm.reset();

            const submitButton = blogForm.querySelector('button[type="submit"]');
            const originalHTML = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-check"></i> Post Added!';
            submitButton.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';

            // Show success message with animation
            const successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Your post has been published successfully!';
            
            // Remove any existing success messages
            const existingSuccessMsg = document.querySelector('.success-message');
            if (existingSuccessMsg) {
                existingSuccessMsg.remove();
            }
            
            blogForm.appendChild(successMsg);

            // Scroll to the new post with smooth animation
            setTimeout(() => {
                const firstPost = document.querySelector('.blog-post');
                if (firstPost) {
                    firstPost.scrollIntoView({ behavior: 'smooth' });
                }
            }, 1000);

            setTimeout(() => {
                submitButton.innerHTML = originalHTML;
                submitButton.style.background = '';
                
                // Remove success message with fade out
                successMsg.style.opacity = '0';
                successMsg.style.transition = 'opacity 0.5s';
                setTimeout(() => {
                    successMsg.remove();
                }, 500);
            }, 2000);
        }
    });

    // Load posts on page load
    loadBlogPosts();

    // Add sample posts if none exist
    if (getBlogPosts().length === 0) {
        const samplePosts = [
            {
                id: 1,
                title: "Welcome to My Professional Blog",
                content: "This is my first blog post! I'm excited to share my thoughts and experiences about web development, programming, and technology in general.\n\nThis blog will be a place where I document my journey, share tips and tricks, and connect with like-minded individuals.",
                date: new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })
            },
            {
                id: 2,
                title: "Getting Started with Modern JavaScript",
                content: "JavaScript is an amazing programming language that powers the modern web. In this post, I'll share some tips for beginners who are just starting their JavaScript journey.\n\nHere are some key concepts to understand:\n\n1. Variables and data types\n2. Functions and scope\n3. DOM manipulation\n4. Asynchronous programming",
                date: new Date(Date.now() - 86400000).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })
            },
            {
                id: 3,
                title: "The Power of CSS Animations",
                content: "CSS animations can bring your website to life and create engaging user experiences. In this post, we'll explore how to use CSS animations effectively.\n\nAnimations should enhance the user experience, not distract from it. Use them to provide visual feedback, guide attention, and add personality to your site.",
                date: new Date(Date.now() - 172800000).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })
            }
        ];
        saveBlogPosts(samplePosts);
        displayBlogPosts(samplePosts);
    }
    
    // Add subtle animation to form elements on page load
    const formElements = document.querySelectorAll('input, textarea, button');
    formElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        setTimeout(() => {
            element.style.transition = 'all 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
    
    // Focus on title field when page loads
    setTimeout(() => {
        blogTitle.focus();
    }, 500);
});