/**
 * Archive Management System
 * Handles display, filtering, searching, and restoration of archived records
 */

let allArchiveData = [];
let filteredData = [];
let currentRestoreId = null;
let currentRestoreType = null;
let currentPage = 1;
const recordsPerPage = 10;

document.addEventListener('DOMContentLoaded', function() {
    initializeArchive();
});

function initializeArchive() {
    // Load archived data
    loadArchivedData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize modals
    setupModals();
}

function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            filterAndDisplay();
        });
    }
    
    // Type filter
    const typeFilter = document.getElementById('typeFilter');
    if (typeFilter) {
        typeFilter.addEventListener('change', function() {
            filterAndDisplay();
        });
    }
    
    // Status filter
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            filterAndDisplay();
        });
    }
    
    // Clear filters button
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            clearAllFilters();
        });
    }
    
    // Restore confirmation button
    const confirmRestoreBtn = document.getElementById('confirmRestoreBtn');
    if (confirmRestoreBtn) {
        confirmRestoreBtn.addEventListener('click', function() {
            confirmRestore();
        });
    }
}

function setupModals() {
    // Restore modal setup
    const restoreModal = document.getElementById('restoreModal');
    if (restoreModal) {
        restoreModal.addEventListener('hidden.bs.modal', function() {
            currentRestoreId = null;
            currentRestoreType = null;
        });
    }
}

function loadArchivedData() {
    // Show loading state
    showLoadingState();
    
    Promise.all([
        fetch('/api/archived/students').then(r => r.json()),
        fetch('/api/archived/faculty').then(r => r.json())
    ])
    .then(([studentsRes, facultyRes]) => {
        let students = studentsRes && studentsRes.data ? studentsRes.data : [];
        let faculty = facultyRes && facultyRes.data ? facultyRes.data : [];
        
        // Format student data
        allArchiveData = [
            ...students.map(student => {
                const courseName = student.course && student.course.course_name ? student.course.course_name : 'N/A';
                const deptName = student.course && student.course.department && student.course.department.department_name 
                    ? student.course.department.department_name 
                    : 'N/A';
                return {
                    id: student.id,
                    studentId: student.student_id,
                    name: student.first_name + ' ' + student.last_name,
                    email: student.email,
                    type: 'student',
                    details: `${courseName} - ${getYearLabel(student.year || 0)}`,
                    status: student.archived_reason || 'Archived',
                    archivedDate: formatDate(student.deleted_at || student.created_at),
                    fullDetails: {
                        id: student.student_id,
                        name: student.first_name + ' ' + student.last_name,
                        email: student.email,
                        course: courseName,
                        year: student.year || 'N/A',
                        department: deptName,
                        enrollmentDate: formatDate(student.created_at),
                        archivedDate: formatDate(student.deleted_at),
                        reason: student.archived_reason || 'No reason provided'
                    }
                };
            }),
            ...faculty.map(fac => {
                const deptName = fac.department && fac.department.department_name 
                    ? fac.department.department_name 
                    : 'N/A';
                return {
                    id: fac.id,
                    facultyId: fac.faculty_id,
                    name: fac.first_name + ' ' + fac.last_name,
                    email: fac.email,
                    type: 'faculty',
                    details: `${fac.position || 'Instructor'} - ${deptName}`,
                    status: fac.archived_reason || 'Archived',
                    archivedDate: formatDate(fac.deleted_at || fac.created_at),
                    fullDetails: {
                        id: fac.faculty_id,
                        name: fac.first_name + ' ' + fac.last_name,
                        email: fac.email,
                        position: fac.position || 'Instructor',
                        department: deptName,
                        hireDate: formatDate(fac.created_at),
                        archivedDate: formatDate(fac.deleted_at),
                        reason: fac.archived_reason || 'No reason provided'
                    }
                };
            })
        ];
        
        // Sort by archived date (newest first)
        allArchiveData.sort((a, b) => new Date(b.archivedDate) - new Date(a.archivedDate));
        
        // Display data
        filterAndDisplay();
        updateStatistics();
        hideLoadingState();
    })
    .catch(error => {
        console.error('Error loading archived data:', error);
        hideLoadingState();
        showEmptyState();
    });
}

