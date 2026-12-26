# TODO — Project Rules

Minimalist to-do list for web, Android and iOS, a pilot project for Development HQ. Root rules in the HQ repo's root `CLAUDE.md` apply.

Docs are in `docs/`: brief `00-overview/`, PRD `01-product/`, design `02-design/`, decisions `03-architecture/`, plans and results `04-development/`, per platform `web/`, `android/`, `ios/`.

- Approved docs first: read `docs/00-overview/PROJECT-BRIEF.md` and the approved PRD (`docs/01-product/PRD.md`) and, for UI work, `docs/02-design/` before work; don't invent requirements.
- Task records live in the HQ repo under `_STATE/tasks/`.
- Work on feature branches (`task-NNN-name`), never on `main`. No push without an approved APR record.
- No secrets (this product needs none).
- Never write absolute local paths or personal emails into files or commits.
