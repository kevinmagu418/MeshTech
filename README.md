# MESH TECH SOLUTIONS — CUSTOMER-FACING E-COMMERCE WEB APPLICATION

## 1. Project Overview

Build a modern, professional, responsive e-commerce website for **Mesh Tech Solutions**, a business specializing in printers, printer spare parts, ink, toner and printing consumables.

The application will initially focus exclusively on the **customer-facing storefront**. Its purpose is to allow customers to explore the business's products, discover compatible printer components, interact with the shopping experience and simulate placing orders.

This is an initial frontend-focused implementation. Product information will come from locally defined static data. The application should nevertheless have functional interactions, reusable components and an architecture that can later be connected to real APIs, a database, payment services and inventory management.

The result should feel like a genuine technology retailer's website, not a generic e-commerce template.

## 2. Technology Stack

Use the following technologies:

- Next.js with App Router
- TypeScript
- Tailwind CSS
- shadcn/ui for reusable interface components
- Zustand for shopping cart state management
- Lucide React for icons
- React Hook Form and Zod for forms and validation
- Sonner for toast notifications
- Embla Carousel for carousels
- Poppins typography

Use the existing project configuration and installed dependencies. Avoid introducing unnecessary libraries.

## 3. Business Product Catalogue

The website should organize products into three primary shopping departments.

### A. Printers

Supported printer manufacturers and product families:

- Kyocera
- Ricoh
- Konica Minolta
- Bizhub (Konica Minolta product family)

Printer categories:

- Laser printers
- Colour printers
- Monochrome printers
- Multifunction printers

Products may be either:
- Brand new
- Refurbished

Product listings should support:
- Product name and model
- Manufacturer
- Product photographs
- Price
- Condition
- Availability
- Printer type
- Technical specifications
- Product description

Do not invent actual stocked printer models. Use clearly labelled demo catalogue entries until the client supplies the precise models and photographs.

### B. Printer Spare Parts

The client reports offering a broad range of printer spare parts, including:

- Fuser assemblies / fuser units
- Drum units / imaging units
- Pickup rollers
- Feed rollers
- Transfer rollers / transfer belts
- Maintenance kits
- Waste ink pads
- Maintenance boxes
- Ink pumps
- Formatter boards
- Power supply boards
- Printer motors
- Printer sensors
- Paper trays
- Duplex units
- Control panels / LCD displays
- Other printer spare parts

Supported manufacturers and product families include:
- Kyocera
- Ricoh
- Konica
- Minolta
- Bizhub

Important: Spare parts must support compatibility with individual printer models. Some parts can work with multiple models, so the product data structure must allow many-to-many compatibility relationships.

Never claim a spare part is compatible with a particular printer unless that compatibility has been verified.

### C. Ink, Toner and Consumables

Products offered include:

- Original ink cartridges
- Compatible / generic ink cartridges
- Original toner cartridges
- Compatible / generic toner cartridges
- Toner refill powder
- Drum cartridges

Supported brands:
- Kyocera
- Ricoh
- Konica Minolta
- Bizhub

Each listing should indicate whether it is original or compatible/generic.

## 4. Main Website Features

### A. Homepage

Create a polished landing page that introduces Mesh Tech Solutions and makes it easy for customers to start shopping.

Include:

- Main navigation bar
- Brand logo
- Prominent product search
- Shopping cart indicator
- Hero section with a strong headline and call-to-action
- Printer category highlights
- Spare-parts category highlights
- Ink and toner highlights
- Featured products
- Popular manufacturers
- Promotional product sections
- Printer maintenance services section
- Delivery information section
- Customer trust indicators
- Footer with contact information, navigation and useful links

The homepage should prioritize product discovery and conversion rather than excessive decoration.

### B. Product Catalogue

Create dedicated catalogue pages for:

- Printers
- Printer spare parts
- Ink and toner
- Individual product categories

Include functional:

- Product search
- Category filtering
- Brand filtering
- Price range filtering
- Printer condition filtering where relevant
- Original versus compatible filtering for consumables
- Sorting by price
- Sorting by newest
- Sorting by relevance
- Grid/list presentation where appropriate

Product cards should display:

- Product image
- Product name
- Brand
- Price
- Availability
- Condition or product type where relevant
- Quick-view or product-details action
- Add-to-cart action

Filters and search must actually work against the local product dataset.

### C. Product Details

Every product should have a dedicated detail page.

Include:

- Product image gallery
- Product title
- Manufacturer
- Price
- Availability status
- SKU placeholder
- Product description
- Technical specifications
- Product condition where applicable
- Compatible printer models where verified
- Quantity selector
- Add-to-cart button
- Related products
- Breadcrumb navigation

For spare parts, compatibility information should be particularly prominent.

### D. Printer Compatibility Finder

This is an important differentiating feature for Mesh Tech Solutions.

Customers should be able to find spare parts and consumables that work with their printers.

Create an interactive compatibility finder with:

1. Manufacturer selection
2. Printer model selection
3. Search or submit action
4. Matching compatible products
5. Clear message when no verified matches are available

Allow one product to be compatible with multiple printer models and one printer model to have multiple compatible products.

Do not assume that products from the same manufacturer are automatically compatible.

### E. Shopping Cart

Implement a functional shopping cart using Zustand.

Customers should be able to:

- Add products
- Remove products
- Increase quantities
- Decrease quantities
- View individual item prices
- View subtotal
- View total
- Continue shopping
- Proceed to checkout

The cart should update immediately when quantities change.

Use local browser persistence where appropriate so the cart can survive page refreshes.

### F. Checkout Simulation

Create a polished, multi-section checkout experience.

