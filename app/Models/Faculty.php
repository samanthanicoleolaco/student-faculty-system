<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Faculty extends Model
{
    use HasFactory, SoftDeletes;
    protected $table = 'faculty_profiles';
    protected $primaryKey = 'faculty_id';
    protected $fillable = [
        'first_name',
        'middle_name',
        'last_name',
        'date_of_birth',
        'sex',
        'email',
        'phone',
        'address',
        'position',
        'status',
        'department_id',
        'date_hired',
        'faculty_code',
    ];
}
