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

    // ===== USERS PAGE FILTERING =====
    const searchUsers = document.getElementById('searchUsers');
    if (searchUsers) {
        searchUsers.addEventListener('input', function () {
            const searchTerm = this.value.toLowerCase();
            const userRows = document.querySelectorAll('.user-row');

            userRows.forEach(row => {
                const name = row.getAttribute('data-name') || '';
                const email = row.getAttribute('data-email') || '';
                const role = row.getAttribute('data-role') || '';

                if (name.includes(searchTerm) || email.includes(searchTerm) || role.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }

    // ===== VIDEOS PAGE FILTERING =====
    const searchVideos = document.getElementById('searchVideos');
    const videoFilterBtns = document.querySelectorAll('.video-filter-btn');
    let currentVideoStatus = 'all';

    // Video status filter buttons
    videoFilterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Update active state
            videoFilterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            currentVideoStatus = this.getAttribute('data-status');
            filterVideos();
        });
    });

    // Video search
    if (searchVideos) {
        searchVideos.addEventListener('input', filterVideos);
    }

    function filterVideos() {
        const searchTerm = searchVideos ? searchVideos.value.toLowerCase() : '';
        const videoRows = document.querySelectorAll('.video-row');

        videoRows.forEach(row => {
            const title = row.getAttribute('data-title') || '';
            const status = row.getAttribute('data-status') || '';
            const uploader = row.getAttribute('data-uploader') || '';

            const matchesSearch = title.includes(searchTerm) || uploader.includes(searchTerm);
            const matchesStatus = currentVideoStatus === 'all' || status === currentVideoStatus;

            if (matchesSearch && matchesStatus) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }

    // ===== COMMENTS PAGE FILTERING =====
    const searchComments = document.getElementById('searchComments');
    const statusFilter = document.getElementById('statusFilter');

    function filterComments() {
        const searchTerm = searchComments ? searchComments.value.toLowerCase() : '';
        const selectedStatus = statusFilter ? statusFilter.value : 'all';
        const commentRows = document.querySelectorAll('.comment-row');

        commentRows.forEach(row => {
            const comment = row.getAttribute('data-comment') || '';
            const author = row.getAttribute('data-author') || '';
            const video = row.getAttribute('data-video') || '';
            const status = row.getAttribute('data-status') || '';

            const matchesSearch = comment.includes(searchTerm) || author.includes(searchTerm) || video.includes(searchTerm);
            const matchesStatus = selectedStatus === 'all' || status === selectedStatus;

            if (matchesSearch && matchesStatus) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }

    if (searchComments) {
        searchComments.addEventListener('input', filterComments);
    }

    if (statusFilter) {
        statusFilter.addEventListener('change', filterComments);
    }

    // ===== DELETE FUNCTIONALITY =====
    let rowToDelete = null;

    // Delete buttons for all pages
    document.querySelectorAll('.delete-comment-btn, .btn-light.text-danger, .btn-danger.text-white').forEach(btn => {
        // Skip if it's not actually a delete button
        const icon = btn.querySelector('i');
        if (!icon || !icon.classList.contains('fa-trash')) return;

        btn.addEventListener('click', function (e) {
            e.preventDefault();
            rowToDelete = this.closest('tr');

            showConfirmModal(
                'Delete Confirmation',
                'Are you sure you want to delete this item? This action cannot be undone.',
                function () {
                    if (rowToDelete) {
                        rowToDelete.remove();
                        rowToDelete = null;
                        showCustomModal('Success', 'Item deleted successfully!', 'success');
                    }
                }
            );
        });
    });

    // ===== VIEW BUTTONS (Placeholder) =====
    document.querySelectorAll('.view-comment-btn, .btn-light.text-info').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            alert('View functionality - This would open a detailed view page');
        });
    });

    // ===== ADMIN DROPDOWN FUNCTIONALITY =====
    const adminLogout = document.getElementById('adminLogout');
    const adminProfile = document.getElementById('adminProfile');
    const adminSettings = document.getElementById('adminSettings');

    if (adminLogout) {
        adminLogout.addEventListener('click', function (e) {
            e.preventDefault();
            showConfirmModal(
                'Logout Confirmation',
                'Are you sure you want to logout?',
                function () {
                    window.location.href = '../user/login.html';
                }
            );
        });
    }

    if (adminProfile) {
        adminProfile.addEventListener('click', function (e) {
            e.preventDefault();
            window.location.href = 'admin-profile.html';
        });
    }

    if (adminSettings) {
        adminSettings.addEventListener('click', function (e) {
            e.preventDefault();
            window.location.href = 'settings.html';
        });
    }

    // ===== EDIT BUTTONS =====
    document.querySelectorAll('.btn-light.text-primary').forEach(btn => {
        const icon = btn.querySelector('i');
        if (icon && icon.classList.contains('fa-edit')) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                // Navigate to edit page based on current page
                if (window.location.pathname.includes('users.html')) {
                    window.location.href = 'edit-user.html';
                } else if (window.location.pathname.includes('videos.html')) {
                    window.location.href = 'edit-video.html';
                } else {
                    window.location.href = 'edit-user.html'; // Default
                }
            });
        }
    });

    // ===== STATUS CHANGE BUTTONS =====
    // Approve buttons (green check)
    document.querySelectorAll('.btn-success.text-white').forEach(btn => {
        const icon = btn.querySelector('i');
        if (icon && icon.classList.contains('fa-check')) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const row = this.closest('tr');
                const statusBadge = row.querySelector('.badge');

                showConfirmModal(
                    'Approve Item',
                    'Are you sure you want to approve this item?',
                    function () {
                        if (statusBadge) {
                            statusBadge.className = 'badge bg-success-subtle text-success rounded-pill';
                            statusBadge.textContent = 'Approved';
                        }
                        showCustomModal('Success', 'Item approved successfully!', 'success');
                    }
                );
            });
        }
    });

    // Reject buttons (red X)
    document.querySelectorAll('.btn-danger.text-white').forEach(btn => {
        const icon = btn.querySelector('i');
        if (icon && icon.classList.contains('fa-times')) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const row = this.closest('tr');
                const statusBadge = row.querySelector('.badge');

                showConfirmModal(
                    'Reject Item',
                    'Are you sure you want to reject this item?',
                    function () {
                        if (statusBadge) {
                            statusBadge.className = 'badge bg-danger-subtle text-danger rounded-pill';
                            statusBadge.textContent = 'Rejected';
                        }
                        showCustomModal('Success', 'Item rejected successfully!', 'success');
                    }
                );
            });
        }
    });

    // Ban user buttons
    document.querySelectorAll('.btn-warning, .btn-ban').forEach(btn => {
        if (btn.textContent.includes('Ban') || btn.classList.contains('btn-ban')) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const row = this.closest('tr');
                const statusBadge = row.querySelector('.badge');

                showConfirmModal(
                    'Ban User',
                    'Are you sure you want to ban this user? They will not be able to access the platform.',
                    function () {
                        if (statusBadge) {
                            statusBadge.className = 'badge bg-danger-subtle text-danger rounded-pill';
                            statusBadge.textContent = 'Banned';
                        }
                        showCustomModal('Success', 'User banned successfully!', 'success');
                    }
                );
            });
        }
    });
});