Customer information:
- Full name
- Phone number
- Email address

Fulfilment information:
- Delivery option
- Delivery address and location details

The business offers customer delivery. Keep fulfilment options configurable so an in-store pickup option can be introduced once confirmed.

Order summary:
- Products
- Quantities
- Subtotal
- Delivery fee placeholder
- Total amount

Payment interface:
- M-Pesa
- Card payment

For this initial version, payments must be simulated. Do not connect live payment gateways or collect real card details.

Validate the checkout form using React Hook Form and Zod.

### G. Order Confirmation

After a successful simulated checkout:

- Generate a demonstration order reference
- Display an order-success message
- Show purchased products
- Show order totals
- Show selected fulfilment method
- Provide a return-to-shopping action
- Clear the shopping cart

Make it clear that this is a demonstration order and not a real payment or transaction.

### H. Printer Maintenance Services

Mesh Tech Solutions also offers printer maintenance.

Create a customer-facing service section containing:

- Maintenance service introduction
- Types of support offered
- Call-to-action to request maintenance
- Contact information
- A simple service enquiry form

The form should validate customer input and show a simulated submission confirmation.

### I. Customer Contact and Support

Provide:

- Contact page
- Business contact information placeholders
- Email contact action
- Phone contact action
- WhatsApp contact action if the business confirms its official number
- Frequently asked questions
- Delivery information

Do not invent company contact details.

## 5. Navigation and Routes

Use a clean route structure similar to:

- `/` — Homepage
- `/products` — All products
- `/printers` — Printers
- `/spare-parts` — Printer spare parts
- `/consumables` — Ink and toner
- `/products/[slug]` — Product details
- `/categories/[slug]` — Individual categories
- `/compatibility` — Printer compatibility finder
- `/cart` — Shopping cart
- `/checkout` — Checkout
- `/order-confirmation` — Simulated order confirmation
- `/services` — Printer maintenance
- `/contact` — Contact information

Use meaningful page titles, clean URLs and breadcrumb navigation.

## 6. Design and User Experience

The design must be modern, professional, polished and suitable for a technology retailer.

Typography:
- Poppins
- Consistent font weights and hierarchy

Brand colours:
- Awaiting the business's final theme and brand colour specifications.
- Keep all colour values centralized using CSS variables and design tokens.
- Do not hardcode colours throughout individual components.
- Ensure the design can be re-themed easily.

Design principles:

- Strong visual hierarchy
- Clean spacing
- Consistent component styling
- High-quality product photography
- Professional product cards
- Smooth but restrained interactions
- Clear calls-to-action
- Responsive layouts
- Accessible colour contrast
- Proper loading, empty and error states

Make desktop and mobile experiences equally important.

Avoid:
- Generic AI-generated landing page layouts
- Excessive gradients
- Excessive animation
- Oversized unnecessary hero sections
- Cluttered product cards
- Inconsistent buttons and spacing
- Fake customer reviews or invented business claims

## 7. Product Data Structure

Keep all initial product information in static TypeScript data files.

Suggested structure:

`src/data/products.ts`

`src/data/categories.ts`

`src/data/brands.ts`

`src/data/printer-models.ts`

`src/types/product.ts`

The product type should accommodate:

- ID
- Name
- Slug
- SKU
- Brand
- Category
- Description
- Price
- Images
- Availability
- Product condition
- Specifications
- Original or compatible classification
- Compatible printer models
- Featured status

Separate product information from presentation components.

Build reusable product cards, filters, search components and product detail sections.

## 8. SEO Requirements

Search engine visibility is important, particularly for customers searching for printers and printer spare parts in Kenya.

Implement:

- Server-rendered product and category pages
- Unique page titles and descriptions
- Dynamic metadata for product pages
- Descriptive product URLs
- Open Graph metadata
- Sitemap
- Robots.txt
- Canonical URLs where appropriate
- Breadcrumb structured data
- Product structured data where product information is accurate
- Optimized images
- Semantic HTML
- Descriptive image alt text

The website should be structured to support searches related to printer sales, printer spare parts, toner, ink cartridges and printer maintenance in Kenya.

Do not fabricate prices, availability, ratings or business information for SEO.

## 9. Scope Restrictions — Initial Version

This phase is exclusively for the customer-facing storefront.

Do not build:

- Staff mobile application
- Driver application
- Logistics management dashboard
- Admin dashboard
- Real authentication
- Real database integration
- Live inventory management
- Real M-Pesa integration
- Real card payment processing
- Real order processing
- Live delivery tracking
- Supplier management

All product data should be static, and all customer interactions should use realistic frontend simulations.

However, write clean, modular and API-ready code so these systems can be integrated later.

## 10. Expected Development Quality

- Use TypeScript throughout.
- Follow Next.js App Router conventions.
- Use reusable components rather than duplicating layouts.
- Separate data, state management and UI.
- Use server components by default and client components only where interactivity is needed.
- Implement proper form validation.
- Handle empty states and invalid user input.
- Make interactive controls genuinely functional.
- Ensure responsive behaviour at common screen sizes.
- Avoid unnecessary dependencies.
- Keep the code maintainable and easy to extend.

## 11. Development Objective

The immediate goal is to deliver a complete, polished and interactive customer-facing e-commerce prototype for Mesh Tech Solutions.

A customer should be able to discover printers, browse spare parts, search for compatible components, explore consumables, add items to a cart and complete a simulated checkout.

The prototype should be convincing enough for the business owner to explore and evaluate before we proceed to backend development, actual inventory integration, payment processing and the separate staff logistics application.

**Prioritize quality of execution, realistic commerce interactions, clear product discovery and a premium customer experience.**