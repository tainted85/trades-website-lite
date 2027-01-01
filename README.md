# Trades Website Lite

A free one-page website for a plumber or other trade business, built with [Astro](https://astro.build). The business name goes on the side of the ute, in the colours you choose.

[Try the demo](https://trades-lite-demo.markjeanes.workers.dev)

![The demo home page, with a work ute carrying the business name](screenshot.png)

- One settings file for the name, services, areas, questions and colours
- Call and email buttons that stay at the bottom of the screen on phones
- Business details set up for Google to read
- No JavaScript, tracking or cookies
- Works on any host that serves plain files

## Start

You need [Node.js](https://nodejs.org) 22.12 or newer.

```
npm install
npm run dev
```

Open the address it shows, then edit `src/site.config.mjs`. Changes appear when you save.

## Put it online

1. Replace all the made-up details in `src/site.config.mjs`, and set `demo` to `false`. Until you do, the page shows a demo notice and asks Google to stay away.
2. Check the sample wording. It makes promises, such as pricing before work starts. Change anything the business does not do.
3. Run `npm run build` and upload the `dist` folder to your host. It needs to sit at the top of a domain, not in a subfolder.

## Need an enquiry form?

This version has no form. The paid [Trades Website Kit](https://markjeanes.gumroad.com/l/trades-website-kit) (US$49) adds:

- an enquiry form and a private inbox, with job stages, notes and a spam tab
- starter wording and colours for plumbing, roofing and landscaping
- a page for each service, plus area pages, guides and a privacy page
- a check that stops you going live with the main demo details still in place

It runs on your own Cloudflare account. You can [try the paid kit's demo](https://trades-kit-demo.markjeanes.workers.dev).

## Licence

[MIT](LICENSE). Use it for yourself or for clients, and change what you like. The Barlow fonts are under the SIL Open Font License.

The code, wording and ute drawing were made with the help of AI.
