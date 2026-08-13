// Call of Duty Black Ops 1 Plutonium Zombies - Nucleus Co-op handler
// Ported from peykc/plutonium-handler's BO2 handler (github.com/peykc/plutonium-handler) to BO1/T5.
//
// Tested working: boots straight into Zombies, two local instances launch side by side, and the
// joiner connects to the host over localhost. Not yet confirmed: the F6/F7 hotkey binds written to
// bindings_zm.bdg (harmless if the path/filename turns out to differ - see the comment in Game.Play).
//
// Requirements:
//  - Steam Black Ops (BO1) installed (game files/assets) - add the game to Nucleus by browsing to BlackOps.exe
//  - Plutonium installed, launcher run once for BO1 so %LOCALAPPDATA%\Plutonium\games has T5 files
//
// NOTE ON "t5sp": the game-code argument passed to the bootstrapper (below, in Game.Play). BO2 uses
// "t6zm" because Zombies is its own mode there. BO1 Zombies runs through the singleplayer binary
// instead of a separate t5zm - confirmed working via "t5sp", matching Plutonium's own T5
// dedicated-server docs, which map GAME_MODE="t5sp" to Zombies.

var answers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18"];
var answers1 = ["No", "Yes"];
var answers2 = ["Yes", "No"];
var answers3 = ["60", "50", "45", "40", "30", "90", "120", "144", "165", "240", "0"];
Game.AddOption("PC-ID", "If you are playing with other PCs in LAN, be sure to have different IDs", "Id", answers);
Game.AddOption("Add PC-ID number in nicknames?", "If different nicknames are not set in Nucleus, this will still allow LAN.", "Nik", answers1);
Game.AddOption("Single-PC join helpers?", "Yes = host waits for all players (sp_minplayers) and pauses after instance 1. Joiners connect manually after resize: connect localhost:1111. No = multi-PC LAN.", "Join", answers2);
Game.AddOption("Select the FPS Cap the game will use", "Applied via +set com_maxfps. 0 = uncapped. 60 is the most stable.", "fps", answers3);

Game.GameName = "Call of Duty Black Ops 1 Plutonium Zombies";
Game.GUID = "CallofDutyBlackOps1PlutoniumZM";
// BlackOps.exe is only for ADDING the game (Steam assets folder) - BO1's Steam build ships
// BlackOps.exe / BlackOpsMP.exe, not t5-prefixed names the way BO2's Steam build ships t6zm.exe
// directly. Confirmed from BO1's own community Nucleus handler docs.
Game.ExecutableName = "BlackOps.exe";
// CONFIRMED: Call of Duty: Black Ops (2010) Steam App ID.
Game.SteamID = "42710";
Game.LauncherExe = System.Environment.GetEnvironmentVariable("LOCALAPPDATA") + "\\Plutonium\\plutonium-bootstrapper-win32.exe";
Game.LauncherExeIgnoreFileCheck = true;
Game.LauncherTitle = "";
Game.HandlerInterval = 100;
Game.SymlinkExe = false;
Game.SymlinkGame = true;
Game.SymlinkFolders = true;
Game.KeepSymLinkOnExit = false;
Game.ForceSymlink = true;
Game.UseNucleusEnvironment = false;
Game.SupportsKeyboard = false;
Game.KillProcessesOnClose = ["plutonium-bootstrapper-win32", "plutonium-launcher-win32"];
Game.MaxPlayers = 4;
Game.MaxPlayersOneMonitor = 4;
Game.BinariesFolder = "";
Game.NeedsSteamEmulation = false;
Game.UseGoldberg = false;
Game.Hook.ForceFocus = true;
// Confirmed working - focus/resize correctly grabbed both instances in testing.
Game.Hook.ForceFocusWindowName = "Plutonium T5: Singleplayer";
Game.HasDynamicWindowTitle = true;
Game.ToggleUnfocusOnInputsLock = true;
Game.SetForegroundWindowElsewhere = true;
Game.DontReposition = false;
Game.NotTopMost = false;
Game.WindowStyleValues = ["0x08000000", "0x40000000", "~0xC00000", "~0x40000", "~0x20000000", "~0x20000", "~0x80000"];
Game.ExtWindowStyleValues = ["~0x00000001", "~0x00000200", "~0x00020000"];
Game.WindowStyleEndChanges = ["~0x08000000", "~0x40000000"];
Game.PauseBetweenStarts = 20;
Game.PauseBetweenProcessGrab = 10;
Game.ForceProcessSearch = true;
Game.ForceProcessPick = false;
Game.ProcessChangesAtEnd = false;
Game.PromptAfterFirstInstance = true;
Game.Description =
  "BO1 Zombies via Plutonium LAN - UNTESTED adaptation of the working BO2 handler. Add the game with Steam BlackOps.exe.\n\n" +
  "PLAY (single PC):\n" +
  "1) Wait until instance 1 finishes resizing (program border gone).\n" +
  "2) Zombies -> Online -> Custom Games (menu wording may differ from BO2's) -> pick map/settings -> set min players to your Nucleus player count -> Start.\n" +
  "3) Press OK on Nucleus \"Start next instance\".\n" +
  "4) Each joiner: wait for resize, click it, press ~, type connect localhost:1111, Enter. Repeat for every instance.\n" +
  "5) When the last player joins the match begins - press END (default) to lock inputs, then play.\n\n" +
  "If someone spins at round start, pause and unpause.\n" +
  "F6 = xpartygo | F7 = sp_minplayers 1 | Multi-PC: connect <host LAN IP>:1111\n" +
  "Adapted from peykc/plutonium-handler (BO2), untested on BO1 - verify the t5sp argument and window title first.";

