# Security Specification: Innovative Plumbing

## Data Invariants
- A quote request must always have a name, phone, service type, and message.
- Only admins or the system can change the status of a lead. (Wait, for now this is a simple public site, anyone can submit. Admins should be able to read all leads).
- Regular users (public) can only CREATE leads. They cannot read or update them.

## The Dirty Dozen Payloads
1. **The Ghost Field**: `{"name": "Attacker", ..., "isAdmin": true}` -> REJECTED
2. **Missing Field**: `{"name": "Missing Phone"}` -> REJECTED
3. **Status Hijack**: `{"name": "User", "status": "responded"}` (when it should be pending) -> REJECTED
4. **Identity Spoof**: `{"userId": "another-user-id", ...}` -> REJECTED
5. **ID Poisoning**: Document ID with 2KB junk string -> REJECTED
6. **Massive Message**: Message string of 2MB -> REJECTED
7. **Public Read**: Attempting to `list` /leads/ as unauthenticated user -> REJECTED
8. **Public Update**: Attempting to `update` a lead's status -> REJECTED
9. **Public Delete**: Attempting to `delete` a lead -> REJECTED
10. **PII Scraping**: Attempting to `get` a specific lead ID -> REJECTED
11. **Timestamp Spoof**: Providing a future timestamp instead of server timestamp -> REJECTED
12. **Relational Break**: (N/A for this simple structure)

## Test Runner (Simplified for explanation)
The `firestore.rules.test.ts` would verify these scenarios using the Firebase Emulators or production environment with test data.
