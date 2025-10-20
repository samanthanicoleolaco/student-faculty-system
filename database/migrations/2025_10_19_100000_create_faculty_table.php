<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('faculty', function (Blueprint $table) {
            $table->id();
            $table->string('faculty_id')->unique()->comment('Faculty ID number');
            $table->string('name')->comment('Full name of faculty member');
            $table->string('email')->unique()->comment('Email address');
            $table->string('phone', 20)->comment('Phone number');
            $table->string('department')->comment('Department name');
            $table->string('designation')->comment('Position/designation');
            $table->string('qualification')->nullable()->comment('Educational qualification');
            $table->date('joining_date')->comment('Date of joining');
            $table->enum('status', ['active', 'inactive'])->default('active')->comment('Employment status');
            $table->text('address')->nullable()->comment('Residential address');
            $table->string('experience')->nullable()->comment('Years of experience or previous experience');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('faculty_id');
            $table->index('email');
            $table->index('department');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('faculty');
    }
};
