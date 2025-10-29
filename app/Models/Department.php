<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Department extends Model
{
    use HasFactory, SoftDeletes;

    protected $primaryKey = 'department_id';

    protected $fillable = ['name', 'status', 'faculty_head_id'];

    public function facultyHead()
    {
        return $this->belongsTo(Faculty::class, 'faculty_head_id', 'faculty_id')->withTrashed();
    }
}
