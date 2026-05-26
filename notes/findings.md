# Findings

## Authentication

Authenticated endpoints require Bearer token authorization.

Observed behavior:
- 401 for missing/malformed credentials
- 403 for expired/revoked assessment state

---

## Dataset Retrieval

Dataset endpoint supported:
- pagination
- batch retrieval
- HEAD
- OPTIONS

Batch retrieval was significantly more efficient.

---

## Rate Limiting

HTTP 429 responses included:
- Retry-After
- RateLimit-* headers

Retry handling was implemented using server-provided delays.

---

## Dataset Characteristics

Observed ciphertext behavior:
- Base64-encoded payloads
- fixed decoded size (256 bytes)
- high entropy binary output
- non-textual structure

Likely encrypted structured records.

---

## Submission Schema Discovery

Progressive validation probing revealed accepted submission types:


| Assessment Layer | Likely Submission Type |
|---|---|
| Layer 1 | `content_hash` |
| Layer 2 | `decrypted_hash` |
| Layer 3 | `algorithm_answer` |
| Layer 4 | `analysis` |
| Final Repository | `repo` |

### Important Interpretation

The naming strongly suggests:
- Layer 1 validates integrity of encrypted dataset content
- Layer 2 validates decrypted-content integrity
- Layer 3 likely expects a computed/discovered answer rather than manual text extraction

---

## Engineering Interpretation

The platform strongly encouraged:
- protocol exploration
- metadata analysis
- request efficiency
- transport introspection

rather than simplistic brute-force interaction.