// OUTDATED OPTIONS, DISABLED TO AVOID CONFLICTS
Game.HookSetCursorPos = false;
Game.HookGetCursorPos = false;
Game.HookGetKeyState = false;
Game.HookGetAsyncKeyState = false;
Game.HookGetKeyboardState = false;
Game.HookFilterRawInput = false;
Game.HookFilterMouseMessages = false;
Game.HookUseLegacyInput = false;
Game.HookDontUpdateLegacyInMouseMsg = false;
Game.HookMouseVisibility = false;

Game.SendNormalMouseInput = false;
Game.SendNormalKeyboardInput = false;
Game.SendScrollWheel = false;
Game.ForwardRawKeyboardInput = false;
Game.ForwardRawMouseInput = false;
Game.HookReRegisterRawInput = false;
Game.HookReRegisterRawInputMouse = false;
Game.HookReRegisterRawInputKeyboard = false;
Game.DrawFakeMouseCursor = false;

// REQUIRED FOR MICE/KEYS
Game.SupportsMultipleKeyboardsAndMice = true;
Game.ProtoInput.XinputHook = true;
Game.ProtoInput.UseDinputRedirection = false;
Game.ProtoInput.DinputDeviceHook = false;
Game.ProtoInput.DinputHookAlsoHooksGetDeviceState = false;
Game.ProtoInput.UseOpenXinput = true;
Game.ProtoInput.InjectStartup = false;
Game.ProtoInput.InjectRuntime_RemoteLoadMethod = true;
Game.ProtoInput.InjectRuntime_EasyHookMethod = false;
Game.ProtoInput.InjectRuntime_EasyHookStealthMethod = false;
Game.ProtoInput.RegisterRawInputHook = true;
Game.ProtoInput.GetRawInputDataHook = false;
Game.ProtoInput.MessageFilterHook = true;
Game.ProtoInput.GetCursorPosHook = true;
Game.ProtoInput.SetCursorPosHook = true;
Game.ProtoInput.GetKeyStateHook = false;
Game.ProtoInput.GetAsyncKeyStateHook = false;
Game.ProtoInput.GetKeyboardStateHook = false;
Game.ProtoInput.CursorVisibilityHook = false;
Game.ProtoInput.ClipCursorHook = true;
Game.ProtoInput.FocusHooks = true;
Game.ProtoInput.DrawFakeCursor = false;
Game.ProtoInput.RawInputFilter = true;
Game.ProtoInput.MouseMoveFilter = false;
Game.ProtoInput.MouseActivateFilter = false;
Game.ProtoInput.WindowActivateFilter = true;
Game.ProtoInput.WindowActvateAppFilter = false;
Game.ProtoInput.MouseWheelFilter = true;
Game.ProtoInput.MouseButtonFilter = true;
Game.ProtoInput.KeyboardButtonFilter = true;
Game.ProtoInput.SendMouseWheelMessages = true;
Game.ProtoInput.SendMouseButtonMessages = true;
Game.ProtoInput.SendMouseMovementMessages = true;
Game.ProtoInput.SendKeyboardButtonMessages = true;
Game.ProtoInput.EnableFocusMessageLoop = false;
Game.ProtoInput.FocusLoopIntervalMilliseconds = 1000;
Game.ProtoInput.FocusLoop_WM_ACTIVATE = false;
Game.ProtoInput.FocusLoop_WM_ACTIVATEAPP = false;
Game.ProtoInput.FocusLoop_WM_NCACTIVATE = false;
Game.ProtoInput.FocusLoop_WM_SETFOCUS = false;
Game.ProtoInput.FocusLoop_WM_MOUSEACTIVATE = false;
Game.ProtoInput.BlockedMessages = [0x0008, 0x0006];
Game.ProtoInput.RenameHandlesHook = false;
Game.ProtoInput.RenameHandles = [];
Game.ProtoInput.RenameNamedPipes = [];
Game.LockInputAtStart = false;

// INPUT LOCK/UNLOCK

