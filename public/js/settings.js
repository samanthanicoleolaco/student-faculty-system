/******/ (() => { // webpackBootstrap
/*!**********************************!*\
  !*** ./resources/js/settings.js ***!
  \**********************************/
/**
 * Settings Management System
 * Handles CRUD operations for Courses, Departments, and Academic Years
 */

document.addEventListener('DOMContentLoaded', function () {
  initializeSettings();
});
function initializeSettings() {
  var _document$getElementB, _document$getElementB2, _document$getElementB3, _document$getElementB4, _document$getElementB5, _document$getElementB6;
  // Initialize course handlers
  (_document$getElementB = document.getElementById('addCourseBtn')) === null || _document$getElementB === void 0 || _document$getElementB.addEventListener('click', handleAddCourse);
  (_document$getElementB2 = document.getElementById('updateCourseBtn')) === null || _document$getElementB2 === void 0 || _document$getElementB2.addEventListener('click', handleUpdateCourse);

  // Edit course buttons
  document.querySelectorAll('.edit-course').forEach(function (btn) {
    btn.addEventListener('click', handleEditCourse);
  });

  // Delete course buttons
  document.querySelectorAll('.delete-course').forEach(function (btn) {
    btn.addEventListener('click', handleDeleteCourse);
  });

  // Initialize department handlers
  (_document$getElementB3 = document.getElementById('addDepartmentBtn')) === null || _document$getElementB3 === void 0 || _document$getElementB3.addEventListener('click', handleAddDepartment);
  (_document$getElementB4 = document.getElementById('updateDepartmentBtn')) === null || _document$getElementB4 === void 0 || _document$getElementB4.addEventListener('click', handleUpdateDepartment);

  // Edit department buttons
  document.querySelectorAll('.edit-department').forEach(function (btn) {
    btn.addEventListener('click', handleEditDepartment);
  });

  // Delete department buttons
  document.querySelectorAll('.delete-department').forEach(function (btn) {
    btn.addEventListener('click', handleDeleteDepartment);
  });

  // Initialize academic year handlers
  (_document$getElementB5 = document.getElementById('addYearBtn')) === null || _document$getElementB5 === void 0 || _document$getElementB5.addEventListener('click', handleAddYear);
  (_document$getElementB6 = document.getElementById('updateYearBtn')) === null || _document$getElementB6 === void 0 || _document$getElementB6.addEventListener('click', handleUpdateYear);

  // Edit year buttons
  document.querySelectorAll('.edit-year').forEach(function (btn) {
    btn.addEventListener('click', handleEditYear);
  });

  // Delete year buttons
  document.querySelectorAll('.delete-year').forEach(function (btn) {
    btn.addEventListener('click', handleDeleteYear);
  });

  // Reset forms when modals are hidden
  ['addCourseModal', 'editCourseModal', 'addDepartmentModal', 'editDepartmentModal', 'addYearModal', 'editYearModal'].forEach(function (modalId) {
    var modalElement = document.getElementById(modalId);
    if (modalElement) {
      modalElement.addEventListener('hidden.bs.modal', function () {
        clearErrors();
      });
    }
  });
}

// ======================== COURSE HANDLERS ========================

function handleAddCourse() {
  var _document$querySelect;
  var form = document.getElementById('addCourseForm');
  var btn = document.getElementById('addCourseBtn');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  var formData = new FormData(form);
  var data = {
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
      'X-CSRF-TOKEN': ((_document$querySelect = document.querySelector('meta[name="csrf-token"]')) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.content) || ''
    },
    body: JSON.stringify(data)
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert('Course added successfully!');
      form.reset();
      closeModal('addCourseModal');
      reloadCoursesTable();
    } else {
      showError('addCourseError', data.message || 'Failed to add course');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    showError('addCourseError', 'An error occurred while adding the course');
  })["finally"](function () {
    btn.disabled = false;
    btn.innerHTML = 'Add Course';
  });
}
function handleEditCourse(e) {
  var courseId = e.currentTarget.dataset.courseId;
  fetch("/api/courses/".concat(courseId)).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      var course = data.course;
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
  })["catch"](function (error) {
    console.error('Error:', error);
    alert('An error occurred');
  });
}
function handleUpdateCourse() {
  var _document$querySelect2;
  var form = document.getElementById('editCourseForm');
  var courseId = document.getElementById('editCourseId').value;
  var btn = document.getElementById('updateCourseBtn');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  var formData = new FormData(form);
  var data = {
    course_name: formData.get('course_name'),
    course_code: formData.get('course_code'),
    duration: formData.get('duration'),
    total_credits: formData.get('total_credits'),
    department_id: formData.get('department_id') || null,
    status: formData.get('status')
  };
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Updating...';
  fetch("/api/courses/".concat(courseId), {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': ((_document$querySelect2 = document.querySelector('meta[name="csrf-token"]')) === null || _document$querySelect2 === void 0 ? void 0 : _document$querySelect2.content) || ''
    },
    body: JSON.stringify(data)
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert('Course updated successfully!');
      closeModal('editCourseModal');
      reloadCoursesTable();
    } else {
      showError('editCourseError', data.message || 'Failed to update course');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    showError('editCourseError', 'An error occurred while updating the course');
  })["finally"](function () {
    btn.disabled = false;
    btn.innerHTML = 'Update Course';
  });
}
function handleDeleteCourse(e) {
  var _document$querySelect3;
  var courseId = e.currentTarget.dataset.courseId;
  if (!confirm('Are you sure you want to delete this course?')) {
    return;
  }
  fetch("/api/courses/".concat(courseId), {
    method: 'DELETE',
    headers: {
      'X-CSRF-TOKEN': ((_document$querySelect3 = document.querySelector('meta[name="csrf-token"]')) === null || _document$querySelect3 === void 0 ? void 0 : _document$querySelect3.content) || ''
    }
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert('Course deleted successfully!');
      reloadCoursesTable();
    } else {
      alert(data.message || 'Failed to delete course');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    alert('An error occurred while deleting the course');
  });
}

