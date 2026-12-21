# Good Vibes Baazar

Shop website: goodies are $7 each, the gift bag is free, pay with Stripe.

## What to edit
- `public/catalog.js`: items, goodie price, sold out, delivery price, tax, and the on/off switch for real sales
- `public/index.html`: home page words and the team profiles (search for `TEAM`)
- `public/images/`: photos. Each photo's name matches the item's `id` in `catalog.js`

## Put it online
1. Upload everything in this folder to a GitHub repository.
2. In Netlify, import that repository. The settings fill in by themselves.
3. In Netlify, add an environment variable named `STRIPE_SECRET_KEY` with your Stripe **test** secret key, then redeploy.
4. Order a bag with Stripe's test card: `4242 4242 4242 4242`, any future date, any CVC.

Never put the Stripe secret key in any of these files.

## Before real sales
In `public/catalog.js`: set `deliveryFee` and `tax`, then change `readyToSell` to `true`.
Then swap the test key in Netlify for the live key and redeploy.
The site refuses real payments until `readyToSell`, `deliveryFee` and `tax` are all set.

## Where orders show up
Stripe > Payments. Open a payment to see the goodies, gift bag, gift message and delivery address.
Items don't sell out on their own, so change `soldOut` to `true` when you run out.

If you change `goodiePrice`, also change the "$7" wording in `public/index.html` and `public/build.html`.
