# GitHub Publication Plan

Status: not published; QA approval required.

## Pre-publication checks

1. Confirm no real secrets exist in git history.
2. Run `npm run verify:repo` and, after dependencies are installed, `npm run verify`.
3. Add UI screenshots once the frontend exists.
4. Confirm repository name and visibility with the project owner.
5. Install and authenticate GitHub CLI on this machine.

## Auth availability

`gh` is currently not installed on this machine, so GitHub auth cannot be confirmed.

Remediation:

```bash
brew install gh
gh auth login --web --git-protocol https
gh auth status
```

After QA approval and successful auth, create the repo without secrets:

```bash
gh repo create resume-builder-saas --public --source /Users/rndtesting/projects/resume-builder-saas --remote origin --push
```
