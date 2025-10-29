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
    public function index(Request $request)
    {
        $query = AcademicYear::query()->orderByDesc('start_date');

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
        $academicYear = AcademicYear::withTrashed()->findOrFail($id);

        return response()->json($academicYear);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $academicYear = AcademicYear::withTrashed()->findOrFail($id);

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
        $academicYear = AcademicYear::withTrashed()->findOrFail($id);

        if ($academicYear->trashed()) {
            $academicYear->forceDelete();

            return response()->json(['message' => 'Academic year permanently deleted']);
        }

        $academicYear->delete();

        return response()->json(['message' => 'Academic year archived']);
    }

    public function restore($id)
    {
        $academicYear = AcademicYear::onlyTrashed()->findOrFail($id);
        $academicYear->restore();

        return response()->json(['message' => 'Academic year restored']);
    }
}
