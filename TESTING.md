# Testing Desk Shift

Run these commands from the repository root with Node.js 22 or newer. No dependency installation is required.

```sh
node test.cjs
node offline.cjs --check
node ui-test.cjs
```

The first check runs all eight cases in both modes, including out-of-order play, denied actions, wrong targets, save-state round trips and score totals. The second compares the standalone game with the source files. The third exercises interface logic using a small simulated DOM at two widths. It does not verify browser rendering.

## Browser checks

- Confirm that the opening link goes to the creator’s GitHub profile. Check the handbook, sound toggle and both modes.
- In a fresh Guided shift, attempt an unverified change. Check the feedback and make sure the directory remains unchanged.
- Verify the first caller, find the matching account, open its properties, clear the lockout and test the sign-in. Select an accurate note and check the award.
- Switch tickets and reload. Resume the shift and check the saved account state and score.
- On a narrow display, switch between the ticket and the directory. Tap a record, use its property tabs and return to the ticket.
- Complete the remaining cases. Confirm the maximum of 800 XP in Guided mode or 1,000 in Challenge mode on an error-free run.
- Export notes, check the shift report and start a new shift. Ensure previous account changes are reset.
- Open the standalone HTML file without a network connection. Confirm the title screen, a ticket, its directory and the sound toggle work.
