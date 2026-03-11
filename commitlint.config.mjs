/**
 * Commitlint configuration for enforcing Conventional Commits
 * aligned with the rules described in CONTRIBUTING.md.
 */
const commitLintConfig = {
  // Inherit base rules from Conventional Commits.
  extends: ['@commitlint/config-conventional'],
  formatter: './commitlint/commitlint-formatter.mjs',
  rules: {
    // ────────────────────────────────────────────────────────────
    // Header (whole first line) rules
    // ────────────────────────────────────────────────────────────
    // Maximum length of the commit header (type(scope): subject).
    'header-max-length': [2, 'always', 100],
    // ────────────────────────────────────────────────────────────
    // Type rules.
    // ────────────────────────────────────────────────────────────
    // Type must be lowercase.
    'type-case': [2, 'always', 'lower-case'],
    // Enforce allowed commit types (exactly matching CONTRIBUTING.md).
    'type-enum': [
      2, // 2 = error level (blocks invalid commits).
      'always',
      ['chore', 'docs', 'feat', 'fix', 'refactor', 'style', 'test'],
    ],
    // Type is required (cannot be empty).
    'type-empty': [2, 'never'],
    // ────────────────────────────────────────────────────────────
    // Scope rules.
    // ────────────────────────────────────────────────────────────
    // Scope is completely optional → empty scope is allowed.
    'scope-empty': [0, 'always'], // 0 = disabled rule / always pass.
    // When scope is provided → must be lowercase.
    'scope-case': [2, 'always', 'lower-case'],
    // ────────────────────────────────────────────────────────────
    // Subject (description after ": ") rules.
    // ────────────────────────────────────────────────────────────
    // Subject should start with lowercase letter.
    'subject-case': [2, 'always', 'lower-case'],
    // Subject cannot be empty.
    'subject-empty': [2, 'never'],
    // No period (.) at the end of the subject line.
    'subject-full-stop': [2, 'never', '.'],
  },
};

export default commitLintConfig;
