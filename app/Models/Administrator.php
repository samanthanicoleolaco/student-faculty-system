<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Contracts\Auth\Authenticatable as AuthenticatableContract;
use Illuminate\Auth\Authenticatable;

class Administrator extends Model implements AuthenticatableContract
{
    use Authenticatable;

    protected $table = 'administrators';
    protected $primaryKey = 'admin_id';
    protected $fillable = [
        'username', 'password',
    ];
    public $timestamps = true;
}
