<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Illuminate\Http\Request;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Department::with('facultyHead')->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'status' => 'required|string',
            'faculty_head_id' => 'nullable|exists:faculty_profiles,faculty_id',
        ]);

        $department = Department::create($validated);

        return response()->json($department->load('facultyHead'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $department = Department::with('facultyHead')->findOrFail($id);

        return response()->json($department);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $department = Department::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string',
        ]);

        $department->name = $validated['name'];
        $department->save();

        return response()->json($department->fresh('facultyHead'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $department = Department::findOrFail($id);
        $department->delete();

        return response()->json(null, 204);
    }
}
