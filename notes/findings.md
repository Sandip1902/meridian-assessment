# Detailed Investigation Notes

This document captures exploratory findings, protocol observations, failed hypotheses, and engineering reasoning gathered during assessment investigation.

---

# 1. Initial API Exploration

## Findings

- `/api/v1/health` is publicly accessible
- Authenticated endpoints require Bearer token
- `/api/v1/dataset` exists and supports pagination
- `/api/v1/submit` rejects GET with 405, implying POST-only behavior
- Multiple guessed endpoints returned 404

---

## Dataset Observations

- Dataset returned paginated records
- Initial API response claimed `total=500`
- Full pagination produced `548` unique records
- No duplicate records detected
- Records resembled Base64-encoded binary blobs
- Typical record length observed: `344` characters

---

## Engineering Decisions

- Added retry handling after encountering HTTP 429 rate limiting
- Used server-provided `retry_after` values instead of fixed delays
- Persisted dataset locally for repeatable offline investigation
- Avoided premature cryptographic assumptions before byte inspection

---

## Initial Hypotheses

1. Records are Base64-encoded encrypted payloads
2. Dataset metadata may intentionally contain inconsistencies
3. Encryption likely uses fixed-size payload structures

---

# 2. Record Decoding Investigation

## Base64 Analysis

- Decoding records from Base64 produced `256-byte` binary payloads
- Decoded payloads appeared high-entropy and non-textual
- UTF-8 interpretation produced unreadable output
- No visible JSON or plaintext structures detected

---

## Conclusions

- Records are not plain Base64-encoded text
- Records are likely encrypted binary payloads
- Fixed-size payloads suggest structured encryption scheme

---

## Additional Observations

Possible implications of fixed `256-byte` ciphertext size:

- fixed-size encrypted records
- block-aligned encryption
- embedded IV/tag/metadata structures

---

# 3. API Reconnaissance Strategy

## Reasoning

The assessment description stated that dataset decryption requires a key issued by the platform.

Instead of attempting blind cryptographic attacks, investigation shifted toward discovering additional authenticated endpoints.

---

## Approach

- Limited endpoint probing to convention-based REST patterns
- Observed HTTP status behavior carefully
- Treated:
  - `404` as likely invalid route
  - `405` as existing endpoint with incorrect method
  - `400` as potentially valid endpoint with malformed request
- Avoided excessive brute-force enumeration due to rate limiting and assessment intent

---

# 4. Dataset Endpoint Deep Inspection

## OPTIONS Findings

The dataset endpoint exposed additional API capabilities through OPTIONS responses.

Supported parameters:

- `page`
- `page_size`
- `batch`
- `range`

Additional related endpoints discovered:

- `/api/v1/stats`
- `/api/v1/submit`

---

## HEAD Findings

The `Link` header exposed a canonical batch retrieval pattern:

```http
</api/v1/dataset?batch=true&range=0-99>; rel="batch"