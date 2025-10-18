<?php
namespace App\Http\Controllers;

use App\Models\AiInsight;
use App\Models\Register;
use App\Models\Measurement;
use Illuminate\Http\Request;
use OpenAI\Client; 

class AiInsightController extends Controller
{
    protected $openai;

    public function __construct()
    {
        $this->openai = new Client(env('OPENAI_API_KEY'));
    }

    public function generateInsight($userId)
    {
     
        $user = Register::findOrFail($userId);
        $measurement = Measurement::where('user_id', $userId)->latest('measured_at')->first();

        if (!$measurement) {
            return response()->json(['message' => 'No measurement data found'], 404);
        }

        
        $prompt = "User measurements:
        Weight: {$measurement->weight} kg,
        Height: {$measurement->height} cm,
        BMI: {$measurement->bmi},
        Fat Percentage: {$measurement->fat_percentage}%.

        Based on this data, provide a health recommendation summary and details.";

        // Call OpenAI API
        $response = $this->openai->chat()->create([
            'model' => 'gpt-4',
            'messages' => [
                ['role' => 'system', 'content' => 'You are a helpful health assistant.'],
                ['role' => 'user', 'content' => $prompt],
            ],
        ]);

        $message = $response->choices[0]->message->content;

        // Split message into summary and details (simple example)
        $summary = substr($message, 0, 100); // first 100 chars as summary
        $details = $message;

        // Store in database
        $insight = AiInsight::create([
            'user_id' => $userId,
            'generated_on' => now(),
            'recommendation_type' => 'Health Check',
            'summary' => $summary,
            'details' => $details,
        ]);

        // Optional: Check if summary or details contain low health warnings and send SMS

        return response()->json(['message' => 'Insight generated', 'data' => $insight]);
    }
}
