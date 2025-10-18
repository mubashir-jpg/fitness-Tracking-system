<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\register;
use App\Models\fitnessform;
use Illuminate\Support\Facades\DB;

class usercontroller extends Controller
{  


public function register(Request $request)
{
    $validation = $request->validate([
        'name' => 'required|string|max:244',
        'email' => 'required|string|email|unique:users,email|max:244', 
        'password' => 'required|string|min:6|max:244|confirmed',
    ]);

    $user = register::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => bcrypt($request->password),
    ]);

    if (!$user) {
        return response()->json([
            'error' => 'account not created',
        ], 404);
    }

    return response()->json([
        'message' => 'account created',
    ]);
}


public function login()
{
    $credentials = request(['email', 'password']);

    if (! $token = auth()->attempt($credentials)) {
        return response()->json(['error' => 'Unauthorized'], 401);
    }

    return $this->respondWithToken($token);
}

protected function respondWithToken($token)
{
    return response()->json([
        'access_token' => $token,
        'token_type' => 'bearer',
        'expires_in' => auth()->factory()->getTTL() * 60,
        'user' => auth()->user()
    ]);

    }
    public function fitnessform(Request $request){
        $validation = $request->validate([
    'user_id'     => 'required|exists:registers,id',
    'active_type' => 'required|boolean',
    'start_date'  => 'required|date',
    'duration'    => 'required|string|max:20',
    'distance'    => 'required|string',
    'notes'       => 'required|string|max:400',
]);
  $user =    DB::table('fitnessforms')->insert([
    'user_id'     => $request->user_id,
    'active_type' => $request->active_type,
    'start_date'  => $request->start_date,
    'duration'    => $request->duration,
    'distance'    => $request->distance,
    'notes'       => $request->notes,
]);


        if(!$user){
            return response()->json(
                [
                    'error' => 'data not inserted'
                ],404
            );

        }

        return response()->json(
            [
                'message' => 'data inserted sucessfuly'
            ]
        );
    }
public function dashboardStats()
{
    return response()->json([
        'total_users' => \App\Models\User::count(),
        'total_measurements' => \App\Models\Measurement::count(),
        'total_fitnessforms' => \App\Models\Fitnessform::count(),
        'total_goals' => \App\Models\Goal::count(),
        'total_iinsights' => \App\Models\IInsight::count(),
 

      
    ]);
}
}
