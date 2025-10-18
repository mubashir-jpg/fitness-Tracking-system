<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Goal;

class GoalController extends Controller
{
    public function index()
    {
        return Goal::with('user')->get();
    }

   public function store(Request $request)
{
    $validated = $request->validate([
        'goal_type'       => 'required|string',
        'target_value'    => 'required|string',
        'current_progress'=> 'nullable|string',
        'deadline'        => 'nullable|date',
        'status'          => 'in:active,completed,failed',
    ]);

    // Assign authenticated user's id
    $validated['user_id'] = auth()->id();

    $goal = Goal::create($validated);

    return response()->json(['message' => 'Created', 'data' => $goal], 201);
}


    public function show($id)
    {
        return Goal::with('user')->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $goal = Goal::findOrFail($id);
        $goal->update($request->all());
        return $goal;
    }

    public function destroy($id)
    {
        Goal::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
