# Desk Shift

## [Play from your browser](https://notrob-gif.github.io/desk-shift/)

**An Active Directory help desk simulator** · Beginner tour · 3 practice cases · 8 shift tickets · Desktop and touch controls

[![Desk Shift. A smiling pixel computer and Byte the help desk cat overlook a city at dusk. Play the game.](cover.svg)](https://notrob-gif.github.io/desk-shift/)

Maya remembers her password, but Windows says her account is locked. Another caller wants a reset sent to a personal email address. Both callers are in a hurry. How do you establish who is calling and decide what to change?

Work a shift on the service desk at Orbit, a fictional company. Check each request, find the right directory object, make only the approved changes, test the result and choose an accurate resolution note.

[Offline game](Desk-Shift-V1-Offline.html) · [Testing](TESTING.md) · [Contributing](CONTRIBUTING.md) · [Play SOC Shift](https://notrob-gif.github.io/soc-shift/)

## Start from zero

Choose **Train with Byte**. Use a simulated Windows Run box to open Active Directory Users and Computers (ADUC). Explore a fictional domain and learn how user accounts, computer records, security groups and organizational units differ.

1. **Nina knows her password.** Match the correct logon among similar names and clear the lockout. Byte highlights each control as you work.
2. **Theo forgot his password.** Verify him in person, require a password change at next logon and decide how to deliver a temporary password privately.
3. **Zoe needs report access.** Compare read, edit and email groups. Resolve the name with **Check Names**, confirm the change and test both allowed and denied actions.

Practice is unscored. After each case, answer a short follow-up question and compare the game controls with the Windows steps. Then choose **Start solo shift** for eight new tickets in Challenge mode, or keep hints available with Guided mode. If a saved shift exists, you can resume it. Use **Shift → Train with Byte** at any time.

## What you practice

| Tickets | Help desk skills |
| --- | --- |
| Account lockout and forgotten password | Verify identity, distinguish an unlock from a reset and handle a temporary password. |
| Invoice access and a department transfer | Compare security groups, grant read-only access and remove privileges that no longer apply. |
| Lobby kiosk | Match the computer to the work order and check which organizational unit (OU) should contain it. |
| New employee and departing contractor | Create a named account, apply a role template and disable a departing user while retaining the record. |
| Urgent reset request | Recognize a failed identity check, preserve the account and escalate suspected impersonation. |

## Play a shift

1. Choose **Train with Byte** or skip training using the title screen. The mode button controls the eight-ticket shift.
2. Read the ticket and check its authorization. The **Queue** lets you switch cases without losing completed steps.
3. Search the directory by name or logon. Double-click a row or tap it to open properties. Use **Account**, **Member Of**, **Actions** or **New user** as needed.
4. Test the result, then select a closing note. Open **Shift → Activity log → Export notes** to save a text record for review.

Guided tickets start at 100 XP. Challenge tickets start at 125 XP. Each incorrect decision costs 10 XP, with a minimum of 25 per completed ticket. The shift report shows your score and the lesson from each case.

## Try the skills in Windows

Open **Handbook → Windows** for ADUC menu paths and differences between the game and Windows. After eight tickets, open the **Windows lab checklist** on the shift report. The exported notes include the checklist for use in an isolated, authorized training domain with test records.

The simulator teaches the decisions and common controls. Actual Windows administration requires hands-on lab practice, the AD tools and permissions for each action. The game cannot verify that experience.

## Play offline

Open [Desk-Shift-V1-Offline.html](Desk-Shift-V1-Offline.html) on GitHub, select **Download raw file**, then open the downloaded file in a browser. It contains the entire game, including the pixel art and sound effects. No installation or local server is needed.

The game stores practice and scored shift progress separately in browser storage when available. Online and offline copies keep separate progress. Starting a new shift replaces the current shift. Browser settings or clearing site data can remove saved progress.

## How it works

- [cases.js](cases.js) defines the fictional directory, case data, permitted changes and result checks.
- [training.js](training.js) runs Byte’s interactive tour, contextual coaching, review questions, Windows reference and lab checklist.
- [app.js](app.js) handles the ticket queue, simulated directory console, progress, sound effects and exports.
- [art.js](art.js) draws the city, character portraits, icons and title screen with Canvas and SVG.
- [offline.cjs](offline.cjs) builds the single-file edition using Node.js built-in modules.

This is a simplified training environment. It cannot connect to a domain controller or modify Windows accounts. All people, approvals and directory records are fictional. Password generation, delivery, policy refreshes and sign-in tests are simulated. Use only the details supplied in the game.

## References and credits

The exercises draw on Microsoft Learn documentation for [user accounts](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage-user-accounts-in-windows-server), [security groups](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups) and [Group Policy processing](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing). Orbit’s approval rules are fictional. This independent educational project is unaffiliated with Microsoft.

[NotRob-gif](https://github.com/NotRob-gif) proposed the project and the progression from guided practice to independent help desk work. OpenAI Codex implemented the game and created the scenarios, pixel art, tests and documentation.
