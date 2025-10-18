<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class register extends Model
{
    protected $table = 'registers';

    protected $fillable =['name', 'email', 'password'];
    public function fitnessforms() {
        return $this->hasMany(Fitnessform::class);
    }

    public function goals() {
        return $this->hasMany(Goal::class);
    }

    public function measurements() {
        return $this->hasMany(Measurement::class);
    }

    public function aiInsights() {
        return $this->hasMany(AiInsight::class);
    }
}
