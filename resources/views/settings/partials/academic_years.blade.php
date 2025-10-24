<!-- Academic Years Section -->
<div class="settings-section">
    <div class="d-flex justify-content-between align-items-center mb-3">
        <h5>Academic Years</h5>
        <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#addYearModal">
            <i class="fas fa-plus"></i> Add Academic Year
        </button>
    </div>
    <div class="table-responsive">
        <table class="table table-hover">
            <thead class="table-light">
                <tr>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Status</th>
                    <th style="width: 120px;">Actions</th>
                </tr>
            </thead>
            <tbody id="yearsTableBody">
                @forelse($academicYears as $year)
                <tr data-year-id="{{ $year->id }}">
                    <td>{{ \Carbon\Carbon::parse($year->start_date)->format('F Y') }}</td>
                    <td>{{ \Carbon\Carbon::parse($year->end_date)->format('F Y') }}</td>
                    <td>
                        <span class="badge 
                            @if($year->status === 'Current') bg-success
                            @elseif($year->status === 'Completed') bg-secondary
                            @else bg-warning @endif">
                            {{ $year->status ?? 'Planned' }}
                        </span>
                    </td>
                    <td>
                        <button type="button" class="btn btn-sm btn-outline-primary edit-year" data-year-id="{{ $year->id }}" data-bs-toggle="modal" data-bs-target="#editYearModal">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button type="button" class="btn btn-sm btn-outline-danger delete-year" data-year-id="{{ $year->id }}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
                @empty
                <tr>
                    <td colspan="4" class="text-center text-muted py-4">No academic years found</td>
                </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
