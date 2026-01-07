// Custom Modal Functions for User Side
function showCustomModal(title, message, type = 'info', callback = null) {
    const existingModal = document.getElementById('customModal');
    if (existingModal) {
        existingModal.remove();
    }

    let icon, iconColor, btnClass;
    switch (type) {
        case 'success':
            icon = 'fa-check-circle';
            iconColor = 'text-success';
            btnClass = 'btn-success';
            break;
        case 'error':
        case 'danger':
            icon = 'fa-exclamation-circle';
            iconColor = 'text-danger';
            btnClass = 'btn-danger';
            break;
        case 'warning':
            icon = 'fa-exclamation-triangle';
            iconColor = 'text-warning';
            btnClass = 'btn-warning';
            break;
        default:
            icon = 'fa-info-circle';
            iconColor = 'text-primary';
            btnClass = 'btn-primary';
    }

    const modalHTML = `
        <div class="modal fade" id="customModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg">
                    <div class="modal-body text-center p-4">
                        <i class="fas ${icon} ${iconColor} fa-3x mb-3"></i>
                        <h5 class="fw-bold mb-2">${title}</h5>
                        <p class="text-muted mb-4">${message}</p>
                        <button type="button" class="btn ${btnClass}" data-bs-dismiss="modal">OK</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('customModal'));
    modal.show();

    if (callback) {
        document.getElementById('customModal').addEventListener('hidden.bs.modal', function () {
            callback();
            this.remove();
        });
    } else {
        document.getElementById('customModal').addEventListener('hidden.bs.modal', function () {
            this.remove();
        });
    }
}
