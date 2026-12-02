# Saju web MVP

Premium, English-first Korean Four Pillars reading experience built as a Rails 8.1 server-rendered app.

## Run locally

```sh
bundle install
npm install
pip install reportlab
# Ubuntu/Debian Korean TrueType font used by the PDF:
# sudo apt install fonts-nanum
bin/rails db:prepare
bin/rails server
```

Open `http://localhost:3000`.

`reportlab` cannot read the Noto CJK `.ttc` collections (PostScript outlines). Use a TrueType font such as NanumGothic, or set `SAJU_PDF_FONT` to a `.ttf` or `.otf` path.

## Architecture

- `SajuEngine` is the replaceable calculation boundary. `manseryeok` 2.0.0 (KASI solar terms) is the source of truth for the four pillars. Fortuneteller supplies yongsin, ten gods, and period text from those same pillars. If the two ever disagree, the reading is refused.
- Birth time is the wall clock in the selected IANA time zone, including US and Korean daylight-saving time. True solar time then applies the city longitude and the equation of time. An unknown city still uses the time zone, and skips the longitude correction.
- Lunar dates, including leap months (윤달), are converted to a solar date once with `manseryeok` `lunarToSolar`. That solar date is what both the chart and the interpretation use.
- The day boundary defaults to `midnight`: the date changes at 00:00 of true solar time, so 23:00–23:59 keeps that day's day stem. Optional `day_boundary` values are `jasi` (the day changes at 23:00) and `splitJasi` (only the hour stem uses the next day). The form does not expose this switch.
- `InterpretationRules` produces machine-readable findings before prose generation.
- `AIProvider` is the provider boundary for KIE AI or an official model. The Gemini API key is sent in the `x-goog-api-key` header.
- Reading input is not written to application tables. The one-time report is encrypted (AES-256-GCM, key derived from `secret_key_base`), kept for 15 minutes, and deleted on first view.
- Development uses an in-process memory cache, so a report link works only in the process that created it. Production uses `solid_cache` in the primary database (`solid_cache_entries`) so multiple Puma workers can serve the same link. Run `bin/rails db:migrate` before production traffic.
- `/reading/generate` allows 5 requests per minute per IP.
- Personal fields are filtered from Rails logs.
- Engine output includes `normalized_input` and `calculation_trace` so methodology, time zone, day boundary, city resolution, and true-solar-time use can be audited without exposing it in public pages.
- Extra development hosts (a tailnet name, for example) belong in `RAILS_DEVELOPMENT_HOSTS`, not in source.

## Before production

Expand the city longitude table or replace it with a geocoder (unknown cities currently skip true-solar-time longitude correction). Fortuneteller's own solar-term table is not used for the four pillars; displayed luck ages come from manseryeok, while some fortuneteller timing text can still count days with fortuneteller's terms. PDF and email are still sent inside the request. Enable HTTPS/security scanning, and keep a production Gemini key with report schema validation.
