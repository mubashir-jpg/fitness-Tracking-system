<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class fitnessform extends Model
{
  protected $table = 'fitnessforms';

         protected $fillable = [
        'user_id',
        'active_type',
        'start_date',
        'duration',
        'distance',
        'notes',
    
    ];
  public function register(){
      

   
        return $this->belongsTo(register::class);

  }
}
