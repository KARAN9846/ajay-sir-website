## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project architecture

- Keep route entry points in `src/pages/`, shared document shells in `src/layouts/`, reusable configuration in `src/config/`, and site-wide styles in `src/styles/`.
- Use `src/components/layout/` for reusable page-shell pieces, `src/components/sections/` for complete page sections, and `src/components/ui/` for small shared interface elements.
- Do not add empty or speculative components. Create components when a real page or feature needs them.
- Keep site identity and other shared facts in typed configuration. Add only information that has been confirmed.
- Use Astro components and TypeScript with modern CSS. Avoid client-side JavaScript and new dependencies unless the task requires them.

## Component conventions

- Prefer small, single-purpose `.astro` components with clearly typed props.
- Use semantic HTML and native browser behavior before adding custom interaction.
- Keep global tokens and resets in `src/styles/`; scope page- or component-specific rules to the relevant Astro component.
- Use design tokens for shared colors, type, spacing, radii, and layout values.

## Accessibility

- Use semantic landmarks and a logical heading order.
- Provide visible keyboard focus, sufficient text contrast, descriptive names for controls, and reduced-motion support for animation or smooth scrolling.
- Do not communicate meaning through color alone.

## Task scope and repository safety

- Follow the scope explicitly requested for each task. Do not implement future page sections before they are requested.
- Work only inside this project. Never commit, push, deploy, or modify unrelated projects without the user's approval.
