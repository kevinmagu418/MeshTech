# Product image guide

Product images are organized under `products/<category>/`. Catalogue image paths and descriptive alt text live in `src/features/catalog/data/products.ts`. Product photographs are category examples unless a verified model is explicitly named in the product record. Customers can confirm make, model, compatibility and availability with Mesh Tech Solutions over WhatsApp.

## Printers

- `products/printers/bizhub/bizhub-c308.jpg` — confirmed Konica Minolta bizhub C308 photograph.
- `products/printers/bizhub/bizhubc33501.jpeg` — Konica Minolta bizhub C3350i photograph.
- `products/printers/kyocera/kycoera.jpeg` — Kyocera printer photograph; exact model not specified.
- `products/printers/ricoh/ricoh.jpeg` — Ricoh printer photograph; exact model not specified.
- `categories/printers.jpg` — HP printer used only for general printer-category imagery.

## Spare parts

- `products/spare-parts/fuserassemblies.webp` — fuser assembly example used in the catalogue.
- `products/spare-parts/fuser-units/fuser-assembly.jpg` — additional fuser assembly photograph retained in the image library.
- `products/spare-parts/fuser-units/drumunits.webp` — drum unit example; the pictured Brother unit is not a compatibility claim.
- `products/spare-parts/pickupandfeedrollers.webp` — pickup and feed rollers.
- `products/spare-parts/transferrollers.webp` — transfer roller.
- `products/spare-parts/maintenance.webp` — maintenance kit with rollers.
- `products/spare-parts/ink-pads.webp` — waste ink pads.
- `products/spare-parts/ink-pumps.webp` — ink pump.
- `products/spare-parts/formatter.webp` — formatter board.
- `products/spare-parts/motorandsensors.webp` — printer motor example.
- `products/spare-parts/papertrays.webp` — paper tray unit.
- `products/spare-parts/fuser-units/lcd-display.webp` — LCD display panel.

## Consumables

- `products/consumables/tonercatridges.webp` — toner cartridge example.
- `products/consumables/inkcatridges.webp` — ink cartridge example.
- `products/consumables/tonerrefill.jpg` — toner refill powder example.
- `products/consumables/drumcartridges.avif` — drum cartridge example.

Product images use `object-fit: contain` inside fixed-aspect-ratio frames to keep the full item visible. Next.js image optimization is enabled; catalogue cards lazy-load and the product detail image loads with priority.
