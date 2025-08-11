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

    // Create blog post HTML
    function createBlogPostHTML(post, index) {
        return `
            <article class="blog-post" data-index="${index}">
                <button class="delete-btn" onclick="deleteBlogPost(${index})">Delete</button>
                <h3>${escapeHtml(post.title)}</h3>
                <div class="blog-post-meta">
                    <span>Posted on ${post.date}</span>
                </div>
                <p>${escapeHtml(post.content)}</p>
            </article>
        `;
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

    // Display blog posts
    function displayBlogPosts(posts) {
        if (posts.length === 0) {
            blogPosts.innerHTML = '<p class="no-posts">No blog posts yet. Add your first post above!</p>';
            return;
        }
        blogPosts.innerHTML = posts.map((post, index) => createBlogPostHTML(post, index)).join('');
    }

    // Add new blog post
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

    // Delete blog post
    window.deleteBlogPost = function (index) {
        if (confirm('Are you sure you want to delete this blog post?')) {
            const posts = getBlogPosts();
            posts.splice(index, 1);
            saveBlogPosts(posts);

            const postElement = document.querySelector(`[data-index="${index}"]`);
            if (postElement) {
                postElement.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => {
                    displayBlogPosts(posts);
                }, 300);
            } else {
                displayBlogPosts(posts);
            }
        }
    };

    // Form validation
    function validateBlogForm(title, content) {
        let isValid = true;

        blogTitle.style.borderColor = '';
        blogContent.style.borderColor = '';

        if (title.trim().length < 3) {
            blogTitle.style.borderColor = '#e74c3c';
            alert('Title must be at least 3 characters long');
            isValid = false;
        }

        if (content.trim().length < 10) {
            blogContent.style.borderColor = '#e74c3c';
            alert('Content must be at least 10 characters long');
            isValid = false;
        }

        return isValid;
    }

    // Handle form submission
    blogForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const title = blogTitle.value.trim();
        const content = blogContent.value.trim();

        if (validateBlogForm(title, content)) {
            addBlogPost(title, content);
            blogForm.reset();

            const submitButton = blogForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Post Added!';
            submitButton.style.background = '#27ae60';

            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.style.background = '';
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
                title: "Welcome to My Blog",
                content: "This is my first blog post! I'm excited to share my thoughts and experiences about web development, programming, and technology in general.",
                date: new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })
            },
            {
                id: 2,
                title: "Getting Started with JavaScript",
                content: "JavaScript is an amazing programming language that powers the modern web. In this post, I'll share some tips for beginners who are just starting their JavaScript journey.",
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
});