# Default Risk-Map Layer (generic)

The least-specific layer of the three-layer override model (default → org →
repo; see [`override-resolution.md`](./override-resolution.md)). Generic floors
worth applying in any repo; org- and repo-specific floors live in the org
asset and brain/risk/. Entries use the risk-map-entry shape.

---

```yaml
name: secrets-and-credentials
scope: ["**/*.pem", "**/*.key", "**/.env*"]
risk: critical
blast_radius: org
tier: mandated
already-fenced: no
evidence: []
```

## Why

Secret material. Any change here demands review; leakage is org-wide.

---

```yaml
name: auth-and-access-control
scope: ["**/auth/**", "**/authz/**"]
risk: high
blast_radius: service
tier: mandated
already-fenced: no
evidence: []
```

## Why

Authn/authz changes fail dangerously and silently. Verify the control still holds.

---

```yaml
name: data-migrations
scope: ["**/migrations/**"]
risk: high
blast_radius: service
tier: advisory
already-fenced: no
evidence: []
```

## Why

Schema/data migrations are hard to reverse. A repo without migrations may lower this.
