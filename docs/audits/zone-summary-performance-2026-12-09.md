# Zone summary performance

Fence counts errors and warnings by source zone in one pass over the findings. It then emits summaries in configured zone order. Previously, each zone scanned every finding twice.

Three alternating samples computed complete summaries for 80 configured zones and 3,500 synthetic findings on Kujo 1.10.0 and Intel macOS. Against baseline a4d5e1b93aca99b306b0084b368b6b8051e0d3bc, the median fell from 954.98 ms to 152.09 ms, an 84.1% reduction. All six summaries had identical SHA-256 hashes. This workload measures summarization after scanning has finished.

All source checks, 317 unit checks, 98 CLI smoke checks and Fence's self-check with SARIF output passed.
