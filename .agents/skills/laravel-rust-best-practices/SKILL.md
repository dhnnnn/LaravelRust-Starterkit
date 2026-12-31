---
name: laravel-rust-best-practices
description: Reviews and writes Laravel for Rust backend code following best practices. Use when auditing code quality, reviewing pull requests, onboarding new modules, or deciding where new code belongs. Routes detailed work to the specialized skills instead of duplicating them.
---

# Laravel for Rust — Backend Best Practices

This is a routing and standards skill. It defines the quality bar and points to the authoritative source for each topic. **Never restate or duplicate the content of the linked skills or docs—delegate to them.**

## 0. Locate the Installed Docs First

The `laravel-rust` crate bundles version-matched Markdown docs. Before using or advising on any framework API:

```sh
node .agents/skills/writing-laravel-rust-apps/scripts/docs-path.mjs
```

Never guess APIs from Laravel PHP, other Rust frameworks, or memory. The full table of contents is `<docs>/documentation.md`.

## 1. Delegation Map (source of truth per topic)

| Topic | Authoritative source |
| --- | --- |
| App structure, handlers, actions, where code lives | `writing-laravel-rust-apps` skill |
| Models, migrations, queries, factories | `database-and-models` skill + `<docs>/models.md`, `migrations.md`, `queries.md` |
| Validation, request input, custom rules | `validation-and-input` skill + `<docs>/validation.md` |
| Auth, policies, tokens, 2FA | `auth-and-authorization` skill + `<docs>/authentication.md`, `authorization.md` |
| Jobs, events, workflows, scheduling | `queues-and-workflows` skill + `<docs>/queues.md`, `events.md` |
| Testing strategy and fakes | `testing-laravel-rust-apps` skill + `<docs>/testing.md` |
| Inertia pages, forms, shared props (frontend) | `inertia-best-practices` skill |
| Framework upgrades | `upgrading-laravel-rust` skill |

## 2. The Quality Bar (checklist)

When writing or reviewing backend code, verify:

**Correctness & security**
- [ ] Explicit authorization on protected actions (policy or `#[validate(authorize(...))]`). Authentication and validation are not authorization.
- [ ] No untrusted input in raw SQL; parameters bound; user-chosen sort columns allow-listed.
- [ ] Secrets, password hashes, and tokens never serialized into props or JSON (`#[serde(skip)]`).
- [ ] Env vars read through `src/config/` structs, not scattered `std::env` calls.
- [ ] Time obtained via `laravel::now()` so tests can travel.

**Structure**
- [ ] Handlers thin: typed inputs in, authorize, one action, response out. Multi-step domain logic lives in `src/actions/`, side effects in jobs/services.
- [ ] Resource-oriented handlers (`index`/`show`/`store`/`update`/`destroy`); non-CRUD operations become sub-resource modules, not custom verbs.
- [ ] Each model's enums, policy, and factory stay in the model's file; no catch-all `utils`/`helpers` modules.
- [ ] No speculative abstractions: no repository traits, manager wrappers, or layers of indirection without a real, immediate need.

**Data & queries**
- [ ] Relationships eager-loaded where displayed; `with_count` instead of loading relations to count; pagination always paired with a deterministic `ORDER BY` (unique tie-breaker included).
- [ ] Migrations forward-only and schema checked against `<docs>/migrations.md` conventions.

**Idiom & style**
- [ ] `use laravel::prelude::*;` in handlers/routes; names are domain nouns + verbs; comments only for non-obvious *why*.
- [ ] Sibling files checked first—the app's established pattern wins over personal preference.
- [ ] `Valid<T>` positioned last in handler arguments (it consumes the body).

**Verification**
- [ ] `cargo build`, `cargo clippy --all-targets`, `cargo fmt --check`, and relevant `cargo test` pass before declaring work done.
- [ ] New endpoints covered by feature tests per the endpoint coverage checklist in `testing-laravel-rust-apps`.

## 3. Reviewing Existing Code

When asked to review or audit:

1. Run the verification commands above; report failures verbatim before opinions.
2. Walk the quality-bar checklist, citing file:line for each finding.
3. For every finding, name the doc section or skill that defines the expectation instead of paraphrasing rules—let the author read the authoritative version.
4. Propose the smallest change that satisfies the standard; do not refactor working code to match stylistic preferences unless asked.

## 4. Anti-Patterns (reject on sight)

- Duplicating framework behavior in app code (hand-rolled throttling, manual session checks where middleware exists, hand-written password hashing).
- Custom verb handlers (`publish`, `resend`) bolted onto a resource module instead of a sub-resource.
- Business logic in Inertia props closures or frontend components that belongs in handlers/actions.
- Tests that mock the query builder or assert framework internals.
- Copy-pasting code snippets from Laravel PHP docs into Rust.
