// Custom Modal Functions
function showCustomModal(title, message, type = 'info', callback = null) {
    // Remove existing modal if any
    const existingModal = document.getElementById('customModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Icon and color based on type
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

    // Create modal HTML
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

    // Append to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('customModal'));
    modal.show();

    // Handle callback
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

function showConfirmModal(title, message, onConfirm, onCancel = null) {
    // Remove existing modal if any
    const existingModal = document.getElementById('confirmModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Create modal HTML
    const modalHTML = `
        <div class="modal fade" id="confirmModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg">
                    <div class="modal-body text-center p-4">
                        <i class="fas fa-question-circle text-warning fa-3x mb-3"></i>
                        <h5 class="fw-bold mb-2">${title}</h5>
                        <p class="text-muted mb-4">${message}</p>
                        <div class="d-flex gap-2 justify-content-center">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" id="cancelBtn">Cancel</button>
                            <button type="button" class="btn btn-primary" id="confirmBtn">Confirm</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Append to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('confirmModal'));
    modal.show();

    // Handle confirm
    document.getElementById('confirmBtn').addEventListener('click', function () {
        modal.hide();
        if (onConfirm) onConfirm();
    });

    // Handle cancel
    document.getElementById('cancelBtn').addEventListener('click', function () {
        if (onCancel) onCancel();
    });

    // Cleanup
    document.getElementById('confirmModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}
