# SENTRIS Studio

[Open the solar telemetry workspace](https://sentris-studio.vercel.app/)

Inspect inverter readings, compare raw and decoded signals, and save reviewed register mappings. Choose **Open a CSV locally** and **Explore sample data** to try the analysis without an account.

## Data and model

Use a CSV with one numeric column per register, 16–20,000 evenly spaced rows and up to 128 registers. Timestamps are optional. A browser-based random forest suggests measurements and divisors. It marks uncertain signals as unknown. The model uses synthetic training data. Verify suggestions against device documentation or independent readings before relying on them.

## Deployment

1. Install Node.js 22 and run `npm install`.
2. Initialize a fresh Neon PostgreSQL database with `schema.sql`.
3. Set `DATABASE_URL` and `GOOGLE_CLIENT_ID` in the Vercel project environment. Add the HTTPS deployment origin to the Google web client's authorized JavaScript origins.
4. Deploy the repository root to Vercel. The build runs `node build.cjs` to generate the model in public/forest21.js. The API requires HTTPS and same-origin requests.

Run `node --test test.cjs` for offline checks. Keep database credentials and logger keys outside source control. The logger keeps only the latest window per account.
