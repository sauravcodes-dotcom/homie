# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

USC students looking for somewhere to live near campus: a sublease, a lease takeover, a room in a shared place, or a spot replacing a departing roommate. They mostly browse on phones, between classes or late at night, often under deadline pressure (semester start, study abroad, graduation). Students posting a listing are a secondary audience. (Confirmed: "students looking" is primary.)

## Product Purpose

HOMIE is a student housing network for USC. It replaces group chats, spreadsheets and sketchy listings with one place that holds the room, the roommates and the truth about the building. Success: a student finds a place and people they can live with, quickly, without getting scammed or stuck with a bad building or roommate.

## Positioning

A first-time visitor should believe all of these within seconds (confirmed: "all of them"):

- **Matches are honest.** Every listing and roommate is scored on rent, dates, walk to campus, habits and roommate personality, and every score shows its reasons. Sketchy listings are flagged.
- **Buildings are known.** Resident reviews of buildings near campus, with sample sizes and recurring issues, and a public-review summary when HOMIE reviews are thin.
- **It is only Trojans.** Sign-in with a USC email; a closed network of students.

## Operating Context

Students compare places against the academic calendar (spring, summer, fall, a full academic year), walk time to campus buildings, roommates' habits and personality, and rent against what nearby places cost. They message listers and potential roommates in the app and review people and buildings afterwards. Football Saturdays and the time of day in Los Angeles are part of campus life.

## Capabilities and Constraints

- Discover (swipe deck for listings and roommates), Find my match (form and plain-English AI search), listings with filters, listing detail with fair-price check, red flags, walk-to-class route and roommate personality, building pages with review insights and 3D flyover, 3D/flat map, saved, messages with typing and read receipts, person profiles and reviews, onboarding quiz, posting a listing, admin verification, command palette.
- Next.js 16 App Router frontend, FastAPI backend; the API contract must not break.
- Sign-in is a 6-digit code sent to a USC email.
- Demo data is synthetic and labelled; listings without photos get illustrated rooms.

## Brand Commitments

- Name: HOMIE. Tagline in use: "Find your place. Find your people."
- USC cardinal (#990000) and gold (#FFCC00) are binding brand colors (confirmed).
- HOMIE is a student project not affiliated with USC: no official USC logos, seals or trademarked marks.

## Evidence on Hand

- Synthetic demo data: ~3,000 demo listings, sample buildings and reviews, sample roommate profiles (labelled demo).
- Screenshots in `docs/screenshots/`.
- No real testimonials, user counts, press or partnerships exist; none may be invented.

## Product Principles

1. Show the reasons, not just the score.
2. Truth over persuasion: flag risks, label demo data, never invent claims.
3. Fast on a phone between classes.
4. Feels like campus, not like a generic rental portal.
