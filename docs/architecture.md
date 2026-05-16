# Architecture Notes

## Modules

- Auth: registration, login, JWT refresh, password hashing, route guards.
- Users: profile, account settings, ownership boundaries.
- Resume: canonical content, versions, section ordering, inline edits, undo/redo event history, PDF snapshots.
- Templates: professional template registry, layout metadata, theme tokens, render adapters.
- Payments: Razorpay order creation, signature verification, payment ledger, PDF entitlement.
- AI assistance: mock-by-default provider boundary for summaries, bullet improvements, keyword targeting, and tone adjustments.

## Required tables

- `users`
- `resumes`
- `templates`
- `payments`

## Content preservation model

`resumes.content_json` is the source of truth. Templates consume content through typed view models. Template-specific settings belong in `resumes.template_config_json` or a later child table, never inside section content.
