<?php

use Carbon\Carbon;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('academic_years', function (Blueprint $table) {
            if (!Schema::hasColumn('academic_years', 'year')) {
                $table->string('year')->nullable()->after('academic_year_id');
            }
        });

        DB::table('academic_years')->get()->each(function ($record) {
            if ($record->start_date && $record->end_date) {
                $start = Carbon::parse($record->start_date)->format('Y');
                $end = Carbon::parse($record->end_date)->format('Y');
                $label = $start === $end ? $start : $start . '-' . $end;

                DB::table('academic_years')
                    ->where('academic_year_id', $record->academic_year_id)
                    ->update(['year' => $label]);
            }
        });

        Schema::table('academic_years', function (Blueprint $table) {
            $table->string('year')->nullable(false)->change();
        });
    }

    public function down(): void
    {
        Schema::table('academic_years', function (Blueprint $table) {
            if (Schema::hasColumn('academic_years', 'year')) {
                $table->dropColumn('year');
            }
        });
    }
};