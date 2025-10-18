<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Fitnessform;

class FitnessformController extends Controller
{
    // Get all fitness records
    public function index()
    {
        return Fitnessform::with('user')->get();
    }

    // Store new fitness record
    public function store(Request $request)
    {
  $validated = $request->validate([
    'user_id' => 'required|exists:registers,id',
    'active_type' => 'required|string',
    'start_date' => 'required|date',
    'duration' => 'required|string',
    'distance' => 'required|string',
    'notes' => 'nullable|string',
]);

  $validated['user_id'] = auth()->id() ?? $validated['user_id'];

     $fitness = Fitnessform::create($validated);
   
        return response()->json(['message' => 'Created', 'data' => $fitness], 201);
    }

    // Show one
    public function show($id)
    {
        return Fitnessform::with('user')->findOrFail($id);
    }

    // Update
    public function update(Request $request, $id)
    {
        $fitness = Fitnessform::findOrFail($id);
        $fitness->update($request->all());

        return response()->json(['message' => 'Updated', 'data' => $fitness]);
    }

    // Delete
    public function destroy($id)
    {
        $fitness = Fitnessform::findOrFail($id);
        $fitness->delete();

        return response()->json(['message' => 'Deleted']);
    }
}
