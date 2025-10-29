<?php

namespace App\Http\Controllers;

use App\Models\AcademicYear;
use Carbon\Carbon;
use Illuminate\Http\Request;

class AcademicYearController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(AcademicYear::orderByDesc('start_date')->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'status' => 'required|string',
        ]);

        $yearLabel = $this->formatYearLabel($validated['start_date'], $validated['end_date']);

        $academicYear = AcademicYear::create([
            'year' => $yearLabel,
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'],
            'status' => $validated['status'],
        ]);

        return response()->json($academicYear, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $academicYear = AcademicYear::findOrFail($id);

        return response()->json($academicYear);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $academicYear = AcademicYear::findOrFail($id);

        $validated = $request->validate([
            'start_date' => 'sometimes|required|date',
            'end_date' => 'sometimes|required|date|after_or_equal:start_date',
            'status' => 'sometimes|required|string',
        ]);

        $academicYear->fill($validated);

        if (array_key_exists('start_date', $validated) || array_key_exists('end_date', $validated)) {
            $start = $academicYear->start_date;
            $end = $academicYear->end_date;
            $academicYear->year = $this->formatYearLabel($start, $end);
        }

        $academicYear->save();

        return response()->json($academicYear);
    }

    private function formatYearLabel($startDate, $endDate): string
    {
        $startYear = Carbon::parse($startDate)->format('Y');
        $endYear = Carbon::parse($endDate)->format('Y');

        return $startYear === $endYear ? $startYear : $startYear . '-' . $endYear;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $academicYear = AcademicYear::findOrFail($id);
        $academicYear->delete();

        return response()->json(null, 204);
    }
}
