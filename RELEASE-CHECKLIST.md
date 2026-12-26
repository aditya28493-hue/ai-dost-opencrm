# Private pre-release checklist
## Manual browser acceptance (pending)
The generated portable HTML can be opened directly; use the loopback server for reliable storage persistence. Test only fictional data.
Run the private app locally and test desktop and mobile widths (390px/768px/1440px).
- Switch English → Hindi → English in every view and reload to confirm the selected language persists.
- Verify user-entered names and notes remain unchanged across languages.
- Create, edit, filter, and remove a fictional lead; confirm follow-up counts and sales totals.
- Add an employee, mark attendance for two dates, reload, and delete the employee; verify records are consistent.
- Export CSV and JSON; restore a known valid JSON backup; reject duplicate, missing-ID and orphan attendance records.
- Check keyboard navigation, focus, screen reader labels, modal escape, high contrast, and no horizontal overflow.
- Confirm all app requests remain local and no confidential records enter the demo.
## Before public release
- Review license options and obtain the owner's explicit approval. No license is granted by this private preview.
- Review security limitations, repository files and full Git history for sensitive information.
- Obtain explicit approval to change visibility. Until then, keep repository private.
- Invite genuine volunteer testing only after permission. Document actual feedback and fixes; never manufacture stars, forks, usage, or contributions.
- Treat open-source program application as a separate decision. Verify published project, real maintenance and ecosystem value; no guarantee of selection.
