# Offline Git inspection

Fence's changed-only and doctor commands inspect locally available Git data. Each subprocess disables remote transports and lazy object fetching. Git diffs keep structured arguments and NUL-delimited paths. Timed-out or truncated results use the existing Git failure behavior.

The baseline passed 317 assertions and the CLI smoke suite. The patched release verification passed static checks, unit and CLI tests, the self-check, example checks, and release artifact integrity. The CLI fixture verifies the offline environment before delegating to real Git.
