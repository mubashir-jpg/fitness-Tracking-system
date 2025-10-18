<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\FitnessformController;
use App\Http\Controllers\IInsightController;
use App\Http\Controllers\GoalController;
use App\Http\Controllers\MeasurementController;

Route::middleware('auth:api')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Resource routes with unique prefixes
    Route::apiResource('fitnessforms', FitnessformController::class);
    Route::apiResource('iinsights', IInsightController::class);
    Route::apiResource('goals', GoalController::class);
    Route::apiResource('measurements', MeasurementController::class);
Route::get('/dashboard-stats', [\App\Http\Controllers\DashboardStatsController::class, 'index']);

});

// Public routes
Route::post('register', [UserController::class, 'register']);
Route::post('login', [UserController::class, 'login']);

// If you have a specific method like fitnessform on UserController:
// Route::post('fitnessform', [UserController::class, 'fitnessform'])->middleware('auth:sanctum');