Game.ProtoInput.OnInputLocked = function() {
  for (var i = 0; i < PlayerList.Count; i++) {
    var player = PlayerList[i];
    ProtoInput.DisableMessageBlock(player.ProtoInputInstanceHandle, 0x0006);
    ProtoInput.StartFocusMessageLoop(player.ProtoInputInstanceHandle, 0, true, true, true, true, true);
    System.Threading.Thread.Sleep(1000);
    ProtoInput.InstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.CursorVisibilityStateHookID);
    ProtoInput.SetDrawFakeCursor(player.ProtoInputInstanceHandle, true);
    ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.KeyboardButtonFilterID);
    ProtoInput.EnableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseButtonFilterID);
    ProtoInput.EnableMessageBlock(player.ProtoInputInstanceHandle, 0x0006);
    ProtoInput.StopFocusMessageLoop(player.ProtoInputInstanceHandle);
  }
};
Game.ProtoInput.OnInputUnlocked = function() {
  for (var i = 0; i < PlayerList.Count; i++) {
    var player = PlayerList[i];
    ProtoInput.UninstallHook(player.ProtoInputInstanceHandle, ProtoInput.Values.CursorVisibilityStateHookID);
    ProtoInput.SetDrawFakeCursor(player.ProtoInputInstanceHandle, false);
    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.KeyboardButtonFilterID);
    ProtoInput.DisableMessageFilter(player.ProtoInputInstanceHandle, ProtoInput.Values.MouseButtonFilterID);
  }
};

Game.Play = function() {
  var id = Context.Options["Id"];
  var nik = Context.Options["Nik"];
  var fps = Context.Options["fps"];
  var join = Context.Options["Join"];

  // Retarget hooks/resize to the real process (no separate BlackOps.exe instance under Plutonium).
  Game.ExecutableName = "plutonium-bootstrapper-win32.exe";
  Game.ProcessChangesAtEnd = false;

  if (join == "No") {
    Game.PromptAfterFirstInstance = false;
  }

  var name = ("" + Context.Nickname).split('"').join("").split("\\").join("");
  if (nik == "Yes" && id != "1") {
    name = name + "(" + id + ")";
  }

  var realPluto = System.Environment.GetEnvironmentVariable("LOCALAPPDATA") + "\\Plutonium";
  if ((!System.IO.File.Exists(realPluto + "\\plutonium-bootstrapper-win32.exe") && !System.IO.File.Exists(realPluto + "\\bin\\plutonium-bootstrapper-win32.exe")) || !System.IO.Directory.Exists(realPluto + "\\games")) {
    throw "Plutonium was not found at " + realPluto + ". Install Plutonium from plutonium.pw and run its launcher once for Black Ops 1 (so it downloads T5 game files) before using this handler.";
  }

  if (!System.IO.File.Exists(realPluto + "\\plutonium-bootstrapper-win32.exe")) {
    var binFiles = System.IO.Directory.GetFiles(realPluto + "\\bin");
    for (var b = 0; b < binFiles.Length; b++) {
      var leaf = System.IO.Path.GetFileName(binFiles[b]);
      System.IO.File.Copy(binFiles[b], System.IO.Path.Combine(realPluto, leaf), true);
    }
  }
  // Keep cwd on the real Plutonium root for this machine.
  Game.LauncherExe = realPluto + "\\plutonium-bootstrapper-win32.exe";

  if (Context.PlayerID == 0) {
    // Not yet confirmed: filename guessed by analogy to T6's bindings_zm.bdg. Harmless if wrong -
    // the exists() check below just skips the F6/F7 hotkey binds rather than failing.
    var bdg = realPluto + "\\storage\\t5\\players\\bindings_zm.bdg";
    if (System.IO.File.Exists(bdg)) {
      var txt = "" + System.IO.File.ReadAllText(bdg);
      if (txt.indexOf("bind F6") < 0) {
        System.IO.File.AppendAllText(bdg, '\r\nbind F6 "xpartygo"\r\n');
      }
      if (txt.indexOf("bind F7") < 0) {
        System.IO.File.AppendAllText(bdg, 'bind F7 "sp_minplayers 1"\r\n');
      }
      if (txt.indexOf("connect localhost:4976") >= 0) {
        System.IO.File.WriteAllText(bdg, txt.split("connect localhost:4976").join("connect localhost:1111"));
      }
    }
    var oldCfg = realPluto + "\\storage\\t5\\players\\nucleus_join.cfg";
    if (System.IO.File.Exists(oldCfg)) {
      try {
        System.IO.File.Delete(oldCfg);
      } catch (eDel) {}
    }
  }

  // Host listen port 1111 (easy to type). Joiners use 1112+ so sockets do not collide.
  var hostPort = 1111;
  var instDir = Context.GetFolder(Nucleus.Folder.InstancedGameFolder);
  // "t5sp" is the bootstrapper game-code for BO1 Zombies - confirmed working (see top of file).
  var args = 't5sp "' + instDir + '" +name "' + name + '" -lan +set r_fullscreen 0';
  if (fps != "0") {
    args = args + " +set com_maxfps " + fps;
  }
  if (Context.PlayerID == 0) {
    args = args + " +set net_port " + hostPort;
  } else {
    args = args + " +set net_port " + (hostPort + Context.PlayerID);
  }
  if (join == "Yes" && Context.PlayerID == 0) {
    args = args + " +set sp_minplayers " + Context.NumberOfPlayers;
  }
  Context.StartArguments = args;
};
