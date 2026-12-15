# Landing-page URLs and UTM tags

Every link to the site from a campaign, post or profile uses **https://** and UTM tags, so GA4 can attribute visits and leads to the right source. Use lowercase values with no spaces.

GA4 groups traffic into channels from `utm_source` + `utm_medium`:
- `utm_source=facebook` + `utm_medium=paid_social` → **Paid Social** (GA4 treats any medium starting with `paid` as paid)
- `utm_source=facebook` + `utm_medium=social` → **Organic Social**

## Facebook ads (Meta Ads Manager)

In each ad, set **Website URL** to:

```
https://wardconsultingco.com/
```

or, for an ad that should open on the form:

```
https://wardconsultingco.com/#contact
```

In the same ad, under **Tracking → URL parameters**, paste:

```
utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}
```

Meta fills in the `{{…}}` values when the ad is clicked. Give campaigns, ad sets and ads short lowercase names (for example `ai-consulting-dec`), because those names become the UTM values.

Before publishing, click **Preview URL** in Ads Manager and check that it opens `https://wardconsultingco.com/?utm_source=facebook&utm_medium=paid_social…`.

## Organic Facebook posts (from now on)

Put the link in the caption as a full URL. Facebook auto-links bare text like `wardconsultingco.com` as `http://` with no tags.

```
https://wardconsultingco.com/?utm_source=facebook&utm_medium=social&utm_campaign=organic_posts
```

The posts published or scheduled before December 15, 2026 use plain `wardconsultingco.com`. They are left as they are; that traffic appears in GA4 as facebook.com referral / Organic Social without a campaign name.

## Existing tagged links

| Where | URL |
|---|---|
| Facebook page "Contact us" button | `https://wardconsultingco.com/?utm_source=facebook&utm_medium=page&utm_campaign=contact_button#contact` |
| Google Business Profile website (suggested, once verified) | `https://wardconsultingco.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing` |

## Conversions

- GA4: `generate_lead`, fired once after a successful contact-form submission
- Meta Pixel: `Lead`, fired once after a successful contact-form submission
- Neither fires, and neither tool loads, for visitors whose browser sends Global Privacy Control.
