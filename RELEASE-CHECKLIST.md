# Private pre-release checklist
## Manual browser acceptance (core Chrome flows passed; remaining cases below)
The generated portable HTML can be opened directly; use the loopback server for reliable storage persistence. Test only fictional data.
Run the private app locally and test desktop and mobile widths (390px/768px/1440px).
- [x] Switch language and reload to confirm persistence (dashboard and attendance verified; all-view translation audit still pending).
- [ ] Verify user-entered names and notes across all language views.
- [x] Create and filter a fictional lead, verify persistence and pipeline totals.
- [ ] Verify edit/delete and follow-up date paths in browser.
- [x] Mark existing sample employee attendance and verify reload.
- [ ] Verify employee add/delete and multiple attendance dates in browser.
- [x] Download and restore valid JSON backup.
- [ ] CSV browser download and invalid import browser flows (model validation covered by automated tests).
- [x] Desktop and simulated phone/tablet responsive dashboard; phone navigation and contained lead table scroll.
- [ ] Full keyboard, focus, screen-reader, physical-device and contrast audit.
- Confirm all app requests remain local and no confidential records enter the demo.
## Before public release
- [x] Owner approved MIT licensing for this Community Edition only; LICENSE and package metadata added.
- Review security limitations, repository files and full Git history for sensitive information.
- Obtain explicit approval to change visibility. Until then, keep repository private.
- Invite genuine volunteer testing only after permission. Document actual feedback and fixes; never manufacture stars, forks, usage, or contributions.
- Treat open-source program application as a separate decision. Verify published project, real maintenance and ecosystem value; no guarantee of selection.
