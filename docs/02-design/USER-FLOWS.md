# USER FLOWS — TODO (web, Android, iOS)

Status: **Version 2, one set of flows for all platforms.** Merged from the web flows (APR-002) and the Android flows (APR-010, updated for APR-017 to APR-019). The v1 headers said "draft"; the two approval records name these files. The user waived reading the merged text before it was written (APR-030).
Flows trace to [PRD](../01-product/PRD.md) numbers. Details are in [DESIGN](DESIGN.md). iOS matches Android's UI (D-035); iOS-specific behaviour beyond that is not decided.

1. **First launch:** empty state text shown; counter hidden, "0 of 0 left" is NOT shown (nothing to count). Platform difference: Android, input focused or ready; web, not stated.
2. **Add (FR-1, FR-5, FR-7):** type text, then press Add or the keyboard key (Platform difference: web Enter; Android action key). Trimmed text non-empty: the item appears at the bottom, the input is cleared and focused, the counter updates, the change is saved immediately. Platform difference: Android scrolls the list to the new item (APR-018). Platform difference: on a landscape phone Android closes the keyboard instead of leaving it open, so the new item can be seen (APR-017), also when it was closed before the add (APR-019).
3. **Add invalid:** empty or whitespace-only: nothing happens; the input stays focused.
4. **Complete / un-complete (FR-2):** click or tap the checkbox or the text; style changes (strike-through plus checked box); saved immediately.
5. **Delete (FR-3):** click or tap "×"; item removed at once; saved immediately; focus returns to the input. Platform difference: Android, except on a landscape phone, where the keyboard would hide the list (APR-019); the list does not scroll.
6. **Reload or relaunch (FR-4; AC-1 to AC-3):** the list is restored exactly, in saved order. Platform difference: web, page reload and browser restart; Android, relaunch, process death and reboot. No stored data yet: empty list, no notice.
7. **Corrupted or unreadable storage (FR-9, FR-10):** the app starts with an empty list; notice "Saved items could not be loaded."; no crash; the notice clears after the next successful save; the first add overwrites the corrupted data. Platform difference: Android keeps items it finds again after an unreadable load, and never writes over a newer-format file (current behaviour) (newer format: APR-016, D-032; merge after an unreadable load: TASK-003 plan section 4, APR-015).
8. **Save failure (FR-10):** notice "Changes could not be saved."; the in-memory list keeps working; the notice clears after the next successful save.
9. **Rotate:** Platform difference: Android, list and typed text unchanged (AC-10). Web: not stated.
10. **Item text `<b>x</b>` (FR-8, AC-5):** shown literally; item text is never treated as HTML or markup.
