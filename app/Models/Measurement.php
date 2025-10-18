<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Measurement extends Model
{
     protected $fillable = [
        'user_id', 'weight', 'height', 'bmi',
        'fat_percentage', 'measured_at'
    ];

    public function register() {
        return $this->belongsTo(register::class);
    }
}
