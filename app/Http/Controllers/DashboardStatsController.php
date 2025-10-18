<?php

namespace App\Http\Controllers;

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Measurement;
use App\Models\Goal;
use App\Models\AiInsight;
use App\Models\FitnessForm;

class DashboardStatsController extends Controller
{
   use Illuminate\Support\Facades\Auth;

public function getUserStats()
{
    $user = Auth::user(); // Get the currently logged-in user

    return response()->json([
        'total_measurements' => $user->measurements()->count(),
        'total_goals' => $user->goals()->count(),
        'total_ai_insights' => $user->aiInsights()->count(),
        'total_fitness_forms' => $user->fitnessForms()->count(),
    ]);
}

}


