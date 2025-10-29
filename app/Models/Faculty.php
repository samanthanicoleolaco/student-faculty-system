<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Faculty extends Model
{
    use HasFactory;
    protected $table = 'faculty_profiles';
    protected $primaryKey = 'faculty_id';
    protected $fillable = [
        'first_name', 'middle_name', 'last_name', 'date_of_birth', 'sex', 'email', 'phone', 'address', 'position', 'status', 'department_id', 'date_hired'
    ];
}
