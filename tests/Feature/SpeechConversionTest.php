<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('generates a WAV file using the local neural voice', function (string $language, string $text) {
    $user = User::factory()->create();
    $response = $this->actingAs($user)->post('/speech', [
        'text' => $text, 'language' => $language,
    ]);

    expect($response->getStatusCode())->toBe(200)
        ->and($response->headers->get('Content-Type'))->toBe('audio/wav')
        ->and(substr($response->getContent(), 0, 4))->toBe('RIFF')
        ->and(strlen($response->getContent()))->toBeGreaterThan(1000);

    $this->assertDatabaseHas('converts', [
        'user_id' => $user->id,
        'text' => $text,
        'total_character' => mb_strlen($text),
        'status' => 'completed',
    ]);
})->with([
    ['en', 'Hello, how are you?'],
    ['bn', 'আপনি কেমন আছেন?'],
]);

it('does not store invalid conversions', function () {
    $this->actingAs(User::factory()->create())->post('/speech', [
        'text' => ' ', 'language' => 'en',
    ])->assertSessionHasErrors('text');

    $this->assertDatabaseCount('converts', 0);
});
