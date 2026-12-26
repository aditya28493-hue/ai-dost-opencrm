# Security and privacy
## Scope
This prototype is intentionally local-only, unencrypted, single-browser storage, without login. It is not production-ready.

## Current safeguards
- No external service, API key, network data transfer or third-party dependency.
- User-supplied text is inserted using textContent, not HTML interpolation.
- Schema checks and size limits for backup imports; duplicate, missing/invalid identity and orphan record rejection.
- Confirmation for destructive operations. Corrupted local storage is protected against normal writes, with original data export and explicit replacement only.
- CSV formula prefix protection; treat exported data as untrusted in spreadsheet software.
- Restrictive page Content Security Policy; run on loopback only. The optional standalone preview has separate storage and exact script/style CSP hashes.

## Before production use
Review every file, dependency, secret, and any Git history. Never copy the commercial CRM database, customer data, deployment secrets, configurations or private repository history. Perform real browser and accessibility tests; no independent penetration test has been performed. Review licensing and author permissions. Production multi-tenant security is not implemented in this build.

## Reporting a vulnerability
Do not disclose credentials, exploit instructions, client information or sensitive details in public issues. Use GitHub private vulnerability reporting if available in the repository Security tab; otherwise ask the maintainer for a private reporting channel before sharing details. Non-sensitive bugs can be reported in Issues.
