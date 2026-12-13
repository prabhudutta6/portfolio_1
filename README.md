# Portfolio: Prabhudutta Mangual

A one-page portfolio built with plain HTML, CSS and JavaScript. It has no build step and no dependencies.
All content comes from `my_Details/` (resume PDF and photos).

## Files

```
index.html                           all page content (sections, cards, text)
css/style.css                        design: colours, fonts and layout (colours are at the top in :root)
js/main.js                           your links (PROFILE object at the top) and page interactions
assets/images/                       your photos and the project placeholder images
assets/Prabhudutta_Mangual_Resume.pdf  the resume behind the "Resume" and "Download PDF" buttons
my_Details/                          your original photos and resume (not used by the page directly)
```

## Experience / Projects / Research carousels

Each of these sections is a carousel of tall cards that turns on its own. Visitors can also click a side card,
use the arrows or dots, swipe, or press the arrow keys, and the chosen card's details show beside it.

To add an item (for example a new project), in that section of `index.html`:

1. Copy one `<button class="cf-card" ...>` block inside `cf-stage` and change its photos
   (`<img class="cf-photo" ...>`; the first one gets `is-active`), kicker and title.
2. Copy one `<article class="cf-detail">` block inside `cf-details` and change its text, numbers
   (`metrics`), tags (`chips`) and button.

Keep the cards and the detail blocks in the same order. The dots are made automatically. Card photos
fill a tall frame, so portrait photos work best; `style="object-position: ..."` on an image picks
which part stays in view.

## Photo slideshows

The About section and each project show a slideshow of photos from `assets/images/gallery/`.
Photos crossfade every few seconds with a slow zoom, pause on hover, and only run while on screen.

To add or change a photo, copy one `<figure class="slide" ...>` block inside that slideshow in
`index.html`, then change its `src`, `alt`, `width`/`height` and `data-caption`. The dots are made
automatically. Photos fill the frame, so crop each one to its slideshow's shape first:
4:3 by default, 16:9 for TVS, 16:10 for IISc and 3:4 (portrait) for GFRP. The shape is set with
`style="--ratio: ..."` on the slideshow. Keep photos about 1400 px on the long side so the page loads quickly.

## Changing things later

- **Links:** edit `PROFILE` at the top of `js/main.js` (email, LinkedIn, resume path, optional GitHub).
  Every Gmail and LinkedIn button on the page updates from there.
- **Resume:** replace `assets/Prabhudutta_Mangual_Resume.pdf` with the new version (keep the file name).
- **Photos:** `profile.jpg` is the round hero portrait (square, 800 × 800); `about.jpg` is the team photo (4:3).

## Contact form

The "Send me a message" form emails you directly through FormSubmit (formsubmit.co), a free
service that needs no account. The address it sends to is `formEndpoint` in `js/main.js`.

**One-time activation:** the first message sent through the form makes FormSubmit email you an
"Activate Form" link at prabhuduttamangual@gmail.com. Click it once; after that every message
arrives in your inbox, with the visitor's email set as the reply-to. That activation email also
gives you a random alias you can use in `formEndpoint` instead of your address, if you'd rather
not show your email in the page's code.

The form needs the site to be opened through a web address (your hosted site, or
`http://localhost:5500` while testing), not by double-clicking `index.html`.

## Design

Palette: Smoky Black `#11120D`, Olive Drab `#565449`, Bone `#D8CFBC` and Floral White `#FFFBF4`,
set at the top of `css/style.css`:

- Floral White is the page background
- Smoky Black is used for headings, buttons and the dark sections
- Olive Drab is the accent (your name, underlines, section labels, links)
- Bone is used for lines, soft backgrounds and accent text on dark sections

Body text and lines are light/dark mixes of these. Logos and photos keep their own colours. Where the
accent is used is in the "Colour accents" block near the end of that file. The font is Manrope (Google Fonts).

## Preview locally

Open `index.html` in a browser, or run a small local server:

```powershell
python -m http.server 5500
```

then visit http://localhost:5500.

## Publish (free options)

GitHub Pages, Netlify or Vercel can all host this folder as it is.
