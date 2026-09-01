# Saju web MVP

Premium, English-first Korean Four Pillars reading experience built as a Rails 8.1 server-rendered app.

## Run locally

```sh
bundle install
bin/rails server
```

Open `http://localhost:3000`.

## Architecture

- `SajuEngine` is the replaceable calculation boundary. It uses `manseryeok` for the Four Pillars and wraps fortuneteller-derived yongsin, luck-cycle, and period analysis behind a Rails service.
- `InterpretationRules` produces machine-readable findings before prose generation.
- `AIProvider` is the provider boundary for KIE AI or an official model.
- Reading input is never written to Active Record. The report is held in an in-memory cache for 15 minutes and deleted on first view.
- Personal fields are filtered from Rails logs.
- Engine output includes `normalized_input` and `calculation_trace` so methodology, timezone, city resolution, and true-solar-time use can be audited without exposing it in public pages.

## Before production

Validate the canonical methodology against benchmark charts (including solar-term, 子時, lunar/leap-month, DST, U.S. time-zone cases, and international births), expand the city longitude table or replace it with a geocoder, use an encrypted short-TTL shared cache if horizontally scaling, enable HTTPS/security scanning, and add a production-safe AI provider with report schema validation.
