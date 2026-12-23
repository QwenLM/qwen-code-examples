import { hash } from "node:crypto";
import { DatabaseSync } from "node:sqlite";

// Only for the single-request, synthetic November exercise.
export function verify(db) {
  const saved = db.prepare(`
    SELECT (SELECT count(*) FROM exports) AS requests, id, month, rows, bytes, sha256,
           CAST(csv AS BLOB) AS payload
    FROM exports LIMIT 1
  `).get();
  if (saved?.requests !== 1) throw Error("Expected exactly one request. Check the retry ID.");
  const { id, month, rows, bytes, sha256, payload } = saved;
  if (id !== "november" || month !== "2026-11") throw Error("Wrong request ID or month.");
  if (!payload || !sha256) throw Error("The export is incomplete.");
  if (payload.byteLength !== bytes || hash("sha256", payload) !== sha256) {
    throw Error("Saved bytes disagree with the receipt.");
  }

  // This fixture has one unquoted line per record and a final newline.
  const lines = Buffer.from(payload).toString("utf8").split("\n");
  if (lines[0] !== "account,month,row,total_cents" || lines.at(-1) !== "") {
    throw Error("Unexpected CSV header or missing final newline.");
  }
  if (rows !== 100_000 || lines.length !== rows + 2) throw Error("Wrong record count.");
  // Independent of the worker. Totals advance by 17 cents, wrapping at 997.
  let cents = 0;
  for (let i = 0; i < rows; i++) {
    if (lines[i + 1] !== `alice,2026-11,${i},${cents}`) {
      throw Error(`Unexpected record at index ${i}. Check order and pagination.`);
    }
    cents = (cents + 17) % 997;
  }
  return { requests: saved.requests, rows, bytes, sha256 };
}

if (import.meta.main) {
  let db;
  try {
    db = new DatabaseSync("first-export.sqlite", { readOnly: true });
    console.log(JSON.stringify(verify(db)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    db?.close();
  }
}
