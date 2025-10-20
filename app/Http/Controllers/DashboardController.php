<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Student;
use App\Models\Faculty;
use App\Models\Course;
use App\Models\Department;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return view('dashboard');
    }

    /**
     * Return JSON data for the dashboard (cards and charts).
     */
    public function apiData(Request $request)
    {
        // Get real counts from database
        $totalStudents = Student::count();
        $totalFaculty = Faculty::count();
        $totalCourses = Course::count();
        $totalDepartments = Department::count();

        // Get students per course with course names
        $studentsPerCourse = Course::withCount('students')
            ->with('department')
            ->orderBy('students_count', 'desc')
            ->limit(5)
            ->get();

        $studentLabels = [];
        $studentData = [];
        $studentColors = ['#2F80ED', '#27AE60', '#F2994A', '#9B51E0', '#56CCF2'];
        
        foreach ($studentsPerCourse as $course) {
            $studentLabels[] = $course->name;
            $studentData[] = $course->students_count;
        }

        // Get faculty distribution by department
        // Since Faculty doesn't have a department_id relationship, 
        // we'll group by the department string field
        $facultyByDepartment = Faculty::select('department', DB::raw('count(*) as count'))
            ->where('status', 'active')
            ->groupBy('department')
            ->orderBy('count', 'desc')
            ->limit(5)
            ->get();

        $facultyLabels = [];
        $facultyData = [];
        
        foreach ($facultyByDepartment as $dept) {
            $facultyLabels[] = $dept->department ?: 'Unassigned';
            $facultyData[] = $dept->count;
        }

        // Prepare the response data
        $data = [
            'cards' => [
                'total_students' => $totalStudents,
                'total_faculty' => $totalFaculty,
                'all_courses' => $totalCourses,
                'departments' => $totalDepartments,
            ],
            'charts' => [
                'students_per_course' => [
                    'labels' => $studentLabels,
                    'data' => $studentData,
                    'colors' => $studentColors
                ],
                'faculty_per_department' => [
                    'labels' => $facultyLabels,
                    'data' => $facultyData
                ]
            ],
            'meta' => [
                'last_updated' => now()->toISOString(),
                'total_active_students' => Student::where('status', 'active')->count(),
                'total_active_faculty' => Faculty::where('status', 'active')->count(),
            ]
        ];

        return response()->json($data);
    }

    /**
     * Get detailed statistics for the dashboard.
     */
    public function statistics()
    {
        $stats = [
            'students' => [
                'total' => Student::count(),
                'active' => Student::where('status', 'active')->count(),
                'inactive' => Student::where('status', 'inactive')->count(),
                'by_year_level' => Student::select('year_level', DB::raw('count(*) as count'))
                    ->groupBy('year_level')
                    ->orderBy('year_level')
                    ->get(),
            ],
            'faculty' => [
                'total' => Faculty::count(),
                'active' => Faculty::where('status', 'active')->count(),
                'inactive' => Faculty::where('status', 'inactive')->count(),
                'by_department' => Faculty::select('department', DB::raw('count(*) as count'))
                    ->groupBy('department')
                    ->orderBy('count', 'desc')
                    ->get(),
            ],
            'courses' => [
                'total' => Course::count(),
                'with_students' => Course::has('students')->count(),
                'top_enrolled' => Course::withCount('students')
                    ->orderBy('students_count', 'desc')
                    ->limit(5)
                    ->get(),
            ],
            'departments' => [
                'total' => Department::count(),
                'list' => Department::withCount(['students', 'courses'])
                    ->get(),
            ],
        ];

        return response()->json($stats);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        //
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
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        //
    }
}
