#!/usr/bin/env bash
# Upload tech-terms.pls to ElevenLabs and read a sentence with it.
#   ELEVENLABS_API_KEY=... VOICE_ID=... ./examples/elevenlabs.sh
set -euo pipefail
cd "$(dirname "$0")/.."

dict=$(curl -sf https://api.elevenlabs.io/v1/pronunciation-dictionaries/add-from-file \
  -H "xi-api-key: $ELEVENLABS_API_KEY" \
  -F name=tech-terms -F file=@tech-terms.pls)
id=$(printf '%s' "$dict" | node -pe 'JSON.parse(require("fs").readFileSync(0)).id')
ver=$(printf '%s' "$dict" | node -pe 'JSON.parse(require("fs").readFileSync(0)).version_id')
echo "dictionary $id version $ver"

curl -sf "https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}" \
  -H "xi-api-key: $ELEVENLABS_API_KEY" -H 'Content-Type: application/json' \
  -d "{\"text\": \"Restart nginx, then check the pods with kubectl.\",
       \"model_id\": \"eleven_multilingual_v2\",
       \"pronunciation_dictionary_locators\": [{\"pronunciation_dictionary_id\": \"$id\", \"version_id\": \"$ver\"}]}" \
  -o elevenlabs.mp3
echo "wrote elevenlabs.mp3"
