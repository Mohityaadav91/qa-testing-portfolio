# Test Plan — QA Test Case Manager

## 1. Purpose

Check that a QA tester can safely create, update, find, execute, and export manual test cases without losing data or seeing wrong pass/fail numbers.

Product under test: [QA Test Case Manager](https://github.com/Mohityaadav91/qa-testcase-manager)  
Live demo: https://mohityaadav91.github.io/qa-testcase-manager/

## 2. Scope

### In scope

- Add, edit, and delete a test case
- Required-field validation
- Priority and execution-status selection
- Search by title, module, steps, and expected result
- Filter by status and priority, including combined filters
- Dashboard totals and pass-rate calculation
- Browser storage after refresh
- CSV export and special characters in exported data
- Empty states and sample-data restore
- Mobile and desktop layout
- Keyboard use and readable labels

### Out of scope

- Multi-user collaboration and login
- Server database and cloud sync
- File attachments and screenshots inside a test case
- Performance testing with thousands of cases
- Browser versions that do not support `localStorage`

These are out of scope because this is a local, single-user tool. If it becomes a team product, login, permissions, sync, and audit history would need a separate plan.

## 3. Test approach

| Type | How I would test it |
|---|---|
| Smoke | Open the page, add one case, mark it Passed, refresh, export CSV |
| Functional | Run the 24 cases in [test-cases.md](test-cases.md) |
| Negative | Empty title/module, very long text, special characters, corrupted saved data |
| Exploratory | 30-minute charter around data loss, wrong counts, and confusing states |
| Regression | After every fix, retest the changed area plus add/edit/search/export |
| Compatibility | Chrome and Edge on desktop; Chrome on Android; narrow mobile width |
| Usability | Can a new tester understand status, priority, and pass rate without help? |

## 4. Main risks

1. **Data loss** — refresh, restore sample data, or a bad saved value wipes the user's cases.
2. **Wrong reporting** — dashboard or pass rate does not match the visible cases.
3. **Wrong record changed** — edit/delete affects a different test case.
4. **Broken export** — commas, quotes, or line breaks make the CSV unreadable.
5. **False confidence** — a Failed or Blocked case is shown as Passed.

I would test these risks first. A color or spacing issue matters, but wrong QA data matters more.

## 5. Entry criteria

- Latest build opens without a blank page or console-blocking error
- Sample data is visible on first open
- Add/edit/delete and export are available for testing
- Test browser and device are recorded with the result

## 6. Exit criteria

- All Critical and High priority cases pass
- No open Critical or High severity bug
- Dashboard counts match a manual count
- CSV opens correctly in Excel/Google Sheets
- Data remains after refresh
- Known limitations are written in the README

## 7. Test data

- One valid login case
- One failed checkout case
- One blocked payment case
- Titles with commas, quotes, Hindi text, and long steps
- Duplicate titles in different modules
- Empty search result and a search that matches only the expected result

## 8. Reporting

For every run, I would record the date, browser/device, build or commit, cases passed/failed/blocked, new bugs, and whether the tool is safe to use. A pass percentage alone is not enough; the failed and blocked cases must be visible.
