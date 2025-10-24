/**
 * Settings Management System
 * Handles CRUD operations for Courses, Departments, and Academic Years
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeSettings();
});

function initializeSettings() {
    // Initialize course handlers
    document.getElementById('addCourseBtn')?.addEventListener('click', handleAddCourse);
    document.getElementById('updateCourseBtn')?.addEventListener('click', handleUpdateCourse);
    
    // Edit course buttons
    document.querySelectorAll('.edit-course').forEach(btn => {
        btn.addEventListener('click', handleEditCourse);
    });
    
    // Delete course buttons
    document.querySelectorAll('.delete-course').forEach(btn => {
        btn.addEventListener('click', handleDeleteCourse);
    });

    // Initialize department handlers
    document.getElementById('addDepartmentBtn')?.addEventListener('click', handleAddDepartment);
    document.getElementById('updateDepartmentBtn')?.addEventListener('click', handleUpdateDepartment);
    
    // Edit department buttons
    document.querySelectorAll('.edit-department').forEach(btn => {
        btn.addEventListener('click', handleEditDepartment);
    });
    
    // Delete department buttons
    document.querySelectorAll('.delete-department').forEach(btn => {
        btn.addEventListener('click', handleDeleteDepartment);
    });

    // Initialize academic year handlers
    document.getElementById('addYearBtn')?.addEventListener('click', handleAddYear);
    document.getElementById('updateYearBtn')?.addEventListener('click', handleUpdateYear);
    
    // Edit year buttons
    document.querySelectorAll('.edit-year').forEach(btn => {
        btn.addEventListener('click', handleEditYear);
    });
    
    // Delete year buttons
    document.querySelectorAll('.delete-year').forEach(btn => {
        btn.addEventListener('click', handleDeleteYear);
    });

    // Reset forms when modals are hidden
    ['addCourseModal', 'editCourseModal', 'addDepartmentModal', 'editDepartmentModal', 'addYearModal', 'editYearModal'].forEach(modalId => {
        const modalElement = document.getElementById(modalId);
        if (modalElement) {
            modalElement.addEventListener('hidden.bs.modal', function() {
                clearErrors();
            });
        }
    });
}

// ======================== COURSE HANDLERS ========================

function handleAddCourse() {
    const form = document.getElementById('addCourseForm');
    const btn = document.getElementById('addCourseBtn');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);
    const data = {
        course_name: formData.get('course_name'),
        course_code: formData.get('course_code'),
        duration: formData.get('duration'),
        total_credits: formData.get('total_credits'),
        department_id: formData.get('department_id') || null
    };

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Adding...';

    fetch('/api/courses', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert('Course added successfully!');
            form.reset();
            closeModal('addCourseModal');
            reloadCoursesTable();
        } else {
            showError('addCourseError', data.message || 'Failed to add course');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('addCourseError', 'An error occurred while adding the course');
    })
    .finally(() => {
        btn.disabled = false;
        btn.innerHTML = 'Add Course';
    });
}

function handleEditCourse(e) {
    const courseId = e.currentTarget.dataset.courseId;
    
    fetch(`/api/courses/${courseId}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const course = data.course;
                document.getElementById('editCourseId').value = course.id;
                document.getElementById('editCourseName').value = course.course_name;
                document.getElementById('editCourseCode').value = course.course_code;
                document.getElementById('editDuration').value = course.duration;
                document.getElementById('editTotalCredits').value = course.total_credits;
                document.getElementById('editDepartmentId').value = course.department_id || '';
                document.getElementById('editCourseStatus').value = course.status;
            } else {
                alert('Failed to load course details');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred');
        });
}

function handleUpdateCourse() {
    const form = document.getElementById('editCourseForm');
    const courseId = document.getElementById('editCourseId').value;
    const btn = document.getElementById('updateCourseBtn');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);
    const data = {
        course_name: formData.get('course_name'),
        course_code: formData.get('course_code'),
        duration: formData.get('duration'),
        total_credits: formData.get('total_credits'),
        department_id: formData.get('department_id') || null,
        status: formData.get('status')
    };

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Updating...';

    fetch(`/api/courses/${courseId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert('Course updated successfully!');
            closeModal('editCourseModal');
            reloadCoursesTable();
        } else {
            showError('editCourseError', data.message || 'Failed to update course');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('editCourseError', 'An error occurred while updating the course');
    })
    .finally(() => {
        btn.disabled = false;
        btn.innerHTML = 'Update Course';
    });
}

function handleDeleteCourse(e) {
    const courseId = e.currentTarget.dataset.courseId;
    
    if (!confirm('Are you sure you want to delete this course?')) {
        return;
    }

    fetch(`/api/courses/${courseId}`, {
        method: 'DELETE',
        headers: {
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert('Course deleted successfully!');
            reloadCoursesTable();
        } else {
            alert(data.message || 'Failed to delete course');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while deleting the course');
    });
}

// ======================== DEPARTMENT HANDLERS ========================

function handleAddDepartment() {
    const form = document.getElementById('addDepartmentForm');
    const btn = document.getElementById('addDepartmentBtn');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);
    const data = {
        department_name: formData.get('department_name'),
        department_head: formData.get('department_head') || null,
        faculty_count: formData.get('faculty_count') || 0,
        status: 'Active'
    };

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Adding...';

    fetch('/api/departments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert('Department added successfully!');
            form.reset();
            closeModal('addDepartmentModal');
            reloadDepartmentsTable();
        } else {
            showError('addDepartmentError', data.message || 'Failed to add department');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('addDepartmentError', 'An error occurred while adding the department');
    })
    .finally(() => {
        btn.disabled = false;
        btn.innerHTML = 'Add Department';
    });
}

function handleEditDepartment(e) {
    const departmentId = e.currentTarget.dataset.departmentId;
    
    fetch(`/api/departments/${departmentId}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const department = data.department;
                document.getElementById('editDepartmentId').value = department.id;
                document.getElementById('editDepartmentName').value = department.department_name;
                document.getElementById('editDepartmentHead').value = department.department_head || '';
                document.getElementById('editFacultyCount').value = department.faculty_count || 0;
                document.getElementById('editDepartmentStatus').value = department.status;
            } else {
                alert('Failed to load department details');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred');
        });
}

function handleUpdateDepartment() {
    const form = document.getElementById('editDepartmentForm');
    const departmentId = document.getElementById('editDepartmentId').value;
    const btn = document.getElementById('updateDepartmentBtn');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);
    const data = {
        department_name: formData.get('department_name'),
        department_head: formData.get('department_head') || null,
        faculty_count: formData.get('faculty_count') || 0,
        status: formData.get('status')
    };

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Updating...';

    fetch(`/api/departments/${departmentId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert('Department updated successfully!');
            closeModal('editDepartmentModal');
            reloadDepartmentsTable();
        } else {
            showError('editDepartmentError', data.message || 'Failed to update department');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('editDepartmentError', 'An error occurred while updating the department');
    })
    .finally(() => {
        btn.disabled = false;
        btn.innerHTML = 'Update Department';
    });
}

function handleDeleteDepartment(e) {
    const departmentId = e.currentTarget.dataset.departmentId;
    
    if (!confirm('Are you sure you want to delete this department?')) {
        return;
    }

    fetch(`/api/departments/${departmentId}`, {
        method: 'DELETE',
        headers: {
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert('Department deleted successfully!');
            reloadDepartmentsTable();
        } else {
            alert(data.message || 'Failed to delete department');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while deleting the department');
    });
}

// ======================== ACADEMIC YEAR HANDLERS ========================

function handleAddYear() {
    const form = document.getElementById('addYearForm');
    const btn = document.getElementById('addYearBtn');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);
    const data = {
        start_date: formData.get('start_date'),
        end_date: formData.get('end_date'),
        status: formData.get('status')
    };

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Adding...';

    fetch('/api/academic-years', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert('Academic year added successfully!');
            form.reset();
            closeModal('addYearModal');
            reloadYearsTable();
        } else {
            showError('addYearError', data.message || 'Failed to add academic year');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('addYearError', 'An error occurred while adding the academic year');
    })
    .finally(() => {
        btn.disabled = false;
        btn.innerHTML = 'Add Academic Year';
    });
}

function handleEditYear(e) {
    const yearId = e.currentTarget.dataset.yearId;
    
    fetch(`/api/academic-years/${yearId}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const year = data.year;
                document.getElementById('editYearId').value = year.id;
                document.getElementById('editStartDate').value = formatDateForInput(year.start_date);
                document.getElementById('editEndDate').value = formatDateForInput(year.end_date);
                document.getElementById('editYearStatus').value = year.status;
            } else {
                alert('Failed to load academic year details');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred');
        });
}

function handleUpdateYear() {
    const form = document.getElementById('editYearForm');
    const yearId = document.getElementById('editYearId').value;
    const btn = document.getElementById('updateYearBtn');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);
    const data = {
        start_date: formData.get('start_date'),
        end_date: formData.get('end_date'),
        status: formData.get('status')
    };

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Updating...';

    fetch(`/api/academic-years/${yearId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert('Academic year updated successfully!');
            closeModal('editYearModal');
            reloadYearsTable();
        } else {
            showError('editYearError', data.message || 'Failed to update academic year');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('editYearError', 'An error occurred while updating the academic year');
    })
    .finally(() => {
        btn.disabled = false;
        btn.innerHTML = 'Update Academic Year';
    });
}

function handleDeleteYear(e) {
    const yearId = e.currentTarget.dataset.yearId;
    
    if (!confirm('Are you sure you want to delete this academic year?')) {
        return;
    }

    fetch(`/api/academic-years/${yearId}`, {
        method: 'DELETE',
        headers: {
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessAlert('Academic year deleted successfully!');
            reloadYearsTable();
        } else {
            alert(data.message || 'Failed to delete academic year');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while deleting the academic year');
    });
}

// ======================== UTILITY FUNCTIONS ========================

function closeModal(modalId) {
    const modal = bootstrap.Modal.getInstance(document.getElementById(modalId));
    if (modal) {
        modal.hide();
    }
}

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.classList.remove('d-none');
    }
}

function clearErrors() {
    document.querySelectorAll('[id$="Error"]').forEach(el => {
        el.classList.add('d-none');
        el.textContent = '';
    });
}

function showSuccessAlert(message) {
    // Create and show a temporary success alert
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.marginTop = '20px';
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle"></i> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    document.body.insertBefore(alertDiv, document.body.firstChild);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

function formatDateForInput(dateString) {
    // Convert various date formats to YYYY-MM-DD for input[type="date"]
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function reloadCoursesTable() {
    // Reload the entire page or just the courses section
    location.reload();
}

function reloadDepartmentsTable() {
    // Reload the entire page or just the departments section
    location.reload();
}

function reloadYearsTable() {
    // Reload the entire page or just the years section
    location.reload();
}
