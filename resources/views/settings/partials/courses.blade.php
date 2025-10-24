<!-- Courses Section -->
<div class="settings-section mb-5">
    <div class="d-flex justify-content-between align-items-center mb-3">
        <h5>Courses</h5>
        <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#addCourseModal">
            <i class="fas fa-plus"></i> Add Course
        </button>
    </div>
    <div class="table-responsive">
        <table class="table table-hover">
            <thead class="table-light">
                <tr>
                    <th>Course Name</th>
                    <th>Course Code</th>
                    <th>Department</th>
                    <th>Duration</th>
                    <th>Credits</th>
                    <th>Status</th>
                    <th style="width: 120px;">Actions</th>
                </tr>
            </thead>
            <tbody id="coursesTableBody">
                @forelse($courses as $course)
                <tr data-course-id="{{ $course->id }}">
                    <td>{{ $course->course_name }}</td>
                    <td><code>{{ $course->course_code }}</code></td>
                    <td>{{ $course->department->department_name ?? 'N/A' }}</td>
                    <td>{{ $course->duration }} months</td>
                    <td>{{ $course->total_credits }}</td>
                    <td>
                        <span class="badge {{ $course->status === 'Active' ? 'bg-success' : 'bg-secondary' }}">
                            {{ ucfirst($course->status) }}
                        </span>
                    </td>
                    <td>
                        <button type="button" class="btn btn-sm btn-outline-primary edit-course" data-course-id="{{ $course->id }}" data-bs-toggle="modal" data-bs-target="#editCourseModal">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button type="button" class="btn btn-sm btn-outline-danger delete-course" data-course-id="{{ $course->id }}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
                @empty
                <tr>
                    <td colspan="7" class="text-center text-muted py-4">No courses found</td>
                </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
