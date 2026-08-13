# Plutonium Nucleus Handlers (BO1 & BO2 Zombies)

Nucleus Co-op handlers that launch **Call of Duty: Black Ops** and **Black Ops II Zombies** through [Plutonium](https://plutonium.pw) instead of the Steam client.

**Why Plutonium?** Controllers get native aim assist. Steam BO1/BO2 on Nucleus typically does not.

| Folder | Games | Mode | Status |
|--------|-------|------|--------|
| [`LAN/`](LAN/) | BO1 & BO2 Zombies | Offline LAN (`-lan`) | Working — see [LAN README](LAN/README.md) |
| [`WAN/`](WAN/) | — | Online / Plutonium network | Impossible because of anti-cheat |

## Requirements

- [Nucleus Co-op](https://github.com/SplitScreen-Me/splitscreenme-nucleus)
- Steam **Black Ops II** and/or **Black Ops** installed (game files; Nucleus adds the game via Steam's exe)
- [Plutonium](https://plutonium.pw) installed and run at least once for that game (so `%LOCALAPPDATA%\Plutonium` exists and game files are downloaded)

You do **not** need to put this whole repo into Nucleus. Install the handler package from the mode folder you want (`LAN` or later `WAN`).

## Quick start (LAN)

1. Open [`LAN/`](LAN/) and follow the full play guide in [LAN/README.md](LAN/README.md).
2. If you already have a BO2 Zombies handler installed, **remove it first** — Nucleus will not overwrite it properly when you import the `.nc`.
3. Install `Call of Duty Black Ops 2 Plutonium Zombies.nc` into Nucleus. When the “Select which game to add” popup appears, choose **Call of Duty Black Ops 2 Plutonium Zombies** (not the plain Zombies handler).
4. Add the game by browsing to Steam BO2’s `t6zm.exe`.
5. Short version: wait for instance 1 resize → Online → Custom Games → set min players → Start → OK Nucleus prompt → each joiner: `connect localhost:1111` after resize → lock inputs with **END**.

launches with `-lan`. Instances talk over a local port (host listens on **1111**). One Plutonium install / one logged-in account on the PC is enough.

Same flow for **Black Ops 1** Zombies — see the BO1 row in [LAN/README.md](LAN/README.md) for the package name and menu differences.

## Repo layout

```
├── README.md                          ← you are here
├── LAN/                               ← working LAN handlers + docs (BO1 & BO2)
│   ├── README.md
│   ├── Call of Duty Black Ops 2 Plutonium Zombies.nc
│   ├── Call of Duty Black Ops 2 Plutonium Zombies.js
│   ├── Call of Duty Black Ops 1 Plutonium Zombies.nc
│   └── Call of Duty Black Ops 1 Plutonium Zombies.js
└── .gitignore
```

## Credits

- Steam Nucleus handler base: **PoundlandBacon**
- BO1 handler ported from: **peykc** ([plutonium-handler](https://github.com/peykc/plutonium-handler))
- Client / aim assist: **Plutonium Team**
- Nucleus: **SplitScreen.Me**

## Disclaimer

This is a community Nucleus handler. It is not affiliated with Activision, Treyarch, or Plutonium. Use at your own risk; keep your game and Plutonium updated.
