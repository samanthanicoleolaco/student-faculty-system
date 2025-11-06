<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddFacultyHeadForeignKeyToDepartmentsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        if (! Schema::hasColumn('departments', 'faculty_head_id')) {
            Schema::table('departments', function (Blueprint $table) {
                $table->unsignedBigInteger('faculty_head_id')->nullable()->after('status');
            });
        }

        Schema::table('departments', function (Blueprint $table) {
            $table->index('faculty_head_id', 'departments_faculty_head_id_index');

            $table->foreign('faculty_head_id', 'departments_faculty_head_id_foreign')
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
            $table->dropForeign('departments_faculty_head_id_foreign');
            $table->dropIndex('departments_faculty_head_id_index');
        });
    }
}
