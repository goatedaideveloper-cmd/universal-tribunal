#!/usr/bin/env bash
set -euo pipefail

# UNIVERSAL TRIBUNAL — Video Asset Downloader
# Downloads all Pexels video assets listed in manifest.json into the correct folders.
#
# Usage:
#   cd website/assets/videos
#   bash download.sh
#
# Requirements: curl, python3 (for reading manifest.json)

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MANIFEST="$ROOT/manifest.json"

if ! command -v curl >/dev/null 2>&1; then
  echo "Error: curl is required." >&2
  exit 1
fi
if ! command -v python3 >/dev/null 2>&1; then
  echo "Error: python3 is required to read manifest.json." >&2
  exit 1
fi

echo "=== UNIVERSAL TRIBUNAL / ASSET DOWNLOAD ==="
echo "Manifest: $MANIFEST"
echo

python3 - "$MANIFEST" <<'PY' | while IFS=$'\t' read -r id file cdn download; do
import json, sys
m = json.load(open(sys.argv[1]))
seen = set()
for a in m['assets']:
    # skip reuse entries (same file/pexels id already scheduled)
    key = a['file']
    if key in seen:
        continue
    seen.add(key)
    cdn = a.get('cdn_url') or ''
    dl = a.get('download_url') or ''
    print(f"{a['id']}\t{a['file']}\t{cdn}\t{dl}")
PY
  out="$ROOT/$file"
  mkdir -p "$(dirname "$out")"

  if [ -f "$out" ] && [ "$(stat -c%s "$out" 2>/dev/null || stat -f%z "$out" 2>/dev/null || echo 0)" -gt 100000 ]; then
    echo "[SKIP] $id $file (already exists)"
    continue
  fi

  echo "[GET ] $id $file"
  tmp="$out.part"

  # Try CDN URL first, then Pexels download URL
  ok=0
  for url in "$cdn" "$download"; do
    if [ -z "$url" ]; then
      continue
    fi
    echo "       -> $url"
    if curl -L --fail --retry 3 --retry-delay 2 -A "Mozilla/5.0" -o "$tmp" "$url"; then
      mv "$tmp" "$out"
      ok=1
      break
    else
      rm -f "$tmp"
      echo "       !! failed, trying next URL..."
    fi
  done

  if [ "$ok" -ne 1 ]; then
    echo "[FAIL] $id $file (all URLs failed)" >&2
  else
    size=$(stat -c%s "$out" 2>/dev/null || stat -f%z "$out" 2>/dev/null || echo "?")
    echo "[OK  ] $id $file ($size bytes)"
  fi
  echo
done

echo "=== DONE ==="
echo "Review files in: $ROOT"