// ======================== DEPARTMENT HANDLERS ========================

function handleAddDepartment() {
  var _document$querySelect4;
  var form = document.getElementById('addDepartmentForm');
  var btn = document.getElementById('addDepartmentBtn');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  var formData = new FormData(form);
  var data = {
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
      'X-CSRF-TOKEN': ((_document$querySelect4 = document.querySelector('meta[name="csrf-token"]')) === null || _document$querySelect4 === void 0 ? void 0 : _document$querySelect4.content) || ''
    },
    body: JSON.stringify(data)
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert('Department added successfully!');
      form.reset();
      closeModal('addDepartmentModal');
      reloadDepartmentsTable();
    } else {
      showError('addDepartmentError', data.message || 'Failed to add department');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    showError('addDepartmentError', 'An error occurred while adding the department');
  })["finally"](function () {
    btn.disabled = false;
    btn.innerHTML = 'Add Department';
  });
}
function handleEditDepartment(e) {
  var departmentId = e.currentTarget.dataset.departmentId;
  fetch("/api/departments/".concat(departmentId)).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      var department = data.department;
      document.getElementById('editDepartmentId').value = department.id;
      document.getElementById('editDepartmentName').value = department.department_name;
      document.getElementById('editDepartmentHead').value = department.department_head || '';
      document.getElementById('editFacultyCount').value = department.faculty_count || 0;
      document.getElementById('editDepartmentStatus').value = department.status;
    } else {
      alert('Failed to load department details');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    alert('An error occurred');
  });
}
function handleUpdateDepartment() {
  var _document$querySelect5;
  var form = document.getElementById('editDepartmentForm');
  var departmentId = document.getElementById('editDepartmentId').value;
  var btn = document.getElementById('updateDepartmentBtn');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  var formData = new FormData(form);
  var data = {
    department_name: formData.get('department_name'),
    department_head: formData.get('department_head') || null,
    faculty_count: formData.get('faculty_count') || 0,
    status: formData.get('status')
  };
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Updating...';
  fetch("/api/departments/".concat(departmentId), {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': ((_document$querySelect5 = document.querySelector('meta[name="csrf-token"]')) === null || _document$querySelect5 === void 0 ? void 0 : _document$querySelect5.content) || ''
    },
    body: JSON.stringify(data)
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert('Department updated successfully!');
      closeModal('editDepartmentModal');
      reloadDepartmentsTable();
    } else {
      showError('editDepartmentError', data.message || 'Failed to update department');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    showError('editDepartmentError', 'An error occurred while updating the department');
  })["finally"](function () {
    btn.disabled = false;
    btn.innerHTML = 'Update Department';
  });
}
function handleDeleteDepartment(e) {
  var _document$querySelect6;
  var departmentId = e.currentTarget.dataset.departmentId;
  if (!confirm('Are you sure you want to delete this department?')) {
    return;
  }
  fetch("/api/departments/".concat(departmentId), {
    method: 'DELETE',
    headers: {
      'X-CSRF-TOKEN': ((_document$querySelect6 = document.querySelector('meta[name="csrf-token"]')) === null || _document$querySelect6 === void 0 ? void 0 : _document$querySelect6.content) || ''
    }
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert('Department deleted successfully!');
      reloadDepartmentsTable();
    } else {
      alert(data.message || 'Failed to delete department');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    alert('An error occurred while deleting the department');
  });
}

