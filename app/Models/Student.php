<?php

namespace App\Models;

use App\Models\AcademicYear;
use App\Models\Course;
use App\Models\Department;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Student extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'student_profiles';
    protected $primaryKey = 'student_id';

    protected $fillable = [
        'first_name',
        'middle_name',
        'last_name',
        'date_of_birth',
        'sex',
        'course',
        'year_level',
        'status',
        'email',
        'phone',
        'address',
        'course_id',
        'academic_year_id',
        'department_id',
    ];

    public function courseRelation()
    {
        return $this->belongsTo(Course::class, 'course_id', 'course_id')->withTrashed();
    }

    public function departmentRelation()
    {
        return $this->belongsTo(Department::class, 'department_id', 'department_id')->withTrashed();
    }

    public function academicYear()
    {
        return $this->belongsTo(AcademicYear::class, 'academic_year_id', 'academic_year_id')->withTrashed();
    }
}
