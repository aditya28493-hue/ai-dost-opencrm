# AI Dost OpenCRM — Community Edition
**Version 0.3.1 | private pre-release | independent prototype**

A no-dependency browser-based CRM for small businesses and independent developers. It is a new implementation, not a copy of the existing commercial AutoTrack CRM. All initial sample records are fictional.

## Quick start
Requires Python 3 and a modern browser. Unzip this package, open a terminal in the extracted directory, and run:
```sh
python3 -m http.server 8080 --bind 127.0.0.1
```
Open http://127.0.0.1:8080. No API key, paid service, installation or account is needed. To run model tests using Node 22+:
```sh
npm test
```

## Offline browser test
Run `node scripts/build-preview.mjs` to create a single local HTML preview. Open it in your browser (do not host it publicly). It has a separate local storage key and only synthetic examples. Some browsers restrict file URL storage; for reliable persistence use the loopback server above. Core Chrome workflows and responsive phone/tablet viewport checks are documented in [TEST-REPORT.md](TEST-REPORT.md). Physical-device and full accessibility testing remain pending.

## Features
- Lead creation, editing, removal, search, pipeline stage filters, deal values and due follow-ups.
- Dashboard with open leads, open pipeline value, won deal value and follow-up counts.
- Employee records and date-based attendance.
- Local browser persistence, CSV export, JSON backup/restore, and clear/reset controls. Corrupt saved data is protected from accidental overwrite and can be downloaded for recovery.
- Responsive orange/charcoal UI, English/Hindi interface switch, and keyboard navigation landmarks.
- Language preference is saved locally; exports keep stable English field names for compatibility.

## Privacy and scope
This early prototype is for synthetic or non-sensitive test data only. Storage is local to your browser profile and origin. It is not encrypted and does not provide authentication, multi-user access, tenant isolation, server backups, GPS, or cloud sync. CSV and JSON exports contain data in plain text. Do not use for live client or employee records. Clearing browser storage deletes local records; keep manual backups of test data.

## Status and roadmap
1. Validate current workflow with genuine volunteer testers and document feedback.
2. Validate Hindi/English translations with native speakers and complete browser accessibility and usability testing.
3. Design a production backend with role-based access, tenant isolation, backup/restore and audit logs; independently test it.
4. MIT licensing has been approved by the owner. Obtain separate approval before any change to repository visibility. Complete the browser and security review first.
5. Maintain issues, contributions, releases and community documentation if the project is officially released.

## Contributing and licensing
The Community Edition code in this repository is licensed under the [MIT License](LICENSE), copyright Aditya Raj, 2026. This license applies only to the Community Edition, not to the separate commercial AutoTrack CRM, AI Dost website, client data or other repositories. The repository remains private until the owner separately authorizes a public release; the project has not been publicly released. See CONTRIBUTING.md and SECURITY.md for the proposed process. Do not claim public usage, adoption or third-party contributions before they occur.

The OpenAI Codex for Open Source program does not guarantee acceptance, and this private pre-release is not eligible for submission as a public open-source repository.
