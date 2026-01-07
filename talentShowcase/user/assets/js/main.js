document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const icon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

    // Load saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-bs-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            setTheme(newTheme);
        });
    }

    function setTheme(theme) {
        htmlElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);

        // Update Icon if exists (FontAwesome assumed)
        if (icon) {
            if (theme === 'dark') {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        }
    }

    // Explore Page Filtering
    const categoryFilter = document.getElementById('categoryFilter');
    const tagButtons = document.querySelectorAll('.tag-btn');
    const videoCards = document.querySelectorAll('.video-card');

    if (categoryFilter && videoCards.length > 0) {
        // Category Filter
        categoryFilter.addEventListener('change', function () {
            const selectedCategory = this.value;
            filterVideos(selectedCategory, getCurrentTag());
        });

        // Tag Buttons
        tagButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                // Update active state
                tagButtons.forEach(b => {
                    b.classList.remove('btn-dark', 'active');
                    b.classList.add('btn-light', 'border');
                });
                this.classList.remove('btn-light', 'border');
                this.classList.add('btn-dark', 'active');

                // Filter videos
                const selectedTag = this.getAttribute('data-tag');
                filterVideos(categoryFilter.value, selectedTag);
            });
        });

        function getCurrentTag() {
            const activeTag = document.querySelector('.tag-btn.active');
            return activeTag ? activeTag.getAttribute('data-tag') : 'all';
        }

        function filterVideos(category, tag) {
            videoCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                const cardTag = card.getAttribute('data-tag');

                const categoryMatch = category === 'all' || cardCategory === category;
                const tagMatch = tag === 'all' || cardTag === tag;

                if (categoryMatch && tagMatch) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        }
    }

    // ===== COMMUNITY PAGE UPLOAD =====
    const photoUpload = document.getElementById('photoUpload');
    const videoUpload = document.getElementById('videoUpload');
    const postButton = document.getElementById('postButton');

    if (photoUpload) {
        photoUpload.addEventListener('change', function (e) {
            if (this.files && this.files[0]) {
                const fileName = this.files[0].name;
                showCustomModal('Photo Selected', `Photo: ${fileName}\nReady to upload!`, 'success');
            }
        });
    }

    if (videoUpload) {
        videoUpload.addEventListener('change', function (e) {
            if (this.files && this.files[0]) {
                const fileName = this.files[0].name;
                showCustomModal('Video Selected', `Video: ${fileName}\nReady to upload!`, 'success');
            }
        });
    }

    if (postButton) {
        postButton.addEventListener('click', function () {
            const postText = document.querySelector('input[placeholder="Share your thoughts with the community..."]');
            if (postText && postText.value.trim()) {
                showCustomModal('Post Created', `"${postText.value}"\nYour post has been shared!`, 'success', function () {
                    postText.value = '';
                });
            } else {
                showCustomModal('Empty Post', 'Please write something to post!', 'warning');
            }
        });
    }

    // Placeholder for showCustomModal function (assuming it's defined elsewhere or needs to be added)
    // This is a basic implementation for demonstration purposes.
    function showCustomModal(title, message, type, callback) {
        // In a real application, this would display a custom modal dialog
        // For now, we'll use a simple alert or console log
        console.log(`Modal - Type: ${type}, Title: ${title}, Message: ${message}`);
        alert(`${title}\n${message}`); // Fallback to alert for now

        if (callback && typeof callback === 'function') {
            callback();
        }
    }
});
