# AGENTS.md

## Project overview

This repository is a standalone Angular application demonstrating CRUD operations with Angular Material and the JSONPlaceholder API.

- Use Bun for dependency management and scripts.
- The application uses zoneless change detection and `ChangeDetectionStrategy.OnPush`.
- Routes lazy-load standalone components.
- UI code uses Angular Material, component SCSS, and Tailwind CSS.
- Translations live in `src/assets/i18n/en.json` and `src/assets/i18n/cs.json`.

## Common commands

```sh
bun install
bun run start
bun run build
bun run test
bun run lint
```

Run the narrowest relevant checks while developing. Before handing off code changes, run:

```sh
bun run lint
bun run test
bun run build
```

The `postinstall` script generates `src/app/version.ts`; do not maintain that file manually.

## Code conventions

- Follow the existing standalone Angular architecture; do not introduce NgModules for application features.
- Use `inject()` for dependency injection and signals for local reactive state.
- Keep RxJS subscriptions lifecycle-safe with `takeUntilDestroyed`.
- Preserve zoneless compatibility. Do not rely on Zone.js to trigger change detection.
- Use `ChangeDetectionStrategy.OnPush` for components.
- Prefer `readonly` for values that are not reassigned and keep explicit public/private visibility consistent with nearby code.
- Use the configured `app-` prefix for components and `app` prefix for attribute directives.
- Keep route paths and other shared values in the existing constants under `src/app/shared/constants`.
- Add reusable application code under the appropriate `src/app/shared` subdirectory.
- Follow the repository formatting: two spaces, single quotes, semicolons, and a 120-character print width.
- Keep templates accessible and use self-closing tags where Angular supports them.
- Keep component styles within the configured production budget whenever practical.

Use Angular CLI schematics when scaffolding Angular artifacts so the settings in `angular.json` are applied. For example:

```sh
bun run ng generate component path/to/component
```

## Forms, API, and routing

- Match the form approach already used by the feature being changed; do not migrate unrelated forms as part of a small change.
- Keep HTTP access in services and use typed DTOs from `src/app/shared/dto`.
- Preserve lazy route loading and the localized route/title patterns in `src/app/app.routes.ts`.
- JSONPlaceholder mutations are simulated and are not persisted by the remote API.

## Internationalization

- Put user-visible strings in translation files rather than hard-coding them in templates or TypeScript.
- Keep `en.json` and `cs.json` keys in sync.
- Preserve the existing namespaced and alphabetically sorted translation structure.
- Use the existing translation marker/extraction workflow when introducing new keys:

```sh
bun run i18n:extract
```

Review extracted placeholders before committing translation changes.

## Tests and change scope

- Unit tests use Vitest through the Angular build system.
- Add or update focused `*.spec.ts` coverage when behavior changes.
- Do not weaken lint, accessibility, TypeScript strictness, or build-budget settings to make a change pass.
- Keep changes scoped to the requested work and preserve unrelated modifications in the working tree.
- Update `README.md` when a change affects setup, commands, deployment, or other documented user-facing behavior.
