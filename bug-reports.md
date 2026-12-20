# Bug Reports — QA Test Case Manager

These are real issues I found while testing my own tool. I fixed them and retested the nearby flow, because closing a bug without regression checking is only half the work.

---

## BUG-01 — Restore sample data deletes user cases without warning

**Severity:** High  
**Priority:** High  
**Status:** Fixed and retested  
**Area:** Sample data / data safety

### Steps to reproduce

1. Add two personal test cases.
2. Tap **Restore sample data**.
3. Observe the list.

### Expected result

The tool should warn that current cases will be replaced and ask for confirmation.

### Actual result

Sample data replaced the user's cases immediately. There was no warning and no undo.

### User impact

A tester could lose real work with one accidental tap.

### Fix and retest

A confirmation message now appears before restoring sample data. I retested both choices: **Cancel** keeps the current cases, and **OK** restores the four sample cases.

---

## BUG-02 — Damaged saved data can stop the page from loading

**Severity:** High  
**Priority:** High  
**Status:** Fixed and retested  
**Area:** Browser storage

### Steps to reproduce

1. Save an invalid value under the `qa-test-cases` browser-storage key.
2. Refresh the page.

### Expected result

The tool should ignore the damaged value, load safe sample data, and remain usable.

### Actual result

The page tried to parse the damaged value directly, so loading could fail before the dashboard appeared.

### User impact

The tool could look completely broken even though the code and server were fine.

### Fix and retest

Saved data is now loaded safely and checked before use. With damaged data, the page opens with sample cases. With valid saved data, the user's cases still load after refresh.

---

## BUG-03 — Editing a case does not move keyboard focus to the form

**Severity:** Low  
**Priority:** Medium  
**Status:** Fixed and retested  
**Area:** Accessibility / usability

### Steps to reproduce

1. Scroll to a test case near the bottom.
2. Tap **Edit** using keyboard navigation.
3. Try to continue editing without using the mouse.

### Expected result

The page should move to the form and place focus in the title field.

### Actual result

The form was filled and the page scrolled, but keyboard focus did not clearly move to the first field.

### User impact

Keyboard users could lose their place and need extra tabs to start editing.

### Fix and retest

Focus now moves to the title field after tapping Edit. I also added clear labels to search and filter controls, then checked the edit flow again.

---

## Regression check after fixes

After these fixes, I rechecked:

- Add and edit a test case
- Search and combined filters
- Dashboard totals and pass rate
- Refresh with valid saved data
- Restore sample data with Cancel and OK
- CSV export logic

Result: the main flow still works, and the three issues above no longer reproduce.
