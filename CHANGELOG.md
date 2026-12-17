# Cookies & Chaos Changelog
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]
- Shopping cart with the Stripe Checkout API, so customers pick flavors from a list

## [1.0.1] - 2026-12-16
### Changed
- Order Now buttons jump to "Choose a box to order" instead of the flavor list.
- Flavor section renamed "Our flavors", and its text says to choose a box to order.
- After Order Now, a highlight appears around the four boxes for a few seconds, then fades.

## [1.0.0] - 2026-12-16
### Added
- Added a single-page site in plain HTML, CSS, and JavaScript. Works on desktop and mobile.
- Added a loading screen: a cookie gets eaten bite by bite from 0% to 100%.
- Added a home screen: a cookie jar tipped on its side. Four cookies roll out in nav order (Menu, How to Order, About, Contact) and link to their sections.
- Added five flavors for users to choose from: Red Velvet, Banana Pudding, Sprinkles, Cookies and Cream, and a seasonal Mystery Cookie.
- Added box pricing for users: 5-pack $22, half dozen $26, 10-pack $42, dozen $48. Each button goes to a Stripe Payment Link, and customers choose flavors at checkout.
- Added a How to Order, Delivery (Atlanta area, 7 days ahead, flat $10), About, FAQ (with refund policy), and Contact sections.

### Changed
- Calm palette: cream, brown, and caramel.
- Home, About, and FAQ fill the screen when you jump to them.
- The page always opens at the top, even after a refresh.

### Fixed
- Loading screen was skipped on repeat visits. It now always plays.

### Notes
- Prices in Stripe and on the site are separate. Change both.
