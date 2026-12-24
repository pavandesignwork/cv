# Coach Vishal Hirwarkar website

Static HTML, CSS and JavaScript. No build step.

## Run it

Open the folder in VS Code, then open `index.html` in a browser (or use the Live Server extension).

## Files

| Path | What it is |
|---|---|
| `index.html`, `results.html`, `coaching.html`, `free-plans.html`, `book.html` | The five pages |
| `assets/css/base.css` | Fonts and the desktop/mobile switch |
| `assets/css/<page>.css` | Hover effects and layout rules for each page |
| `assets/img/`, `assets/fonts/` | Textures, patterns and Kenyan Coffee |

## How it is built

Each page holds two layouts from the design: `.layout-desktop` (1100px and wider) and `.layout-mobile` (below 1100px).
A text change has to be made in both. Most styling is inline, as exported from the design.

Colours: black #000000, white #E8E8E8, orange #FE9B09, red #FF0C0C.
Fonts: Kenyan Coffee (headings and buttons), Inter Tight (text).
Rule: tags, buttons, arrows and borders use solid colour, never a gradient or pattern. Exception: the button hover outline is an orange to red gradient.

## Before going live

- [ ] Add real photos (every grey box with a label)
- [ ] Add prices, WhatsApp number, email, city and Vishal's story (text in [BRACKETS] or XX)
- [ ] Replace the sample testimonials with real ones, with permission
- [ ] Connect buttons and forms to WhatsApp or a form service; nothing is sent yet
- [ ] Make the result filters work
- [ ] Replace the sample FAQ answers with Vishal's own
- [ ] Design a proper tablet layout (tablets get the mobile layout for now)
- [ ] Merge the two layouts into one responsive layout
- [ ] Buy a web licence for Kenyan Coffee
- [ ] Buy a licence for the logo artwork
- [ ] Write the privacy policy and health disclaimer
