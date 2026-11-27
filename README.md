# STELLAR GUIDE

[![HTML5](https://img.shields.io/badge/HTML5-static-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-responsive-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

STELLAR GUIDE is a cosmic exploration interface for discovering constellations, recording observations, finding visible sky patterns, and exploring a playful cosmic identity. It is a frontend-only project built with HTML, CSS, and JavaScript, with browser `localStorage` used for its demonstration account and personalisation features.

## Overview

The project is designed to make a large constellation catalogue approachable through an immersive, responsive cosmic interface. Its objectives are to:

- present constellation facts and mythology in an engaging visual format;
- help users explore visible constellations by month and hemisphere;
- provide a lightweight browser-only account, favourites, history, and observation experience; and
- demonstrate responsive interaction design without a backend or external authentication service.

## Features

| Feature | What it does |
| --- | --- |
| Home and constellation exploration | Search, filter, browse, open details, and discover a random constellation. |
| Sky Finder | Select a month and hemisphere to see matching constellation records; an optional location label is displayed locally in the results heading. |
| Cosmic Identity | Enter a birth date to view the project’s zodiac and nakshatra presentation. |
| Registration and login demo | Create a browser-local demo account, sign in, or continue as a guest. |
| Favourites | Save constellation names in the current browser and revisit them later. |
| Viewing history | Track opened constellations for a signed-in demo user. |
| Observation log | Save and delete personal sky notes in the current browser. |
| Developer profile | Contact page with the existing public GitHub and LinkedIn links for Lasya. |
| UI-only contact form | Validates required fields, shows a confirmation toast, and clears the form without transmitting data. |

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`

There is no backend, database, API integration, framework build step, or external authentication service in this project.

## Project structure

```text
STELLAR GUIDE/
├── index.html              # Home, exploration, random constellation, observations
├── skyfinder.html          # Month and hemisphere visibility tool
├── identity.html           # Cosmic Identity experience
├── favourites.html         # Favourites and tabbed history view
├── history.html            # Dedicated viewing history page
├── contact.html            # Developer profile and UI-only contact form
├── login.html              # Registration, sign-in, and guest-mode demo
├── style.css               # Shared visual system, responsive layout, animations
├── script.js               # Home-page interactions and browser-only state helpers
├── page-utils.js           # Shared subpage navigation, modal, favourites, and history helpers
├── constellations.js        # Constellation, visibility, zodiac, and star-fact data
├── images/                 # Bundled constellation PNG assets
├── .vscode/settings.json   # Existing Live Server port setting
├── .gitignore              # Repository hygiene rules
└── README.md               # Project documentation
```

## Run locally

Because this project loads JavaScript modules and image assets from relative paths, use a local HTTP server instead of opening the files directly with `file://`.

### VS Code Live Server

1. Open the project folder in VS Code.
2. Install or enable the Live Server extension if it is not already available.
3. Open `index.html` and choose **Open with Live Server**.
4. Browse to the address shown by VS Code. The existing workspace setting uses port `5502` when Live Server honours that setting.

### Another simple HTTP server

From the project folder, use any static server. For example, if Python is installed:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in a browser.

## How the features work

### Home and exploration

`index.html` loads `constellations.js` and `script.js`. The page can search the catalogue, filter by type, zodiac status, or hemisphere, open constellation details, display a random constellation, and record observation notes.

### Sky Finder

`skyfinder.html` reads the static visibility data in `constellations.js`, filters it by selected month and hemisphere, and renders matching cards. The location field is presentation-only; it is not geocoded and is not sent anywhere.

### Cosmic Identity

`identity.html` uses the entered date to select from the static zodiac and nakshatra data included in the page and `constellations.js`. It does not call an astrology or astronomy API.

### Registration, login, and guest mode

`login.html` stores demo users in the browser, checks entered credentials against that local list, and sets the current browser’s signed-in or guest state. The desktop and mobile layouts use the same browser-only storage model.

### Favourites, history, and observations

Favourites and viewing history are saved as constellation names and display metadata. Observation notes are saved with their text, generated identifier, and local date. These features are scoped to the browser profile where they were created.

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

This data is not uploaded by the website and is not included in the repository. Clearing the browser’s site data removes it. The demo stores credentials locally and is not production-grade security: do not use a real password or real personal information. The contact form only validates fields, shows a local toast, and clears the inputs; it does not send a message to a server.

## Limitations

- Authentication is browser-based demo functionality, not secure production authentication.
- User data is stored locally in the browser and is not synchronised across devices.
- The contact form is a UI demonstration and does not transmit messages.
- Some constellation images are loaded from external Wikimedia Commons thumbnail URLs and require internet access.
- The optional Sky Finder location is a display label only; there is no location service or live sky calculation.
- Four footer social icons on the home page remain clearly labelled placeholders because no additional public URLs were provided.
- The project contains bundled PNGs in `images/`, but the original source/license metadata for each bundled file is not recorded in the project. Verify those files’ provenance before redistribution.

## Acknowledgements and attribution

- Constellation naming, abbreviations, and the concept of 88 officially recognised constellations are informed by the [International Astronomical Union constellation reference](https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx).
- Several records in `constellations.js` reference Wikimedia Commons thumbnails, including [Hydra IAU.svg](https://commons.wikimedia.org/wiki/File:Hydra_IAU.svg), which is listed under CC BY 3.0, and the [Orion constellation map.svg](https://commons.wikimedia.org/wiki/File:Orion_constellation_map.svg) and [Leo constellation map.svg](https://commons.wikimedia.org/wiki/File:Leo_constellation_map.svg), which are listed under CC BY-SA 3.0 (with GFDL information also shown on their file pages). Each Commons file page should be consulted for the exact credit and license before mirroring or modifying an asset.
- The project does not claim ownership of third-party imagery. The externally referenced files remain subject to their individual file-page licenses and attribution requirements.
- No additional contributors, APIs, backend services, or data providers are claimed by this README.

## Developer

Created by **Lasya**.

- [GitHub](https://github.com/lasya-c06/)
- [LinkedIn](https://www.linkedin.com/in/lasya-c-30a89b38a)

## Repository notes

This is a static frontend project. There is no software license file in the current source, so do not assume a permissive open-source license for the project as a whole. Third-party assets remain governed by their own licenses.
