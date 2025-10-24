

<?php $__env->startSection('content'); ?>
<div class="container-fluid py-4">
    <!-- Page Header -->
    <div class="row mb-4">
        <div class="col-12">
            <div class="page-header d-flex justify-content-between align-items-center">
                <div>
                    <h1 class="page-title mb-2">
                        <i class="fas fa-archive"></i> Archive Management
                    </h1>
                    <p class="page-subtitle">Manage archived student and faculty records</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Statistics Cards -->
    <div class="row mb-4">
        <div class="col-md-3">
            <div class="stat-card total-archived">
                <div class="stat-icon">
                    <i class="fas fa-box"></i>
                </div>
                <div class="stat-content">
                    <h3 class="stat-value" id="totalArchived">0</h3>
                    <p class="stat-label">Total Archived</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="stat-card students-archived">
                <div class="stat-icon">
                    <i class="fas fa-user-graduate"></i>
                </div>
                <div class="stat-content">
                    <h3 class="stat-value" id="archivedStudents">0</h3>
                    <p class="stat-label">Archived Students</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="stat-card faculty-archived">
                <div class="stat-icon">
                    <i class="fas fa-chalkboard-user"></i>
                </div>
                <div class="stat-content">
                    <h3 class="stat-value" id="archivedFaculty">0</h3>
                    <p class="stat-label">Archived Faculty</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="stat-card this-month">
                <div class="stat-icon">
                    <i class="fas fa-calendar-alt"></i>
                </div>
                <div class="stat-content">
                    <h3 class="stat-value" id="thisMonth">0</h3>
                    <p class="stat-label">This Month</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Main Content Card -->
    <div class="card shadow-sm archive-main-card">
        <div class="card-header bg-primary text-white">
            <h5 class="mb-0">
                <i class="fas fa-list"></i> Archive Records
                <span class="badge bg-light text-dark ms-2" id="recordsCount">0</span>
            </h5>
        </div>

        <div class="card-body">
            <!-- Filters & Search Section -->
            <div class="filters-section mb-4">
                <div class="row g-3">
                    <div class="col-md-4">
                        <div class="search-box">
                            <i class="fas fa-search"></i>
                            <input 
                                type="text" 
                                class="form-control" 
                                id="searchInput" 
                                placeholder="Search by name, email, or ID..."
                            >
                        </div>
                    </div>
                    <div class="col-md-2">
                        <select class="form-select" id="typeFilter">
                            <option value="">All types</option>
                            <option value="student">Students</option>
                            <option value="faculty">Faculty</option>
                        </select>
                    </div>
                    <div class="col-md-2">
                        <select class="form-select" id="statusFilter">
                            <option value="">All Statuses</option>
                            <option value="Graduated">Graduated</option>
                            <option value="Transferred">Transferred</option>
                            <option value="Retired">Retired</option>
                            <option value="Resign">Resign</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>
                    <div class="col-md-4 d-flex gap-2">
                        <button class="btn btn-outline-secondary flex-grow-1" id="clearFiltersBtn">
                            <i class="fas fa-times"></i> Clear Filters
                        </button>
                    </div>
                </div>
            </div>

            <!-- Table Section -->
            <div class="table-responsive">
                <table class="table table-hover archive-table">
                    <thead class="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Type</th>
                            <th>Details</th>
                            <th>Status</th>
                            <th>Archived Date</th>
                            <th style="width: 120px;">Actions</th>
                        </tr>
                    </thead>
                    <tbody id="archiveTableBody">
                        <tr>
                            <td colspan="8" class="text-center text-muted py-5">
                                <i class="fas fa-inbox"></i>
                                <p class="mt-2">No archived records found</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Pagination -->
            <div class="pagination-section mt-4" id="paginationContainer">
            </div>
        </div>
    </div>
</div>

<!-- Restore Confirmation Modal -->
<div class="modal fade" id="restoreModal" tabindex="-1" aria-labelledby="restoreModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-header bg-warning text-dark">
                <h5 class="modal-title" id="restoreModalLabel">
                    <i class="fas fa-undo"></i> Restore Record
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <p>Are you sure you want to restore this record?</p>
                <div class="alert alert-info">
                    <small><strong id="restoreRecordInfo">Record details will be shown here</strong></small>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="button" class="btn btn-warning" id="confirmRestoreBtn">
                    <i class="fas fa-undo"></i> Restore
                </button>
            </div>
        </div>
    </div>
</div>

<!-- Record Details Modal -->
<div class="modal fade" id="recordDetailsModal" tabindex="-1" aria-labelledby="recordDetailsModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-header bg-info text-white">
                <h5 class="modal-title" id="recordDetailsModalLabel">
                    <i class="fas fa-eye"></i> Record Details
                </h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body" id="recordDetailsContent">
                <!-- Details will be populated here -->
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
        </div>
    </div>
</div>

<?php $__env->stopSection(); ?>

<?php $__env->startPush('styles'); ?>
<link rel="stylesheet" href="<?php echo e(mix('css/archive.css')); ?>">
<?php $__env->stopPush(); ?>

<?php $__env->startPush('scripts'); ?>
<script src="<?php echo e(mix('js/archive.js')); ?>"></script>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        // Pass CSRF token to JS
        window.csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
    });
</script>
<?php $__env->stopPush(); ?>

<?php echo $__env->make('layouts.app', \Illuminate\Support\Arr::except(get_defined_vars(), ['__data', '__path']))->render(); ?><?php /**PATH C:\Student-Faculty-Management-System\resources\views/archive.blade.php ENDPATH**/ ?>