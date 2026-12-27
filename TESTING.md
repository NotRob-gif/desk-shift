# Testing Desk Shift

Run these commands from the repository root with Node.js 22 or newer. No dependency installation is required.

```sh
node test.cjs
node offline.cjs --check
node ui-test.cjs
```

The first check runs all eight cases in both modes, including out-of-order play, denied actions, wrong targets, save-state round trips and score totals. The second compares the standalone game with the source files. The third exercises interface logic using a small simulated DOM at two widths. It includes the introductory tour, three training tickets, retries, group name resolution, isolated progress, the optional Windows checklist, the eight scored tickets and the transition to Challenge mode. It does not verify browser rendering.

## Training checks

- Choose Train with Byte. Try an incorrect command, then enter dsa.msc. Check the alternative button for opening the simulated console.
- Identify a user, computer, group and OU. Try a wrong answer and check the explanation. Verify that each correct choice unlocks Next.
- Follow the highlights and check that they update inside Properties, the Account tab and password dialog. Pick the other Nina first and confirm the account is unchanged.
- Pause during a case, reload and resume. Finish all three cases including a wrong review answer. Check that the next case opens only after a correct answer.
- Try a nonexistent group, then a valid but excessive group. Check that changing a resolved name requires another name check. Confirm that cancelling a staged membership leaves the user unchanged.
- Verify that practice has independent storage and no XP. Start a solo shift and check that the main roster and eight cases appear without training highlights. Reopen training from a saved shift and verify that returning preserves its score and tickets.

## Browser checks

- Confirm that the opening link goes to the creator’s GitHub profile. Check the handbook, sound toggle and both modes.
- In a fresh Guided shift, attempt an unverified change. Check the feedback and make sure the directory remains unchanged.
- Verify the first caller, find the matching account, open its properties, clear the lockout and test the sign-in. Select an accurate note and check the award.
- Switch tickets and reload. Resume the shift and check the saved account state and score.
- On a narrow display, switch between the ticket and the directory. Tap a record, use its property tabs and return to the ticket.
- Complete the remaining cases. Confirm the maximum of 800 XP in Guided mode or 1,000 in Challenge mode on an error-free run.
- After all eight cases, open the Windows lab checklist. Export notes, check the shift report and start a new shift. Ensure previous account changes are reset.
- Open the standalone HTML file without a network connection. Confirm the title screen, a ticket, its directory and the sound toggle work.
