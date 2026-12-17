# Channels

This file reports the search channels tried in round 1, how much each yielded and where another round would help. A *channel* is a place a searcher looked, such as a search engine, publisher site or repository. The numbers come from [canais.json](canais.json), which the consolidation script generated, and from the channel notes in the four raw search files under `brutos/`.

## Bottom line

A general web search found every target paper and guide. Direct access to publishers was the bottleneck: Wiley, Springer, Taylor & Francis, Nature, PubMed and EEF were all blocked or behind a login. As a result, most academic findings were verified from abstracts, reached through Crossref, Europe PMC, OpenAlex or institutional repositories. Open PDFs carried the evidence that was read in full: author copies, open-access journals, practitioner guides and the FSRS benchmark.

## Yield by domain of the first source

| Domain | Items | Confirmed | Plausible | Duplicate |
|---|---|---|---|---|
| doi.org | 8 | 5 | 3 | – |
| cdn.vanderbilt.edu | 5 | 5 | – | – |
| pubmed.ncbi.nlm.nih.gov | 4 | 3 | – | 1 |
| expertium.github.io | 3 | 3 | – | – |
| digitalcommons.fiu.edu | 2 | 1 | 1 | – |
| cambridge.org | 2 | 1 | 1 | – |
| gwern.net | 1 | 1 | – | – |
| link.springer.com | 1 | – | 1 | – |
| nature.com | 1 | – | 1 | – |
| pmc.ncbi.nlm.nih.gov | 1 | – | 1 | – |
| pcllab.github.io | 1 | 1 | – | – |
| cir.nii.ac.jp | 1 | 1 | – | – |
| digitalcommons.memphis.edu | 1 | 1 | – | – |
| cmu.edu | 1 | 1 | – | – |
| deansforimpact.org | 1 | 1 | – | – |
| retrievalpractice.org | 1 | 1 | – | – |
| educationendowmentfoundation.org.uk | 1 | – | 1 | – |
| supermemo.com | 1 | 1 | – | – |
| aclanthology.org | 1 | – | 1 | – |
| **Total** | **37** | **26** | **10** | **1** |

No item was refuted, and every item has a verifier verdict.

## Channels declared by the searchers

| File | Channel | Method | Result | Note |
|---|---|---|---|---|
| academica a1 | General web search | search | ok | Found all target meta-analyses, mostly as abstract-level snippets |
| academica a1 | PubMed (Cepeda 2006) | html | blocked | Cookie wall. The verifier later read the abstract through Europe PMC |
| academica a1 | Springer (Latimier et al.) | html | blocked | Redirected to a login. The verifier used a verbatim repost of the abstract |
| academica a1 | Wiley (Kim & Webb) | html | not tried | A mirror was blocked by a firewall and a thesis repository redirected. The verifier read the abstract through Crossref; the full text is paywalled |
| academica a1 | gwern.net PDF (Donovan & Radosevich) | pdf | unreadable | The searcher saved the binary but did not extract its text. The verifier later read the full paper |
| academica a1 | PMC review (PMC10950551) | html | ok | Read; it has no L2-specific content |
| academica a2 | General web search (PubMed, publishers, repositories) | websearch | ok | Abstracts and summaries only. Verifiers opened several full texts afterwards |
| academica a2 | Cambridge Core (SSLA) | websearch | partial | Nakata 2015 at abstract level only |
| web a1 | Host web search | search | ok | 3 queries |
| web a1 | Vanderbilt ELC PDF | pdf text extraction | ok | Read in full |
| web a1 | Deans for Impact PDF | pdf text extraction | ok | Relevant passage read |
| web a1 | CMU Eberly Center | html | ok | The page shows no date |
| web a1 | retrievalpractice.org | html | ok | Landing page only. The guide PDF was not opened |
| web a1 | EEF news page | html | blocked | HTTP 403 for the searcher and the verifier |
| web a1 | University of Minnesota teaching center (CEI) | html | blocked | HTTP 403 |
| web a1 | Nature Reviews Psychology | html | blocked | Redirected to a login |
| web a1 | learningscientists.org | html | not opened | No vocabulary handout was seen in search |
| web a2 | Host web search | search | ok | 4 queries, English only |
| web a2 | Expertium benchmark | html | ok | The page shows no date |
| web a2 | ACL Anthology P16-1174 | html + pdf | partial | The HTML page lacked the abstract, so the PDF was read |
| web a2 | Cambridge ReCALL PDF | pdf | ok | The six-apps survey it cites (Kaitsu 2023) is an unpublished thesis and was not opened |
| web a2 | Andy Matuschak mirror of the Seibert Hanson & Brown PDF | pdf | partial | Abstract and introduction only; no effect size was extracted |
| web a2 | SuperMemo blog | html | ok | Vendor post |
| web a2 | Lund University thesis (Anki for Japanese) | pdf | error | HTTP 404. Figures seen only in a search snippet were left out |

**Workarounds the verifiers used.** These routes reached abstracts when publisher pages failed:

- the Crossref and OpenAlex DOI records, for Kim & Webb, Bahrick, Kornell and Seibert Hanson;
- Europe PMC, for Cepeda 2006 and 2008 and for Kang 2014;
- university repositories: Memphis for Pavlik, eScholarship for the Cepeda 2008 manuscript, and pcllab for the Karpicke papers.

The adversarial reviewer added SSLLT, an open-access journal, and read the Serrano (2022) and Zheng et al. (2026) papers in full.

## Where another round would help

1. **Full text of Kim & Webb (2022).** It would check the immediate and delayed g values, the vocabulary subgroup effect, the lab-vs-classroom moderator and any test for publication bias. Try the University of Western Ontario thesis repository with a direct PDF link, an author copy, or interlibrary access.
2. **Classroom L2 vocabulary studies of the gap between sessions.** These include Rogers & Cheung (2020, 2021), Serrano & Huang (2018, 2021), Küpper-Tetzel et al. (2014a, 2014b), and the Serrano (2022) review itself. All are open or abstract-accessible through SSLLT, SSLA and Language Teaching Research. They would test the provisional caveat that the advantage of longer gaps does not appear in classrooms.
3. **Cepeda et al. (2009).** Its Swahili–English experiment is the closest L2 test of how the best gap depends on the retention interval. An author PDF is hosted at colorado.edu.
4. **Implicit vs. explicit knowledge and incidental learning.** Nakata & Elgort (2021), Zheng et al. (2026) and Macis et al. (2021) bear on this.
5. **SRS outcomes.** The run found no controlled trial of SRS algorithms on measured vocabulary retention. Search the CALL, ReCALL and Language Learning & Technology journals, the open-spaced-repetition GitHub discussions, and the Duolingo research pages for newer work than 2016.
6. **Practitioner sources not opened.** These are the Carpenter & Agarwal guide PDF, the EEF review PDF (try a cached or archived copy), the Learning Scientists materials and the University of Minnesota teaching center page.
7. **Languages and families.** This round used English only, and the experts family was off. A round in Japanese would reach the Nakata, Suzuki and Kaitsu line of work and the Japanese EFL literature. An experts round would reach Nakata, Webb, Serrano, Pashler and Karpicke.

## Catalog updates

No catalog updates were requested. If a channel catalog is kept, two notes would help:

- Europe PMC is a reliable fallback when PubMed shows a cookie wall.
- The Crossref and OpenAlex DOI records give abstracts for Wiley and Taylor & Francis articles that return HTTP 403.
