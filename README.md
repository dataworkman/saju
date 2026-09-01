# Saju web MVP

Premium, English-first Korean Four Pillars reading experience built as a Rails 8.1 server-rendered app.

## Run locally

```sh
bundle install
bin/rails server
```

Open `http://localhost:3000`.

## Architecture

- `SajuEngine` is the replaceable calculation boundary. It currently returns deterministic demo pillars; wire the reviewed `manseryeok` adapter here before production.
- `InterpretationRules` produces machine-readable findings before prose generation.
- `AIProvider` is the provider boundary for KIE AI or an official model.
- Reading input is never written to Active Record. The report is held in an in-memory cache for 15 minutes and deleted on first view.
- Personal fields are filtered from Rails logs.

## Before production

Validate the canonical methodology against benchmark charts (including solar-term, 子時, lunar/leap-month, DST, and U.S. time-zone cases), add a reviewed manseryeok adapter, use an encrypted short-TTL shared cache if horizontally scaling, enable HTTPS/security scanning, and add a production-safe AI provider with report schema validation.
