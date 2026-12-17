# Adversarial review

Read candidate evidence and the first verifier's verdicts for the assigned IDs. Seek the strongest available reason each central result could be wrong: replication failures, a superseding version, confounding, selection bias, conflicts or a scope mismatch. For census items check eligibility, region, aliases and closure. Document which contrary view is absent.

Write the assigned file with `vereditos` containing only downgrades or new caveats, using the verifier's verdict schema, and `faltando` listing gaps with source URLs where possible. An empty array is valid. Put new counterevidence and its URL in the note, so a later round can verify it independently. An adversarial rejection alone marks a census row contested. A verifier may exclude it with clear evidence.
