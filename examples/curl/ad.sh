#!/usr/bin/env bash
# Bazoš Ad API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./ad.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/bazos/ad" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://auto.bazos.cz/inzerat/227906542/vw-sharan-20tdi-110kw-manual-7-mist-tazne-vyhrev-navigace.php
