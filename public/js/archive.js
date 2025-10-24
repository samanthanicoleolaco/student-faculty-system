/******/ (() => { // webpackBootstrap
/*!********************************************!*\
  !*** ./resources/js/components/archive.js ***!
  \********************************************/
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/**
 * Archive Management System
 * Handles display, filtering, searching, and restoration of archived records
 */

var allArchiveData = [];
var filteredData = [];
var currentRestoreId = null;
var currentRestoreType = null;
var currentPage = 1;
var recordsPerPage = 10;
document.addEventListener('DOMContentLoaded', function () {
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
  var searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keyup', function (e) {
      filterAndDisplay();
    });
  }

  // Type filter
  var typeFilter = document.getElementById('typeFilter');
  if (typeFilter) {
    typeFilter.addEventListener('change', function () {
      filterAndDisplay();
    });
  }

  // Status filter
  var statusFilter = document.getElementById('statusFilter');
  if (statusFilter) {
    statusFilter.addEventListener('change', function () {
      filterAndDisplay();
    });
  }

  // Clear filters button
  var clearFiltersBtn = document.getElementById('clearFiltersBtn');
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', function () {
      clearAllFilters();
    });
  }

  // Restore confirmation button
  var confirmRestoreBtn = document.getElementById('confirmRestoreBtn');
  if (confirmRestoreBtn) {
    confirmRestoreBtn.addEventListener('click', function () {
      confirmRestore();
    });
  }
}
function setupModals() {
  // Restore modal setup
  var restoreModal = document.getElementById('restoreModal');
  if (restoreModal) {
    restoreModal.addEventListener('hidden.bs.modal', function () {
      currentRestoreId = null;
      currentRestoreType = null;
    });
  }
}
function loadArchivedData() {
  // Show loading state
  showLoadingState();
  Promise.all([fetch('/api/archived/students').then(function (r) {
    return r.json();
  }), fetch('/api/archived/faculty').then(function (r) {
    return r.json();
  })]).then(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      studentsRes = _ref2[0],
      facultyRes = _ref2[1];
    var students = studentsRes && studentsRes.data ? studentsRes.data : [];
    var faculty = facultyRes && facultyRes.data ? facultyRes.data : [];

    // Format student data
    allArchiveData = [].concat(_toConsumableArray(students.map(function (student) {
      var courseName = student.course && student.course.course_name ? student.course.course_name : 'N/A';
      var deptName = student.course && student.course.department && student.course.department.department_name ? student.course.department.department_name : 'N/A';
      return {
        id: student.id,
        studentId: student.student_id,
        name: student.first_name + ' ' + student.last_name,
        email: student.email,
        type: 'student',
        details: "".concat(courseName, " - ").concat(getYearLabel(student.year || 0)),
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
    })), _toConsumableArray(faculty.map(function (fac) {
      var deptName = fac.department && fac.department.department_name ? fac.department.department_name : 'N/A';
      return {
        id: fac.id,
        facultyId: fac.faculty_id,
        name: fac.first_name + ' ' + fac.last_name,
        email: fac.email,
        type: 'faculty',
        details: "".concat(fac.position || 'Instructor', " - ").concat(deptName),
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
    })));

    // Sort by archived date (newest first)
    allArchiveData.sort(function (a, b) {
      return new Date(b.archivedDate) - new Date(a.archivedDate);
    });

    // Display data
    filterAndDisplay();
    updateStatistics();
    hideLoadingState();
  })["catch"](function (error) {
    console.error('Error loading archived data:', error);
    hideLoadingState();
    showEmptyState();
  });
}
function filterAndDisplay() {
  var searchInput = document.getElementById('searchInput');
  var typeFilter = document.getElementById('typeFilter');
  var statusFilter = document.getElementById('statusFilter');
  var searchTerm = searchInput ? searchInput.value.toLowerCase() || '' : '';
  var typeValue = typeFilter ? typeFilter.value || '' : '';
  var statusValue = statusFilter ? statusFilter.value || '' : '';

  // Apply filters
  filteredData = allArchiveData.filter(function (record) {
    var matchesSearch = !searchTerm || record.id.toLowerCase().includes(searchTerm) || record.name.toLowerCase().includes(searchTerm) || record.email.toLowerCase().includes(searchTerm);
    var matchesType = !typeValue || record.type === typeValue;
    var matchesStatus = !statusValue || record.status === statusValue;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Reset to first page
  currentPage = 1;

  // Display filtered data
  displayTable();
  updateRecordsCount();
}
function displayTable() {
  var tbody = document.getElementById('archiveTableBody');
  if (!tbody) return;

  // Calculate pagination
  var startIndex = (currentPage - 1) * recordsPerPage;
  var endIndex = startIndex + recordsPerPage;
  var pageData = filteredData.slice(startIndex, endIndex);

  // Clear table
  tbody.innerHTML = '';
  if (pageData.length === 0) {
    tbody.innerHTML = "\n            <tr>\n                <td colspan=\"8\" class=\"text-center text-muted py-5\">\n                    <i class=\"fas fa-inbox\" style=\"font-size: 2rem; opacity: 0.5;\"></i>\n                    <p class=\"mt-2\">No archived records found</p>\n                </td>\n            </tr>\n        ";
    return;
  }

  // Populate table rows
  pageData.forEach(function (record) {
    var statusClass = "badge-".concat(record.status.toLowerCase().replace(/\s/g, '-'));
    var typeClass = "badge-".concat(record.type);
    var row = document.createElement('tr');
    row.innerHTML = "\n            <td><strong>".concat(record.id, "</strong></td>\n            <td>").concat(record.name, "</td>\n            <td><small>").concat(record.email, "</small></td>\n            <td><span class=\"badge ").concat(typeClass, "\">").concat(capitalizeFirst(record.type), "</span></td>\n            <td><small>").concat(record.details, "</small></td>\n            <td><span class=\"badge ").concat(statusClass, "\">").concat(record.status, "</span></td>\n            <td><small>").concat(record.archivedDate, "</small></td>\n            <td>\n                <button type=\"button\" class=\"btn btn-sm btn-info\" onclick=\"viewDetails('").concat(record.id, "', '").concat(record.type, "')\" data-bs-toggle=\"modal\" data-bs-target=\"#recordDetailsModal\" title=\"View Details\">\n                    <i class=\"fas fa-eye\"></i>\n                </button>\n                <button type=\"button\" class=\"btn btn-sm btn-warning\" onclick=\"prepareRestore('").concat(record.id, "', '").concat(record.type, "', '").concat(record.name, "')\" data-bs-toggle=\"modal\" data-bs-target=\"#restoreModal\" title=\"Restore\">\n                    <i class=\"fas fa-undo\"></i>\n                </button>\n            </td>\n        ");
    tbody.appendChild(row);
  });

  // Display pagination
  displayPagination();
}
function displayPagination() {
  var container = document.getElementById('paginationContainer');
  if (!container) return;
  var totalPages = Math.ceil(filteredData.length / recordsPerPage);
  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }
  var html = '<nav><ul class="pagination">';

  // Previous button
  if (currentPage > 1) {
    html += "<li class=\"page-item\"><a class=\"page-link\" href=\"#\" onclick=\"goToPage(".concat(currentPage - 1, "); return false;\">\u2190 Previous</a></li>");
  } else {
    html += "<li class=\"page-item disabled\"><span class=\"page-link\">\u2190 Previous</span></li>";
  }

  // Page numbers
  for (var i = 1; i <= totalPages; i++) {
    if (i === currentPage) {
      html += "<li class=\"page-item active\"><span class=\"page-link\">".concat(i, "</span></li>");
    } else if (i === 1 || i === totalPages || i >= currentPage - 1 && i <= currentPage + 1) {
      html += "<li class=\"page-item\"><a class=\"page-link\" href=\"#\" onclick=\"goToPage(".concat(i, "); return false;\">").concat(i, "</a></li>");
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      html += "<li class=\"page-item disabled\"><span class=\"page-link\">...</span></li>";
    }
  }

  // Next button
  if (currentPage < totalPages) {
    html += "<li class=\"page-item\"><a class=\"page-link\" href=\"#\" onclick=\"goToPage(".concat(currentPage + 1, "); return false;\">Next \u2192</a></li>");
  } else {
    html += "<li class=\"page-item disabled\"><span class=\"page-link\">Next \u2192</span></li>";
  }
  html += '</ul></nav>';
  container.innerHTML = html;
}
function goToPage(page) {
  var totalPages = Math.ceil(filteredData.length / recordsPerPage);
  if (page >= 1 && page <= totalPages) {
    currentPage = page;
    displayTable();
    // Scroll to table
    var table = document.querySelector('.archive-table');
    if (table) {
      table.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
}
function updateStatistics() {
  var total = allArchiveData.length;
  var students = allArchiveData.filter(function (r) {
    return r.type === 'student';
  }).length;
  var faculty = allArchiveData.filter(function (r) {
    return r.type === 'faculty';
  }).length;

  // Calculate this month
  var now = new Date();
  var thisMonth = allArchiveData.filter(function (record) {
    var recordDate = new Date(record.archivedDate);
    return recordDate.getMonth() === now.getMonth() && recordDate.getFullYear() === now.getFullYear();
  }).length;
  document.getElementById('totalArchived').textContent = total;
  document.getElementById('archivedStudents').textContent = students;
  document.getElementById('archivedFaculty').textContent = faculty;
  document.getElementById('thisMonth').textContent = thisMonth;
}
function updateRecordsCount() {
  var count = filteredData.length;
  var badge = document.querySelector('.badge.bg-light');
  if (badge) {
    badge.textContent = count;
  }
}
function viewDetails(recordId, recordType) {
  var record = allArchiveData.find(function (r) {
    return r.id == recordId;
  });
  if (!record) return;
  var details = record.fullDetails;
  var detailsHtml = "\n        <div class=\"row\">\n            <div class=\"col-md-6 mb-3\">\n                <strong>ID:</strong><br>\n                <code>".concat(details.id, "</code>\n            </div>\n            <div class=\"col-md-6 mb-3\">\n                <strong>Type:</strong><br>\n                <span class=\"badge badge-").concat(recordType, "\">").concat(capitalizeFirst(recordType), "</span>\n            </div>\n        </div>\n        <div class=\"mb-3\">\n            <strong>Name:</strong><br>\n            ").concat(details.name, "\n        </div>\n        <div class=\"mb-3\">\n            <strong>Email:</strong><br>\n            <a href=\"mailto:").concat(details.email, "\">").concat(details.email, "</a>\n        </div>\n    ");
  if (recordType === 'student') {
    detailsHtml += "\n            <div class=\"row\">\n                <div class=\"col-md-6 mb-3\">\n                    <strong>Course:</strong><br>\n                    ".concat(details.course, "\n                </div>\n                <div class=\"col-md-6 mb-3\">\n                    <strong>Year:</strong><br>\n                    ").concat(details.year, "\n                </div>\n            </div>\n            <div class=\"mb-3\">\n                <strong>Department:</strong><br>\n                ").concat(details.department, "\n            </div>\n            <div class=\"mb-3\">\n                <strong>Enrollment Date:</strong><br>\n                ").concat(details.enrollmentDate, "\n            </div>\n        ");
  } else {
    detailsHtml += "\n            <div class=\"row\">\n                <div class=\"col-md-6 mb-3\">\n                    <strong>Position:</strong><br>\n                    ".concat(details.position, "\n                </div>\n                <div class=\"col-md-6 mb-3\">\n                    <strong>Department:</strong><br>\n                    ").concat(details.department, "\n                </div>\n            </div>\n            <div class=\"mb-3\">\n                <strong>Hire Date:</strong><br>\n                ").concat(details.hireDate, "\n            </div>\n        ");
  }
  detailsHtml += "\n        <hr>\n        <div class=\"row\">\n            <div class=\"col-md-6 mb-3\">\n                <strong>Archived Date:</strong><br>\n                ".concat(details.archivedDate, "\n            </div>\n            <div class=\"col-md-6 mb-3\">\n                <strong>Reason:</strong><br>\n                <span class=\"badge bg-warning text-dark\">").concat(details.reason, "</span>\n            </div>\n        </div>\n    ");
  document.getElementById('recordDetailsContent').innerHTML = detailsHtml;
}
function prepareRestore(recordId, recordType, recordName) {
  currentRestoreId = recordId;
  currentRestoreType = recordType;
  var infoText = "<strong>".concat(capitalizeFirst(recordType), ":</strong> ").concat(recordName);
  document.getElementById('restoreRecordInfo').innerHTML = infoText;
}
function confirmRestore() {
  if (!currentRestoreId || !currentRestoreType) return;
  var btn = document.getElementById('confirmRestoreBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Restoring...';
  var endpoint = currentRestoreType === 'student' ? "/api/students/".concat(currentRestoreId, "/restore") : "/api/faculty/".concat(currentRestoreId, "/restore");
  fetch(endpoint, {
    method: 'POST',
    headers: {
      'X-CSRF-TOKEN': window.csrfToken,
      'Content-Type': 'application/json'
    }
  }).then(function (response) {
    return response.json();
  }).then(function (data) {
    if (data.success) {
      showSuccessAlert("".concat(capitalizeFirst(currentRestoreType), " restored successfully!"));
      closeModal('restoreModal');
      loadArchivedData();
    } else {
      alert(data.message || 'Failed to restore record');
    }
  })["catch"](function (error) {
    console.error('Error:', error);
    alert('An error occurred while restoring the record');
  })["finally"](function () {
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
  var tbody = document.getElementById('archiveTableBody');
  if (tbody) {
    tbody.innerHTML = "\n            <tr>\n                <td colspan=\"8\" class=\"text-center py-5\">\n                    <div class=\"spinner-border text-primary\" role=\"status\">\n                        <span class=\"visually-hidden\">Loading...</span>\n                    </div>\n                    <p class=\"mt-2 text-muted\">Loading archived records...</p>\n                </td>\n            </tr>\n        ";
  }
}
function hideLoadingState() {
  // Handled by displayTable
}
function showEmptyState() {
  var tbody = document.getElementById('archiveTableBody');
  if (tbody) {
    tbody.innerHTML = "\n            <tr>\n                <td colspan=\"8\" class=\"text-center text-muted py-5\">\n                    <i class=\"fas fa-inbox\" style=\"font-size: 2rem; opacity: 0.5;\"></i>\n                    <p class=\"mt-2\">No archived records available</p>\n                </td>\n            </tr>\n        ";
  }
}
function closeModal(modalId) {
  var modal = bootstrap.Modal.getInstance(document.getElementById(modalId));
  if (modal) {
    modal.hide();
  }
}
function showSuccessAlert(message) {
  var alertDiv = document.createElement('div');
  alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x';
  alertDiv.style.zIndex = '9999';
  alertDiv.style.marginTop = '20px';
  alertDiv.innerHTML = "\n        <i class=\"fas fa-check-circle\"></i> ".concat(message, "\n        <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n    ");
  document.body.insertBefore(alertDiv, document.body.firstChild);
  setTimeout(function () {
    alertDiv.remove();
  }, 5000);
}

// ======================== UTILITY FUNCTIONS ========================

function formatDate(dateString) {
  if (!dateString) return 'N/A';
  try {
    var date = new Date(dateString);
    var options = {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    };
    return date.toLocaleDateString('en-US', options);
  } catch (e) {
    return 'N/A';
  }
}
function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
function getYearLabel(year) {
  var labels = ['', '1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'];
  return labels[year] || 'N/A';
}

// Export for use in other modules
window.archiveManager = {
  loadArchivedData: loadArchivedData,
  filterAndDisplay: filterAndDisplay,
  prepareRestore: prepareRestore,
  confirmRestore: confirmRestore,
  clearAllFilters: clearAllFilters,
  viewDetails: viewDetails
};
/******/ })()
;