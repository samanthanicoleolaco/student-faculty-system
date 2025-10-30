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
        'username',
        'password',
        'last_login_at',
        'last_login_ip',
        'last_login_user_agent',
    ];

    public $timestamps = true;

    public function getRememberTokenName()
    {
        return null;
    }

    public function setRememberToken($value)
    {
        // Remember tokens are disabled for administrators.
    }

    public function getRememberToken()
    {
        return null;
    }
}
