<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AiInsight extends Model
{
     protected $fillable = [
        'user_id', 'generated_on',
        'recommendation_type', 'summary', 'details'
    ];

    public function register() {
        return $this->belongsTo(register::class);
    }
}
