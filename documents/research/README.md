# When should LLM agents specialize?

[Read the doctoral proposal](../xianggu_research_proposal.pdf) or [see the study overview](https://eminentgu.top/?lang=en#research).

A recipient often fixes a deliverable that passed its producer’s local checks. Can the producer learn more from the verified change than from a diagnosis of the same defect? Can it use that lesson on unfamiliar work, alone and with a different partner? The proposed comparison holds the model and resource limits fixed. It also asks when a single shared library with a capable router is sufficient.

## A reproducible handoff example

The example uses synthetic timestamps. A request covering a whole day includes a row at 16:45 on the final date. An exact cutoff at 11:30 on that date excludes the same row. A recipient who repairs the first query by moving its upper bound to the next midnight can cause an error by reusing that edit indiscriminately.

Run the [fixture](replay.py) locally with Python 3.9 or newer. It uses the standard library and an in-memory SQLite database.

```sh
python3 replay.py
```

The fixture checks three hand-written predicates against an independent date or timestamp comparison on the last day of each month in 2024. Every case includes rows exactly at and just beyond the relevant boundary. All timestamps are UTC.

| Predicate | Through the last calendar day | Through an exact instant |
| --- | ---: | ---: |
| Inclusive timestamp | 0/12 | 12/12 |
| Before the following midnight | 12/12 | 0/12 |
| Conditional on the requested interval | 12/12 | 12/12 |

All 72 expected pass/fail outcomes are checked. These are unit tests of the task specification. The conditional predicate shows how one shared rule can handle both cases. The example contains no learned policy, agent benchmark scores or evidence that partitioning memory helps. The proposed experiments must establish whether agents can discover the condition and retain it under interference.
