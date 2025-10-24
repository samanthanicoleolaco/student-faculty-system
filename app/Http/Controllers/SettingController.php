<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Department;
use App\Models\AcademicYear;
use App\Models\Course;

class SettingController extends Controller
{
    /**
     * Display the system settings page.
     */
    public function index()
    {
        $departments = Department::with('courses')->orderBy('department_name')->get();
        $courses = Course::with('department')->orderBy('course_name')->get();
        $academicYears = AcademicYear::orderBy('start_date', 'desc')->get();
        
        return view('setting', compact('departments', 'courses', 'academicYears'));
    }

    // --- DEPARTMENTS ---
    public function updateDepartment(Request $request, $id)
    {
        $department = Department::findOrFail($id);

        $request->validate([
            'department_name' => 'required|string|max:255',
        ]);

        $department->update([
            'department_name' => $request->department_name,
        ]);

        return redirect()->route('settings.index', ['tab' => 'departments'])
                         ->with('success', 'Department updated successfully.');
    }

    public function destroyDepartment($id)
    {
        Department::findOrFail($id)->delete();

        return redirect()->route('settings.index', ['tab' => 'departments'])
                         ->with('success', 'Department deleted successfully.');
    }

    // --- ACADEMIC YEARS ---
    public function storeYear(Request $request)
    {
        $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'status' => 'nullable|string|max:50',
        ]);

        AcademicYear::create([
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'status' => $request->status ?? 'Active',
        ]);

        return redirect()->route('settings.index', ['tab' => 'years'])
                         ->with('success', 'Academic year added successfully.');
    }

    public function updateYear(Request $request, $id)
    {
        $year = AcademicYear::findOrFail($id);

        $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'status' => 'nullable|string|max:50',
        ]);

        $year->update([
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'status' => $request->status ?? 'Active',
        ]);

        return redirect()->route('settings.index', ['tab' => 'years'])
                         ->with('success', 'Academic year updated successfully.');
    }

    public function destroyYear($id)
    {
        AcademicYear::findOrFail($id)->delete();

        return redirect()->route('settings.index', ['tab' => 'years'])
                         ->with('success', 'Academic year deleted successfully.');
    }

    // --- COURSES ---
    public function storeCourse(Request $request)
    {
        $request->validate([
            'course_name' => 'required|string|max:255',
            'course_code' => 'required|string|max:255|unique:courses,course_code',
            'duration' => 'required|string|max:255',
            'total_credits' => 'required|integer|min:1',
            'department_id' => 'nullable|exists:departments,id',
        ]);

        Course::create([
            'course_name' => $request->course_name,
            'course_code' => $request->course_code,
            'duration' => $request->duration,
            'total_credits' => $request->total_credits,
            'department_id' => $request->department_id,
            'status' => 'Active',
        ]);

        return redirect()->route('settings.index', ['tab' => 'courses'])
                         ->with('success', 'Course added successfully.');
    }

    public function updateCourse(Request $request, $id)
    {
        $course = Course::findOrFail($id);

        $request->validate([
            'course_name' => 'required|string|max:255',
            'course_code' => 'required|string|max:255|unique:courses,course_code,' . $id,
            'duration' => 'required|string|max:255',
            'total_credits' => 'required|integer|min:1',
            'department_id' => 'nullable|exists:departments,id',
            'status' => 'nullable|string|max:50',
        ]);

        $course->update([
            'course_name' => $request->course_name,
            'course_code' => $request->course_code,
            'duration' => $request->duration,
            'total_credits' => $request->total_credits,
            'department_id' => $request->department_id,
            'status' => $request->status ?? 'Active',
        ]);

        return redirect()->route('settings.index', ['tab' => 'courses'])
                         ->with('success', 'Course updated successfully.');
    }

    public function destroyCourse($id)
    {
        Course::findOrFail($id)->delete();

        return redirect()->route('settings.index', ['tab' => 'courses'])
                         ->with('success', 'Course deleted successfully.');
    }

    // --- API METHODS FOR AJAX CALLS ---

    /**
     * Store a new course via API (returns JSON)
     */
    public function storeCourseAPI(Request $request)
    {
        $request->validate([
            'course_name' => 'required|string|max:255',
            'course_code' => 'required|string|max:255|unique:courses,course_code',
            'duration' => 'required|string|max:255',
            'total_credits' => 'required|integer|min:1',
            'department_id' => 'nullable|exists:departments,id',
        ]);

        $course = Course::create([
            'course_name' => $request->course_name,
            'course_code' => $request->course_code,
            'duration' => $request->duration,
            'total_credits' => $request->total_credits,
            'department_id' => $request->department_id,
            'status' => 'Active',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Course added successfully.',
            'course' => $course->load('department')
        ], 201);
    }

    /**
     * Update a course via API (returns JSON)
     */
    public function updateCourseAPI(Request $request, $id)
    {
        $course = Course::findOrFail($id);

        $request->validate([
            'course_name' => 'required|string|max:255',
            'course_code' => 'required|string|max:255|unique:courses,course_code,' . $id,
            'duration' => 'required|string|max:255',
            'total_credits' => 'required|integer|min:1',
            'department_id' => 'nullable|exists:departments,id',
            'status' => 'nullable|string|max:50',
        ]);

        $course->update([
            'course_name' => $request->course_name,
            'course_code' => $request->course_code,
            'duration' => $request->duration,
            'total_credits' => $request->total_credits,
            'department_id' => $request->department_id,
            'status' => $request->status ?? 'Active',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Course updated successfully.',
            'course' => $course->load('department')
        ]);
    }

    /**
     * Delete a course via API (returns JSON)
     */
    public function destroyCourseAPI($id)
    {
        $course = Course::findOrFail($id);
        $course->delete();

        return response()->json([
            'success' => true,
            'message' => 'Course deleted successfully.'
        ]);
    }

    /**
     * Get a single course via API (for edit modal)
     */
    public function getCourseAPI($id)
    {
        $course = Course::findOrFail($id);
        return response()->json([
            'success' => true,
            'course' => $course->load('department')
        ]);
    }

    /**
     * Store a new department via API (returns JSON)
     */
    public function storeDepartmentAPI(Request $request)
    {
        $request->validate([
            'department_name' => 'required|string|max:255',
            'department_head' => 'nullable|string|max:255',
            'faculty_count' => 'nullable|integer|min:0',
            'status' => 'nullable|string|max:50',
        ]);

        $department = Department::create([
            'department_name' => $request->department_name,
            'department_head' => $request->department_head,
            'faculty_count' => $request->faculty_count ?? 0,
            'status' => $request->status ?? 'Active',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Department added successfully.',
            'department' => $department->load('courses')
        ], 201);
    }

    /**
     * Update a department via API (returns JSON)
     */
    public function updateDepartmentAPI(Request $request, $id)
    {
        $department = Department::findOrFail($id);

        $request->validate([
            'department_name' => 'required|string|max:255',
            'department_head' => 'nullable|string|max:255',
            'faculty_count' => 'nullable|integer|min:0',
            'status' => 'nullable|string|max:50',
        ]);

        $department->update([
            'department_name' => $request->department_name,
            'department_head' => $request->department_head,
            'faculty_count' => $request->faculty_count ?? 0,
            'status' => $request->status ?? 'Active',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Department updated successfully.',
            'department' => $department->load('courses')
        ]);
    }

    /**
     * Delete a department via API (returns JSON)
     */
    public function destroyDepartmentAPI($id)
    {
        $department = Department::findOrFail($id);
        $department->delete();

        return response()->json([
            'success' => true,
            'message' => 'Department deleted successfully.'
        ]);
    }

    /**
     * Get a single department via API (for edit modal)
     */
    public function getDepartmentAPI($id)
    {
        $department = Department::findOrFail($id);
        return response()->json([
            'success' => true,
            'department' => $department->load('courses')
        ]);
    }

    /**
     * Store a new academic year via API (returns JSON)
     */
    public function storeYearAPI(Request $request)
    {
        $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'status' => 'nullable|string|max:50',
        ]);

        $year = AcademicYear::create([
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'status' => $request->status ?? 'Planned',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Academic year added successfully.',
            'year' => $year
        ], 201);
    }

    /**
     * Update an academic year via API (returns JSON)
     */
    public function updateYearAPI(Request $request, $id)
    {
        $year = AcademicYear::findOrFail($id);

        $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'status' => 'nullable|string|max:50',
        ]);

        $year->update([
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'status' => $request->status ?? 'Planned',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Academic year updated successfully.',
            'year' => $year
        ]);
    }

    /**
     * Delete an academic year via API (returns JSON)
     */
    public function destroyYearAPI($id)
    {
        $year = AcademicYear::findOrFail($id);
        $year->delete();

        return response()->json([
            'success' => true,
            'message' => 'Academic year deleted successfully.'
        ]);
    }

    /**
     * Get a single academic year via API (for edit modal)
     */
    public function getYearAPI($id)
    {
        $year = AcademicYear::findOrFail($id);
        return response()->json([
            'success' => true,
            'year' => $year
        ]);
    }
}
