# Investigation Notes

## Initial API Exploration

### Findings

- `/api/v1/health` is publicly accessible
- Authenticated endpoints require Bearer token
- `/api/v1/dataset` exists and supports pagination
- `/api/v1/submit` exists but rejects GET with 405, implying POST-only endpoint
- Several guessed endpoints returned 404

### Dataset Observations

- Dataset returned paginated records
- Initial API response claimed total=500
- Full pagination produced 548 unique records
- No duplicate records detected
- Record strings resemble Base64-encoded binary blobs
- Typical record length observed: 344 characters

### Engineering Decisions

- Added retry handling after encountering HTTP 429 rate limiting
- Used server-provided `retry_after` value instead of fixed delays
- Persisted dataset locally for repeatable offline investigation
- Avoided immediate crypto assumptions before byte inspection

### Hypotheses

1. Records are Base64-encoded encrypted payloads
2. Dataset metadata may intentionally contain inconsistencies
3. Encryption likely uses fixed-size payload structures

## Record Decoding Investigation

### Base64 Analysis

- Decoding records from Base64 produced 256-byte binary payloads
- Decoded payloads appear high-entropy and non-textual
- UTF-8 interpretation produced unreadable output
- No visible JSON or plaintext structures detected

### Conclusions

- Records are not plain Base64-encoded text
- Records are likely encrypted binary payloads
- Fixed-size payloads suggest structured encryption scheme

### Observations

- 256-byte ciphertext size may indicate:
  - fixed-size encrypted records
  - block-aligned encryption
  - embedded metadata/IV/tag within payload


## API Reconnaissance Strategy

### Reasoning

The assessment description stated that dataset decryption requires a key issued by the platform. Instead of attempting blind cryptographic attacks, investigation shifted toward discovering additional authenticated endpoints.

### Approach

- Limited endpoint probing to convention-based REST names
- Observed HTTP status behavior carefully
- Treated:
  - 404 as likely invalid route
  - 405 as existing endpoint with incorrect method
  - 400 as potentially valid endpoint with malformed request
- Avoided excessive brute-force enumeration due to rate limiting and assessment intent

## Dataset Endpoint Deep Inspection

### OPTIONS Findings

The dataset endpoint exposed additional API capabilities through OPTIONS responses.

Supported parameters:
- `page`
- `page_size`
- `batch`
- `range`

Additional related endpoints discovered:
- `/api/v1/stats`
- `/api/v1/submit`

### HEAD Findings

The `Link` header exposed a batch retrieval pattern:

```http
</api/v1/dataset?batch=true&range=0-99>; rel="batch"
```

### Engineering Interpretation

This strongly suggested:
- batch retrieval is the intended efficient access strategy
- Layer 1 likely evaluates request efficiency in addition to correctness
- previous pagination-only approach was functional but suboptimal

### Additional Observations

- Dataset endpoint only supports:
  - GET
  - HEAD
  - OPTIONS
- POST/PUT correctly returned 405
- Rate limiting remained active across method probing

## Stats Endpoint Investigation

### Findings

The `/api/v1/stats` endpoint returned operational assessment metadata:

- API request count
- assessment start time
- expiration timestamp
- remaining time
- dataset record count

### Notable Observation

Dataset record metadata differed from previously observed values:

- Initial dataset response reported: `500`
- Stats endpoint later reported: `550`
- Actual collected dataset size: `548`

### Engineering Interpretation

This inconsistency suggested one or more of:
- intentionally misleading metadata
- edge-case pagination behavior
- inaccessible/reserved records
- dynamic dataset characteristics

The discrepancy was documented rather than prematurely normalized or ignored.

## Batch Retrieval Refactor

### Motivation

Initial pagination strategy required many requests and triggered rate limiting.

After inspecting OPTIONS and HEAD responses, batch retrieval capabilities were discovered.

### Batch Strategy

Used:

```http
GET /api/v1/dataset?batch=true&range=0-99
```

Range-based retrieval reduced request volume significantly.

### Benefits

- Fewer authenticated requests
- Reduced rate-limit pressure
- Cleaner retrieval semantics
- Faster dataset acquisition

### Engineering Insight

The assessment wording emphasized “efficient dataset fetching,” suggesting request strategy itself is part of evaluation criteria.

## Dataset Validation Behavior

### Findings

Validation probing revealed strict server-side constraints for batch mode:

- Invalid range formats rejected with explicit syntax guidance
- Batch ranges capped at 100 records
- `batch=true` requires explicit `range`

### Unexpected Behavior

The API documentation claimed:

```text
page_size max: 100
```

However, requests using `page_size=999` succeeded successfully.

### Engineering Interpretation

This discrepancy suggested:
- implementation/documentation mismatch
- intentionally hidden optimization path
- assessment interest in exploratory testing beyond documented behavior

## Metadata Reliability Investigation

### Findings

Dataset metadata fields were inconsistent across endpoints and requests:

| Source | Reported Count |
|---|---|
| Initial dataset response | 500 |
| Stats endpoint | 550 |
| Large page_size request | 564 |
| Actual retrieved records | 550 |

### Engineering Decision

Dataset integrity decisions were based on actual retrieved records rather than reported metadata.

### Additional Observation

Oversized `page_size` values were silently capped instead of rejected:
- `page_size=1000` returned only 100 records
- `has_more=true` remained active

This suggested server-side normalization rather than strict validation.

## Progressive Schema Validation

### Findings

Submitting:

```json
{
  "type": "test"
}
```

produced:

```text
missing field `value`
```

### Engineering Interpretation

This indicated:
- `type` field was syntactically accepted
- validation proceeds incrementally
- field presence validation occurs before semantic/type validation

This suggested further schema details could be extracted by progressively satisfying validation requirements.

## Submission Protocol Reverse Engineering

### Findings

By progressively satisfying validation requirements, the submission endpoint revealed accepted submission types:

```text
content_hash
decrypted_hash
analysis
repo
transcript
algorithm_answer
```

### Layer Mapping Hypothesis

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

## Integrity Hash Investigation

Multiple integrity strategies were evaluated, including:

- SHA256 over canonical dataset JSON
- SHA256 over concatenated Base64 payloads
- SHA256 over decoded ciphertext bytes
- transport-level response hashing
- batch ETag aggregation strategies

None matched the expected Layer 1 validation result.

### Engineering Interpretation

The integrity proof likely depends on:
- hidden canonicalization rules
- transport semantics
- incremental integrity chaining
- or server-defined normalization beyond naive dataset hashing

Investigation intentionally shifted away from blind retrying toward protocol-focused analysis.
## Layer 4 Analysis Summary

The assessment emphasized protocol reasoning over brute-force interaction.

Key findings:
- dataset retrieval supported both pagination and batch-range semantics
- batch endpoints exposed stable ETag-based integrity validators
- integrity verification likely depends on canonical transport semantics rather than naive dataset hashing
- dataset boundary assumptions proved unreliable and required empirical probing
- range probing revealed additional accessible records beyond the initially assumed retrieval boundary

The investigation intentionally prioritized:
- transport introspection
- protocol metadata analysis
- rate-limit aware retrieval
- reproducible hashing strategies
- structured reverse engineering