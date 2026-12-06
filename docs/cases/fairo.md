# Fairo — verified case file

Source of truth for the Fairo case study. Every fact below was confirmed by Denys in an interview on 2026-12-06 or comes from a linked public source. Do not add facts that are not here.

## Product
- Mobile app for freelancers and sole proprietors (Ukrainian FOP): invoicing, bookkeeping, tax reporting.
- Owned by Raiffeisen Bank International (RBI). Built by Creative Dock. Source: [Raiffeisen Bank Ukraine, 26.08.2020](https://raiffeisen.ua/en/news/fairo-v-ukrani-zapushcheno-noviy-dodatok-shcho-spriyaye-pidvishchennyu-efektivnosti-ta-dohodiv-fizichnih-osib--pidpriyemciv-frilanseriv-1176)
- Markets: Ukraine first, then Romania. Source: [Business Review, 09.09.2021](https://business-review.eu/tech/it/fairo-the-mobile-banking-app-designed-for-romanian-freelancers-and-their-business-needs-223080)

## Role
- Product Designer, through the agency Qream (Qream may be named on the site).
- Final design decisions: Design Lead.

## Team
- Design Lead, Product Owner, a Product Manager for each feature, developers.
- No developer count. No other designers are named.

## Timeline
- Started May 2020. About 6 months, 2020. No exact end month.
- First internal version (MVP) focused on Invoicing.
- Public launch in Ukraine in 2020 with invoicing and bookkeeping; tax reporting came after (Raiffeisen, 26.08.2020). Denys does not remember the exact order, so the site uses no exact months.
- Denys designed Bookkeeping and Reporting, handed over the designs and left before they shipped. Do not say he worked "through launch" of these features.

## Starting point
- A few scattered screens in an old UI, some only as wireframes. Only mockups, no live app.
- No consistency and no design language.

## What Denys did
- Design system from scratch and a new visual style; localization support in the system.
- Moved the old screens into the new style and designed new screens with it.
- Screen states: empty, error, loading, and other edge cases.
- MVP areas: onboarding (registration, ID and business verification, AML step, e-signature, contract), profile, bank account connection, settings, Invoicing.
- Invoicing: new and existing clients, international clients, multiple currencies and languages, Act of Completion.
- Bookkeeping: transaction list, manual entries, linking transactions to invoices, taxable / non-taxable states.
- Reporting: tax and ESV (social contribution) reports, deadlines, payments, submission statuses.
- Regular calls with the PM of each feature.
- AML is shown as one onboarding step, not as a separate achievement.

## Key decision: navigation that grew with the product
Team decision; write "we".
1. MVP: Home, Get paid, My Profile. Get paid was the main action because invoicing was the only feature.
2. + Bookkeeping: structure by function: Invoices, Bookkeeping, Settings. Home became Invoices, profile moved into Settings. A separate Get paid button was dropped.
3. + Reporting: Invoices, Bookkeeping, Reporting, Settings. The new section was added without rebuilding the structure.

## Research
- Audit of the existing mockups, competitor analysis, stakeholder feedback.
- Competitors are not named (not remembered).
- No user interviews or usability tests.

## Results
### Product results (not Denys's personal results)
Always label as product results with the source.
- 158,000 logins in Ukraine; 51,000 logins in Romania; 3,500 tax reports submitted in Ukraine. Source: [Creative Dock case study](https://www.creativedock.com/case-study/fairo) (no period given; checked 2026-12-06).
- More than 30,000 registered users in Ukraine. Source: Business Review, 09.09.2021 (link above).
- Not used as a metric: "invoice in 60 seconds" — a product claim, not a measurement.

### Personal
- The design system was later used by other designers on the team.
- Positive feedback is not mentioned (no named source).

## After Denys left
Not described on the site (Denys's decision). Do not write about expansion, suspension or closure.
