<?php


namespace App\Models;


use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;


class AcademicYear extends Model
{
use HasFactory;


protected $table = 'academic_years';
protected $fillable = ['start_date', 'end_date', 'status'];


// convenience accessor for display
public function getYearNameAttribute()
{
return date('Y', strtotime($this->start_date)) . ' - ' . date('Y', strtotime($this->end_date));
}
}