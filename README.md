# Mesh Tech Solutions

A responsive product showroom for printers, printer spare parts, consumables and service support. Customers collect products in a local enquiry list and contact Mesh Tech directly; the site does not accept orders or payments.

## Run locally

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
```

## Enquiry and contact configuration

Add the verified WhatsApp Business number in international digits only to `src/config/contact.ts`. Until configured, WhatsApp actions link visitors to the Contact page and do not create a `wa.me` URL. Add only confirmed telephone, email, location and operating hours to the same file.

Set `NEXT_PUBLIC_SITE_URL` to the approved canonical site origin before deployment. The sitemap uses this value; without it the sitemap stays empty rather than publishing a guessed domain.

The enquiry list is stored in the visitor's browser under `mesh-tech-enquiry-list`. Clicking the WhatsApp action opens a prefilled message in a new tab; the customer must review and send it themselves.

## Catalogue and assets

Product records live in `src/features/catalog/data/products.ts`. Include only confirmed model identifiers, specifications, compatibility or product-specific images. Product pricing and stock counts are not displayed or stored in the catalogue.

The confirmed Bizhub C308 photograph is at `public/images/products/printers/bizhub/bizhub-c308.jpg`. The fuser photograph is unidentified and is presented only as a generic fuser assembly. Missing product imagery uses a neutral icon fallback. Category imagery remains separate from model-specific product photography.

## Main pages

- `/` — showroom homepage
- `/products` — searchable, filterable catalogue
- `/printers` — printer listings grouped by manufacturer
- `/spare-parts` — spare part categories
- `/consumables` — ink, toner and consumable categories
- `/products/[slug]` — product detail and enquiry action
- `/enquiry` — locally persisted product selection
- `/services` — maintenance and service support
- `/contact` — verified contact details and enquiry routes

Legacy shopping URLs redirect to the enquiry list or relevant public page. There are no checkout, payment, order creation or tracking flows.
