# Two example deliverables

*Leia em [português](examples.pt-BR.md).*

The excerpts below show how to read a result. They were prepared from the cited references and represent only part of the files of a run.

## Report on JSON interoperability

**Brief.** Answer for someone implementing an API: which encoding should be used when independent systems exchange JSON documents? Quick effort, normative source, output in English.

**Excerpt from relatorio.md.** For JSON exchanged between systems outside a closed ecosystem, RFC 8259 requires UTF-8. The sender must not add a byte order mark (BOM). The receiver may ignore a BOM it receives, for interoperability. [RFC 8259, section 8.1](https://www.rfc-editor.org/rfc/rfc8259.html#section-8.1)

**Limit.** The standard settles the conformance question. To know whether a specific library accepts messages with a BOM, run a focused round on that implementation's documentation or tests.

## Census of Python 3.11 modules

**Brief.** Inventory the standard-library modules meant to read JSON or TOML documents. One row per module. Record the format, read support, write support and the official source.

| Module | Format | Read | Write | Source |
|---|---|---|---|---|
| json | JSON | Yes | Yes | [Python 3.11 documentation](https://docs.python.org/3.11/library/json.html) |
| tomllib | TOML | Yes | No | [Python 3.11 documentation](https://docs.python.org/3.11/library/tomllib.html) |

To work with the results, open `linhas.csv` in a spreadsheet or read `linhas.json` for each entity's verdicts and sources. If the scope grows to cover third-party packages, record the change in the brief before the extra search.
