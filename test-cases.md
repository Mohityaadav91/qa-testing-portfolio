# Test Cases — QA Test Case Manager

Priority shows how important the case is. Status is the result I expect after a clean run of the current build.

| ID | Test case | Steps | Expected result | Priority |
|---|---|---|---|---|
| TC-01 | Open tool for the first time | Clear site data → open the page | Sample cases and dashboard are visible; page is not blank | Critical |
| TC-02 | Add a valid test case | Fill title, module, priority, status, steps, expected result → Save | New case appears at the top with the next TC ID | Critical |
| TC-03 | Add case without title | Leave title empty → Save | Case is not saved; clear validation message is shown | High |
| TC-04 | Add case without module | Fill title, leave module empty → Save | Case is not saved; module is asked for | High |
| TC-05 | Edit an existing case | Edit TC-002 → change status to Passed → Update | Same ID remains; new status is shown; dashboard updates | Critical |
| TC-06 | Cancel editing | Edit a case → change title → Cancel edit | Original title remains unchanged | Medium |
| TC-07 | Delete a case | Delete a case → confirm | Only that case is removed; totals decrease by one | High |
| TC-08 | Cancel delete | Tap Delete → cancel confirmation | Case remains in the list | Medium |
| TC-09 | Search by title | Search `login` | Only matching login cases are shown | High |
| TC-10 | Search by module | Search `Checkout` | Checkout cases are shown, others are hidden | Medium |
| TC-11 | Search expected result | Search a word that appears only in Expected Result | Matching case is found | Medium |
| TC-12 | Search with no result | Search random text | Empty-state message is shown; dashboard totals do not change | Medium |
| TC-13 | Filter by Failed status | Select Status = Failed | Only Failed cases are visible | High |
| TC-14 | Filter by Critical priority | Select Priority = Critical | Only Critical cases are visible | Medium |
| TC-15 | Combine search and filters | Search `login`, Status = Failed, Priority = High | Only cases matching all three conditions are shown | High |
| TC-16 | Pass-rate calculation | Use 1 Passed, 1 Failed, 1 Blocked, 1 Not Run | Pass rate is 33%, because Not Run is not executed | Critical |
| TC-17 | Data after refresh | Add a case → refresh page | Added case and dashboard remain correct | Critical |
| TC-18 | Restore sample data | Change/delete cases → Restore sample data | Four sample cases return | Medium |
| TC-19 | Export CSV | Add a case → Export CSV → open in Sheets/Excel | Headers and case data appear in correct columns | Critical |
| TC-20 | CSV special characters | Use commas, quotes, and line breaks in steps → export | CSV still opens in correct columns; text is not broken | High |
| TC-21 | Long title and steps | Paste long text in title and steps → Save | Layout remains readable; no overlap or horizontal break | Medium |
| TC-22 | Hindi and emoji text | Add Hindi title with an emoji → Save and search it | Text displays and search finds it | Low |
| TC-23 | Mobile layout | Open at a narrow mobile width | Form, filters, cards, and buttons remain usable | High |
| TC-24 | Keyboard flow | Tab through form and buttons; submit with keyboard | Focus is visible and the case can be saved without a mouse | Medium |

## Quick smoke set

If time is short, I would run **TC-01, TC-02, TC-05, TC-09, TC-16, TC-17, and TC-19** first. Together they cover opening the tool, creating and updating data, finding it, reporting it correctly, keeping it after refresh, and exporting it.
