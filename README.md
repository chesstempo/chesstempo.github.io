# Chess Clock

A minimalist two-player chess clock for phones. The screen is two big times and nothing else, so nothing can be touched by accident in a blitz game. It works offline, can be installed to the home screen, and has no ads, no tracking and no accounts.

## How to use

Put the phone between the players. The top clock is turned around for the player on the far side.

| When | Gesture | What happens |
| --- | --- | --- |
| Before the game | Tap either half | Starts your opponent's clock. This first tap only starts the clock; it is not counted as a move. |
| Before the game | Hold either half | Opens settings |
| While running | Tap your half after your move | Passes the clock to your opponent |
| While running | Hold the half that is **not** on move | Pauses |
| While running | The app is interrupted (a call, another app, a locked screen) | Pauses by itself. Tap the half on move to resume. |
| While paused | Tap the half on move | Resumes |
| While paused | Hold either half | Menu: undo last move, new game, settings |
| After time is up | Hold either half | Starts a new game |

A short press on the waiting half does nothing, so a stray touch cannot pause the clock. A touch that lands within a tenth of a second of the previous press is ignored: no real reply is that fast, so it is a hand brushing the screen, and counting it would flip the clock straight back. Undo works until the app is closed or reloaded; a game found after a reload comes back paused.

Before the game, each half also shows its time control, for example "Fischer 5 + 3", so you can check it at a glance. It disappears with the first tap.

**Time controls:** Fischer increment, Bronstein delay and simple delay, with quick presets. Each player can have different settings (handicap games), and extra time can be added once after a chosen move (for example 30 minutes after move 40). Moves are counted for each player when they stop their own running clock, so the first tap, which only starts the clock, is not one of them.

Keep the app in the foreground during a game. A web page cannot sound the alarm while it is in the background, so when something takes over the screen (a call, another app, the lock screen) a running clock pauses by itself and nobody loses time. Tap the half on move to resume. If you would rather have the clock keep running in the background, turn off "Pause when interrupted" in settings. The screen is kept on during a game where the browser allows it; where it does not, a screen that locks by itself also pauses the clock, so raise the phone's screen timeout.

## Install on your phone

Open the published address once with a connection. Then:

- **Android (Chrome):** menu, then Install app.
- **iPhone (Safari):** Share, then Add to Home Screen.

After that it opens and works with no connection.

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

The only thing stored is your settings and the game in progress, on your own device. Nothing is sent anywhere.
