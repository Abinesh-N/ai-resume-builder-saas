# GitHub Publication Plan

Status: published by explicit user override before technical QA approval.

QA is **NOT APPROVED**. The latest QA pass reported an API startup blocker: Nest fails to start with an `UnknownDependenciesException` for a `PaymentService` dependency. This public repository is a user-approved publication snapshot, not a QA-certified or production-ready release.

## Pre-publication checks

1. Confirm no real secrets exist in git history.
2. Run `npm run verify:repo` and, after dependencies are installed, `npm run verify`.
3. Add UI screenshots once the frontend exists.
4. Confirm repository name and visibility with the project owner.
5. Authenticate GitHub publishing with a token that has repository creation and push permissions.

## Auth availability

Publication was requested as a user override. GitHub authentication should use a token or CLI session without committing or exposing secret values.

If interactive CLI auth is needed later:

```bash
brew install gh
gh auth login --web --git-protocol https
gh auth status
```

After QA fixes the startup blocker, re-run verification and update the README status before treating this as production-ready:

```bash
npm run verify
```
