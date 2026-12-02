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
# The development server also runs Solid Queue. In production, run bin/jobs
# or set SOLID_QUEUE_IN_PUMA=1.
```

Open `http://localhost:3000`.

`reportlab` cannot read the Noto CJK `.ttc` collections (PostScript outlines). Use a TrueType font such as NanumGothic, or set `SAJU_PDF_FONT` to a `.ttf` or `.otf` path.

## Architecture

- `SajuEngine` is the replaceable calculation boundary. `manseryeok` 2.0.0 (KASI solar terms) is the source of truth for the four pillars. Fortuneteller supplies yongsin, ten gods, and period text from those same pillars. If the two ever disagree, the reading is refused.
- Birth time is the wall clock in the selected IANA time zone, including US and Korean daylight-saving time. True solar time then applies the city longitude and the equation of time. An unknown city still uses the time zone, and skips the longitude correction.
- Lunar dates, including leap months (윤달), are converted to a solar date once with `manseryeok` `lunarToSolar`. That solar date is what both the chart and the interpretation use.
- The day boundary defaults to `midnight`: the date changes at 00:00 of true solar time, so 23:00–23:59 keeps that day's day stem. The form offers `jasi` (the day changes at 23:00) and `splitJasi` (only the hour stem uses the next day).
- City longitude comes from the built-in table (including Los Angeles, Denver, Chicago, New York, Seoul, and London, plus Korean names). An optional longitude field covers cities that are not listed. East is positive.
- Major-luck start age and the 10-year periods come from manseryeok's KASI solar terms, including inside the interpretation.
- `InterpretationRules` produces machine-readable findings before prose generation.
- `AIProvider` is the provider boundary for KIE AI or an official model. The Gemini API key is sent in the `x-goog-api-key` header.
- Reading input is not written to application tables. The one-time report is encrypted (AES-256-GCM, key derived from `secret_key_base`), kept for 15 minutes, and deleted on first view.
- PDF generation and email run in a Solid Queue job. The browser shows a status page while that job runs. The job argument is only a random token. Birth details and the email address are encrypted in the cache and removed when the job finishes.
- Development and production both use `solid_cache`, so a report link works across processes. Run `bin/rails db:migrate` so `solid_cache_entries` and the Solid Queue tables exist. In development, Puma also runs the queue. In production, set `SOLID_QUEUE_IN_PUMA=1` or run `bin/jobs` next to the web process.
- `/reading/generate` allows 5 requests per minute per IP.
- Personal fields are filtered from Rails logs.
- Engine output includes `normalized_input` and `calculation_trace` so methodology, time zone, day boundary, city resolution, and true-solar-time use can be audited without exposing it in public pages.
- Extra development hosts (a tailnet name, for example) belong in `RAILS_DEVELOPMENT_HOSTS`, not in source.

## Before production

Unknown cities still need a longitude; there is no external geocoder. Enable HTTPS/security scanning, and keep a production Gemini key with report schema validation. In production, run a Solid Queue worker (`bin/jobs` or `SOLID_QUEUE_IN_PUMA=1`) or readings stay on the status page.
