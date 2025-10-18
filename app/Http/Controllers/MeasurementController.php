<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Measurement;

class MeasurementController extends Controller
{
    public function index()
    {
        return Measurement::with('user')->get();
    }

   public function store(Request $request)
{
    $validated = $request->validate([
        'weight'         => 'nullable|numeric',
        'height'         => 'nullable|numeric',
        'bmi'            => 'nullable|numeric',
        'fat_percentage' => 'nullable|numeric',
        'measured_at'    => 'required|date',
    ]);

    // Assign the authenticated user's id explicitly
    $validated['user_id'] = auth()->id();

    $measurement = Measurement::create($validated);

    return response()->json(['message' => 'Created', 'data' => $measurement], 201);
}


    public function show($id)
    {
        return Measurement::with('user')->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $m = Measurement::findOrFail($id);
        $m->update($request->all());
        return $m;
    }

    public function destroy($id)
    {
        Measurement::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
