#!/usr/bin/env python3
"""Fix locale JSON files:
1. Remove broken sed-inserted log_level_* / logcat_no_logs lines (they were
   inserted inside the nested "settings" object without a trailing comma,
   breaking JSON validity).
2. Copy keys from the nested "settings" object to root level so that
   t("settings_filter_logs") etc. resolve without a namespace prefix.
3. Validate all JSON files parse correctly.
"""
import json
import re
import sys
from pathlib import Path

LOCALES_DIR = Path(__file__).parent.parent / "public" / "locales"
LOCALES = ["it", "en", "de", "es", "fr"]

# Lines inserted by the broken sed command (identical in all files)
BROKEN_PATTERNS = [
    re.compile(r'^  "log_level_all": "Tutte",$'),
    re.compile(r'^  "log_level_debug": "Diagnostica",$'),
    re.compile(r'^  "log_level_info": "Info",$'),
    re.compile(r'^  "log_level_warn": "Avviso",$'),
    re.compile(r'^  "log_level_error": "Errore",$'),
    re.compile(r'^  "logcat_no_logs": ".*"$'),
]

for locale in LOCALES:
    path = LOCALES_DIR / locale / "translation.json"
    lines = path.read_text(encoding="utf-8").splitlines(keepends=False)
    kept = []
    for line in lines:
        if any(p.match(line) for p in BROKEN_PATTERNS):
            continue
        kept.append(line)
    # Also remove the redundant root-level log keys added earlier to it/
    text = "\n".join(kept)
    if not text.endswith("\n"):
        text += "\n"
    data = json.loads(text)

    # Copy nested settings object keys to root level
    nested = data.get("settings", {})
    for key, value in nested.items():
        if key not in data:
            data[key] = value

    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    json.loads(path.read_text(encoding="utf-8"))  # validate
    print(f"{locale}: OK")

print("All locale files fixed and validated.")