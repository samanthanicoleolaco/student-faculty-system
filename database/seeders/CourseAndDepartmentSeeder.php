<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Department;

class CourseAndDepartmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create Departments
        $departments = [
            ['name' => 'Computer Science', 'code' => 'CS'],
            ['name' => 'Business Administration', 'code' => 'BA'],
            ['name' => 'Engineering', 'code' => 'ENG'],
            ['name' => 'Nursing', 'code' => 'NUR'],
            ['name' => 'Education', 'code' => 'EDU'],
        ];

        foreach ($departments as $dept) {
            Department::firstOrCreate(['code' => $dept['code']], $dept);
        }

        // Create Courses
        $courses = [
            ['name' => 'Introduction to Programming', 'code' => 'CS101', 'department_id' => 1],
            ['name' => 'Data Structures', 'code' => 'CS102', 'department_id' => 1],
            ['name' => 'Web Development', 'code' => 'CS103', 'department_id' => 1],
            ['name' => 'Business Management', 'code' => 'BA101', 'department_id' => 2],
            ['name' => 'Accounting Basics', 'code' => 'BA102', 'department_id' => 2],
            ['name' => 'Circuit Analysis', 'code' => 'ENG101', 'department_id' => 3],
            ['name' => 'Thermodynamics', 'code' => 'ENG102', 'department_id' => 3],
            ['name' => 'Nursing Fundamentals', 'code' => 'NUR101', 'department_id' => 4],
            ['name' => 'Patient Care', 'code' => 'NUR102', 'department_id' => 4],
            ['name' => 'Teaching Methods', 'code' => 'EDU101', 'department_id' => 5],
        ];

        foreach ($courses as $course) {
            Course::firstOrCreate(['code' => $course['code']], $course);
        }
    }
}
