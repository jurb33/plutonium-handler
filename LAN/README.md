# LAN — BO1 & BO2 Zombies (Plutonium)

Splitscreen / local multiplayer through Plutonium in **LAN mode** (`-lan`), with controller aim assist. Same handler flow for both games — only the package, Steam exe, and in-game menu path differ.

| Game | Package | Source | Steam exe |
|------|---------|--------|-----------|
| BO2 Zombies | `Call of Duty Black Ops 2 Plutonium Zombies.nc` | `Call of Duty Black Ops 2 Plutonium Zombies.js` | `t6zm.exe` |
| BO1 Zombies | `Call of Duty Black Ops 1 Plutonium Zombies.nc` | `Call of Duty Black Ops 1 Plutonium Zombies.js` | `BlackOps.exe` |

## What you need

1. **Nucleus Co-op**
2. **Steam Black Ops II** and/or **Black Ops** (for assets — add the game via the Steam exe above)
3. **Plutonium** installed from [plutonium.pw](https://plutonium.pw), launcher run once for that game so this exists:

   `%LOCALAPPDATA%\Plutonium\`

## Install the handler

**If you already have a Zombies handler installed for that game, remove it first.** Nucleus will not overwrite an existing handler properly when you import the `.nc`. Delete the old handler, then install this one.

1. In Nucleus: **Game handlers** → import / open the `.nc` from this folder  
   (or copy the matching `.js` into your Nucleus `handlers` folder).
2. When Nucleus shows **“Select which game to add”**, choose the **Plutonium Zombies** entry for your game — not the plain Zombies handler.
3. Add the game in Nucleus by selecting the Steam exe from the table above (`t6zm.exe` for BO2, `BlackOps.exe` for BO1).  
   The handler finds Plutonium under `%LOCALAPPDATA%\Plutonium` automatically and launches through `plutonium-bootstrapper-win32.exe` (that is the real process). BO1 passes `t5sp` rather than a dedicated zombies binary to the bootstrapper — confirmed working.

## Handler options

| Option | Meaning |
|--------|---------|
| **PC-ID** | Unique ID when multiple PCs share a LAN |
| **Add PC-ID in nicknames?** | Appends `(ID)` to the name if needed |
| **Single-PC join helpers?** | **Yes** (default): host waits for all players (`sp_minplayers`) and Nucleus pauses after instance 1. Joiners connect manually after resize. **No**: multi-PC LAN |
| **FPS Cap** | `com_maxfps` (60 recommended; `0` = uncapped) |

## How to play (single PC)

Leave **Single-PC join helpers?** on **Yes**.

### Instance 1 (host)

1. Start Nucleus with the number of players you want (max 4).
2. Launch instance 1 and **wait until it finishes resizing** — the Windows program border should disappear.
3. In game: **Play Online** → **Custom Games** (BO2), or **Zombies** → **Online** → **Custom Games** (BO1).
4. Open a map, set **min players** to how many players you selected in Nucleus, and any other settings you want.
5. **Begin / Start** the game on instance 1. Loading will wait for the other players.
6. Press **OK** on the Nucleus **“Start next instance”** popup.

### Each joiner (instances 2+)

1. Wait until that instance finishes resizing (program border gone).
2. Click into that instance.
3. Press `~` to open the console and type:

   ```text
   connect localhost:1111
   ```

   then Enter.
4. If you have more instances, repeat until the last one.

### After everyone has joined

1. When the **last** player joins, the match will start — be ready.
2. Press your Nucleus **input lock** key (**END** by default) and play.
3. If anyone starts **spinning uncontrollably** at the beginning of a round, **pause and unpause**.

### Why this order?

Joiners must finish Nucleus resize before connecting. Launch-time auto-connect races that setup and often fails. Console connect after the border is gone is the stable method.

### Host port

The host listens on **1111**. Joiners use `1112`, `1113`, … for their own sockets so they do not collide with the host.

## Multi-PC LAN

1. Set **Single-PC join helpers?** to **No**.
2. Give each PC a different **PC-ID**.
3. On the host PC, start the Custom Game as above (min players = total players across PCs).
4. On joiners, after they are at the menu:

   ```text
   connect <HOST_LAN_IP>:1111
   ```

## Hotkeys (host bindings)

Written into Plutonium’s `bindings_zm.bdg` on first host launch if missing:

| Key | Command |
|-----|---------|
| **F6** | `xpartygo` |
| **F7** | `sp_minplayers 1` (lets the host proceed with fewer players) |

## Troubleshooting

| Problem | What to try |
|---------|-------------|
| Handler can’t find Plutonium | Install/run Plutonium once; confirm `%LOCALAPPDATA%\Plutonium\bin\plutonium-bootstrapper-win32.exe` and `games\` exist |
| Joiner can’t connect | Host must already be waiting/loading; use port **1111**; open the **game** console with `~` (not a Windows console) |
| Connected too early / broken windows | Wait until the program border is gone, then connect |
| Player spinning at round start | Pause and unpause |
| Need to start with fewer players | Host press **F7** (`sp_minplayers 1`) |

## Files

| File | Role |
|------|------|
| `Call of Duty Black Ops 2 Plutonium Zombies.nc` | BO2 Nucleus package (import this) |
| `Call of Duty Black Ops 2 Plutonium Zombies.js` | BO2 handler source (also embedded in the .nc) |
| `Call of Duty Black Ops 1 Plutonium Zombies.nc` | BO1 Nucleus package (import this) |
| `Call of Duty Black Ops 1 Plutonium Zombies.js` | BO1 handler source (also embedded in the .nc) |

## Notes

- One Plutonium account on the PC is fine for LAN.
- Do not enable Steam emulation / Goldberg for this handler; Plutonium owns launch and LAN.
- BO1 handler ported from **peykc**'s [plutonium-handler](https://github.com/peykc/plutonium-handler); everything else in this file applies to both games unless noted.
