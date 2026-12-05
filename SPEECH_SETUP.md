# Local speech setup

The converter uses [Piper](https://github.com/OHF-Voice/piper1-gpl) locally. No speech API key is required. Install Python 3 and pip, then run these commands from the project directory:

```sh
python3 -m pip install --target storage/app/piper/python 'piper-tts==1.9.0'
PYTHONPATH=storage/app/piper/python python3 -m piper.download_voices --data-dir storage/app/piper/voices bn_BD-google-medium en_US-lessac-medium
```

Ensure the web server can read the installed files and can execute `python3`. The packages and voice models are stored under `storage`, which is not normally committed to Git, so repeat the setup on each deployment. Downloads require internet access; synthesis runs locally after setup.

The Piper engine is GPL-3.0. Voice models have their own licenses: consult the [Bangla model card](https://huggingface.co/rhasspy/piper-voices/blob/main/bn/bn_BD/google/medium/MODEL_CARD) and [English model card](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/lessac/medium/MODEL_CARD) before distribution or commercial use. Quality and pronunciation depend on the model.
