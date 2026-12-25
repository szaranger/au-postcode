# au-postcode

Get the Australian state or territory for a postcode.

**[View website](https://szaranger.github.io/au-postcode/)**

Uses a bundled postcode dataset derived from [schappim/australian-postcodes](https://github.com/schappim/australian-postcodes) (snapshot `2026-05-27`) for postcode-level lookups, with a standard range fallback for postcodes not present in that dataset.

## Install

```bash
pnpm add au-postcode
# or
npm install au-postcode
```

## Usage

```ts
import { getStateByPostcode, getStatesByPostcode } from "au-postcode";

getStateByPostcode("3000"); // "VIC"
getStateByPostcode("2000"); // "NSW"
getStateByPostcode("0800"); // "NT"

// Border postcodes can span multiple states/territories
getStateByPostcode("2611"); // "Unknown Postcode" (ambiguous)
getStatesByPostcode("2611"); // ["ACT", "NSW"]
getStatesByPostcode("0872"); // ["NT", "SA", "WA"]

getStateByPostcode("0000"); // "Unknown Postcode"
getStatesByPostcode("0000"); // []
```

## API

### `getStateByPostcode(postcode: string): PostcodeLookupResult`

- `postcode` must be a 4-digit Australian postcode string (surrounding whitespace is ignored).
- Returns one of: `"ACT" | "NSW" | "NT" | "QLD" | "SA" | "TAS" | "VIC" | "WA" | "Unknown Postcode"`.
- Returns `"Unknown Postcode"` for invalid input, unknown postcodes, and **ambiguous multi-state postcodes**.

### `getStatesByPostcode(postcode: string): AustralianState[]`

- Returns all matching states/territories for a postcode.
- Returns `[]` for invalid or unknown postcodes.
- Returns multiple entries for border postcodes (e.g. `2611 -> ["ACT", "NSW"]`).

## Data and edge cases

- Postcode lookups are data-backed (bundled in `src/postcode-states.ts`) and include known multi-state border postcodes.
- For postcodes missing from the bundled dataset, the library falls back to standard Australian postcode ranges.
- True **address-level** disambiguation (same postcode, different state depending on locality/address) is out of scope for a postcode-only API; use `getStatesByPostcode()` to detect ambiguity and an address-level data source (e.g. Australia Post PAF / address validation API) when you need a definitive answer.

## Development

```bash
pnpm install
pnpm run lint
pnpm run typecheck
pnpm test
pnpm run build
```

### GitHub Pages deployment

Before deploying, a repository administrator must enable Pages in **Settings → Pages**
and select **GitHub Actions** as the build and deployment source. The deploy workflow
runs on pushes to `master` or `main` and can also be started from the Actions tab.
If a deployment failed before Pages was enabled, rerun the failed job after configuring it.

## License

ISC

Postcode data is derived from [schappim/australian-postcodes](https://github.com/schappim/australian-postcodes) (MIT-style "as-is", see upstream repository).
