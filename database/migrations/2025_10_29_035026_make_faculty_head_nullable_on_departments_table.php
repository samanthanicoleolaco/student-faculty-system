<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class MakeFacultyHeadNullableOnDepartmentsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('departments', function (Blueprint $table) {
            // ensure the foreign key exists before altering the column
            $table->dropForeign(['faculty_head_id']);
        });

        DB::statement('ALTER TABLE departments MODIFY faculty_head_id BIGINT UNSIGNED NULL');

        Schema::table('departments', function (Blueprint $table) {
            $table->foreign('faculty_head_id')
                ->references('faculty_id')
                ->on('faculty_profiles')
                ->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('departments', function (Blueprint $table) {
            //
        });
    }
}
