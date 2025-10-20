<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Faculty;
use Illuminate\Support\Facades\DB;

class FacultySeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Clear existing faculty data
        Faculty::truncate();

        // Sample faculty members
        $faculty = [
            [
                'faculty_id' => 'FAC-2025-001',
                'name' => 'Dr. John Michael Smith',
                'email' => 'john.smith@university.edu',
                'phone' => '+1-555-0101',
                'department' => 'Computer Science',
                'designation' => 'Professor',
                'qualification' => 'PhD in Computer Science',
                'joining_date' => '2015-08-15',
                'status' => 'active',
                'address' => '123 University Ave, City, State 12345',
                'experience' => '15 years',
            ],
            [
                'faculty_id' => 'FAC-2025-002',
                'name' => 'Prof. Sarah Johnson',
                'email' => 'sarah.johnson@university.edu',
                'phone' => '+1-555-0102',
                'department' => 'Engineering',
                'designation' => 'Associate Professor',
                'qualification' => 'PhD in Mechanical Engineering',
                'joining_date' => '2016-01-20',
                'status' => 'active',
                'address' => '456 Oak Street, City, State 12345',
                'experience' => '12 years',
            ],
            [
                'faculty_id' => 'FAC-2025-003',
                'name' => 'Dr. Maria Garcia',
                'email' => 'maria.garcia@university.edu',
                'phone' => '+1-555-0103',
                'department' => 'Business Administration',
                'designation' => 'Assistant Professor',
                'qualification' => 'PhD in Business Management',
                'joining_date' => '2018-09-01',
                'status' => 'active',
                'address' => '789 Pine Road, City, State 12345',
                'experience' => '8 years',
            ],
            [
                'faculty_id' => 'FAC-2025-004',
                'name' => 'Dr. James Wilson',
                'email' => 'james.wilson@university.edu',
                'phone' => '+1-555-0104',
                'department' => 'Arts & Literature',
                'designation' => 'Lecturer',
                'qualification' => 'PhD in English Literature',
                'joining_date' => '2019-02-10',
                'status' => 'active',
                'address' => '321 Maple Drive, City, State 12345',
                'experience' => '6 years',
            ],
            [
                'faculty_id' => 'FAC-2025-005',
                'name' => 'Dr. Emily Brown',
                'email' => 'emily.brown@university.edu',
                'phone' => '+1-555-0105',
                'department' => 'Nursing',
                'designation' => 'Professor',
                'qualification' => 'PhD in Nursing Science',
                'joining_date' => '2014-07-15',
                'status' => 'active',
                'address' => '654 Cedar Lane, City, State 12345',
                'experience' => '18 years',
            ],
            [
                'faculty_id' => 'FAC-2025-006',
                'name' => 'Dr. Robert Lee',
                'email' => 'robert.lee@university.edu',
                'phone' => '+1-555-0106',
                'department' => 'Computer Science',
                'designation' => 'Associate Professor',
                'qualification' => 'PhD in Software Engineering',
                'joining_date' => '2017-03-20',
                'status' => 'active',
                'address' => '987 Elm Street, City, State 12345',
                'experience' => '10 years',
            ],
            [
                'faculty_id' => 'FAC-2025-007',
                'name' => 'Dr. Lisa Martinez',
                'email' => 'lisa.martinez@university.edu',
                'phone' => '+1-555-0107',
                'department' => 'Engineering',
                'designation' => 'Lecturer',
                'qualification' => 'PhD in Civil Engineering',
                'joining_date' => '2020-01-15',
                'status' => 'active',
                'address' => '147 Birch Avenue, City, State 12345',
                'experience' => '5 years',
            ],
            [
                'faculty_id' => 'FAC-2025-008',
                'name' => 'Prof. David Anderson',
                'email' => 'david.anderson@university.edu',
                'phone' => '+1-555-0108',
                'department' => 'Business Administration',
                'designation' => 'Professor',
                'qualification' => 'PhD in Economics',
                'joining_date' => '2013-09-01',
                'status' => 'active',
                'address' => '258 Spruce Road, City, State 12345',
                'experience' => '20 years',
            ],
            [
                'faculty_id' => 'FAC-2025-009',
                'name' => 'Dr. Jennifer Taylor',
                'email' => 'jennifer.taylor@university.edu',
                'phone' => '+1-555-0109',
                'department' => 'Arts & Literature',
                'designation' => 'Associate Professor',
                'qualification' => 'PhD in Fine Arts',
                'joining_date' => '2016-08-20',
                'status' => 'active',
                'address' => '369 Willow Street, City, State 12345',
                'experience' => '11 years',
            ],
            [
                'faculty_id' => 'FAC-2025-010',
                'name' => 'Dr. Michael Chen',
                'email' => 'michael.chen@university.edu',
                'phone' => '+1-555-0110',
                'department' => 'Nursing',
                'designation' => 'Assistant Professor',
                'qualification' => 'PhD in Healthcare Administration',
                'joining_date' => '2019-06-01',
                'status' => 'active',
                'address' => '741 Ash Lane, City, State 12345',
                'experience' => '7 years',
            ],
            [
                'faculty_id' => 'FAC-2025-011',
                'name' => 'Dr. Patricia White',
                'email' => 'patricia.white@university.edu',
                'phone' => '+1-555-0111',
                'department' => 'Computer Science',
                'designation' => 'Lecturer',
                'qualification' => 'Master in Data Science',
                'joining_date' => '2021-01-10',
                'status' => 'active',
                'address' => '852 Poplar Drive, City, State 12345',
                'experience' => '4 years',
            ],
            [
                'faculty_id' => 'FAC-2025-012',
                'name' => 'Dr. Thomas Harris',
                'email' => 'thomas.harris@university.edu',
                'phone' => '+1-555-0112',
                'department' => 'Engineering',
                'designation' => 'Professor',
                'qualification' => 'PhD in Electrical Engineering',
                'joining_date' => '2012-02-15',
                'status' => 'inactive',
                'address' => '963 Chestnut Avenue, City, State 12345',
                'experience' => '22 years',
            ],
        ];

        foreach ($faculty as $member) {
            Faculty::create($member);
        }

        $this->command->info('Faculty seeded successfully! Total: ' . count($faculty));
    }
}
