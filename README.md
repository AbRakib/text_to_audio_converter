# Text to Audio Converter

A Laravel application that converts text into spoken audio using locally installed Piper voices. Sign in to the voice workspace to generate WAV audio in English or Bangla.

## Requirements

- PHP 8.3 or later and Composer
- Node.js and npm
- Python 3 and pip for speech synthesis
- SQLite (the default) or another Laravel-supported database

## Setup

1. Install dependencies and create the environment file:

   ```sh
   composer install
   cp .env.example .env
   php artisan key:generate
   npm install
   ```

2. Configure the database in `.env`. For the default SQLite configuration, create the database file:

   ```sh
   touch database/database.sqlite
   php artisan migrate
   ```

3. Install Piper and the voice models as described in [SPEECH_SETUP.md](SPEECH_SETUP.md).
4. Start the development services:

   ```sh
   composer run dev
   ```

Open the application at the address shown by the development server, register an account, and use the dashboard to convert text to audio.

## Checks and production build

```sh
npm run build
npm run types:check
composer test
```

Speech synthesis runs locally after the Piper packages and models have been downloaded. See [SPEECH_SETUP.md](SPEECH_SETUP.md) for installation and licensing details.
