# Chess Clock

A minimalist two-player chess clock for phones. While a game is running the screen is just the two times (plus a small move counter if you turn it on), so nothing can be touched by accident in a blitz game. It works offline, can be installed to the home screen, and has no ads, no tracking and no accounts.

## How to use

Put the phone between the players. The top clock is turned around for the player on the far side.

| When | Gesture | What happens |
| --- | --- | --- |
| Before the game | Tap either half | Starts your opponent's clock. This first tap only starts the clock; it is not counted as a move. |
| Before the game | Round buttons on the divider | Settings, and Full screen where the browser supports it |
| While running | Tap your half after your move | Passes the clock to your opponent |
| While running | Hold the half that is **not** on move | Pauses |
| While running | The app is interrupted (a call, another app, a locked screen) | Pauses by itself. Tap the half on move to resume. |
| While paused | Tap the half on move | Resumes |
| While paused | Round buttons on the divider | Reset clocks (asks first), Undo last move, Settings, Full screen |
| After time is up | Round buttons on the divider | The same four. Reset clocks (asks first) starts a new game; Undo last move reverses the latest press. |

A short press on the waiting half does nothing, so a stray touch cannot pause the clock, and holding either half before the game, while paused or after time is up does nothing. The round buttons appear only before the game, while paused and after time is up; they are hidden while the clock runs. If a second finger lands while the finger behind the previous move is still down, and less than a tenth of a second after it, it is ignored: it is a hand brushing the screen at the same moment, not a reply. Once that finger has lifted, any new tap counts, however soon; there is no debounce and no cooldown.

When a clock reaches zero it shows "Time's up". The clock cannot see the board, so it never declares a winner: the opponent may not have enough material to win.

**Undo last move** reverses the latest clock press, including after time is up, and the game stays paused so you can check the board and resume deliberately. The first tap, which only starts the clock, is not a move and cannot be undone; use Reset clocks if the wrong player started. Undo history is not saved: after a reload the game comes back paused, and Undo stays disabled until a new move is made.

**Adjust clock times:** to correct the clocks (after an arbiter's decision, for example), pause the game, open Settings and choose Adjust clock times. This also works after time is up: giving the flagged player more time leaves the game paused. Move counts and time controls stay as they are. Applying a change clears the Undo history.

Before the game, each half also shows its time control, for example "Fischer 5 + 3", so you can check it at a glance. It disappears with the first tap.

**Time controls:** Fischer increment, Bronstein delay and simple delay, with quick presets. Each player can have different settings (handicap games), and extra time can be added once after a chosen move (for example 30 minutes after move 40). Moves are counted for each player when they stop their own running clock, so the first tap, which only starts the clock, is not one of them. Turn on "Move counter" in settings to show each player's move count as a small number in the outer corner of their clock.

Keep the app in the foreground during a game. A web page cannot sound the alarm while it is in the background, so when something takes over the screen (a call, another app, the lock screen) a running clock pauses by itself and nobody loses time. Tap the half on move to resume. If you would rather have the clock keep running in the background, turn off "Pause when interrupted" in settings. The screen is kept on during a game where the browser allows it; where it does not, a screen that locks by itself also pauses the clock, so raise the phone's screen timeout.

## Offline use and installation

**Offline:** open the published address once with a connection. Once the clock has saved its files, it works without an internet connection. You do not need to install anything for this. After an update, the first time you open the clock it may still show the old version; the new one appears the next time.

**Installing is optional.** It adds the clock to your home screen or app list. Use your browser's Install app or Add to Home Screen option (for example, Android Chrome: menu, then Install app; iPhone Safari: Share, then Add to Home Screen). The steps differ between computers, Android and iPhone.

**Safari:** WebKit can delete a website's saved data, including what makes offline use work, after seven days of Safari use without you interacting with that site. These are days on which you use Safari, not calendar days. According to WebKit, web apps added to the Home Screen are exempt from this particular seven-day limit.

Offline use and installability were checked in desktop Chromium. They were not tested on real phones or other browsers.

## Publish on GitHub Pages

1. Put all of these files in a repository: `index.html`, `sw.js`, `manifest.webmanifest`, and the `icons` folder.
2. In the repository, open Settings, then Pages. Choose "Deploy from a branch", pick the main branch and the root folder, and save.
3. Open `https://YOUR-NAME.github.io/YOUR-REPOSITORY/`.

All paths are relative, so it works in a sub-folder as well. The offline worker only handles this app's own files, so it is safe to place the folder inside a bigger site.

**Updating:** change the files and push. Phones pick up a new `index.html` the second time the app is opened. If you add, rename or remove a file, also update the `FILES` list and bump `VERSION` at the top of `sw.js`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: page, styles and code. Opening it straight from a file also works, but without offline install, and browsers treat local files differently: they may forget your settings or an unfinished game now and then. The published https address is the dependable way to use it. |
| `sw.js` | Service worker that makes the app open with no connection. |
| `manifest.webmanifest` | Name, colors and icons for "install to the home screen". |
| `icons/` | App icons. |

## Privacy

The clock runs on your device. It does not upload game data or settings to a server: the only things stored are your settings and the game in progress, on your own device. Network requests are still needed to load or update the app's files and to open external links such as the creator's website.

## About

Created by [Morteza Mirmojarabian](https://mortezamirmojarabian.github.io/). [Feedback and contact](https://mortezamirmojarabian.github.io/).
