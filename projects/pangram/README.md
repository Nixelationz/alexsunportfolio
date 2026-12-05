# PANGRAM MAKER (Not the AI Detector)

Pangram - a sentence that uses all letters of the alphabet (eg. The quick brown fox jumps over the lazy dog)

This app checks typed text for every letter A-Z, lists missing letters, and includes an A-B-C word-start mode where word 1 should start with A, word 2 with B, word 3 with C, and so on.

The grammar feature is designed as a placeholder: it reports basic local cleanup items and clearly says when AI grammar checking has not been connected. No fake AI results are generated.

## Run from source

```bash
npm install
npm start
```

## Build Windows executable

```bash
npm install
npm run build:win
```

The packaged executable is written to:

```text
outputs/pangrammaker.exe
```

The build uses Node's single-executable app flow. It downloads the matching Windows Node runtime, embeds the pangram maker into it, and writes the final `.exe`.
