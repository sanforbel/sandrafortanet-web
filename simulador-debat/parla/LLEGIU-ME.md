# Escriu i corregeix: peces i llicències

**La part de veu està amagada des del 2 de gener de 2027** (`VEU = false` en `parla.js`). `asr-worker.js`, `tts-worker.js`, `matxa-*` i `ort-wasm-*` no es carreguen. La versió amb veu és en la branca `simulador-debat-amb-veu-2027-01-02`.

- `regles.js`: regles de correcció, explicacions en quatre llengües i frases d'ajuda. És el fitxer que convé revisar i ampliar.
- `motor.js`: correcció, pauses, entonació i preparació del text per a la veu.
- `parla.js`: interfície.
- `asr-worker.js`: transcripció amb Whisper small (OpenAI, llicència Apache 2.0) i Transformers.js (Apache 2.0). El model es baixa de Hugging Face.
- `tts-worker.js`: veu Matxa-TTS v2, del Barcelona Supercomputing Center.
- `matxa-*.onnx` i `matxa-temps.json`: **fitxers modificats**. Són l'estructura del model Matxa-TTS v2 dividida en tres parts perquè arranque més de pressa. Els pesos es baixen del repositori oficial del BSC. Només per a usos no comercials i amb les restriccions d'ús de `LLICENCIA-MATXA.md`.
- `speller.js`: Hunspell compilat per al navegador (hunspell-asm, MIT; Hunspell, LGPL/GPL/MPL).
- `ca-valencia.aff` i `ca-valencia.dic`: diccionari valencià de Softcatalà (GPL 2.0 o LGPL 2.1).
- `ort-wasm-*`: ONNX Runtime Web (MIT).

El text de l'alumnat es processa només en la memòria del navegador. El fitxer `_headers` de l'arrel impedix que la pàgina connecte amb cap lloc que no siga esta web o Google Fonts.
