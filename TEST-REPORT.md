# Validation report — v0.3.1
Date: 2026-12-26.
- Automated Node regression suite: 25 passed, 0 failed, including translated table rendering and safe text insertion.
- Real Chrome private local preview: dashboard loaded; synthetic qualified lead worth ₹3,500 saved; open leads increased 3 → 4 and pipeline value ₹52,000 → ₹55,500; record persisted across reload; search and stage filter matched the synthetic record.
- Existing fictional employee attendance changed to Present and remained after reload. Hindi/English interface switch and language preference persisted. JSON backup download generated a file; re-import and confirmation displayed "Backup restored."
- A real-browser runtime bug (table variable shadowed translation function) was found and fixed. Lead and attendance tables were rechecked with the refactored table; Hindi column labels and persisted attendance rendered correctly.
- Responsive QA: actual Chrome desktop viewport 1363×936 had no document horizontal overflow. Phone- and tablet-size iframe previews (390 and 768 CSS px; inner content widths 375 and 753 with scrollbar) displayed dashboard correctly. Mobile navigation was changed from horizontal scroll to a two-column grid; at 375px inner width, root and nav had no horizontal overflow. Hindi lead table rendered with scroll contained inside the table wrapper (476px content, 313px wrapper). This is browser responsive testing, not physical-device testing.
- Pending: real device tests, full keyboard/screen reader audit, all edit/delete paths, CSV browser download path, invalid-file browser import paths, independent security audit and production backend/authentication.
- Test data: fictional only, no client records. Preview was local/private only.
