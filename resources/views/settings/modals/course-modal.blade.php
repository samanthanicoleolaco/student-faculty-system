<!-- Add Course Modal -->
<div class="modal fade" id="addCourseModal" tabindex="-1" aria-labelledby="addCourseModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header bg-primary text-white">
                <h5 class="modal-title" id="addCourseModalLabel">Add New Course</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <form id="addCourseForm">
                    @csrf
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="courseName" class="form-label">Course Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" id="courseName" name="course_name" required>
                            <small class="text-danger" id="courseNameError"></small>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="courseCode" class="form-label">Course Code <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" id="courseCode" name="course_code" required>
                            <small class="text-danger" id="courseCodeError"></small>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="duration" class="form-label">Duration (months) <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" id="duration" name="duration" required>
                            <small class="text-danger" id="durationError"></small>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="totalCredits" class="form-label">Total Credits <span class="text-danger">*</span></label>
                            <input type="number" class="form-control" id="totalCredits" name="total_credits" min="1" required>
                            <small class="text-danger" id="totalCreditsError"></small>
                        </div>
                    </div>
                    <div class="mb-3">
                        <label for="departmentId" class="form-label">Department</label>
                        <select class="form-select" id="departmentId" name="department_id">
                            <option value="">-- Select Department --</option>
                            @foreach($departments as $dept)
                            <option value="{{ $dept->id }}">{{ $dept->department_name }}</option>
                            @endforeach
                        </select>
                    </div>
                </form>
                <div id="addCourseError" class="alert alert-danger d-none" role="alert"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="button" class="btn btn-primary" id="addCourseBtn">Add Course</button>
            </div>
        </div>
    </div>
</div>

<!-- Edit Course Modal -->
<div class="modal fade" id="editCourseModal" tabindex="-1" aria-labelledby="editCourseModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header bg-info text-white">
                <h5 class="modal-title" id="editCourseModalLabel">Edit Course</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <form id="editCourseForm">
                    @csrf
                    @method('PUT')
                    <input type="hidden" id="editCourseId" name="id">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="editCourseName" class="form-label">Course Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" id="editCourseName" name="course_name" required>
                            <small class="text-danger" id="editCourseNameError"></small>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="editCourseCode" class="form-label">Course Code <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" id="editCourseCode" name="course_code" required>
                            <small class="text-danger" id="editCourseCodeError"></small>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="editDuration" class="form-label">Duration (months) <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" id="editDuration" name="duration" required>
                            <small class="text-danger" id="editDurationError"></small>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="editTotalCredits" class="form-label">Total Credits <span class="text-danger">*</span></label>
                            <input type="number" class="form-control" id="editTotalCredits" name="total_credits" min="1" required>
                            <small class="text-danger" id="editTotalCreditsError"></small>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="editDepartmentId" class="form-label">Department</label>
                            <select class="form-select" id="editDepartmentId" name="department_id">
                                <option value="">-- Select Department --</option>
                                @foreach($departments as $dept)
                                <option value="{{ $dept->id }}">{{ $dept->department_name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="editCourseStatus" class="form-label">Status</label>
                            <select class="form-select" id="editCourseStatus" name="status">
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Archived">Archived</option>
                            </select>
                        </div>
                    </div>
                </form>
                <div id="editCourseError" class="alert alert-danger d-none" role="alert"></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="button" class="btn btn-info" id="updateCourseBtn">Update Course</button>
            </div>
        </div>
    </div>
</div>
