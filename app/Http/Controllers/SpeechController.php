<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Symfony\Component\Process\Exception\ProcessFailedException;
use Symfony\Component\Process\Exception\ProcessTimedOutException;
use Symfony\Component\Process\Process;

class SpeechController extends Controller
{
    public function convert(Request $request)
    {
        $data = $request->validate([
            'text' => ['required', 'string', 'max:5000', 'regex:/\S/u'],
            'language' => ['required', 'in:bn,en'],
        ]);

        $directory = storage_path('app/piper');
        $voice = $data['language'] === 'bn' ? 'bn_BD-google-medium' : 'en_US-lessac-medium';
        $model = "{$directory}/voices/{$voice}.onnx";

        if (! is_file($model) || ! is_file("{$model}.json") || ! is_dir("{$directory}/python/piper")) {
            return response()->json(['message' => 'Speech voices are not installed. Please follow the local speech setup instructions.'], 503);
        }

        $process = new Process(['python3', '-m', 'piper', '--model', $model, '--output_file', '-'], null, [
            'PYTHONPATH' => "{$directory}/python",
            'OMP_NUM_THREADS' => '1',
        ]);
        $process->setInput($data['text']);
        $process->setTimeout(120);

        try {
            $process->mustRun();
        } catch (ProcessFailedException|ProcessTimedOutException $exception) {
            report($exception);

            return response()->json(['message' => 'Unable to generate audio. Please try again later.'], 503);
        }

        DB::table('converts')->insert([
            'user_id' => $request->user()->id,
            'text' => $data['text'],
            'total_character' => mb_strlen($data['text']),
            'status' => 'completed',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response($process->getOutput(), 200, [
            'Content-Type' => 'audio/wav',
            'Content-Disposition' => 'inline; filename="speech.wav"',
            'Cache-Control' => 'no-store',
        ]);
    }
}
