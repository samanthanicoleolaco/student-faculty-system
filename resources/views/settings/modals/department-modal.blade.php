<!-- Add Department Modal -->
<div class="modal fade" id="addDepartmentModal" tabindex="-1" aria-labelledby="addDepartmentModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header bg-success text-white">
                <h5 class="modal-title" id="addDepartmentModalLabel">Add New Department</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <form id="addDepartmentForm">
                    @csrf
                    <div class="mb-3">
                        <label for="departmentName" class="form-label">Department Name <span class="text-danger">*</span></label>
                        <input type="text" class="form-control" id="departmentName" name="department_name" required>
                        <small class="text-danger" id="departmentNameError"></small>
                    </div>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="departmentHead" class="form-label">Department Head</label>
                            <input type="text" class="form-control" id="departmentHead" name="department_head">
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="facultyCount" class="form-label">Faculty Count</label>
                            <input type="number" class="form-control" id="facultyCount" name="faculty_count" min="0">
                        </div>
                    </div>
                </form>
                <div id="addDepartmentError" class="alert alert-danger d-none" role="alert"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="button" class="btn btn-success" id="addDepartmentBtn">Add Department</button>
            </div>
        </div>
    </div>
</div>

<!-- Edit Department Modal -->
<div class="modal fade" id="editDepartmentModal" tabindex="-1" aria-labelledby="editDepartmentModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header bg-success text-white">
                <h5 class="modal-title" id="editDepartmentModalLabel">Edit Department</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <form id="editDepartmentForm">
                    @csrf
                    @method('PUT')
                    <input type="hidden" id="editDepartmentId" name="id">
                    <div class="mb-3">
                        <label for="editDepartmentName" class="form-label">Department Name <span class="text-danger">*</span></label>
                        <input type="text" class="form-control" id="editDepartmentName" name="department_name" required>
                        <small class="text-danger" id="editDepartmentNameError"></small>
                    </div>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="editDepartmentHead" class="form-label">Department Head</label>
                            <input type="text" class="form-control" id="editDepartmentHead" name="department_head">
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="editFacultyCount" class="form-label">Faculty Count</label>
                            <input type="number" class="form-control" id="editFacultyCount" name="faculty_count" min="0">
                        </div>
                    </div>
                    <div class="mb-3">
                        <label for="editDepartmentStatus" class="form-label">Status</label>
                        <select class="form-select" id="editDepartmentStatus" name="status">
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Archived">Archived</option>
                        </select>
                    </div>
                </form>
                <div id="editDepartmentError" class="alert alert-danger d-none" role="alert"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="button" class="btn btn-success" id="updateDepartmentBtn">Update Department</button>
            </div>
        </div>
    </div>
</div>
