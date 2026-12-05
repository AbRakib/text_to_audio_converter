<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Text to Audio</title>
    <link rel="stylesheet" href="{{ asset('vendor/flaticon/regular/rounded.css') }}">
    <style>
        *{box-sizing:border-box}body{margin:0;background:#f3f5fa;color:#182238;font:16px/1.5 system-ui,sans-serif}.wrap{max-width:740px;margin:8vh auto;padding:24px}.card{background:white;border:1px solid #e2e8f0;border-radius:5px;padding:32px;box-shadow:0 12px 40px #1528480d}h1{margin:0;font-size:2rem;line-height:1.15;letter-spacing:-.04em;display:flex;align-items:center;gap:10px}h1 i{display:inline-flex;align-items:center;color:#4f46e5;font-size:.8em;line-height:1}p{color:#64748b;margin:4px 0 28px}label{display:block;font-weight:600;margin:20px 0 8px}textarea,select{width:100%;border:1px solid #cbd5e1;border-radius:9px;padding:12px;font:inherit;background:white;color:inherit}select{appearance:none;-webkit-appearance:none;padding:12px 42px 12px 16px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 14px center;cursor:pointer;transition:border-color .2s,box-shadow .2s}select:hover{border-color:#818cf8}select:focus{border-color:#6366f1;box-shadow:0 0 0 3px #6366f11f;outline:none}textarea{min-height:200px;resize:vertical}textarea:focus{outline:2px solid #818cf8;outline-offset:2px}.language-field{flex:1;max-width:calc(50% - 13px)}.row{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-top:20px}.count{color:#64748b;font-size:.85rem}button,.download{border:0;border-radius:9px;background:#4f46e5;color:white;padding:12px 20px;font:600 1rem system-ui;cursor:pointer;text-decoration:none}button[type=submit],.download{display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:box-shadow .2s ease,transform .2s ease}button[type=submit]:hover:not(:disabled),.download:hover{background:linear-gradient(135deg,#4f46e5,#8b5cf6);box-shadow:0 4px 12px #4f46e533}button[type=submit] i,.download i{display:inline-flex;align-items:center;line-height:1}button:disabled{opacity:.6;cursor:wait}.result{margin-top:24px;padding-top:24px;border-top:1px solid #e2e8f0}audio{width:100%;margin-bottom:16px}.error{color:#b91c1c;margin:16px 0 0}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}.top a{color:#4f46e5;text-decoration:none;font-weight:600}@media(max-width:500px){.language-field{max-width:none}.card{padding:22px}.row{align-items:stretch;flex-direction:column}}
    .language-field,.text-field{position:relative}.language-field>label,.text-field>label{position:absolute;z-index:1;top:-8px;left:13px;margin:0;padding:0 5px;background:#fff;color:#52647f;font-size:12px;line-height:16px;font-weight:600}.language-picker{position:relative}.language-trigger{width:100%;display:flex;align-items:center;justify-content:space-between;background:#fff;color:#182238;border:1px solid #cbd5e1;border-radius:9px;padding:12px 16px;font:inherit;text-align:left}.language-trigger:hover{border-color:#818cf8}.language-trigger:focus-visible{outline:2px solid #818cf8;outline-offset:2px}.language-trigger i{width:20px;height:20px;color:#64748b;transition:transform .2s}.language-trigger[aria-expanded="true"] i{transform:rotate(180deg)}.language-options{position:absolute;z-index:10;top:calc(100% + 6px);left:0;right:0;padding:5px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;box-shadow:0 12px 28px #15284826}.language-option{display:block;width:100%;border:0;border-radius:6px;background:transparent;color:#182238;padding:10px 12px;font:inherit;text-align:left}.language-option:hover,.language-option:focus-visible{background:#f1f2ff;outline:none}.language-option[aria-selected="true"]{background:#eeedff;color:#4f46e5;font-weight:600}
    </style>
</head>
<body>
<main class="wrap">
    <div class="card">
        <h1><i class="fi fi-rr-volume" aria-hidden="true"></i><span>Give your words a voice.</span></h1>
        <p>Enter text, choose a language, and listen or download your audio.</p>
        <form id="speech-form">
            <div class="text-field">
                <label for="text"><i class="fi fi-rr-edit" aria-hidden="true"></i> Your text</label>
                <textarea id="text" name="text" maxlength="5000" required placeholder="Type or paste your text here..."></textarea>
            </div>
            <div class="count" id="count">0 / 5,000 characters</div>
            <div class="row"><div class="language-field">
                <label id="language-label"><i class="fi fi-rr-globe" aria-hidden="true"></i> Language</label>
                <div class="language-picker">
                    <input type="hidden" id="language" name="language" value="bn">
                    <button class="language-trigger" id="language-trigger" type="button" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="language-label language-value"><span id="language-value">Bangla</span><i class="fi fi-rr-angle-small-down" aria-hidden="true"></i></button>
                    <div class="language-options" id="language-options" role="listbox" aria-labelledby="language-label" hidden><button class="language-option" type="button" role="option" data-value="bn" aria-selected="true">Bangla</button><button class="language-option" type="button" role="option" data-value="en" aria-selected="false">English</button></div>
                </div>
            </div>
            <button type="submit"><i class="fi fi-rr-volume" aria-hidden="true"></i> <span>Convert to audio</span></button></div>
        </form>
        <p class="error" id="error" role="alert" hidden></p>
        <div class="result" id="result" hidden><audio id="audio" controls></audio><br><a class="download" id="download" download="speech.wav"><i class="fi fi-rr-download" aria-hidden="true"></i> Download audio</a></div>
    </div>
    <p style="text-align:center;font-size:12px;margin:16px 0 0"><a href="https://www.flaticon.com/uicons" style="color:#64748b">Icons by Flaticon</a></p>
</main>
<script>
    const form = document.getElementById('speech-form'), input = document.getElementById('text'), count = document.getElementById('count'), error = document.getElementById('error'), result = document.getElementById('result'), audio = document.getElementById('audio'), download = document.getElementById('download'), button = form.querySelector('button[type=submit]'), buttonText = button.querySelector('span');
    let audioUrl;
    const languageTrigger = document.getElementById('language-trigger'), languageOptions = document.getElementById('language-options'), languageValue = document.getElementById('language-value'), languageInput = document.getElementById('language');
    const closeLanguage = () => { languageOptions.hidden = true; languageTrigger.setAttribute('aria-expanded', 'false'); };
    languageTrigger.addEventListener('click', () => { const open = languageOptions.hidden; languageOptions.hidden = !open; languageTrigger.setAttribute('aria-expanded', String(open)); if (open) languageOptions.querySelector('[aria-selected="true"]').focus(); });
    languageOptions.addEventListener('click', event => { const option = event.target.closest('[role="option"]'); if (!option) return; languageInput.value = option.dataset.value; languageValue.textContent = option.textContent; languageOptions.querySelectorAll('[role="option"]').forEach(item => item.setAttribute('aria-selected', String(item === option))); closeLanguage(); languageTrigger.focus(); });
    document.addEventListener('click', event => { if (!event.target.closest('.language-picker')) closeLanguage(); });
    document.addEventListener('keydown', event => { if (languageOptions.hidden) return; const options = [...languageOptions.querySelectorAll('[role="option"]')]; if (event.key === 'Escape') { closeLanguage(); languageTrigger.focus(); } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); const direction = event.key === 'ArrowDown' ? 1 : -1; options[(options.indexOf(document.activeElement) + direction + options.length) % options.length].focus(); } });
    input.addEventListener('input', () => count.textContent = `${input.value.length.toLocaleString()} / 5,000 characters`);
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        error.hidden = true; result.hidden = true;
        if (!input.value.trim()) { error.textContent = 'Please enter some text.'; error.hidden = false; return; }
        button.disabled = true; buttonText.textContent = 'Converting...';
        try {
            const response = await fetch('{{ route('speech.convert') }}', { method: 'POST', headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content, 'Accept': 'application/json' }, body: new FormData(form) });
            if (!response.ok) { const data = await response.json().catch(() => ({})); throw new Error(data.message || 'Unable to generate audio. Please try again.'); }
            const blob = await response.blob();
            if (audioUrl) URL.revokeObjectURL(audioUrl);
            audioUrl = URL.createObjectURL(blob); audio.src = audioUrl; download.href = audioUrl; result.hidden = false;
            audio.play().catch(() => {});
        } catch (exception) { error.textContent = exception.message || 'Unable to generate audio. Please try again.'; error.hidden = false; }
        finally { button.disabled = false; buttonText.textContent = 'Convert to audio'; }
    });
</script>
</body>
</html>
