---
title: 'Virtua Fighter'
date: 2026-09-11T20:06:16+09:00
# author defaults to Params.author in hugo.yaml; set this only for guest posts
images:
- img/cover.png
category: Disassembly / Analysis
# Uncomment any tags that apply.
tags:
# - (developer name)
# - debug tool
# - prototype
# - unused content
# - easter egg
# - no copy warning
# - hidden credits
# - input code
draft: true
---

A landmark work that truly exemplified Sega's leadership in the arcade space, the first true 3D CG fighter, Virtua Fighter.

The impact the game had in Japan really can't be overstated, and it's sequel would be one of the Saturn's killer apps that moved console sales.

Looking in to the game's data felt like treading on holy ground, but the end result was worth it... and I think even long-time, hardcode fans of the game will be surprised by some of what was found.


<!--more-->

TODO: is fe02af the main loop?

TODO: what is bit 12 @ fe0181?

TODO: code at fd0026 was stranged after pause code

TODO: what is code @ ffdcc2


# Removed developer entries in service mode Game Assignments menu



# Debug flags

TODO: see if we can make a better debug "master switch"

# Pause / frame advance

# Runtime Data Readout

dead__dbg__draw_state_flag_monitor
 0xfd9d5d

dead__dbg__draw_fighter_params
 0xfcfa81

The *actual* entry point for above:
fcf954

depends on bit 1a in the debug long

code is uncalled though, needs a proper call site

# League mode

# Unused Stage Backgrounds

# Old Character Select

Code for selection of old char sleect is in function `task__selds`

SelDs come from the task table starting fd018c
 cfg__competition_mode

Assignments
- 0 - no extended multiplayer
- 1 - Tournament
- 2 - League
- 3 - Barcode
- 4 and above - seems to be same as 1?

TODO: followup on what mode 4 is and any above that

"The through-line for the article: all four modes are one feature, and the removal is uniformly disconnection, never deletion — the setting byte loses its menu entry, the mode-3 screen driver's branch is pointed at a bare rsr, the Leagu task's entry point is one of five consecutive rsr bytes, the bracket lookup is left with no reachable caller, and a settings-page load at 0xFE13B5 survives with the comparison that followed it excised. That is what a cut weeks before mask production looks like."

TODO: ask to rewrite cheat to set the extended multiplayer value after pressing start - or wherever the value is normally set to 0 by default - fold the restore beta screen fix into it too

TODO: see if we can also fold in the barcode screen patch as well

TODO: ask about the *six* 9 byte rosters - which are used, which are not?

TODO: elaborate on the i8251 and why it may have been the barcode reader

TODO: "The (digitsum & 7) parity defect" - elaborate on this - actually a bug?



# Old title screen & Saturn version countdown

# Barcde Based Tournament

# Stickers over Final Character Info/names

# Old Pasela style Sega logo / AM2 animation

# Virtua Racing leftovrs

TODO: how much is VR and how much is shared among other Model 1 games.

