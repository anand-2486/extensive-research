# Expert mapping

For `levantar`, search the assigned languages across researchers, practitioners and community maintainers. Look for independent corroboration, such as technical work, citations, invited talks and practitioner references. Aim for 8–20 candidates when evidence permits. Record candidates in the assigned file.

```json
{"candidatos":[{"nome":"Name","linha":"academia","idioma":"en","evidencias":[{"tipo":"citado_por","url":"https://example.org/","descricao":"What establishes relevance"}],"onde_publica":[{"tipo":"blog","url":"https://example.org/blog"}]}]}
```

Use `academia`, `industria` or `comunidade` for `linha`. For `curar`, merge candidate files, deduplicate people and rank by relevance. Seek two independent sources per expert and representation across roles and languages. Retain user-nominated people, mark them and disclose any missing corroboration. Choose up to 15, fewer where justified. In `experts.json` write `experts` in relevance order, each with `nome`, `linha`, `idioma`, `por_que` (include evidence links), `onde_publica` and boolean `do_usuario`. List exclusions in `descartados` with name and reason.