function filterAndDisplay() {
    const searchInput = document.getElementById('searchInput');
    const typeFilter = document.getElementById('typeFilter');
    const statusFilter = document.getElementById('statusFilter');
    
    const searchTerm = searchInput ? (searchInput.value.toLowerCase() || '') : '';
    const typeValue = typeFilter ? (typeFilter.value || '') : '';
    const statusValue = statusFilter ? (statusFilter.value || '') : '';
    
    // Apply filters
    filteredData = allArchiveData.filter(record => {
        const matchesSearch = !searchTerm || 
            record.id.toLowerCase().includes(searchTerm) ||
            record.name.toLowerCase().includes(searchTerm) ||
            record.email.toLowerCase().includes(searchTerm);
        
        const matchesType = !typeValue || record.type === typeValue;
        const matchesStatus = !statusValue || record.status === statusValue;
        
        return matchesSearch && matchesType && matchesStatus;
    });
    
    // Reset to first page
    currentPage = 1;
    
    // Display filtered data
    displayTable();
    updateRecordsCount();
}

function displayTable() {
    const tbody = document.getElementById('archiveTableBody');
    if (!tbody) return;
    
    // Calculate pagination
    const startIndex = (currentPage - 1) * recordsPerPage;
    const endIndex = startIndex + recordsPerPage;
    const pageData = filteredData.slice(startIndex, endIndex);
    
    // Clear table
    tbody.innerHTML = '';
    
    if (pageData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-muted py-5">
                    <i class="fas fa-inbox" style="font-size: 2rem; opacity: 0.5;"></i>
                    <p class="mt-2">No archived records found</p>
                </td>
            </tr>
        `;
        return;
    }
    
    // Populate table rows
    pageData.forEach(record => {
        const statusClass = `badge-${record.status.toLowerCase().replace(/\s/g, '-')}`;
        const typeClass = `badge-${record.type}`;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${record.id}</strong></td>
            <td>${record.name}</td>
            <td><small>${record.email}</small></td>
            <td><span class="badge ${typeClass}">${capitalizeFirst(record.type)}</span></td>
            <td><small>${record.details}</small></td>
            <td><span class="badge ${statusClass}">${record.status}</span></td>
            <td><small>${record.archivedDate}</small></td>
            <td>
                <button type="button" class="btn btn-sm btn-info" onclick="viewDetails('${record.id}', '${record.type}')" data-bs-toggle="modal" data-bs-target="#recordDetailsModal" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                <button type="button" class="btn btn-sm btn-warning" onclick="prepareRestore('${record.id}', '${record.type}', '${record.name}')" data-bs-toggle="modal" data-bs-target="#restoreModal" title="Restore">
                    <i class="fas fa-undo"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Display pagination
    displayPagination();
}

function displayPagination() {
    const container = document.getElementById('paginationContainer');
    if (!container) return;
    
    const totalPages = Math.ceil(filteredData.length / recordsPerPage);
    
    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }
    
    let html = '<nav><ul class="pagination">';
    
    // Previous button
    if (currentPage > 1) {
        html += `<li class="page-item"><a class="page-link" href="#" onclick="goToPage(${currentPage - 1}); return false;">← Previous</a></li>`;
    } else {
        html += `<li class="page-item disabled"><span class="page-link">← Previous</span></li>`;
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPage) {
            html += `<li class="page-item active"><span class="page-link">${i}</span></li>`;
        } else if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            html += `<li class="page-item"><a class="page-link" href="#" onclick="goToPage(${i}); return false;">${i}</a></li>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            html += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
    }
    
    // Next button
    if (currentPage < totalPages) {
        html += `<li class="page-item"><a class="page-link" href="#" onclick="goToPage(${currentPage + 1}); return false;">Next →</a></li>`;
    } else {
        html += `<li class="page-item disabled"><span class="page-link">Next →</span></li>`;
    }
    
    html += '</ul></nav>';
    container.innerHTML = html;
}

