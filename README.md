# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Search visibility and release builds

Set the release values in the build process environment. A normal `npm run build` with both variables unset is a preview build. It emits a `noindex` meta tag and a crawlable `robots.txt`, with canonical and sharing URLs, JSON-LD and the sitemap pending.

For the public build, use the confirmed homepage origin at the domain root. In PowerShell, with that confirmed value already loaded as `SITE_ORIGIN`, run:

```powershell
if (-not $env:SITE_ORIGIN) { throw 'Set SITE_ORIGIN to the confirmed public HTTPS origin first.' }
$env:SITE_INDEXABLE = '1'
npm run build
```

`SITE_ORIGIN` is the public HTTPS origin without a page path, query string or fragment. The public build emits a root canonical URL, absolute social URLs, a JSON-LD graph and a one-URL `sitemap.xml` listed in `robots.txt`. Inspect the generated `dist/index.html`, `dist/robots.txt` and `dist/sitemap.xml` before publishing. Verify the public response has no `noindex` meta tag or `X-Robots-Tag: noindex`. Keep staging access restricted where the host supports it. If a preview is publicly reachable, allow crawlers to read the page's `noindex` directive.

### Post-launch search checklist

- Verify the confirmed origin in Google Search Console, submit the generated sitemap, and use URL Inspection to check crawl access and Google's selected canonical.
- Fetch the live social JPEG from its advertised URL and recheck sharing previews on the supported platforms.
- Confirm the publisher's identity and the precise Mahavir Classes office pin with the client. Review Google Business Profile eligibility and ownership before creating or updating a listing. Use the approved public name, address and phone on an eligible profile.

[Google indexing directives](https://developers.google.com/search/docs/crawling-indexing/block-indexing) · [Search Console sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Business Profile eligibility](https://support.google.com/business/answer/3038177)

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
