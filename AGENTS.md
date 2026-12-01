# Development and Deployment Authority

The repository owner retains exclusive authority over Git commits, pushes, and production deployments.

## Codex Responsibilities

- Inspect, develop, edit, and maintain local source files.
- Implement requested features and editorial changes.
- Perform local builds, testing, debugging, and quality assurance.
- Run and maintain the local development server.
- Provide working localhost preview URLs.
- Report modified files, validation results, and outstanding issues.
- Prepare changes for the repository owner's review.

## Prohibited Actions

Codex must never execute:

- `git add`
- `git commit`
- `git push`
- `git merge`
- `git reset`
- `git rebase`
- `git tag`
- Production deployment commands.
- GitHub Actions deployment triggers.
- Remote repository modifications.
- Production configuration or infrastructure changes.

Do not bypass these restrictions through scripts, APIs, GitHub CLI, automation, or other tools.

All staging, commits, pushes, and production deployments are performed manually by the repository owner.

Completing a development task does not constitute authorization to publish or deploy.

## Local Development

Use `http://127.0.0.1:4000` as the standard Jekyll development environment.

For editorial previews, include unpublished and future-dated content.

Keep editorial preview settings separate from production configuration.

## Task Completion

Upon completing each task, provide:

1. Summary of changes.
2. Files created or modified.
3. Local preview URLs.
4. Build and validation results.
5. Outstanding issues.
6. Suggested Git commit message.

Stop after providing the implementation report. Leave all changes unstaged for the repository owner's review.
