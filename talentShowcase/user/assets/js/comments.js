// Comments Page Functionality
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchComments');
    const videoFilter = document.getElementById('videoFilter');
    const sortFilter = document.getElementById('sortFilter');
    const commentsList = document.getElementById('commentsList');
    const emptyState = document.getElementById('emptyState');
    const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
    let commentToDelete = null;

    // Filter comments
    function filterComments() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const selectedVideo = videoFilter ? videoFilter.value : 'all';
        const commentItems = document.querySelectorAll('.comment-item');
        let visibleCount = 0;

        commentItems.forEach(item => {
            const commentText = item.textContent.toLowerCase();
            const videoType = item.getAttribute('data-video');

            const matchesSearch = commentText.includes(searchTerm);
            const matchesVideo = selectedVideo === 'all' || videoType === selectedVideo;

            if (matchesSearch && matchesVideo) {
                item.style.display = '';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });

        // Show/hide empty state
        if (emptyState) {
            if (visibleCount === 0) {
                commentsList.style.display = 'none';
                emptyState.style.display = 'block';
            } else {
                commentsList.style.display = '';
                emptyState.style.display = 'none';
            }
        }
    }

    // Sort comments
    function sortComments() {
        if (!sortFilter) return;

        const sortValue = sortFilter.value;
        const commentsArray = Array.from(document.querySelectorAll('.comment-item'));

        commentsArray.sort((a, b) => {
            const dateA = new Date(a.getAttribute('data-date'));
            const dateB = new Date(b.getAttribute('data-date'));

            if (sortValue === 'newest') {
                return dateB - dateA;
            } else {
                return dateA - dateB;
            }
        });

        commentsArray.forEach(item => commentsList.appendChild(item));
    }

    // Event listeners for filters
    if (searchInput) {
        searchInput.addEventListener('input', filterComments);
    }

    if (videoFilter) {
        videoFilter.addEventListener('change', filterComments);
    }

    if (sortFilter) {
        sortFilter.addEventListener('change', sortComments);
    }

    // Delete comment functionality
    document.querySelectorAll('.delete-comment-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            commentToDelete = this.closest('.comment-item');
            deleteModal.show();
        });
    });

    document.getElementById('confirmDelete')?.addEventListener('click', function () {
        if (commentToDelete) {
            commentToDelete.remove();
            deleteModal.hide();
            filterComments(); // Update empty state if needed
        }
    });

    // Edit comment functionality (placeholder)
    document.querySelectorAll('.edit-comment-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const commentCard = this.closest('.card-body');
            const commentText = commentCard.querySelector('p');
            const currentText = commentText.textContent.replace(/"/g, '');

            const newText = prompt('Edit your comment:', currentText);
            if (newText && newText.trim()) {
                commentText.textContent = `"${newText.trim()}"`;
            }
        });
    });
});
