# Machine case Q&A bot

A tiny chat assistant that answers questions about **machine specs, company facts and customer cases**. Runs 100% in the browser — no API key, no backend, no cost, no tracking. Open `index.html` and it works, even from `file://`.

It ships preloaded with the ROCTECH case knowledge base (12 cases). **Anyone can reuse it for their own product** by replacing one file.

## What it can answer

| Type | Example question | Result |
|---|---|---|
| Specs | "Which spindle and controller do your machines use?" | HSD 9.0kW ATC spindle, Syntec/Osai controller, Yaskawa servo |
| Case filter | "Show me cases in Europe" | 6 matching cases with cards + source links |
| Precise filter | "Any sheet-and-tube laser cases?" | 3 cases (UK, Russia, Spain) |
| Industry | "有没有电梯行业的案例？" | Malaysia case |
| Company | "How long have you been in business?" | Years, certifications, patents, support |
| Stats | "how many countries?" | 12 cases / 12 countries |
| Follow-up | "Show me more" / "Compare these" | Reuses the last result set |
| Fallback | unrecognised input | Suggested questions |

Chinese and English both work — keywords live in the knowledge base.

## Make it yours (the important part)

**Only edit `knowledge-base.js`.** Everything else is generic. In that file:

- `meta` — your brand name, tagline, website URLs.
- `specs` — your product's key configuration fields. Each has `label`, `value`, `detail`, `source`.
- `company` — intro, facts list, contact details, source URL.
- `cases` — your case studies: `country`, `region`, `category`, `industry`, `product`, `outcome`, `tags`, `url`.
- `topics` — links to your reference docs.
- `synonyms` — **the matching brain**. Map words customers actually type (including Chinese, misspellings, shorthand) to your canonical values. e.g. add `'mycity':'My City'` under `synonyms.country` and the bot instantly understands it.
- `starters` — the suggested questions shown on screen.

Keep the field names, change the values. No rebuild step — just reload the page.

## Files

```
roctech-qa-bot/
├── index.html          # page shell — generic
├── styles.css          # dark, responsive chat UI — generic
├── app.js              # DOM wiring — generic
├── engine.js           # intent scoring + case filtering — generic
├── knowledge-base.js   # ALL your data — the only file to replace
└── README.md
```

`engine.js` is written as a universal module: it works in the browser and under Node, so you can unit-test your data before publishing:

```bash
node -e "const kb=require('./knowledge-base.js'),E=require('./engine.js').create(kb);console.log(E.answer('show me cases in Europe',{}).cases.length)"
```

## Deploy

- **Locally**: double-click `index.html`. Works offline.
- **Web / share with others**: copy the folder into any static host — GitHub Pages, Netlify, Vercel, your own site's `/bot/` directory. No build command.
- **Embed on your site**: drop these lines in any page:

```html
<iframe src="/bot/index.html" width="100%" height="640" style="border:0;border-radius:14px"></iframe>
```

## Notes

- Answers are **retrieval, not generation**: every claim comes from your knowledge base, and each answer shows its source link. No hallucination, no invented specs.
- Intent matching is substring/keyword based, so it is predictable and debuggable — if a question is not understood, add its wording to `synonyms` in `knowledge-base.js`.
- To widen language support, add more entries to `synonyms` (e.g. Spanish, Russian, Arabic keywords).

License: MIT.
