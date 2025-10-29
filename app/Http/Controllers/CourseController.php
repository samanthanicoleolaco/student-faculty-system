<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Course::with('department')->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'course_name' => 'required|string',
            'department_id' => 'required|exists:departments,department_id',
            'status' => 'required|string',
            'duration' => 'required|string',
            'credits' => 'required|integer',
        ]);

        $course = Course::create($validated);

        return response()->json($course->load('department'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $course = Course::with('department')->findOrFail($id);

        return response()->json($course);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $course = Course::findOrFail($id);

        $validated = $request->validate([
            'course_name' => 'sometimes|required|string',
            'department_id' => 'sometimes|required|exists:departments,department_id',
            'status' => 'sometimes|required|string',
            'duration' => 'sometimes|required|string',
            'credits' => 'sometimes|required|integer',
        ]);

        $course->fill($validated);
        $course->save();

        return response()->json($course->fresh('department'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $course = Course::findOrFail($id);
        $course->delete();

        return response()->json(null, 204);
    }
}
