# Radiant 34 studio preview

Issue [6](https://github.com/dakande85-bit/radiant-34-brand/issues/6) governs this branch. Production and backup/original-clothing-20261209 are independent. The former clothing scripts and endpoints are archived in legacy-public and legacy-api. The original source manifests and commerce client are retained for history only. No storefront imports them.

## Test

Use Node 24, npm ci, npx playwright install chromium webkit, npm run lint and npm run build. Start npm run preview and run npm test in a second terminal. PREVIEW may point at a Vercel review URL instead. Browser screenshots are local to proof/. The WebKit profile simulates an iPhone and does not replace physical device review.

## Before launch

- Ten supplied originals cover seven pieces. Still missing are the hoodie can holder, tree napkin holder, coffee station, Santa treat holder and gift sack. Inspect usage rights, especially branded controller and hoodie examples and the figurine screenshot. Use public/products/README.md to name approved angles. The build hashes identical files and picks the first instance. Verify the gallery order, alt text and full product visibility for each item.
- The model follows photo 8. Verify dimensions and hidden sides before approving. The model and remaining line studies are illustrative. Sachets appear once printing is complete. The animation displays 220 height steps and does not generate printer instructions.
- Approve prices, availability, shipping, terms and the process for manually handling designs. Briefs currently download locally. There is no remote collection of customer data.
- Before enabling payments, implement and validate PayPal sandbox order creation, server-side amounts, capture verification and manual fulfilment. No payment credentials or live orders are needed for this preview.
- Promote only with explicit owner approval.

