const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

const root = __dirname;
const required = ["README.md", "test-plan.md", "test-cases.md", "bug-reports.md", "exploratory-notes.md"];
for (const file of required) {
  assert.ok(fs.existsSync(path.join(root, file)), `${file} is missing`);
}

const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
for (const file of required.slice(1)) {
  assert.ok(readme.includes(`(${file})`), `README does not link to ${file}`);
}

const cases = fs.readFileSync(path.join(root, "test-cases.md"), "utf8");
const caseIds = [...cases.matchAll(/\| TC-(\d+) \|/g)].map((match) => Number(match[1]));
assert.equal(caseIds.length, 24, "expected 24 test cases");
assert.deepEqual(caseIds, Array.from({ length: 24 }, (_, i) => i + 1), "test case IDs must be sequential");

const bugs = fs.readFileSync(path.join(root, "bug-reports.md"), "utf8");
for (const heading of ["Steps to reproduce", "Expected result", "Actual result", "User impact", "Fix and retest"]) {
  assert.ok(bugs.includes(heading), `bug reports are missing: ${heading}`);
}

console.log("QA portfolio checks passed: 5 documents, README links, 24 sequential cases, complete bug reports.");
