---
name: csv-worker-replay
description: Build a local Node.js CSV worker, discard the first reply and check every saved SQLite record after a retry.
disable-model-invocation: true
---

# Can the caller safely retry this export?

A worker can export a page twice, skip the next page and still report the
right record count and byte length. Check the contents against the source
as well as the receipt. Use only the synthetic November report here.

## Start without installing anything

Use Node 24.20+ on the 24.x line and a POSIX shell. Show the commands
first and get permission before running code. Set the shell variable
`skill` to the absolute base directory Qwen Code supplied for this skill. Review
[the checker](scripts/verify.mjs) and [its test](scripts/verify.test.mjs).

```sh
node --test "$skill/scripts/verify.test.mjs"
```

Expect one passing test. It builds an in-memory SQLite export, repeats
997 rows and recalculates the checksum. The checker still catches the first
wrong record at index 10997. Stop here if the user only wants the test.

## Create a local worker

Ask separately before downloading and running the pinned example and
creating files. Use npm 11 in a user-approved empty private directory
outside npm workspaces. Preserve existing files and stop on errors.
The command runs the package CLI even with lifecycle scripts disabled.

```sh
npx --workspaces=false --ignore-scripts @primitivesystemsdev/first-worker@0.1.1 --init &&
cd first-export
```

Review the generated `worker.mjs` before continuing. Run the remaining
commands in that new directory, keeping the same absolute `skill` path.
Never use an application database or start a hosted job.

## Discard a reply and retry

```sh
node worker.mjs request november 2026-11 &&
node worker.mjs work-next > /dev/null &&
node worker.mjs status november &&
node "$skill/scripts/verify.mjs"
```

Expect `pending` on the request and `succeeded` on the later status check.
Discarding the worker's output simulates the caller missing a successful
reply. Compare the status digest with the read-only check. Stop if they
vary. A caller can now use the saved result. Replay the same request below
to test what happens when a caller retries anyway.

```sh
node worker.mjs request november 2026-11 &&
node worker.mjs work november &&
node "$skill/scripts/verify.mjs"
```

Report one request, 100,000 rows, 2,377,880 bytes and the same SHA-256
only if both checks agree. On failure report the discrepancy and preserve
the database. Keep the CSV private.

A fresh ID can save a second identical export. One saved record still
allows repeated computation. In a real app, bind the ID to the requester
and an immutable input snapshot. Compare records against that snapshot,
using a CSV parser if fields can contain quotes or newlines.
