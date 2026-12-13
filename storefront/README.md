# Nutrika storefront

E-commerce storefront for Nutrika, the functional food by Life Nutrics.
Next.js 16 (App Router, React 19), TypeScript and Tailwind CSS 4. Every page is
prerendered as static HTML; the cart runs in the browser.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint
npm run images     # regenerate public/images from ../Assets
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain in production so canonical URLs,
the sitemap and share images point to the right place.

## Where things live

| What | File |
| --- | --- |
| Products, bundles and prices | `src/lib/catalog.ts` |
| Delivery zones and rates | `src/lib/shipping.ts` |
| Company details, navigation | `src/lib/site.ts` |
| The 18 ingredients and focus areas | `src/lib/ingredients.ts` |
| FAQ content | `src/lib/faq.ts` |
| Cart state (localStorage) | `src/lib/cart-store.ts` |
| Colours, type scale, sheets | `src/app/globals.css` |

## Before launch

- **Prices** in `catalog.ts` are placeholders taken from a reseller listing
  (RM180 per box, RM320 for two). The four-box price is an assumption.
- **Shipping rates** in `shipping.ts` are placeholders. The regions and
  carriers follow the published shipping policy.
- **Payments and orders are not connected.** Checkout builds an order object
  and shows a confirmation page, but nothing is charged or stored. The
  integration point is `placeOrder` in
  `src/components/checkout/checkout-form.tsx`.
- **Product photography.** The source images in `../Assets` are 447 to 554 px
  wide. Replace them with high-resolution photography and run
  `npm run images`.
- **Health wording** should be reviewed against Malaysian food advertising
  rules. Copy is written to avoid disease and treatment claims.

## Connecting a backend

The catalogue follows Medusa's product and variant model (handles, variants,
prices in the smallest currency unit). To move to Medusa, replace the
functions exported from `src/lib/catalog.ts` with Store API calls and the
actions in `src/lib/cart-store.ts` with cart API calls. Components do not need
to change.
