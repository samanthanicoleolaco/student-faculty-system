<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Illuminate\Http\Request;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Department::query()->with('facultyHead');

        if ($request->boolean('include_archived')) {
            $query->withTrashed();
        }

        if ($request->boolean('only_archived')) {
            $query->onlyTrashed();
        }

        return response()->json($query->get());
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
        $department = Department::withTrashed()->with('facultyHead')->findOrFail($id);

        return response()->json($department);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $department = Department::withTrashed()->findOrFail($id);

        $validated = $request->validate([
            'name' => 'sometimes|required|string',
            'faculty_head_id' => 'nullable|exists:faculty_profiles,faculty_id',
        ]);

        if (array_key_exists('name', $validated)) {
            $department->name = $validated['name'];
        }

        if (array_key_exists('faculty_head_id', $validated)) {
            $department->faculty_head_id = $validated['faculty_head_id'];
        }

        $department->save();

        return response()->json($department->fresh('facultyHead'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $department = Department::withTrashed()->findOrFail($id);

        if ($department->trashed()) {
            $department->forceDelete();

            return response()->json(['message' => 'Department permanently deleted']);
        }

        $department->delete();

        return response()->json(['message' => 'Department archived']);
    }

    public function restore($id)
    {
        $department = Department::onlyTrashed()->findOrFail($id);
        $department->restore();

        return response()->json(['message' => 'Department restored']);
    }
}
