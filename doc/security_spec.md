# Security Specification — Famba Tours Public Reviews

## 1. Data Invariants
1. A review document in `/reviews/{reviewId}` contains **zero PII** (no email, phone number, address, or auth token data).
2. Every `reviewId` must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` characters.
3. Every `create` must include **all and only** the 11 schema-defined keys (`hasAll` + `hasOnly`).
4. `serviceType` must be one of `'servico'`, `'pacote'`, or `'outro'`.
5. `ratings` must be a map containing **all and only** the 6 required integer criteria (`atendimento`, `guia`, `transporte`, `actividade`, `expectativas`, `qualidadePreco`), each strictly an `int` between `1` and `5`.
6. `averageScore` must match the arithmetic mean of the 6 ratings (within `0.06` tolerance for 1-decimal rounding).
7. `createdAt` must strictly equal `request.time` (server timestamp).
8. Public reviews are **append-only / immutable**: `allow update: if false;` and `allow delete: if false;` prevent tampering or mass deletion by anonymous clients.

## 2. The "Dirty Dozen" Attack Payloads (All MUST return PERMISSION_DENIED)
1. **Shadow/Ghost Field**: valid review + `"verified": true` → rejected by `hasOnly(...)`.
2. **PII Injection**: valid review + `"email": "victim@example.com"` → rejected by `hasOnly(...)`.
3. **Invalid ID Poisoning**: `reviewId` = 200 chars or contains spaces/slashes → rejected by `isValidId(reviewId)`.
4. **Rating Out of Bounds (High)**: `ratings.atendimento = 6` → rejected by range check `<= 5`.
5. **Rating Out of Bounds (Low)**: `ratings.guia = 0` → rejected by range check `>= 1`.
6. **Non-Integer Rating**: `ratings.transporte = 4.5` → rejected by `is int`.
7. **Extra Rating Key**: `ratings` includes `"extra": 5` → rejected by `ratings.keys().hasOnly(...)`.
8. **Fake Average Score**: all ratings `= 2` but `averageScore = 5.0` → rejected by mean consistency check.
9. **Invalid Recommendation Enum**: `wouldRecommend = "Talvez Sim"` → rejected by enum allowlist.
10. **Client-Spoofed Timestamp**: `createdAt = "2020-01-01T00:00:00Z"` → rejected by `createdAt == request.time`.
11. **Oversized Comment (DoW)**: `improvement` = 5,000-character string → rejected by `size() <= 800`.
12. **Tampering / Deletion**: `update` or `delete` on an existing `/reviews/{reviewId}` → rejected by `allow update, delete: if false`.
