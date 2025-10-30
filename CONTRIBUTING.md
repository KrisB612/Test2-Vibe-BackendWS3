## Contributing

Thank you for contributing! Below are a few repository-specific guidelines to help contributions go smoothly.

### Branch protection and required reviews

This repository enforces a branch protection policy to ensure changes are reviewed before merging. Recommended protections for the `main` branch include:

- Require pull request reviews before merging (1 or more approving reviews).
- Require review from Code Owners (see `.github/CODEOWNERS`).
- Dismiss stale pull request approvals when new commits are pushed.
- Enforce protection for administrators.

Automated setup
- There is a manual workflow that can apply these protections for you: `.github/workflows/set-branch-protection.yml`.
- To run it you must create a personal access token (classic) with `repo` permissions and add it to repository secrets as `ADMIN_GITHUB_TOKEN`.

Manual setup
- Go to GitHub -> Repository Settings -> Branches -> Add rule, and configure the options above for the branch you want to protect.

Exceptions and reviews
- If you need an exception (for example: emergency hotfixes), open an issue or ping the repository maintainers and include a justification.
- Changes to `.github/` workflows, `.github/COPILOT_POLICY.md`, or `CODEOWNERS` will automatically request review from code owners defined in `.github/CODEOWNERS`.

### Copilot / AI-assisted code

If you used GitHub Copilot or another AI assistant when creating or editing code, follow the repo's Copilot policy (`.github/COPILOT_POLICY.md`) and include a sign-off in your Pull Request description, for example:

```
Copilot: used and reviewed by @your-username
```

This helps ensure transparency and that AI-assisted code was reviewed.

### PR templates and checklist

When opening a PR, use the PR templates available under `.github/PULL_REQUEST_TEMPLATE/` and complete the checklist there. The templates include prompts for Copilot disclosures and a short testing checklist.

Thanks for contributing — we appreciate your help keeping the project healthy and secure.
