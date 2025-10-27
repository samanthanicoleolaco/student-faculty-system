<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CourseAndDepartmentSeeder extends Seeder
{
    public function run()
    {
        // Departments
        $departments = [
            ['name' => 'Computer Science'],
            ['name' => 'Engineering'],
            ['name' => 'Business'],
            ['name' => 'Liberal Arts'],
            ['name' => 'Nursing'],
        ];
        DB::table('departments')->insert($departments);

        // Get department IDs
        $dept = DB::table('departments')->pluck('id', 'name');

        // Courses
        $courses = [
            ['name' => 'Computer Science', 'department_id' => $dept['Computer Science']],
            ['name' => 'Engineering', 'department_id' => $dept['Engineering']],
            ['name' => 'Business Administration', 'department_id' => $dept['Business']],
            ['name' => 'Arts & Literture', 'department_id' => $dept['Liberal Arts']],
            ['name' => 'Nursing', 'department_id' => $dept['Nursing']],
        ];
        DB::table('courses')->insert($courses);
    }
}
