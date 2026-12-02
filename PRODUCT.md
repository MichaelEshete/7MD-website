# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

MERN, chosen by the user on 2026-12-01: React 19 + React Router 7 + Tailwind CSS v4 (Vite) in `client/`, Express + MongoDB (Mongoose) in `server/`. Shared page titles and enquiry rules live in `shared/`. The earlier static HTML/CSS/JS version is kept in `legacy/` for reference. Brand tokens are Tailwind `@theme` values in `client/src/index.css`; textile pieces (tibeb bands, loom, cloth) are a small CSS component layer there.

## Users

Primary: prospective investors and partners (co-investors, banks, business partners) deciding whether 7MD Corporation is credible, well-governed and worth a conversation. They read the plan to understand scope, capital discipline and sequencing.

## Product Purpose

The public website of 7MD Corporation, a proposed international diversified holding company operating in the United States and Ethiopia. It presents the preliminary business and investment plan: seven strategic sectors, two first priorities, the $1,000,000 founder capital plan, share structure, community programs and a four-phase roadmap. Success: an investor leaves understanding what 7MD is, where the money goes first, how growth is phased, and how to start a conversation.

## Positioning

A founder-capitalized holding company bridging the US and Ethiopia that starts narrow (agribusiness 40%, real estate 35%) and adds five more sectors only as governance and revenue mature. Community-owned ventures (employee-owned coffee shops, daycare, recognition programs) sit alongside the commercial sectors.

## Operating Context

Visitors arrive from a shared link or introduction, often on a phone, and may forward pages to colleagues. The site is a plan, not an operating business: no products to buy, no live operations to show.

## Capabilities and Constraints

- Pages: Overview, Seven sectors, Agribusiness, Real estate, Health, Education, Community, Capital, Roadmap.
- Seven sectors: Agribusiness & Farm Development; Manufacturing; Health; Education; Mining; Real Estate; Technology, Innovation & Finance. Only Agribusiness and Real Estate start first.
- Capital: $1,000,000 founder investment, 100% founder-owned; 10,000 authorized shares at $100. Allocation: Agribusiness 40% ($400,000), Real Estate 35% ($350,000), Working Capital 20% ($200,000), R&D 5% ($50,000).
- Every page must carry the status disclaimer: "Preliminary business and investment plan, subject to legal registration, feasibility studies, regulatory approvals and final corporate authorization." The capital page adds: "It is not an offer to sell shares."
- Undecided: contact details (email, phone, address), founder name/bio, legal entity jurisdiction. Do not invent them; contact affordances use a clearly marked placeholder until supplied.

## Brand Commitments

- Name: 7MD Corporation. "The 7 in 7MD" refers to the seven sectors.
- The user chose to keep the existing visual world from the source artifact: Ethiopian woven tibeb bands in green, gold and red on white cotton cloth.
- Logo: on 2026-12-01 the user chose concept "02" from a sheet of ten logo concepts. It is a skyline of six towers (navy, navy, a navy tower carrying a cross-stitched tilet panel of stepped diamonds, drawn from an embroidery reference the user supplied, gold, green, green) over a green arc, with a "7MD" wordmark in which the 7 is navy, the M green and the D gold, over spaced "CORPORATION" caps. It is redrawn as vector: `client/public/assets/mark.svg` (favicon, on a light tile) and inline SVG `.mark` in the header and footer. The wordmark is live HTML text. This replaces the woven "7" mark of 2026-11-30. Logo files for use outside the site (2026-12-02): `client/public/assets/logo.svg` / `logo.png` (light backgrounds) and `logo-on-dark.svg` / `logo-on-dark.png` (mark on a light tile), with the wordmark outlined; rebuild them with `tools/make_logo.py`. The unrelated earlier "7MD and Ship" image is kept at `legacy/old-logo-7md-and-ship.png`.

## Evidence on Hand

- Source content: the 7MD artifact (all copy reproduced from it).
- Images: `client/public/assets/mark.svg` (logo), `assets/aerial.jpg`, `assets/campus.jpg`, `assets/lobby.jpg` (concept renderings for the Ethiopia Medical Smart City; must be labeled illustrative).
- Absent, never fabricate: testimonials, track record, partners, revenue, valuations, team bios, press, registration numbers.

## Product Principles

1. Discipline over breadth: show two priorities first, the other five as later phases.
2. Every number is sourced from the plan and stated exactly.
3. Plan language, not achievement language: "proposed", "planned", "vision".
4. Legal status is always visible, never buried.
5. Rooted in both countries: Ethiopian identity with international standards.

## Accessibility & Inclusion

WCAG 2.2 AA. Readable on low-bandwidth mobile connections in Ethiopia: keep the visitor bundle lean (about 100 KB gzipped JS; the admin inbox is split out), images compressed and lazy-loaded.
