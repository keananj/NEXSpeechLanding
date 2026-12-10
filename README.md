# NEX landing site

Static marketing site for the NEX desktop app (`../NEXSpeech`). No build step, no dependencies.
Built on the design-taste-frontend kit (copied into `assets/`).

```
index.html           Home: hero, the NEX window, the problem, 4 steps, benefits, who it's for,
                     commands (dark band), pricing, FAQ, close
about.html           About page
credits.html         Photograph credits (generated: photos.mjs credits --write)
assets/css/page.css  Page styles: the NEX window replicas, panels, command board, pricing
assets/js/nex.js     Checkout link config
assets/system.*, ui/, motion/, layout/, moments/, effects/ ...   The kit (do not edit)
assets/img           App icons and logo from NEXSpeech, plus 4 stand-in photographs
```

Run locally: `python3 -m http.server 4173`, then open http://localhost:4173.

## Before launch
- **Checkout link:** set `checkoutUrl` in `assets/js/nex.js`. The pricing button (`data-buy`) uses it; until then it
  opens a stand-in email to `hello@nex.example`. Other "Get NEX" buttons go to the pricing section.
- **Photographs:** the four people/stage photographs are licensed stand-ins from Wikimedia Commons (see credits.html).
  Replace them with your own: a student presenting in class, a lecturer or professional in a meeting room, a speaker on
  a stage, and a dark stage shot for the "Your slides, hands free" section.
- **Removed from the FAQ:** the two unanswered questions (what happens after purchase; how many devices one licence
  covers). Add them back once you have the answers.
- **Contact:** the footer's "WhatsApp" link opens a chat with the NEX number (in index.html, about.html and credits.html).
- **Domain:** add `<link rel="canonical">` and a full `og:image` URL once the domain is known.

## Where the claims come from
Every product claim maps to the app repo: commands and their safeguards (`nex/commands.py`, `tests/test_commands.py`),
per-app shortcuts (`nex/profiles.py`), platforms, install steps and offline/privacy behaviour (`NEXSpeech/README.md`).
The NEX windows on the page are HTML replicas of the app's live-session screen, kept in Indonesian as in the app.
