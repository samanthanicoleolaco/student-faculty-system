<!-- Departments Section -->
<div class="settings-section mb-5">
    <div class="d-flex justify-content-between align-items-center mb-3">
        <h5>Departments</h5>
        <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#addDepartmentModal">
            <i class="fas fa-plus"></i> Add Department
        </button>
    </div>
    <div class="table-responsive">
        <table class="table table-hover">
            <thead class="table-light">
                <tr>
                    <th>Department Name</th>
                    <th>Department Head</th>
                    <th>Faculty Count</th>
                    <th>Courses</th>
                    <th>Status</th>
                    <th style="width: 120px;">Actions</th>
                </tr>
            </thead>
            <tbody id="departmentsTableBody">
                @forelse($departments as $department)
                <tr data-department-id="{{ $department->id }}">
                    <td>{{ $department->department_name }}</td>
                    <td>{{ $department->department_head ?? 'N/A' }}</td>
                    <td>{{ $department->faculty_count ?? 0 }}</td>
                    <td><span class="badge bg-info">{{ $department->courses->count() }}</span></td>
                    <td>
                        <span class="badge {{ $department->status === 'Active' ? 'bg-success' : 'bg-secondary' }}">
                            {{ ucfirst($department->status ?? 'Active') }}
                        </span>
                    </td>
                    <td>
                        <button type="button" class="btn btn-sm btn-outline-primary edit-department" data-department-id="{{ $department->id }}" data-bs-toggle="modal" data-bs-target="#editDepartmentModal">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button type="button" class="btn btn-sm btn-outline-danger delete-department" data-department-id="{{ $department->id }}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
                @empty
                <tr>
                    <td colspan="6" class="text-center text-muted py-4">No departments found</td>
                </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
