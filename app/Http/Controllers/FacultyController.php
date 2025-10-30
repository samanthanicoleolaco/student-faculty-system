<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FacultyController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        $query = \App\Models\Faculty::query();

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
        // Validate and create new faculty
        $validated = $request->validate([
            'first_name' => 'required|string',
            'middle_name' => 'nullable|string',
            'last_name' => 'required|string',
            'date_of_birth' => 'required|date',
            'sex' => 'required|in:male,female,other',
            'email' => 'required|email|unique:faculty_profiles,email',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'position' => 'required|string',
            'status' => 'required|string',
            'department_id' => 'required|integer',
            'date_hired' => 'required|date',
            'faculty_code' => 'nullable|string',
        ]);
        $faculty = \App\Models\Faculty::create($validated);
        return response()->json($faculty, 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        // Show a single faculty
        $faculty = \App\Models\Faculty::withTrashed()->findOrFail($id);
        return response()->json($faculty);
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
        // Update faculty
        $faculty = \App\Models\Faculty::withTrashed()->findOrFail($id);
        $validated = $request->validate([
            'first_name' => 'sometimes|required|string',
            'middle_name' => 'nullable|string',
            'last_name' => 'sometimes|required|string',
            'date_of_birth' => 'sometimes|required|date',
            'sex' => 'sometimes|required|in:male,female,other',
            'email' => 'sometimes|required|email|unique:faculty_profiles,email,' . $id . ',faculty_id',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'position' => 'sometimes|required|string',
            'status' => 'sometimes|required|string',
            'department_id' => 'sometimes|required|integer',
            'date_hired' => 'sometimes|required|date',
            'faculty_code' => 'nullable|string',
        ]);
        $faculty->update($validated);
        return response()->json($faculty);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $faculty = \App\Models\Faculty::withTrashed()->findOrFail($id);

        if ($faculty->trashed()) {
            $faculty->forceDelete();

            return response()->json(['message' => 'Faculty permanently deleted']);
        }

        $faculty->delete();

        return response()->json(['message' => 'Faculty archived']);
    }

    public function restore($id)
    {
        $faculty = \App\Models\Faculty::onlyTrashed()->findOrFail($id);
        $faculty->restore();

        return response()->json(['message' => 'Faculty restored']);
    }
}
