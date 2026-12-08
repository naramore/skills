# Attributions

- pstack (MIT, Lauren Tan) — https://github.com/cursor/plugins/tree/main/pstack — vendored unmodified as the `vendor/cursor-plugins` submodule.
  `scripts/generate-harness.mjs` mirrors upstream's `scripts/generate-pstack-harness-trees.mjs`, including its list of Cursor-name patterns;
  `harness/pi.md` follows the shape of upstream's `docs/harness/claude-code.md`.
- Impatient Programming (CC BY 4.0, Obie Fernandez) — https://impatientprogramming.org/ — `primer.md` vendored verbatim, the rules page extracted to
  `skills/impatient-programming/references/`, and the tools directory extracted to `skills/create-contract-skill/references/tools/`,
  all by `scripts/fetch-imp.py`. `imp-mode`, `setup-imp` and `create-contract-skill` follow the shape of pstack's `poteto-mode`, `setup-pstack` and `create-verification-skill`.
- Slop Manifesto — https://www.slopmanifesto.com/ — paraphrased in `skills/slop-manifesto`.
- trailofbits/skills (CC BY-SA 4.0) — https://github.com/trailofbits/skills — inspiration for the
  structure of `skills/property-based-testing`; no text reused.
- John Hughes, "How to Specify It!" (2020) — the property strategies in `property-based-testing`.
