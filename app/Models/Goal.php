<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Goal extends Model
{
     protected $fillable = [
        'user_id', 'goal_type', 'target_value',
        'current_progress', 'deadline', 'status'
    ];
     public function register() {
        return $this->belongsTo(register::class);
    }
}
