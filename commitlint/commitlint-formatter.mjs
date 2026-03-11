const helpMessage = `
Commit message must follow this format:
  type(optional-scope): description

Example:
  feat(components): add shadcn button and separator

Allowed types:
  chore     - maintenance tasks
  docs      - documentation changes
  feat      - new feature
  fix       - bug fix
  refactor  - code cleanup without behavior change
  style     - formatting / visual changes
  test      - tests

Rules:
  • Keep it short and specific.
  • Use English.
  • Use imperative mood (add, fix, remove, rename, update).
  • No period at the end.
  • Max header length: 100 characters.
  • For larger commits, add more details in the body (second and following lines).

For more details, see CONTRIBUTING.md.
`;

const commitlintFormatter = (report, _options) => {
  if (report.valid) return '';

  const errors = report.results
    .flatMap((r) =>
      r.errors.map((error) => {
        const type = r.parsed?.type ?? r.input?.split('(')[0]?.split(':')[0];

        switch (error.name) {
          case 'type-enum':
            return `❌ Invalid commit type "${type}".`;
          case 'type-empty':
            return `❌ Commit type is missing.`;
          case 'scope-case':
            return `❌ Scope must be lowercase.`;
          case 'subject-empty':
            return `❌ Commit description cannot be empty.`;
          case 'subject-case':
            return `❌ Description must start with lowercase letter.`;
          case 'subject-full-stop':
            return `❌ Description must not end with a period.`;
          case 'header-max-length':
            return `❌ Commit message is too long (max 100 characters).`;
          default:
            return `❌ ${error.message}.`;
        }
      })
    )
    .join('\n');

  return ['', errors, helpMessage].join('\n');
};

export default commitlintFormatter;
