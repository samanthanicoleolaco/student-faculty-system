<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Faculty extends Model
{
    use HasFactory;

    protected $table = 'faculty';

    protected $fillable = [
        'faculty_id',
        'name',
        'email',
        'phone',
        'department',
        'designation',
        'qualification',
        'joining_date',
        'status',
        'address',
        'experience',
        'profile_photo_path'
    ];

    protected $casts = [
        'joining_date' => 'date',
    ];

    // Accessor for status badge
    public function getStatusBadgeAttribute()
    {
        return $this->status === 'active' ? 'Active' : 'Inactive';
    }
}
