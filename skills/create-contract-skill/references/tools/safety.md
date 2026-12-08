<!-- source: https://impatientprogramming.org/tools/safety/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# Safety

Serves rule 24.


## Security and supply chain

- **Bandit** · Python · Start here — Scans Python source for common security mistakes. Flags eval and shell=True, the shortcuts agents take when asked to just make something work. [source](https://github.com/PyCQA/bandit)
- **Brakeman** · Ruby · Start here — A static scanner that finds security holes in Rails apps. It reads Rails conventions directly, so it flags the unsafe params and SQL an agent might write. [source](https://github.com/presidentbeef/brakeman)
- **cargo-audit** · Rust · Start here — Checks Cargo.lock against the RustSec advisory database. A fast advisory check for every crate an agent adds.
- **Checkov** · Infra · Start here — Scans infrastructure-as-code for misconfigurations against hundreds of policies. Stops an agent's Terraform from opening a bucket or port to the world. [source](https://github.com/bridgecrewio/checkov)
- **gitleaks** · any · Start here — Scans git history and working trees for committed secrets. Agents paste keys from environment files into code, and this fails the commit before it ships. [source](https://github.com/gitleaks/gitleaks)
- **govulncheck** · Go · Start here — The Go team's tool that reports only vulnerabilities your code actually calls. Reachability analysis cuts false alarms, so a failure deserves an agent's attention. [source](https://github.com/golang/vuln)
- **npm audit** · JS/TS · Start here — Built-in npm command that reports known vulnerabilities in installed dependencies. A zero-setup check that fails CI when an agent adds a package with a known advisory. [source](https://github.com/npm/cli)
- **OSV-Scanner** · any · Start here — Scans lockfiles across many ecosystems against the OSV vulnerability database. One scanner and one database cover every stack in a polyglot repo, and it can suggest fixes. [source](https://github.com/google/osv-scanner)
- **zizmor** · Infra · Start here — Static analysis for GitHub Actions workflows that finds injection and permission problems. Agents edit workflows constantly, and zizmor catches template injection and over-broad tokens. [source](https://github.com/zizmorcore/zizmor)
- **bundler-audit** · Ruby — Checks Gemfile.lock against known vulnerable gem versions. A fast gate against outdated gems with published advisories, whether an agent added them or a human did.
- **Claude Code security review** · any — GitHub Action that scans pull request diffs for security flaws using Claude. Every diff gets a security pass with no human security reviewer in the loop.
- **Dependabot** · any — GitHub's service that opens pull requests for dependency updates and security fixes. Bounded update PRs can land without a human when a green-merge pipeline backs them. [source](https://github.com/dependabot/dependabot-core)
- **detect-secrets** · any — Yelp's baseline-driven secret detector for pre-commit. A baseline file lets a team adopt it on an old repo and fail only on new secrets.
- **Gitleaks Action and TruffleHog pre-commit** · any — GitHub Action wrapper for gitleaks on pull requests. Secret scanning runs on each agent PR in CI.
- **gosec** · Go — Scans Go source for security problems. Catches hardcoded credentials and weak crypto in Go code, and runs inside golangci-lint.
- **Grype** · Infra — Vulnerability scanner for container images and filesystems. It pairs with Syft SBOMs for a scan that has no registry dependency.
- **GuardDog** · Ruby, Python, JS/TS, Go — Scans PyPI, npm and other packages for malicious behavior using Semgrep rules and metadata heuristics. A new dependency gets screened for malware before an agent installs it.
- **KICS** · Infra — Finds IaC misconfigurations with queries written in Rego. Custom Rego queries let a team turn its own infrastructure rules into failing checks. [source](https://github.com/Checkmarx/kics)
- **OpenSSF Scorecard** · any — Scores a project's security practices such as pinned dependencies and branch protection. Run it on your own repo and on dependencies before an agent adopts them. [source](https://github.com/ossf/scorecard)
- **pip-audit** · Python — Audits Python environments and requirements files against known vulnerabilities. The PyPA-backed default for checking packages an agent pulled in.
- **Sigstore cosign** · Infra — Signs and verifies container images and artifacts with keyless identities. Signed artifacts let a merge pipeline prove who built what. [source](https://github.com/sigstore/cosign)
- **SLSA GitHub generators** · any — Produces SLSA build provenance for artifacts built in GitHub Actions. Provenance records show that an artifact came from the reviewed commit. [source](https://github.com/slsa-framework/slsa-github-generator)
- **Snyk** · any — Commercial scanner for dependencies, code, containers and IaC. A large vulnerability database and automatic fix pull requests, plus integrations aimed at coding agents. [source](https://github.com/snyk/cli)
- **Socket** · Ruby, Python, JS/TS, Go, JVM — Analyzes package behavior to flag malware, typosquats and risky install scripts before install. Finds malicious packages that have no CVE yet, which is how new slopsquatting attacks arrive. [source](https://github.com/SocketDev/socket-cli)
- **Syft** · Infra — Generates software bills of materials from images and directories. An SBOM per build records what an agent's change added to the dependency tree.
- **tfsec** · Infra — Terraform security scanner, now folded into Trivy. Listed so teams still running it know to move to Trivy or Checkov.
- **Trivy** · Infra — Scans containers, dependencies, IaC and secrets for vulnerabilities and misconfigurations. One tool covers image, lockfile and Terraform checks, and it replaces tfsec. [source](https://github.com/aquasecurity/trivy)
- **TruffleHog** · any — Finds secrets and checks whether they are still live. Verification cuts noise, so a failure means a real exposed credential. [source](https://github.com/trufflesecurity/trufflehog)
