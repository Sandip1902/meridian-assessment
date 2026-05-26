# Protocol Observations

## OPTIONS Discoverability

OPTIONS responses exposed:
- supported methods
- batch parameters
- related endpoints

This strongly suggested intentional discoverability design.

---

## HEAD Semantics

HEAD responses exposed Link headers describing canonical batch retrieval patterns.

Example:

```http
</api/v1/dataset?batch=true&range=0-99>; rel="batch"