<?php

namespace App\Http\Controllers;

use App\Models\AcademicYear;
use App\Models\Course;
use App\Models\Department;
use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        $query = Student::query()->with(['courseRelation', 'departmentRelation', 'academicYear']);

        if ($request->boolean('include_archived')) {
            $query->withTrashed();
        }

        if ($request->boolean('only_archived')) {
            $query->onlyTrashed();
        }

        return $query->get();
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        // Validate and create new student
        $validated = $request->validate([
            'first_name' => 'required|string',
            'middle_name' => 'nullable|string',
            'last_name' => 'required|string',
            'date_of_birth' => 'required|date',
            'sex' => 'required|in:male,female,other',
            'year_level' => 'required|string',
            'status' => 'required|string',
            'email' => 'required|email|unique:student_profiles,email',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'course_id' => 'required|exists:courses,course_id',
            'academic_year_id' => 'required|exists:academic_years,academic_year_id',
            'department_id' => 'required|exists:departments,department_id',
        ]);

        $course = Course::find($validated['course_id']);
        $department = Department::find($validated['department_id']);

        $studentData = array_merge($validated, [
            'course' => $course->course_name ?? $course->name ?? '',
        ]);

        $student = Student::create($studentData);
        return response()->json($student, 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        // Show a single student
        $student = Student::withTrashed()->findOrFail($id);
        return response()->json($student);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        // Update student
        $student = Student::withTrashed()->findOrFail($id);
        $validated = $request->validate([
            'first_name' => 'sometimes|required|string',
            'middle_name' => 'nullable|string',
            'last_name' => 'sometimes|required|string',
            'date_of_birth' => 'sometimes|required|date',
            'sex' => 'sometimes|required|in:male,female,other',
            'year_level' => 'sometimes|required|string',
            'status' => 'sometimes|required|string',
            'email' => 'sometimes|required|email|unique:student_profiles,email,' . $id . ',student_id',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'course_id' => 'sometimes|required|exists:courses,course_id',
            'academic_year_id' => 'sometimes|required|exists:academic_years,academic_year_id',
            'department_id' => 'sometimes|required|exists:departments,department_id',
        ]);

        if (array_key_exists('course_id', $validated)) {
            $course = Course::find($validated['course_id']);
            $validated['course'] = $course->course_name ?? $course->name ?? '';
        }

        $student->update($validated);
        return response()->json($student);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $student = Student::withTrashed()->findOrFail($id);

        if ($student->trashed()) {
            $student->forceDelete();

            return response()->json(['message' => 'Student permanently deleted']);
        }

        $student->delete();

        return response()->json(['message' => 'Student archived']);
    }

    public function restore($id)
    {
        $student = Student::onlyTrashed()->findOrFail($id);
        $student->restore();

        return response()->json(['message' => 'Student restored']);
    }
}
