# Exploratory Testing Notes

## Charter

Explore the QA Test Case Manager for 30 minutes, focusing on data loss, wrong counts, and confusing states. I am especially interested in what happens when a tester is in a hurry and taps the wrong button.

## Areas explored

- Adding cases with empty, long, Hindi, emoji, comma, and quote characters
- Editing one case while search and filters are active
- Deleting cases and then adding a new one, to check ID behaviour
- Refreshing after add, edit, delete, and restore
- Comparing dashboard numbers with a manual count
- Exporting data that contains line breaks and special characters
- Using the page at mobile width and with keyboard navigation

## Useful observations

1. **Pass rate needs a clear meaning.**  
   A Not Run case should not reduce the pass rate, because it has not been executed yet. The calculation uses Passed, Failed, and Blocked cases only.

2. **Restore is a dangerous action.**  
   It looks like a harmless sample-data button, but it replaces user data. Dangerous actions need a warning, even in a small tool.

3. **Saved data is still input.**  
   Browser storage can contain old or damaged data. The page should recover safely instead of going blank.

4. **Search should search the whole case.**  
   Testers often remember a word from the expected result, not the exact title. Searching title, module, steps, and expected result makes the tool easier to use.

5. **Empty is also a state.**  
   “No test cases match these filters” is better than a blank area, because the user knows the tool worked and simply found nothing.

## Questions I would ask before a team release

- Should deleted cases go to a recycle bin instead of disappearing?
- Do we need test-run history, or only the latest status?
- Should a Failed case require a bug link or screenshot?
- Who can edit or delete another tester's cases?
- How will old data be migrated when new fields are added?
- What happens when two people edit the same case at the same time?

## Next testing ideas

- Import a CSV and check duplicate IDs
- Test with 500+ cases for scrolling and search speed
- Add screenshot attachment and test file type/size limits
- Check screen-reader announcements after save, delete, and filter changes
- Test offline behaviour if this becomes an installable web app
