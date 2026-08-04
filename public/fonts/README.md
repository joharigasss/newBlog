# Fonts

- `noto-sans-jp-subset.woff2` — Noto Sans JP subset of characters used in `src/` (+ basic Latin/punctuation).
- Rebuild after large content additions:

```bash
# 1) refresh unicodes from source
node scripts/build-font-subset.mjs   # or regenerate unicodes as in NOTES
# 2) pyftsubset against the full TTF
```

Source OFL font: https://github.com/google/fonts (Noto Sans JP)
