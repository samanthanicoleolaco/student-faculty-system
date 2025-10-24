<?php

namespace App\Http\Controllers;

use App\Models\Faculty;
use Illuminate\Http\Request;
use App\Http\Requests\StoreFacultyRequest;
use App\Http\Requests\UpdateFacultyRequest;

class FacultyController extends Controller
{
    /**
     * Display the faculty page
     */
    public function index()
    {
        return view('faculty');
    }

    /**
     * Get all faculty members (API)
     */
    public function getFaculty(Request $request)
    {
        $query = Faculty::query();

        // Search functionality
        if ($request->has('search') && $request->search != '') {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('faculty_id', 'like', "%{$search}%")
                  ->orWhere('department', 'like', "%{$search}%")
                  ->orWhere('designation', 'like', "%{$search}%");
            });
        }

        // Filter by status
        if ($request->has('status') && $request->status != 'all') {
            $query->where('status', $request->status);
        }

        // Filter by department
        if ($request->has('department') && $request->department != 'all') {
            $query->where('department', $request->department);
        }

        // Sorting
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // Pagination
        $perPage = $request->get('per_page', 10);
        $faculty = $query->paginate($perPage);

        return response()->json($faculty);
    }

    /**
     * Store a new faculty member
     */
    public function store(StoreFacultyRequest $request)
    {
        $data = $request->validated();
        
        // Set default status if not provided
        if (!isset($data['status'])) {
            $data['status'] = 'active';
        }

        // Handle profile photo upload
        if ($request->hasFile('profile_photo')) {
            $data['profile_photo_path'] = $request->file('profile_photo')
                ->store('faculty-photos', 'public');
        }

        $faculty = Faculty::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Faculty member added successfully',
            'data' => $faculty
        ], 201);
    }

    /**
     * Update an existing faculty member
     */
    public function update(UpdateFacultyRequest $request, $id)
    {
        $faculty = Faculty::findOrFail($id);
        
        $data = $request->validated();
        
        // Handle profile photo upload
        if ($request->hasFile('profile_photo')) {
            // Delete old photo if exists
            if ($faculty->profile_photo_path && \Storage::disk('public')->exists($faculty->profile_photo_path)) {
                \Storage::disk('public')->delete($faculty->profile_photo_path);
            }
            $data['profile_photo_path'] = $request->file('profile_photo')
                ->store('faculty-photos', 'public');
        }
        
        $faculty->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Faculty member updated successfully',
            'data' => $faculty
        ]);
    }

    /**
     * Delete a faculty member
     */
    public function destroy($id)
    {
        $faculty = Faculty::findOrFail($id);
        $faculty->delete();

        return response()->json([
            'success' => true,
            'message' => 'Faculty member deleted successfully'
        ]);
    }

    /**
     * Get faculty statistics
     */
    public function getStats()
    {
        $stats = [
            'total' => Faculty::count(),
            'active' => Faculty::where('status', 'active')->count(),
            'inactive' => Faculty::where('status', 'inactive')->count(),
            'departments' => Faculty::select('department')
                ->distinct()
                ->count(),
            'by_department' => Faculty::select('department')
                ->selectRaw('count(*) as count')
                ->groupBy('department')
                ->get()
        ];

        return response()->json($stats);
    }

    /**
     * Get archived faculty members
     */
    public function getArchivedFaculty()
    {
        $faculty = Faculty::where('status', 'archived')
            ->orderBy('last_name')
            ->orderBy('first_name')
            ->get();

        return response()->json([
            'data' => $faculty,
        ]);
    }
}