// ======================== ACADEMIC YEAR HANDLERS ========================

function handleAddYear() {
  var _document$querySelect7;
  var form = document.getElementById('addYearForm');
  var btn = document.getElementById('addYearBtn');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  var formData = new FormData(form);
  var data = {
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
      'X-CSRF-TOKEN': ((_document$querySelect7 = document.querySelector('meta[name="csrf-token"]')) === null || _document$querySelect7 === void 0 ? void 0 : _document$querySelect7.content) || ''
    },
    body: JSON.stringify(data)
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert('Academic year added successfully!');
      form.reset();
      closeModal('addYearModal');
      reloadYearsTable();
    } else {
      showError('addYearError', data.message || 'Failed to add academic year');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    showError('addYearError', 'An error occurred while adding the academic year');
  })["finally"](function () {
    btn.disabled = false;
    btn.innerHTML = 'Add Academic Year';
  });
}
function handleEditYear(e) {
  var yearId = e.currentTarget.dataset.yearId;
  fetch("/api/academic-years/".concat(yearId)).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      var year = data.year;
      document.getElementById('editYearId').value = year.id;
      document.getElementById('editStartDate').value = formatDateForInput(year.start_date);
      document.getElementById('editEndDate').value = formatDateForInput(year.end_date);
      document.getElementById('editYearStatus').value = year.status;
    } else {
      alert('Failed to load academic year details');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    alert('An error occurred');
  });
}
function handleUpdateYear() {
  var _document$querySelect8;
  var form = document.getElementById('editYearForm');
  var yearId = document.getElementById('editYearId').value;
  var btn = document.getElementById('updateYearBtn');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  var formData = new FormData(form);
  var data = {
    start_date: formData.get('start_date'),
    end_date: formData.get('end_date'),
    status: formData.get('status')
  };
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Updating...';
  fetch("/api/academic-years/".concat(yearId), {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': ((_document$querySelect8 = document.querySelector('meta[name="csrf-token"]')) === null || _document$querySelect8 === void 0 ? void 0 : _document$querySelect8.content) || ''
    },
    body: JSON.stringify(data)
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert('Academic year updated successfully!');
      closeModal('editYearModal');
      reloadYearsTable();
    } else {
      showError('editYearError', data.message || 'Failed to update academic year');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    showError('editYearError', 'An error occurred while updating the academic year');
  })["finally"](function () {
    btn.disabled = false;
    btn.innerHTML = 'Update Academic Year';
  });
}
function handleDeleteYear(e) {
  var _document$querySelect9;
  var yearId = e.currentTarget.dataset.yearId;
  if (!confirm('Are you sure you want to delete this academic year?')) {
    return;
  }
  fetch("/api/academic-years/".concat(yearId), {
    method: 'DELETE',
    headers: {
      'X-CSRF-TOKEN': ((_document$querySelect9 = document.querySelector('meta[name="csrf-token"]')) === null || _document$querySelect9 === void 0 ? void 0 : _document$querySelect9.content) || ''
    }
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert('Academic year deleted successfully!');
      reloadYearsTable();
    } else {
      alert(data.message || 'Failed to delete academic year');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    alert('An error occurred while deleting the academic year');
  });
}

// ======================== UTILITY FUNCTIONS ========================

function closeModal(modalId) {
  var modal = bootstrap.Modal.getInstance(document.getElementById(modalId));
  if (modal) {
    modal.hide();
  }
}
function showError(elementId, message) {
  var element = document.getElementById(elementId);
  if (element) {
    element.textContent = message;
    element.classList.remove('d-none');
  }
}
function clearErrors() {
  document.querySelectorAll('[id$="Error"]').forEach(function (el) {
    el.classList.add('d-none');
    el.textContent = '';
  });
}
function showSuccessAlert(message) {
  // Create and show a temporary success alert
  var alertDiv = document.createElement('div');
  alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x';
  alertDiv.style.zIndex = '9999';
  alertDiv.style.marginTop = '20px';
  alertDiv.innerHTML = "\n        <i class=\"fas fa-check-circle\"></i> ".concat(message, "\n        <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n    ");
  document.body.insertBefore(alertDiv, document.body.firstChild);

  // Auto-dismiss after 5 seconds
  setTimeout(function () {
    alertDiv.remove();
  }, 5000);
}
function formatDateForInput(dateString) {
  // Convert various date formats to YYYY-MM-DD for input[type="date"]
  var date = new Date(dateString);
  var year = date.getFullYear();
  var month = String(date.getMonth() + 1).padStart(2, '0');
  var day = String(date.getDate()).padStart(2, '0');
  return "".concat(year, "-").concat(month, "-").concat(day);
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
/******/ })()
;