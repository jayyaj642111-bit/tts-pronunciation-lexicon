#!/usr/bin/env bash
# Store tech-terms.pls as an Amazon Polly lexicon and read a sentence with it.
#   ./examples/polly.sh            (uses your default AWS profile and region)
set -euo pipefail
cd "$(dirname "$0")/.."

aws polly put-lexicon --name techterms --content file://tech-terms.pls
aws polly synthesize-speech --lexicon-names techterms --engine neural --voice-id Joanna \
  --output-format mp3 --text "Restart nginx, then check the pods with kubectl." polly.mp3
echo "wrote polly.mp3"
