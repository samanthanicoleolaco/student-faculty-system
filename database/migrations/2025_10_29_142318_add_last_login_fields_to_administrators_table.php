<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddLastLoginFieldsToAdministratorsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(): void
{
    Schema::table('administrators', function (Blueprint $table) {
        $table->timestamp('last_login_at')->nullable()->after('password');
        $table->string('last_login_ip')->nullable()->after('last_login_at');
        $table->text('last_login_user_agent')->nullable()->after('last_login_ip');
    });
}
   public function down(): void
{
    Schema::table('administrators', function (Blueprint $table) {
        $table->dropColumn([
            'last_login_user_agent',
            'last_login_ip',
            'last_login_at',
        ]);
    });
}
}