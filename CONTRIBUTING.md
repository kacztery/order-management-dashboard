# Commit convention

This project uses a commit convention similar to Conventional Commits.

## Format

Each commit should follow this format:

`<type>(optional-scope): <description>`

- `type` – the kind of change.
- `scope` – optional area of the app (component, module, feature).
- `description` – short English description in the imperative mood.

Example:

`feat(components): add shadcn button and separator`

## Commit types

- `chore` – maintenance tasks without business logic changes.
  - Example: `chore(config): adjust eslint rules`
  - Example: `chore(deps): update next and react`

- `docs` – documentation changes.
  - Example: `docs(readme): add commit convention section`

- `feat` – a new feature for the user.
  - Example: `feat(auth): add login redirect after success`
  - Example: `feat(components): add shadcn button and separator`

- `fix` – a bug fix.
  - Example: `fix(api): handle missing user id`
  - Example: `fix(button): prevent double submit`

- `refactor` – code changes that do not change behavior (cleanup, better structure).
  - Example: `refactor(auth): simplify token validation`
  - Example: `refactor(components): extract button variants`

- `style` – changes that do not affect logic (formatting, linting, visual tweaks).
  - Example: `style(components): format button file`
  - Example: `style(global): fix indentation`

- `test` – adding or updating tests.
  - Example: `test(auth): cover invalid token case`
  - Example: `test(components): add tests for button variants`

## Scope examples

Scope describes the area affected by the change, for example:

- `api`
- `auth`
- `components`
- `config`
- `deps`
- `forms`
- `layout`
- `nav`
- `page`
- `routing`
- `separator`

Examples:

- `chore(config): enable strict mode`
- `feat(components): add loading state`
- `fix(page): handle empty product list`
- `refactor(layout): extract main shell`

## Description rules

- Keep it short and specific.
- Use English.
- Use the imperative mood: `add`, `fix`, `remove`, `rename`, `update`
- No period at the end.
- First line should preferably be **≤ 72–80 characters** for readability in terminals and git logs (hard limit: **100 characters**).
- For larger commits, add more details in the body (second and following lines).

Example of a full commit message:

```text
feat(components): add shadcn button and separator

- add Button component with variants
- add Separator component
- register components in UI index
```
