---
name: inertia-best-practices
description: Reviews and writes Inertia + React + TypeScript + Tailwind frontend code in Laravel for Rust applications following best practices. Use when auditing pages under resources/js/, building forms, wiring props, or reviewing frontend quality. Complements the inertia-frontend skill with quality standards rather than duplicating it.
---

# Inertia Frontend — Best Practices

Companion to the `inertia-frontend` skill, which covers layout and API conventions. This skill defines the **quality bar** for frontend work and how to review it. **Do not duplicate that skill's or the installed docs' content here—link to it.**

## 0. Sources of Truth

- Server-side Inertia API (rendering, props, flash, deferred props, SSR): `<docs>/inertia.md`, located via:

```sh
node .agents/skills/writing-laravel-rust-apps/scripts/docs-path.mjs
```

- Client-side Inertia v3 (`<Form>`, `useForm`, `<Link>`, router): https://inertiajs.com/docs/v3 — remember its server examples are Laravel PHP; always confirm the Rust side against the installed docs.
- Layout & conventions reference: `inertia-frontend` skill. Reviewers should cite that skill's sections rather than restating them.

## 1. The Quality Bar (checklist)

**Props & data flow**
- [ ] Props typed explicitly on every page component and kept in sync with the Rust `props! { ... }` payload.
- [ ] Only serializable, non-sensitive data crosses the boundary: no password hashes, tokens, or `#[serde(skip)]` fields (the Rust side enforces the skip; the frontend must not expect them).
- [ ] Optional relationships typed as `field?: T[]` (or `T | null`) so unloaded vs. empty is distinguishable.
- [ ] Deferred/lazy props rendered with an explicit `undefined` loading state (skeleton or spinner)—no crashes on first render.
- [ ] Page reads shared data (app name, auth user summary) from `usePage()`, not from duplicated props.

**Forms & navigation**
- [ ] Internal navigation via `<Link>`; programmatic visits via `router.*`; never raw `<a href>` for app routes.
- [ ] Forms use Inertia `<Form>` by default; `useForm` only when fields are modified dynamically or values must reset programmatically. No raw `<form>` submissions without Inertia.
- [ ] Every server error surfaced: render `errors.<field>` next to the field and a general error region for non-field errors; never swallow them.
- [ ] After mutation handlers, the Rust side returns redirects—frontend components must not manually navigate on success unless the design requires it (Inertia follows the redirect).

**Rendering & UX**
- [ ] Flash/status messages read from `usePage().flash` with a type check before rendering.
- [ ] Loading, empty, and error states designed for list pages (skeletons, empty-state copy, error region)—not just the happy path.
- [ ] Dark mode variants consistent with the app's existing `dark:` usage; spacing via `gap-*`/layout utilities rather than sibling margins.
- [ ] Tailwind v4 idioms only: theme tokens in `resources/css/app.css` via `@theme`, no `tailwind.config.js`, no deprecated v3 utilities (`bg-opacity-*`, `flex-shrink-*`).
- [ ] SSR-safe pages when SSR is enabled: no browser-only values during initial render (timestamps, `window`, `Math.random()` in render path).

**Structure & reuse**
- [ ] Reusable UI lives in `resources/js/components/`, layouts in `resources/js/layouts/`, shared types in `resources/js/types/`—page-local types stay in the page file.
- [ ] No copy-pasted page fragments: extract a component when markup repeats across pages with only data varying.
- [ ] No business logic in components: computations that affect what the server should return belong in handlers/props, not `useMemo` chains over props.

## 2. Reviewing Existing Frontend Code

1. Run `npm run types:check` and `npm run build`; report failures verbatim before style opinions.
2. Walk the checklist, citing file:line per finding.
3. Cite the authoritative source (`inertia-frontend` section, `<docs>/inertia.md` heading, or inertiajs.com anchor) for each standard instead of paraphrasing.
4. Smallest viable fix first; do not restyle working pages unless asked.

## 3. Anti-Patterns (reject on sight)

- Fetching data with `fetch`/axios inside pages for data Inertia already provides via props or partial reloads (`router.reload({ only: [...] })`).
- Duplicating backend validation rules client-side instead of relying on server errors (client hints like `required`/`type` are fine; full rule mirrors are not).
- One giant page component mixing layout, data transforms, and forms—split by section/component when a page exceeds ~300 lines or has repeated blocks.
- Hardcoding strings that the backend already shares (app name, user name) instead of reading shared props.
- Storing auth state manually in context/state—Inertia already shares the auth user; re-deriving it causes drift.
