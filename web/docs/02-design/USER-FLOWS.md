# USER-FLOWS — TODO-WEB

Status: DRAFT with DESIGN.md (APR-002). Flows trace to PRD FR numbers.

1. **Add (FR-1, FR-5, FR-7):** type text → Enter or Add → trimmed text non-empty? yes: append item at bottom, clear input, focus input, persist. No: do nothing, keep focus.
2. **Complete / un-complete (FR-2):** click checkbox or label → toggle state → restyle → persist.
3. **Delete (FR-3):** click × → remove item → persist → focus input.
4. **Reload (FR-4):** load storage → valid? yes: render items in saved order. No (missing = empty list silently; corrupted/unavailable = empty list plus notice, FR-9).
5. **Render (FR-8):** all item text inserted as plain text, never as HTML.
