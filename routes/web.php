<?php

use App\Http\Controllers\SpeechController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth'])->group(function () {
    Route::view('dashboard', 'speech')->name('dashboard');
    Route::post('speech', [SpeechController::class, 'convert'])->middleware('throttle:10,1')->name('speech.convert');
});

require __DIR__.'/settings.php';
