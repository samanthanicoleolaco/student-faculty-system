<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Department;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class StudentController extends Controller
{
    public function index()
    {
        $students = Student::with(['course', 'department'])->get();
        $courses = Course::orderBy('course_name')->get();
        $departments = Department::orderBy('department_name')->get();
        
        return view('student', compact('students', 'courses', 'departments'));
    }

    public function stats()
    {
        return response()->json([
            'total' => Student::count(),
            'active' => Student::where('status', 'active')->count(),
            'courses' => Course::count(),
            'departments' => Department::count(),
        ]);
    }

    public function options()
    {
        return response()->json([
            'courses' => Course::orderBy('course_name')->get(['id', 'course_name as name', 'department_id']),
            'departments' => Department::orderBy('department_name')->get(['id', 'department_name as name']),
        ]);
    }

    public function list(Request $request)
    {
        $query = Student::with(['course:id,course_name as name', 'department:id,department_name as name']);

        if ($search = trim($request->input('search', ''))) {
            $query->where(function ($builder) use ($search) {
                $builder
                    ->where('student_id', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhereRaw("CONCAT(first_name, ' ', COALESCE(middle_name, ''), ' ', last_name) LIKE ?", ["%{$search}%"]);
            });
        }

        if (($courseId = $request->input('course_id')) && $courseId !== 'all') {
            $query->where('course_id', $courseId);
        }

        if (($departmentId = $request->input('department_id')) && $departmentId !== 'all') {
            $query->where('department_id', $departmentId);
        }

        $students = $query
            ->orderBy('last_name')
            ->orderBy('first_name')
            ->get();

        return response()->json([
            'data' => $students,
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validateData($request);

        if ($request->hasFile('profile_photo')) {
            $data['profile_photo_path'] = $request->file('profile_photo')->store('student-photos', 'public');
        }

        unset($data['profile_photo']);

        $student = Student::create($data);
        $student->load(['course:id,course_name as name', 'department:id,department_name as name']);

        return response()->json([
            'message' => 'Student created successfully.',
            'data' => $student,
        ], 201);
    }

    public function show(Student $student)
    {
        $student->load(['course:id,course_name as name', 'department:id,department_name as name']);

        return response()->json([
            'data' => $student,
        ]);
    }

    public function getStudent($id)
    {
        $student = Student::findOrFail($id);
        $student->load(['course:id,course_name as name', 'department:id,department_name as name']);

        return response()->json([
            'data' => $student,
        ]);
    }

    public function update(Request $request, Student $student)
    {
        $data = $this->validateData($request, $student->id);

        if ($request->hasFile('profile_photo')) {
            if ($student->profile_photo_path) {
                Storage::disk('public')->delete($student->profile_photo_path);
            }
            $data['profile_photo_path'] = $request->file('profile_photo')->store('student-photos', 'public');
        }

        unset($data['profile_photo']);

        $student->update($data);
        $student->load(['course:id,course_name as name', 'department:id,department_name as name']);

        return response()->json([
            'message' => 'Student updated successfully.',
            'data' => $student,
        ]);
    }

    public function destroy(Student $student)
    {
        if ($student->profile_photo_path) {
            Storage::disk('public')->delete($student->profile_photo_path);
        }

        $student->delete();

        return response()->json([
            'message' => 'Student removed successfully.',
        ]);
    }

    public function getCourses()
    {
        return response()->json(
            Course::orderBy('course_name')->get(['id', 'course_name as name', 'department_id'])
        );
    }

    public function getDepartments()
    {
        return response()->json(
            Department::orderBy('department_name')->get(['id', 'department_name as name'])
        );
    }

    public function getArchivedStudents()
    {
        $students = Student::where('status', 'archived')
            ->with(['course:id,course_name as name', 'department:id,department_name as name'])
            ->orderBy('last_name')
            ->orderBy('first_name')
            ->get();

        return response()->json([
            'data' => $students,
        ]);
    }

    protected function validateData(Request $request, ?int $studentId = null): array
    {
        $idRule = $studentId ? Rule::unique('students', 'student_id')->ignore($studentId) : 'unique:students,student_id';
        $emailRule = $studentId ? Rule::unique('students', 'email')->ignore($studentId) : 'unique:students,email';

        $validated = $request->validate([
            'student_id' => ['required', 'string', 'max:50', $idRule],
            'first_name' => ['required', 'string', 'max:120'],
            'middle_name' => ['nullable', 'string', 'max:120'],
            'last_name' => ['required', 'string', 'max:120'],
            'date_of_birth' => ['nullable', 'date'],
            'sex' => ['nullable', 'string', 'max:16'],
            'email' => ['required', 'email', 'max:255', $emailRule],
            'phone' => ['nullable', 'string', 'max:32'],
            'address' => ['nullable', 'string', 'max:255'],
            'course_id' => ['nullable', 'exists:courses,id'],
            'department_id' => ['nullable', 'exists:departments,id'],
            'year_level' => ['nullable', 'string', 'max:50'],
            'date_enrolled' => ['nullable', 'date'],
            'status' => ['nullable', 'string', 'max:24'],
            'profile_photo' => ['nullable', 'image', 'max:5120'],
        ], [
            'course_id.exists' => 'Selected course does not exist.',
            'department_id.exists' => 'Selected department does not exist.',
        ]);

        if (!array_key_exists('status', $validated) || !$validated['status']) {
            $validated['status'] = 'active';
        }

        $validated['course_id'] = $validated['course_id'] ?? null;
        $validated['department_id'] = $validated['department_id'] ?? null;

        return $validated;
    }
}