function goToPage(page) {
    const totalPages = Math.ceil(filteredData.length / recordsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        displayTable();
        // Scroll to table
        const table = document.querySelector('.archive-table');
        if (table) {
            table.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

function updateStatistics() {
    const total = allArchiveData.length;
    const students = allArchiveData.filter(r => r.type === 'student').length;
    const faculty = allArchiveData.filter(r => r.type === 'faculty').length;
    
    // Calculate this month
    const now = new Date();
    const thisMonth = allArchiveData.filter(record => {
        const recordDate = new Date(record.archivedDate);
        return recordDate.getMonth() === now.getMonth() && 
               recordDate.getFullYear() === now.getFullYear();
    }).length;
    
    document.getElementById('totalArchived').textContent = total;
    document.getElementById('archivedStudents').textContent = students;
    document.getElementById('archivedFaculty').textContent = faculty;
    document.getElementById('thisMonth').textContent = thisMonth;
}

function updateRecordsCount() {
    const count = filteredData.length;
    const badge = document.querySelector('.badge.bg-light');
    if (badge) {
        badge.textContent = count;
    }
}

function viewDetails(recordId, recordType) {
    const record = allArchiveData.find(r => r.id == recordId);
    if (!record) return;
    
    const details = record.fullDetails;
    let detailsHtml = `
        <div class="row">
            <div class="col-md-6 mb-3">
                <strong>ID:</strong><br>
                <code>${details.id}</code>
            </div>
            <div class="col-md-6 mb-3">
                <strong>Type:</strong><br>
                <span class="badge badge-${recordType}">${capitalizeFirst(recordType)}</span>
            </div>
        </div>
        <div class="mb-3">
            <strong>Name:</strong><br>
            ${details.name}
        </div>
        <div class="mb-3">
            <strong>Email:</strong><br>
            <a href="mailto:${details.email}">${details.email}</a>
        </div>
    `;
    
    if (recordType === 'student') {
        detailsHtml += `
            <div class="row">
                <div class="col-md-6 mb-3">
                    <strong>Course:</strong><br>
                    ${details.course}
                </div>
                <div class="col-md-6 mb-3">
                    <strong>Year:</strong><br>
                    ${details.year}
                </div>
            </div>
            <div class="mb-3">
                <strong>Department:</strong><br>
                ${details.department}
            </div>
            <div class="mb-3">
                <strong>Enrollment Date:</strong><br>
                ${details.enrollmentDate}
            </div>
        `;
    } else {
        detailsHtml += `
            <div class="row">
                <div class="col-md-6 mb-3">
                    <strong>Position:</strong><br>
                    ${details.position}
                </div>
                <div class="col-md-6 mb-3">
                    <strong>Department:</strong><br>
                    ${details.department}
                </div>
            </div>
            <div class="mb-3">
                <strong>Hire Date:</strong><br>
                ${details.hireDate}
            </div>
        `;
    }
    
    detailsHtml += `
        <hr>
        <div class="row">
            <div class="col-md-6 mb-3">
                <strong>Archived Date:</strong><br>
                ${details.archivedDate}
            </div>
            <div class="col-md-6 mb-3">
                <strong>Reason:</strong><br>
                <span class="badge bg-warning text-dark">${details.reason}</span>
            </div>
        </div>
    `;
    
    document.getElementById('recordDetailsContent').innerHTML = detailsHtml;
}

function prepareRestore(recordId, recordType, recordName) {
    currentRestoreId = recordId;
    currentRestoreType = recordType;
    
    const infoText = `<strong>${capitalizeFirst(recordType)}:</strong> ${recordName}`;
    document.getElementById('restoreRecordInfo').innerHTML = infoText;
}

function confirmRestore() {
    if (!currentRestoreId || !currentRestoreType) return;
    
    const btn = document.getElementById('confirmRestoreBtn');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Restoring...';
    
    const endpoint = currentRestoreType === 'student' 
        ? `/api/students/${currentRestoreId}/restore`
        : `/api/faculty/${currentRestoreId}/restore`;
    
    fetch(endpoint, {
        method: 'POST',
        headers: {
            'X-CSRF-TOKEN': window.csrfToken,
            'Content-Type': 'application/json'
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert(`${capitalizeFirst(currentRestoreType)} restored successfully!`);
            closeModal('restoreModal');
            loadArchivedData();
        } else {
            alert(data.message || 'Failed to restore record');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while restoring the record');
    })
    .finally(() => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-undo"></i> Restore';
    });
}

function clearAllFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('statusFilter').value = '';
    filterAndDisplay();
}

function showLoadingState() {
    const tbody = document.getElementById('archiveTableBody');
    if (tbody) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center py-5">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="mt-2 text-muted">Loading archived records...</p>
                </td>
            </tr>
        `;
    }
}

function hideLoadingState() {
    // Handled by displayTable
}

function showEmptyState() {
    const tbody = document.getElementById('archiveTableBody');
    if (tbody) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-muted py-5">
                    <i class="fas fa-inbox" style="font-size: 2rem; opacity: 0.5;"></i>
                    <p class="mt-2">No archived records available</p>
                </td>
            </tr>
        `;
    }
}

function closeModal(modalId) {
    const modal = bootstrap.Modal.getInstance(document.getElementById(modalId));
    if (modal) {
        modal.hide();
    }
}

function showSuccessAlert(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.marginTop = '20px';
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle"></i> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    document.body.insertBefore(alertDiv, document.body.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// ======================== UTILITY FUNCTIONS ========================

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    
    try {
        const date = new Date(dateString);
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    } catch (e) {
        return 'N/A';
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function getYearLabel(year) {
    const labels = ['', '1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'];
    return labels[year] || 'N/A';
}

// Export for use in other modules
window.archiveManager = {
    loadArchivedData,
    filterAndDisplay,
    prepareRestore,
    confirmRestore,
    clearAllFilters,
    viewDetails
};
