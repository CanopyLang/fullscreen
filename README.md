# canopy/fullscreen

Enter, exit, and toggle fullscreen mode with event subscriptions for immersive application experiences.

## Installation

```
canopy install canopy/fullscreen
```

## Core Concept

The Fullscreen API allows a single element (or the entire document) to occupy the whole screen, hiding the browser chrome. This is useful for video players, presentation tools, kiosk interfaces, and games. The API is inherently asynchronous — a request transitions the document into fullscreen state, and the result arrives as an event rather than a return value.

Fullscreen state is exposed as `Active` or `Inactive`. Subscribe to `onFullscreenChange` to keep your model in sync. The `isAvailable` flag reflects whether the browser and document policy permit fullscreen at all; check it before rendering any fullscreen-related UI controls.

## Quick Start

```canopy
import Fullscreen exposing (State(..))


type Msg
    = ToggleFullscreen
    | FullscreenChanged State


subscriptions _ =
    Fullscreen.onFullscreenChange FullscreenChanged


update msg model =
    case msg of
        ToggleFullscreen ->
            ( model, Fullscreen.toggle )

        FullscreenChanged Active ->
            ( { model | isFullscreen = True }, Cmd.none )

        FullscreenChanged Inactive ->
            ( { model | isFullscreen = False }, Cmd.none )


view model =
    if Fullscreen.isAvailable then
        button [ onClick ToggleFullscreen ]
            [ text (if model.isFullscreen then "Exit Fullscreen" else "Enter Fullscreen") ]
    else
        text ""
```

## Modules

### Fullscreen

Core fullscreen commands, subscriptions, and state queries.

```canopy
-- Commands
Fullscreen.request              -- Enter fullscreen with default options.
Fullscreen.requestWith options  -- Enter fullscreen with explicit NavigationUI configuration.
Fullscreen.exit                 -- Exit fullscreen.
Fullscreen.toggle               -- Enter fullscreen if inactive; exit if active.

-- Subscriptions
Fullscreen.onFullscreenChange (State -> msg)

-- Flags (read at startup, do not change at runtime)
Fullscreen.isFullscreen   -- Bool: whether the document is currently fullscreen.
Fullscreen.isAvailable    -- Bool: whether fullscreen is supported and permitted.
```

### Fullscreen.Config

Options for configuring a fullscreen request.

```canopy
-- Build options
Fullscreen.Config.default                          -- { navigationUI = Auto }
Fullscreen.Config.withNavigationUI Hide options    -- Hide the browser navigation UI.
Fullscreen.Config.withNavigationUI Show options    -- Request that the navigation UI remain visible.
```

## API Summary

### Commands

| Function | Type | Description |
|----------|------|-------------|
| `Fullscreen.request` | `Cmd msg` | Enter fullscreen using browser defaults. |
| `Fullscreen.requestWith` | `Options -> Cmd msg` | Enter fullscreen with explicit `Options`. |
| `Fullscreen.exit` | `Cmd msg` | Exit fullscreen. No-op if already inactive. |
| `Fullscreen.toggle` | `Cmd msg` | Enter fullscreen if inactive; exit if active. |

### Subscriptions

| Function | Type | Description |
|----------|------|-------------|
| `Fullscreen.onFullscreenChange` | `(State -> msg) -> Sub msg` | Fires whenever fullscreen state changes. |

### Types

```canopy
type State
    = Active
    | Inactive

type NavigationUI
    = Auto   -- Browser decides whether to show navigation UI.
    | Show   -- Request that navigation UI remains visible.
    | Hide   -- Request that navigation UI is hidden.

type alias Options =
    { navigationUI : NavigationUI }

type Error
    = NotAllowed    -- Request rejected; typically because it was not from a user gesture.
    | NotSupported  -- The browser does not support the Fullscreen API.
    | UnknownError String
```

## Gotchas

**User gesture required.** `request` and `toggle` must be called in direct response to a user interaction such as a click or keypress. Calling them programmatically (for example, during `init` or after a timer fires) will be rejected with a `NotAllowed` error. There is no workaround; this restriction is enforced by the browser.

**Check `isAvailable` before rendering controls.** Some browsers, embeddings, and document policies disable the Fullscreen API entirely. Rendering a fullscreen button when `isAvailable` is `False` produces a control that can never work. Always gate fullscreen UI on this flag.

**`NavigationUI` is a hint, not a guarantee.** Browsers are free to ignore the `Show` and `Hide` values. `Auto` is the safest choice unless you have a specific reason to request otherwise.

**ESC exits fullscreen without your code.** The user can always exit fullscreen by pressing Escape. Your application will receive an `onFullscreenChange Inactive` event; make sure your model handles this correctly rather than assuming fullscreen state can only change through your own commands.

## License

BSD-3-Clause
