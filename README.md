# STELLAR GUIDE

[![HTML5](https://img.shields.io/badge/HTML5-static-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-responsive-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

> A cinematic, browser-only constellation explorer for curious eyes and clear night skies.

STELLAR GUIDE is a static frontend project for browsing constellation facts, exploring seasonal visibility, recording observations, and trying a playful cosmic identity experience. It uses HTML, CSS, vanilla JavaScript, and the browser's `localStorage`; it does not use a backend, database, framework build step, or external authentication service.

## Contents

- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Technologies](#technologies)
- [Project structure](#project-structure)
- [Run locally](#run-locally)
- [How the features work](#how-the-features-work)
- [Data storage and privacy](#data-storage-and-privacy)
- [Project status](#project-status)
- [Limitations](#limitations)
- [Acknowledgements and image attribution](#acknowledgements-and-image-attribution)
- [Developer](#developer)

## Overview

The project makes a large constellation catalogue approachable through a responsive cosmic interface. Its objectives are to:

- present constellation facts and mythology in an engaging visual format;
- help users explore visibility data by month and hemisphere;
- provide a lightweight browser-only account, favourites, history, and observation experience; and
- demonstrate responsive interaction design without a server or external authentication service.

## Features

| Feature | What it does |
| --- | --- |
| Home and constellation exploration | Searches and filters the catalogue, opens constellation details, reveals a random constellation, and records observation notes. |
| Sky Finder | Filters the static visibility data by month and hemisphere. An optional location value is shown as a local label only. |
| Cosmic Identity | Uses entered birth date/time values with the static zodiac and nakshatra presentation in the page. |
| Registration and login demo | Creates a browser-local demo account, signs in, or continues in guest mode. |
| Favourites | Saves constellation names in the current browser for signed-in users. |
| Viewing history | Records opened constellations for a signed-in demo user and provides a clear-history action. |
| Observation log | Saves and deletes personal sky notes in the current browser. |
| Developer profile | Shows Lasya's existing public GitHub and LinkedIn links on the Contact page. |
| UI-only contact form | Checks the fields, shows a local confirmation toast, and clears the form; it does not transmit messages. |

## Screenshots

No screenshots are committed to this repository yet. The placeholders below are an intentional capture checklist for screenshots of the actual running website; replace a placeholder with a real screenshot only after capturing that page locally.

| Page | Screenshot placeholder |
| --- | --- |
| Home / constellation exploration | `Screenshot placeholder — capture index.html after opening the exploration section.` |
| Sky Finder | `Screenshot placeholder — capture skyfinder.html with a month and hemisphere selected.` |
| Cosmic Identity | `Screenshot placeholder — capture identity.html after a test input is entered.` |
| Login / registration demo | `Screenshot placeholder — capture login.html without exposing real personal data.` |
| Favourites and history | `Screenshot placeholder — capture only with disposable demo data.` |
| Contact / developer profile | `Screenshot placeholder — capture contact.html and the UI-only form state.` |

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`

## Project structure

```text
Frontend_Project/
├── index.html              # Home, exploration, random constellation, observations
├── skyfinder.html          # Month and hemisphere visibility tool
├── identity.html           # Cosmic Identity experience
├── favourites.html         # Favourites and tabbed history view
├── history.html            # Dedicated viewing history page
├── contact.html            # Developer profile and UI-only contact form
├── login.html              # Registration, sign-in, and guest-mode demo
├── style.css               # Shared visual system, responsive layout, and animations
├── script.js               # Home-page interactions and browser-only state helpers
├── page-utils.js           # Shared subpage navigation, modal, favourites, and history helpers
├── constellations.js        # Constellation, visibility, zodiac, and star-fact data
├── images/                 # Bundled constellation PNG assets
├── .gitignore              # Repository hygiene rules
└── README.md               # Project documentation
```

## Run locally

Use a local HTTP server instead of opening the HTML files directly with `file://`, so relative scripts and image assets behave as intended.

### VS Code Live Server

1. Open the project folder in VS Code.
2. Install or enable the Live Server extension.
3. Open `index.html` and choose **Open with Live Server**.
4. Browse to the local address shown by VS Code.

### Another simple HTTP server

From the project folder, use any static server. For example, if Python is installed:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/>.

## How the features work

### Home and exploration

`index.html` loads the constellation data and home-page scripts. Search, filters, detail modals, the random constellation control, and observation notes are all handled in the browser.

### Sky Finder

`skyfinder.html` reads the static visibility data in `constellations.js`, filters it by month and hemisphere, and renders matching cards. The location field is presentation-only; it is not geocoded and is not sent anywhere.

### Cosmic Identity

`identity.html` uses the entered date/time values with the static zodiac and nakshatra data included in the project. It does not call an astrology or astronomy API.

### Registration, login, and guest mode

`login.html` stores demo users in the current browser, checks entered credentials against that local list, and sets the signed-in or guest state. This is demonstration functionality only.

### Favourites, history, and observations

Favourites and viewing history are stored as constellation names and display metadata. Observation notes are stored with their text, generated identifier, and local date. These features are scoped to the browser profile where they were created.

### Contact form

The Contact page validates the form fields locally, displays a confirmation toast, and clears the form. There is no server endpoint, email integration, or message transmission.

## Data storage and privacy

The app uses these browser `localStorage` keys:

| Key | Purpose |
| --- | --- |
| `sg_users` | Demo registration records for this browser. |
| `sg_user` | Current signed-in demo user. |
| `sg_guest` | Guest-mode flag. |
| `sg_favs` | Saved constellation names. |
| `sg_history` | Recently opened constellation records. |
| `sg_obs` | Observation notes. |

The website does not upload this data, and no browser storage export is part of the repository. Clearing the site's browser data removes it. Do not use a real password or real personal information: localStorage authentication is not production-grade security, has no server-side validation, and is not suitable for protecting accounts.

## Project status

**Status: Functional static frontend demo.** The repository contains the website source, data, bundled image assets, and documentation. It has no build pipeline, deployment configuration, backend, or production authentication system. This repository update is limited to documentation and repository hygiene; the website's UI and feature code are unchanged.

## Limitations

- Authentication is browser-based demo functionality, not secure production authentication.
- User data is stored locally in the browser and is not synchronised across devices.
- The contact form is a UI demonstration and does not transmit messages.
- The optional Sky Finder location is a display label only; there is no location service or live sky calculation.
- Some constellation images are loaded from external Wikimedia Commons thumbnail URLs and require internet access.
- Four footer social icons on the Home page remain clearly labelled placeholders because no additional public URLs were provided.
- The project contains bundled PNGs in `images/`, but the original source/license metadata for each bundled file is not recorded in the repository.

## Acknowledgements and image attribution

- Constellation naming and the reference to the 88 IAU constellations are informed by the [International Astronomical Union constellation reference](https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx). This is a reference source, not a claim that the IAU licenses the project assets.
- A code review found **47 external Wikimedia Commons thumbnail URLs** in `constellations.js`. Each linked file has its own author, source, and license terms; consult the original Commons file page before mirroring, modifying, or redistributing an image.
- Examples verified from their Commons file pages include [Hydra IAU.svg](https://commons.wikimedia.org/wiki/File:Hydra_IAU.svg), listed under CC BY 3.0, and [Orion constellation map.svg](https://commons.wikimedia.org/wiki/File:Orion_constellation_map.svg) plus [Leo constellation map.svg](https://commons.wikimedia.org/wiki/File:Leo_constellation_map.svg), listed under CC BY-SA 3.0. The exact attribution text and any share-alike obligations must be followed for each asset.
- The repository also contains **41 locally referenced PNG files** in `images/`. Their provenance and licenses are not recorded in the source, so those files still need a creator/source/license audit before commercial use or a broader redistribution claim.
- The project does not claim ownership of third-party imagery, and no invented image credits are provided here.

## Developer

Created by **Lasya**.

- [GitHub](https://github.com/lasya-c06/)
- [LinkedIn](https://www.linkedin.com/in/lasya-c-30a89b38a)

## Repository notes

This repository does not include a `LICENSE` file. Do not assume a permissive open-source license for the project as a whole. Third-party assets remain governed by their own licenses, and the bundled PNG provenance issue should be resolved before redistribution.
