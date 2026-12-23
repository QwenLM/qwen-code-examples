import assert from "node:assert/strict";
import { hash } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { verify } from "./verify.mjs";

test("a valid receipt can conceal a repeated page", (t) => {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec("CREATE TABLE exports (id TEXT PRIMARY KEY, month TEXT, rows INTEGER, bytes INTEGER, sha256 TEXT, csv TEXT)");
  db.exec("INSERT INTO exports (id, month) VALUES ('november', '2026-11')");
  assert.throws(() => verify(db), /incomplete/);

  const lines = Array.from({ length: 100_000 }, (_, i) => `alice,2026-11,${i},${(17 * i) % 997}`);
  function save() {
    const csv = "account,month,row,total_cents\n" + lines.join("\n") + "\n";
    const bytes = Buffer.byteLength(csv);
    db.prepare("UPDATE exports SET rows = ?, bytes = ?, sha256 = ?, csv = ?")
      .run(lines.length, bytes, hash("sha256", csv), csv);
    return bytes;
  }

  const bytes = save();
  assert.equal(verify(db).requests, 1);
  db.exec("INSERT INTO exports SELECT 'other', month, rows, bytes, sha256, csv FROM exports");
  assert.throws(() => verify(db), /exactly one request/);
  db.exec("DELETE FROM exports WHERE id = 'other'");

  // Both pages have five-digit indices and the same sequence of totals.
  lines.copyWithin(10_997, 10_000, 10_997);
  assert.equal(save(), bytes);
  assert.throws(() => verify(db), /unexpected record at index 10997/i);
});
