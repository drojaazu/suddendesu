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

Just a head up: typing Virtua over and over is going to get real tiring, real fast. So for the rest of the article, We'll use this shorthand:

- VF Virtua Fighter
- VR Virtua Racing
- VFormula Virtua Formula


# Sources

VIRTUA FIGHTER MANIAX - though primarily serving as a strategy guide and documentation of the vibrant VF scene in Japan, it also has a substantial section on early development

[Virtua Fighter History/VF4](https://segaretro.org/Virtua_Fighter_History/VF4) - Bonus disc included with the first-press edition of Shenmue 2. Includes a couple video clips of some very early VF tests.

Virtua Fighter - The Beginning - a fan disc full of rare materials, many of which are from the internal VF team.

# Development History

There is a rather shocking amount of content from the earliest era of the games development, most of it released by Sega themselves. This speaks to the massive importance of the series to fighting game culture and the sizable impact it had on the fighting game scene in Japan.

I want to note, though, that this is a very rough timeline. There are a few key exact dates in the development history 


## Virtua Racing Origins

Virtua Fighter is a direct descendent of Virtua Racing; there's no real shock there. But in some ways, aspects of VR were early tests for VF.

>'92年8月に、記念すべきリアルタイム3D-CGゲームが発売された。"MODEL1"搭載第1弾の、F1を題材にしたレーシングゲーム『バーチャレーシング』がそれだ。
>
>...
>
>その『バーチャレーシング』の中のピットシーンで動いていたピットクルー。入賞時に表彰台に立つレーサー。このときすでに単なるゲーム途中の演出としてではなく、ポリゴンのキャラクターの動きをどこまでリアルに表現できるのか、という実験が行なわれていた。
>
>...
>
>すでにこの段階で、『バーチャファイター』への布石は打たれていた。
>
>In August 1992, a landmark real-time 3D CG game went on sale. It was an F1 racing game and the first production for the MODEL 1 hardware, and it was called Virtua Racing.
>
>...
>
>The pit stop scene during a race and the ending when you place in the top three, with drivers standing atop the podium. These were no longer simply gameplay features. An experiment was underway to see hust how realitsically the movement of polygonal characters could be.
>
>...
>
>At this point, the groundwork for Virtua Fighter was already being laid.
>
>-- <cite>VF MANIAX, p.35</cite>

The book continues on the next page:

>[...] ピットクルーや表彰台のレーサーの姿を借り、『バーチャファイター』のポリゴンキャラクターの動作実験が行われていたことは前項で既に述べた。まだこの時点では手足の付いたマッチ棒のような外見のキャラクターも、マッチ棒からロボットへ(余談だが、この段階でのプログラムにはロボ1、ロボ2などとファイル名がつけられていた)。ロボットからヒューマンへと進化を遂げていった。現在のヒューマンと呼べるほどのリアルなキャラクターに仕上がるまでには、様々な試行錯誤が繰り返されたことだろう。ここにポリゴンキャラクターの進化の足跡を辿ってみる。
>
>As mentioned previously, the pit crew and racers on the podium were borrowed for motion testing of polygonal characters in Virtua Fighter. At this point, characters still looked like a matchstick with arms and legs attached. The matchstick evolved into robots (with the filenames at that stage of the program being named "robo1" and "robo2" and the like), and then further progressed into a human form.
>
>-- <cite>VF MANIAX, p.36</cite>


### "Motion Test of VF"

The *VF History* disc for Dreamcast includes a video of some every early 3D tests. The very first segment is relavent here, titled "Virtua Racing - Motion Test of VF."

https://www.youtube.com/watch?v=l123vCUALDU

(The video goes on to the next segment, with some other test animations that we'll address later.)

There is no accompanying commentary, no booklet with any context. The segment is a little over 10 seconds of what at first glance appears to be a clip of the normal VR/VFormula "good" ending.

But if you look closely, you'll see the camera angle is tighter on the drivers; there are no photographers or reporters; in the grassy space below the billboard there is an odd yellow object that pops out of existence when the camera rotates; and the podium girl awarding second place does not switch hand models when placing the wreath. It remains stuck to her hand while the winner remains wreath-less.

The scene is buggy and sparse. I am fairly confident it's a clip of a prototype VR rather than of anything directly related to VF.

That is somewhat strange though, isn't it? Why use *prototype* footage of VR to illustrate something about VF? My feeling is that the producers of this disc were given access to some old media, told about the history of VR as VF's earliest motion tests, and used this video from the pile of old media, not realizing it was from a prototype of the game.

So while the clip is fascinating and valuable in its own right as a Virtua Racing artifact, its content doesn't tell us anything we don't already know from the VF Maniax book. But its title card does serve as an additional data point that Virtua Racing is Virtua Fighter's ancestor.

### Character Model Topography

Interestingly, the polygonal characters are not only the earliest aspect of Viruta Fighter's software development, but are also the oldest part of the final game's Virtua Racing DNA.

![](img/vf_vr_rig_topology.jpg)

Both games have the same 16 elements to their body, with identical indexing. In other words, though the meshes became more detailed and the animations more fluid, the structural composition remained unchanged all the way to the final product.

The hands in Virtua Fighter to not articulated; instead any hand animations are achived by replacing the entire hand mesh for each keyframe.






```
CUT
The three inherited rig traits

16-part topology / part ordering. Both games build a figure from sixteen rigid meshes — no vertex skinning, each part rotated about its own joint — in an identical parent chain and identical index order: 0 root, 1 chest, 2 head, 3-4-5 and 6-7-8 the two arm chains, 9 a second pelvis joint, 10-11-12 and 13-14-15 the two leg chains. The tell is part 9: both leg chains hang off it rather than off the root. That's an arbitrary choice, invisible in the bind pose (part 9's bone offset is nearly zero), and both games make it. VR's part 9 even carries a hip/skirt mesh where VF's is a bare joint.

Rotation order. A joint's three angles are applied in a fixed sequence, and the sequence changes the result — rotate-then-tilt isn't tilt-then-rotate. Both games use X, Z, Y for every non-root part, and both special-case the root to a different order (VR Z, Y, X, VF Y, X, Z). Matching on the general rule would be suggestive; matching on the fact that there's an exception, at the same joint, is the stronger evidence.

Hand posing by mesh swap. Neither game articulates fingers. A hand is one rigid mesh, and to change its pose the engine substitutes a different model for the whole part. VF carries two pointer[32] tables per character — 32 alternate meshes per hand — and ramps through them in 8.8 fixed point on effect-script opcode 0xF9. A fist opening into a palm is thirty-two separate models playing like a flipbook, not a rotation. VR does the same thing more crudely: a [clock]-indexed pointer table swapping the left and right hand part records each frame (and the same trick animates the flag marshal's mouth).

Worth noting for the article: not one byte of the animation format survives — VR is 8-bit angles, fixed stride, 15 fps, 27 channels, 71 motions; VF is 16-bit angles, keycount headers with three encodings, per-channel key spans, 40 channels, 882 motions. So this is inheritance of design, not of data, which is exactly the opposite of the code story in §9. The two halves make a nice pairing: the platform code was copied verbatim, the rig was rebuilt from the same blueprint.
```


## SGI Tests

Creating convincing motion was clearly a priority for the team. While their first foray into human movement may have been Virta Racing, things became serious as animation moved to the heavy metal of SGI machines.

From reviewing the development documents we have available, a pattern emerges. It seems there were generally two classes of models.

First were those meant to get a better understanding of modeling expressive characters in 3D and how to animate them - test models, never meant to run in the actual game, with generally higher polygon counts.

Second were the board models - low poly, designed from the start to run on the actual hardware

### Test Models

Most of the images in the published dev materials are of test models

First, let's go back to that *VF History* we discussed above:

https://www.youtube.com/watch?v=l123vCUALDU

After the Virtua Racing segment, it continues to "Dynamix Material." It begins with some simple objects breaking into pieces, then changes to a spiky haired fighter in a white gi, doing stereotypical anime fighter things: punching rock walls, blowing up rocks, generating a ki aura that destroys rocks (lots of rocks here). It then changed to "Battle Motion Test," where a shirtless fighter squares off against a suglasses-wearing opponent. It is interpersed with a short clip of a Jacky looking charcter attacking and jumping by himself against a white background.

![](img/polychar_test_battle_clip.jpg)

After that, we have this set of images from *The Beginning.* It shows the same two fighters from the *VF History* video, but in some scenes that don't appear in that short clip. We also see our karate guy doing a solo performance and not fighting rocks this time. So this demo was originally longer.

*The Beginning* has some commentary from Yasushi NAKAJIMA on this these frames (and by extension, the video clip we have):

>3次元で格闘ってのをやったらどうなるか、ということを試験したムービーの一部ですね。プログラムがどうとかいうより、雰囲気を研究してみる、という目的でつくったものです（AM2研中島氏）
>
>This is part of a movie we made to test what would happen if you did hand-to-hand fighting in 3D. It wasn't about the programming so much as about researching the feel of it (Mr. Nakajima, AM2 R&D).

So far, we have four test models between this video clip and screenshots: Karate Guy, Sunglasses Guy, Shirtless Guy, and Jacky Guy. Some of these models have additional images and commentary.

![](img/polychar_karate01.jpg)

First is karate guy. This imnage is from *VF Maniax*, though it also appears in *The Beginning* (in lower quality) with the same text but handwritten. 

>空手や柔道っぽいスタイルのキャラをどのくらいのポリゴンで作れるかっていう実験なんですよ。次第にノウハウが蓄積されてきた頃ですね。これで600。少ないポリゴン数でも、意外と見栄えはいいでしょう（AM2研中島氏）
>
>It was an experiment in how many polygons you need to build a karate- or judo-ish character. This is around when the know-how was steadily piling up. This one's 600. Even at a low polygon count it looks surprisingly good, doesn't it (Mr. Nakajima, AM2 R&D).



I have identified five test models across the materials we have:

- Karate Guy
- Martial Arts Guy
- Jackey Chan Guy
- Sunglasses Guy
- Shirtless Guy





The karate fighter in this video appears in more detail in both *VF Maniax* and *The Beginning*.



Though a comparison with Akira is the first thing that comes to mind, this model was likely developed independently of any planned character designs. A karate fighter is about as generic as it gets.



The movement is slow and unnatural and very much feels like it was keyframed by hand. 

### Board Models

Initial movement tests may h

Iris

Onyx

images of server room



## Christmas Eve 1992

This is a milestone date for Virtua Fighter development: the team now has animated fighters on screen, kicking and punching, with health bars that go down.

The twist, however, was that this was happening in SoftImage running on the team's SGI machines and not on the arcade hardware. It was yet another, but here, finally, the animations are fast, fluid and convincingly human. As *The Beginning* put it, this was when Virtua Fighter as we know it was truly born.

(Video clips, the "conspiracy")

## Character Designs

At the same time the team is pioneering how to make humans in 3D, artists were beginnig to sketch out actual character designs using traditional methods.

Things get a little murky here with regards to character lineage. 

## AOU Show - February 1993

## Ikebukuro GiGO Location Test

## AM Show - August 1993



```
maniax 14
- **JP:** 『バーチャファイター』は一朝一夕にして創られたものではない。'92年8月に、記念すべきリアルタイム3D-CGゲームが発売された。"MODEL1"搭載第1弾の、F1を題材にしたレーシングゲーム『バーチャレーシング』がそれだ。リアルタイムで次々と視点を変えながらプレイでき、目の前に広がるシーンが、立体の空間であることを全身に感じられたあの新鮮な喜びは記憶に新しい。その『バーチャレーシング』の中のピットシーンで動いていたピットクルー。入賞時に表彰台に立つレーサー。このときすでに単なるゲーム途中の演出としてではなく、ポリゴンのキャラクターの動きをどこまでリアルに表現できるのか、という実験が行なわれていた。
- **EN:** *Virtua Fighter* was not created overnight. In **August 1992** a landmark
  real-time 3D-CG game went on sale: **the first title to run on "MODEL1"**, the F1-themed
  racing game ***Virtua Racing***. Being able to play while switching viewpoint one after
  another in real time, and feeling in your whole body that the scene spreading out in
  front of you was a three-dimensional space — that fresh delight is still fresh in memory.
  The **pit crew** that moved in *Virtua Racing*'s pit scene. The racer who stands on the
  podium when you place. Already at that point these were not merely mid-game presentation:
  **an experiment was being run into how realistically the movement of a polygon character
  could be expressed.**

### Photo caption A — top right, beside the *Virtua Racing* screenshot
(full-resolution duplicate: `maniax_16`)
- **JP:** CGボードMODEL1搭載第1弾ゲーム『バーチャレーシング』。すでにこの段階で、『バーチャファイター』への布石は打たれていた。
- **EN:** *Virtua Racing*, the first game to run on the CG board MODEL1. **Already at this
  stage, the groundwork for *Virtua Fighter* had been laid.** (布石を打つ = to lay the
  preparatory stones, a go metaphor for setting something up in advance.)


maniax 20

- **JP:** 　CGボードMODEL1を使用した第1弾『バーチャレーシング』において、ピットクルーや表彰台のレーサーの姿を借り、『バーチャファイター』のポリゴンキャラクターの動作実験が行われていたことは前項で既に述べた。まだこの時点では手足の付いたマッチ棒のような外見のキャラクターも、マッチ棒からロボットへ(余談だが、この段階でのプログラムにはロボ1、ロボ2などとファイル名がつけられていた)。ロボットからヒューマンへと進化を遂げていった。現在のヒューマンと呼べるほどのリアルなキャラクターに仕上がるまでには、様々な試行錯誤が繰り返されたことだろう。ここにポリゴンキャラクターの進化の足跡を辿ってみる。
- **EN:** As stated in the previous section, in ***Virtua Racing***, the first title to use
  the CG board **MODEL1**, movement experiments for *Virtua Fighter*'s polygon characters
  were being carried out **borrowing the forms of the pit crew and the podium racer**. At
  that point the character still looked like a matchstick with arms and legs attached; it
  went from matchstick to robot — **(an aside: at this stage the program's files were given
  names like ロボ1 (robo1), ロボ2 (robo2))** — and from robot it evolved on into human.
  Before it was finished into a character realistic enough to be called a "human" as it is
  now, all sorts of trial and error must have been repeated. Here we trace the footprints of
  the polygon character's evolution.
- ⚠️ Punctuation as printed: the sentence break falls oddly around the parenthesis
  (「…ロボットへ(余談だが…)。ロボットからヒューマンへと…」); transcribed exactly as set.
  The parenthesis is a half-width `(` `)` in the original, unlike the full-width brackets
  used elsewhere on the page.
```


EARLY VIDEOS:

```
movie: SHIBA.MOV
frames: 143–144
caption: cast 563, its own
text: 93/6/10 — "シバ、アネゴ、ブルーファイターなどの幻系キャラクター大集合… ラウやカゲの外見は製品版を思い起こさせる…
各キャラの勝ちポーズや、無限臭いコンボにも注目していただきたい"
────────────────────────────────────────
movie: SVF_TEST.MOV
frames: 303–304
caption: cast 165, held over from still 075
text: "500ポリゴンで制作されたサターン版の各キャラクター。まだ実験用である。"
────────────────────────────────────────
movie: FUKUOKA.MOV
frames: 511–512
caption: cast 257, held over from still 160
text: まんがメディアワールド'95 at 福岡スカラエスパシオホール —
"…AM2研の黒川氏のビデオが流れているのも見える。ここでオンエアされた資料映像の一部を収録しているので、そちらも併せてご覧いただきたい"
────────────────────────────────────────
movie: VF3JP.MOV
frames: 597–598
caption: cast 593, its own
text: "最後にVF3のテストバージョンをムービーとして収録することができた。これはかなり貴重な映像だ。要チェック!"
```



# Removed Configuration Options

The Game Assignment submenu in the Service Menu normally has nine entries, like so:

![](img/vf_settings.png)

The pointer table for these strings is at `0xFCD000` while the actual text immediately following it:

```
MATCH COUNT(1P)
MATCH COUNT(VS)
DIFFICULTY
           ENERGY MAX
           STAGE WIDTH
REPLAY
VOICE
ADVERTISE SOUND
CONTINUE
START ROUND (DEBUG)
COUNTRY
CABINET TYPE
INITIALIZE
EXIT
```

You'll notice `ENERGY MAX`, `STAGE WIDTH`, `REPLAY`, `VOICE` and `START ROUND (DEBUG)` are missing from the menu.

The width of the stage and the maximum player health are both set by the game's difficulty, and the Game Assignment menu displays their value per difficulty level. This seems to indicate those two values were changeable in an earlier version, likely for debugging rather than as operator options.

The stage width/max energy settings in the config are not read anywhere in the actual game, though it turns out the other cut options (Replay, Voice, Start Round) have their functionality intact.

Start Round plainly identifies itself as a debug function, setting the initial stage when starting a game. Replay enables or disables the end of round replay, enabled by default. Voice enables or disables the in-game announcer commentary, disabled by default.

Wait, announcer commentary?? Yup! We'll discuss that in greater depth later, but spoiler: there was an option to have the announcer call out certain attacks during gameplay.

Removing the start stage as an option is understandable and expected, but I have no idea why they removed Replays and the announcer as toggle options...

There were at least two *more* entries on this page (or somewhere in the game config menu): one for competition mode and one for roster selection.

At `0xFCD150` we have a pointer table and four strings:

```
NORMAL
TOURNAMENT
LEAGUE
TOURNAMENT BARCODE
```

And not far below, at `0xFCD1CE` we have another table/string pair:

```
REAL1
REAL2
TOY1
TOY2
SELECT1
SELECT2
```

These are stored with other Game Assignment menu strings and enumerate the options available for a given entry. The accompanying entries that would be in the menu (the string table we just looked at above) for these two options are gone. So while we don't know exactly how they were labeled, we know from other discoveries what they do.

The first set is obvious: alternate competition modes. The second set is more mysterious, but it turns out it (maybe) relates to selecting alternate roster lists... and ultimately ties back in with the alternate comptetition modes.

We'll talk more about *that* in the next section.

## Technical

The game configuration is stored in a block of 128 bytes beginnig at `0x40FF00` within NVRAM. It is partitioned into 8 groups of 16 bytes each, with entries added sequentially and the tail kept unused, probably for adding related settings later. In other words, the game config data does not run together in a continuous block, but has gaps at the end of groups that do not fully fill out the 16 byte line.

The map of which menu option is stored at which offset in this block is defined at `0xFCCFDC`. It is a seven entry array, one for each of the configurable options on the Game Assignment page.

Four of those seven are in the 0x30 group. The ofset list has 0x30 (Match Count 1P), 0x31 (Match Count VS), 0x37 (Enable Continue), and 0x3A (Enable Attract Mode Sound). With 0x3A as the upper bound, we are missing 0x32 to 0x36, then 0x38 and 0x39. That's seven config bytes unaccounted for.

The five removed options are very likely among those. Their menu strings and their config grouping info, but the actual space for them is still reserved in NVRAM. We just don't know which byte does what.

The only way to figure it out is to find that actual functionality in the code and hope it still reads from the config in NVRAM. Well, we're lucky that three of them do just that: `REPLAY` uses byte 0x38 (checked at `0xFE2671`); `VOICE` uses 0x36 (checked at `0xFE0179`); and `START ROUND (DEBUG)` uses 0x39 (checked at `0xFCC9EC`, `0xFE0C2C`, `0xFE3106`).

What about the other two, the Stage Width and Max Health settings? Though they do have space in NVRAM at 0x32 and 0x33 (by process of elimination), they are not read by any code. It was likely fully removed when they became aspects of the game difficulty.

That leaves two bytes in the 0x30 row: 0x38 for the roster select and 0x34 for the competition mode, both of which will be discussed in depth later.


## Cheats

There isn't an easy eay to restore the entries to the Game Assignment menu; it would require changes in several locations for something would ultimately just be a visual fix. Ironically, it's much simpler to just set the values directly in NVRAM.

A caveat though: the config block of NVRAM is verified on startup with a CRC16 checksum of the settings. This means if you want the settings to persist, you will ned to go to the test menu, then Game Assignment, set the cheat, then go to Exit. This will apply your NVRAM setting with a properly calculated checksum. If you want to reset to the default setting after you've previously changed it and saved it, simply turn the cheat on then back off while on Game Assignment to force the value to update, then Exit to save.

Also note that the VOICE option is actually enabled by a gameplay flag that is set on startup based on the NVRAM setting. This means two things: first, it *must* be saved via the Game Assignment screen in order to work if you want to do it the "proper" way, and second, you can skip the NVRAM settings entirely and just set the gameplay flag, though this will not persist in the saved config.


```xml
  <cheat desc="Disable REPLAY option">
    <comment>Disables post match replays</comment>
    <script state="on">
      <action>maincpu.pb@40FF35=00</action>
    </script>
    <script state="off">
      <action>maincpu.pb@40FF35=01</action>
    </script>
  </cheat>
```

```xml
  <cheat desc="Enable VOICE option (PROPER)">
		<comment>The announcer calls out moves during gameplay. This requires an settings save to enable.</comment>
    <script state="on">
      <action>maincpu.pb@40FF36=01</action>
    </script>
    <script state="off">
      <action>maincpu.pb@40FF36=00</action>
    </script>
  </cheat>

  <cheat desc="Enable VOICE option">
    <comment>The announcer calls out moves during gameplay</comment>
    <script state="run">
      <action>maincpu.pd@501272=maincpu.pd@501272|00040000</action>
    </script>
    <script state="off">
      <action>maincpu.pd@501272=maincpu.pd@501272 BAND ~00040000</action>
    </script>
  </cheat>
```

```xml
  <cheat desc="Set START ROUND option">
    <comment>Sets the starting round for a new game</comment>
    <parameter min="1" max="9" step="1"/>
    <script state="change">
      <action>maincpu.pb@40FF39=(param)</action>
    </script>
  </cheat>
```

# Competition Modes

Perhaps the biggest finds are the remains of the competition modes that were exhibited at the AOU Show in February 1993. This includes a tournament mode, a league mode, and a *barcode battle* mode.

These were meant for special events and were only available via the Game Assignment screen in the operator menu. They allowed a maximum of eight players to face off against each other and to eventually determine a singular champion for the event. We lump all three together with the term "competition modes" to differentiate them from standard one- or two-player gameplay.

Gameplay itself in these competetion modes would be identical to standard versus mode. The big difference is the automatic orchestration of those matches. Instead of a "referee" at a whiteboard manually updating a bracket or scoreboard, the game would take care of tracking wins and losses, signaling who was up next, and drawing the standings diagram.

We briefly mentioned these modes earlier, in the [cut config options section](#removed-configuration-options). The available options were:

```
NORMAL
TOURNAMENT
LEAGUE
TOURNAMENT BARCODE
```

Internally, the values for choices are 0, 1, 2, and 3, and the chosen option was stored in `0x40FF34` in NVRAM back when it was a working entry in the config menu.

Let's dive in and take a look at what was planned, how each mode played, and what remains in the final version of the game.

## Tournament Mode

A tournament is a single-elimination bracket, meaning that if you lose a match, you're out for good. If you win, you advance to the next opponent. You're eventually left with only two players, and that outcome determines the overall victor.

Such tournaments are usually visualized as a horizontal "tree," with each branch indicating a match pairing. Incredibly, *The Beginning* disc has a couple images from the dev team's planning document that indicate this was exactly the plan:

![](img/vf_devdoc_tournament.png)

```
**JA:** トーナメントゲーム。
こんなモードも当初は用意されていた。

まだレッドファイターが残っているが、それより、「アニキ」「アネゴ」といったすさまじいキャラ名が目を引く。
ただし、最終的なロムではラウを含め、すべてのキャラを作り替えたため、この中のキャラは一人も残ってはいない。

この頃は、このような各種モードを入れた方がいいのではないか的な意見がスタッフ間にあったが、結局絞り切って、現在の形に落ちついた。
これが遊び方を分かり易くしたことで、結果的には良かったといえるだろう。

段位認定モードが唯一、この時期のアイディアから復活したモードである。

**EN:** Tournament Game.
A mode like this was prepared at first, too.

Red Fighter is still hanging around, but what really catches the eye are the outrageous character names — "ANIKI" (big brother) and "ANEGO" (big sister).
In the final ROM, though, every character including Lau was rebuilt from scratch, so not one of the characters here survives.

At this stage there were voices among the staff arguing it might be better to put in various modes like this, but in the end they pared everything back and arrived at the current form.
Since that made the game easier to understand, you'd have to call it the right call.

The Kyu/Dan Ranking Mode is the one and only mode to have been revived from the ideas of this period.
```

![](img/vf_devdoc_tournament_ingame.png)

```
**JA:** 93/08/27　AOUショー'93
「バーチャファイター」プロトタイプでは、「バーコードバトル」の可能性が模索されていた。
バーコードバトルとは、日用雑貨品などに付いているバーコードを筐体のバーコードリーダーから読み込み、その数値を一定のアルゴリズムに従ってパンチやキックといった動作に置き換えて勝敗を決定するシステムである。もし、これが採用されていれば、プレイヤーは操作をマスターすることより、むしろ、強いバーコードを求めてコンビニを徘徊することを主眼とするようになったかもしれない。・・・ならなかったとは思うけど。
もちろん、現在のように直接操作によるゲームモードはきちんと存在していたし、これがメインの遊び方ではあった。

**EN:** 93/08/27　AOU Show '93
The "Virtua Fighter" prototype explored the possibility of a "Barcode Battle."
Barcode Battle was a system in which barcodes off everyday household goods were read in through a barcode reader on the cabinet, and the resulting numbers were converted, via a fixed algorithm, into actions like punches and kicks that decided the outcome of the match. Had it been adopted, players might have ended up less concerned with mastering the controls than with roaming convenience stores in search of a powerful barcode. ...Though I doubt it would have actually gone that way.
There was, of course, a properly directly-controlled game mode as there is today, and that was the main way to play.
```

Here we can see a mockup of their plan for the bracket screen. And in the second image we can also see that a bracket "minimap" during gameplay was at least considered.

But more importantly, we can see how it was actually implemented is this shot from the AM (JAMMA) Show in August 1993, also taken from *The Beginning*:

![](img/vf_am1993_tournament.png)

```
**JA:** 93/08/27　AOUショー'93
バーコードバトルトーナメントモードの司会に熱く燃える光吉氏。
驚いたことに、衣装は自前。この頃、すでにレコードを出していたということなので、その関係で使った衣装か。

まさか、
この日のために新調したのでは・・・？

それにしても、楽しそうである。

**EN:** 93/08/27　AOU Show '93
Mr. Mitsuyoshi, burning with enthusiasm as MC of the Barcode Battle tournament mode.
Astonishingly, the outfit is his own. He had apparently already released a record by this point, so perhaps it's a costume from that line of work.

Surely he didn't
have it made specially for the day...?

Either way, he looks like he's having a great time.
```

This is MITSUYOSHI Takenobu, a member of AM2's sound team who is now best known as the voice behind *DAY-TOOO-NAAA*, hosting a tournament. Though the image is low resolution and dithered to oblivion, we can see a bracket, a character name list, character head icons (with Majido and no Akira), a banner at the top, and the brushed-metal blue background reading *Virtua Fighters*.

(Per the commentary on the image, this is actually from the *barcode* tournament, but as we'll discuss when we get to that section, the bracket and progression was very likely to be the same.)

So clearly this mode was complete enough to be actually used. Yet by the time the game came out three months later, it had been removed.

Well, not totally removed...

### Graphic Remnants

While the code for the tournament screen itself was gutted, some graphics remain.

![](img/vf_bank3_1d4785_banner_tournament.png)

In ROMO Bank3 at `0x1D4785` is this banner, "Tournament Battle", which we can see at the top of the screen from the AM Show tournament photo.

![](img/vf_2d8a48_2d8a54_tournament_bars.png)

And in ROMX at `0x2D8A48` and `0x2D8A54` we have these two single quad polygons. While their use isn't clear, the coloring of each matches the red and yellow lines on the tournament bracket. Although we can't be 100% sure since they're orphaned, I'd bet money that these were dynamically resized at runtime to form the lines of the bracket.

![](img/vf_2d8a3c_tournament_maybe_ball.png)

Immediately before the bracket line quads we have this simple sphere with a base color identical to the red line in the bracket. If it were rendered without any lighting, it would appear as a flat red circle, exactly matching the color of the red line. It doesn't appear the photo we have, but its color and adjacency to the line polygons hints that it may have been part of the Tournament mode in some way.

The heads themselves are a bit interesting. At first I thought they were the "single piece" heads, but that doesn't seem tyo be the case. Note that Pai seems to have her hat but does not have her braids, just as she appears in the standard character select.

In any case, we have pretty much everything we need to recreate this screen:

![](img/vf_tournament_recreation.jpg)

The only significant difference is the background. The one in the photo reads "Virtua Fighters" (plural) but that graphic did not survive to the final data. Instead we're using the "Virtua Fighter" (singular) version from the final game.

There's more to the tournament mode left in the data, but for now let's switch over to...

## League Mode

League mode is slower than tournament. Here, each competitor goes one match with every other player with points tallied for wins and losses. The player with the highest score at the end is the champion.

Unfortunately, there doesn't seem to be any surviving photos of this mode in action. It is not mentioned in *The Beginning* or any developer interviews like the other two competition modes are. It may have never been exhibited, or simply have never reached a state where it was playable.

But there are a couple graphics leftover in the game's data from this nebulous mode.

![](img/vf_bank3_1d4643_banner_league.png)

In ROMO Bank3 at `0x1D4643` is this banner reading "League Battle", similar to the tournament banner.

![](img/vf_bank3_1d48f1_league_result_marks.png)

![](img/vf_bank3_1d48c7_league_columns.png)

And immediately following that banner in the data, we have these two sets of symbols. The first are icons commonly used in Japan to indicate outcomes: ◯ for good, ✕ for bad, and △ for any other situation (like a tie, or one person injured, etc), with the ・ likely being a placeholder.

The second is a set of kanji: 名 前 勝 敗 分 得 失 点. The first two were almost certainly put together to form 名前 *namae* (Name). The rest are 勝 *kachi* (Wins), 敗 *hai* (Defeats), 分 *bun* (Draws), 得 *toku* (Gains), 失 *shitsu* (Losses), 点 *ten* (Points).

These would have been column header labels for various point values. Wins, Defeats, and Draws are pretty self explanatory (and align with ◯/✕/△). The next two, 得 and 失, very likely combined with 点 for 得点 *tokuten* and 失点 *shitten* - set wins and set losses. In other words, overall wins and losses for a *round* are tracked with *kachi/hai,* while the results of *individual fights within each round* are tracked by *tokuten/shitten.*

Taken together, these symbols imply a standings chart for tracking wins, losses, and points.

But as with the Tournament bracket, though some graphics survive, the code to actually lay them out on the screen has been removed. We were just very lucky to have a photo of the Tournament screen; we're not so lucky here. There's not much we can say about how the League standings screen actually looked with any certainty.

The identicality of the League banner with the Tournament banner hints that the two screens were alike in some ways. It's a pretty safe bet that the banner aligned to the top of the screen and that the background was the same blue brushed-metal logo. But beyond that is anyone's guess.

So... Let's do just that: guess.

### Mockups

Conventions for recording wins and losses have been well-established in Japan thanks to the long popularity and regulation of sumo wrestling.

![Career results of Ōzutsu, the 18th yokozuna, from 1892 to 1907, published in *Shijūhatte to Hoshitori* (Source: NDL)](img/sumo_hoshitori.jpg)

In sports games too, league matches were already a well-developed concept.

![Hakunetsu Pro Yakyū '93](img/hakunetsu93_pennant.png)

![Super Fire Pro Wrestling 2](img/super_fpw2_league_table.png)

So we have plenty of examples both in video games and sports for how this might look. Generally, there is a grid with a list of entrants and the result of each match. Point values are also present in varying degrees of detail, either on the same grid or in a separate layout.

With that in mind, here are some mockups on how the League standings screen may have looked.

**_If you're just skimming this article, the below images are speculations, not actual screenshots._**

![](img/vf_league_mockup_1.jpg)

Here we've kept the character head icons from the tournament screen and recorded match outcomes in a simple *hoshitori* style from traditional sumo results. We've also adde point tallies and given a yellow border to the rows of players who are up next.

In this format, we can see the overall record of wins and losses, but we can't determine with whom each match result was determined It's a nice, clean layout but it isn't one I've actually seen used in any games or sports outside of sumo.

![](img/vf_league_mockup_2.jpg)

If we're going to keep this compact, all-in-one layout, then this "cross table" format is more realistic. Here, the match slots on the horizontal axis are ordered the same as the vertical axis, so the result is "linked" to the opponent. A player cannot fight themselves, of course, so that slot is marked with a slash, for lack of a better symbol.

Things are pretty crowded here. Some games break things up into two screens: a win/loss grid and a points table.

![](img/vf_league_mockup_3a.jpg)

![](img/vf_league_mockup_3b.jpg)

I prefer this style the most. A seperate *taisenhyō* (battle sheet) grid and points table.

You may have noticed the nice bordering used in the images. This actually comes from the "main" font in the game:

![](img/vf_bank0_1070D0_font16x24.png)

Note the "circles" at the end of the font and the bars above them. Though the font is used in the game, these particular symbols are not. When broken apart as individual 8x8 tiles, they can be arranged to form simple boxes with rounded edges. Notably, there are two color variants: yellow and white, which seems to imply some boxes could be highlighted rows.

There is no evidence that these lines or this font was used on the League standings screen, but there's also no evidence that they weren't... and I think they look nice this way.

## Character Select

Both the Tournament and League modes use an older style of character select.

![](img/vf_tournament_select01.png)

![](img/vf_tournament_select02.png)

![](img/vf_tournament_select03.png)

![](img/vf_tournament_select04.png)

![](img/vf_tournament_select05.png)

The first things that jumps out are the old name "Virtua Fighters" (plural) and that Akira is missing from the icon set, with Majido in his place. Also notable is how simplistic the design is: flat colors and basic fonts (hello again, Helvetica!). That is due to the unfinished state of the game at the time, of course, and less a statement about the designers.

The screens above are not recreations. Not only are these graphics still present, the character select code still works as well!

It's a little quirky, however. The icon, name plate, and rendered 3D head do not align at all. That is somewhat correctable by changing the roster ID to the one that matches the icon order. The nameplates, though changed with the roster list, still do not match however.

The Japanese on the countdown panel reads "Tournament", "Game Entryies Now Being Accepted", and "x Seconds Remaining". Pressing start changes the entry countdown panel to player select. After selecting a character, the panel will revert to the countdown, waiting for additional players to join in the tournament. For each player that joins, the panel changes to a new color.

An interesting feature of this version of player selection is that you cannot choose a previously chosen character - there are no mirror matches here. The cursor will jump over previously selected characters and over the character the opponent currently has highlighted. Make a note of that and we'll revisit this topic later.

Despite the text reading "Tournament," this was also used for the League mode. The code in the `SelDs` task at `0xFCE3AE` specifically checks the competion type either 1 or 2 (Tournament or League) and routes to this screen if true. Which makes sense: the player entry and setup is the same process. Presumably had the feature made it to shipment, it would have been fleshed out a little more.

Barcode Tournament does land on this character select screen as well, but this is very likely not the original intention. We'll discuss that more in its own section below.

## Entrant Table

Once a character is chosen from the competition mode character select, 

There are still some quirks, of course. First there doesn't seem to be a background.

0xFCE3AE - task__SelDs - live in the code, but checks the competition type setting in NVRAM - does nothing in mode 3, calls fce360 competition_select__display_entry for modes 1 & 2; mode 0 (normal) shows the standard char select screen

there are a couple inert checks on barcode mode - see 0fce3d6 and 0fe0fd6

Q: how is uk__game__select_variant 501298 differnet from cfg__competition_mode 40ff34?

0xFCE9C2 competition_select__draw_cell
0xFCF0E0 competition_select__draw_countdown
0xFCF1DD competition_select__draw_panels

" the wrong graphics package gets loaded by program_state__06__select_setup hardcoding package 3 instead of 4, while the panel-drawing functions correctly reference package 4, and only competition_select__draw_countdown has a genuinely bad pointer (using package 1's digit sheet). "



## Barcde Tournament

## Technical

```
00fceace: cmp.b  #0x3, 0x0040ff34   ; mode 3 (BARCODE)?
00fcead6: be     0x00fceae2         ;   -> the shipped select screen
00fcead9: test.b 0x0040ff34         ; mode 0 (NORMAL)?
00fceadf: bne    0x00fceff4         ;   modes 1 and 2 -> A DIFFERENT SELECT
```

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

# Announcer Commentary

Apparently one of the features during development was the announcer calling out certain attacks when they land: "turning kick", "high kick", "overhead throw" and so on. Here's the whole playlist of announcer calls:

{{< audio "audio/vf_announcer_used_lines.opus" >}}

This is the same announcer voice heard at the beginning and end of a round: "Fight 1", "Ready, Go" and "KO" and so on, but the attack callouts have never been heard before as they are not included in the sound test list.

This concept got pretty far along, as the functionality for it is implemented in the game and locked behind a removed game config option. Re-enabling it is really just as simple as manually setting that value in the config stored in NVRAM (see the [Removed Configuration Option](#removed-configuration-options) section above).

## Additional Unused Commentary

But it doesn't end there. It turns out the commentary lines used by the announcer are just a subset of what was fully recorded! 
Within the ROM for the second MultiPCM chip, right alongside the used lines, are *58 additional, unused phrases:*

{{< audio "audio/vf_announcer_unused_lines.opus" >}}

These are particularly interesting because they include many Japanese lines, such as "ura nage" and "ōuchigari." In the latter half there is actual commentary and not just move names: "It was a too easy victory", "For the finishing blow", "What happened?" and so on. 

Especially given the direct lineage of the game from Virtua Racing, one can't help but make a comparison to Virt McPolygon, the race commentator in the options live screen for Virtua Racing and on unused terminals on Virtua Formula.

# Unused Sega Logos

At ROMO bank 3 `0x1c2c03` is an unused, simple sega logo screen:

![](img/vf_romo_bank3_1C2C03_sega_logo.png)

There is also an unused music clip in the sound test, appropriately named `segalogo`:

{{< audio "audio/vf_segalogo.opus" >}}

The two were likely paired together. Both are orphaned in the final version.

But much more interesting than either of these (in my opinion) is this unused set of polygons in the ROMX section, beginning at 0x2DD000:

![](img/vf_sega_am2_logo.png)

It's the Pasela style Sega logo and AM2, the game's development team. But there's something hidden here: the number of triangles (faces) per character is the same for both logos:

S = 62 faces
E = 8 faces
G = 53 faces
A = 4 faces

A = 62 faces
M = 8 faces
2 = 53 faces
. = 4 faces

This is a pretty strong hint that one was meant to *morph into the other:*

![](img/vf_sega_am2_morph.gif)

To be clear, there are no intermediate key frames or anything else to indicate a tween animaion in the code, so this is a guess. We have no idea what speed it would have run. Or maybe it didn't morph at all.

But the identical face counts is too big of a coincidence to ignore, in my opinion, and a morph is entirely plausible. Whether it did animate or not, this is a really unique and stylish logo and I wish it had been used in the game.



# A Constantly Shifting Roster

Probably the most well-known of Virtua Fighter's cut content is the characters and the fact that their models exist intact in the game.

In fact, the roster of characters in the game is an absolute roller coaster, with characters added, removed, renamed

Some characters remained pretty much unchanged through the whole development saga - Pai, Wolf, Sarah and Jacky in particular didn't have much variance, but everyone else sure did.

## Multiple Rosters

The game has *six* rosters of characters in the game:

```
| # | table | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|---|
| 0 | FD2EF7 | DURAL | JEFFRY | SARAH | KAGE | LAU | MAJIDO | JACKY | WOLF |
| 1 | FD2F00 | PAI | JEFFRY | SARAH | KAGE | LAU | MAJIDO | JACKY | WOLF |
| 2 | FD2F09 | WILLIE | TAKERU | AKIRA | DURAL | DURAL | DURAL | JACKY | WOLF |
| 3 | FD2F12 | WILLIE | TAKERU | AKIRA | KAGE | LAU | MAJIDO | JACKY | WOLF |
| 4 | FD2F1B | AKIRA | PAI | LAU | WOLF | JEFFRY | KAGE | SARAH | JACKY |
| 5 | FD2F24 | AKIRA | PAI | LAU | WOLF | JEFFRY | KAGE | SARAH | JACKY |
```

Number 4 is the one used by the game. These lists determine who will appear in the character select and during a 1 player match, and in what order.

We'll come back to this for reference.


```
Every fighter in the game resolves through one lookup in match__phase_00__setup_round (0xFE1599):

00fe1824: mov.w   0x0050126c{ptr__roster_table}, R1
00fe182b: movz.bw [R1](R0), R2                 ; R2 = roster[cell]
00fe1833: mov.w   0xfd2e8f{ptbl__character_records}(R2), -0x50[R19]

Only the cell differs by source (game__input_source_mode, 0x501299/0x50129A): 0 = the human's own select pick, 1–0x3F = CPU script, ≥0x80 = barcode entrant. In 1P the CPU's byte is set to the round number, so the cell comes from the script block's header — each of the nine blocks at 0xFD054C is name + NUL + index byte + 0x400 notation, and that index byte is the opponent's select cell.

Fixed ladder cells: 7, 4, 6, 5, 1, 3, 2, 0, 8. Resolved:

┌───────┬─────────┬──────────┬────────┬────────┬────────┬─────────────┬────────┐
│ round │ script  │ roster 0 │   1    │   2    │   3    │ 4 (shipped) │   5    │
├───────┼─────────┼──────────┼────────┼────────┼────────┼─────────────┼────────┤
│ 1     │ Level1  │ WOLF     │ WOLF   │ WOLF   │ WOLF   │ JACKY       │ JACKY  │
├───────┼─────────┼──────────┼────────┼────────┼────────┼─────────────┼────────┤
│ 2     │ JUMP    │ LAU      │ LAU    │ DURAL  │ LAU    │ JEFFRY      │ JEFFRY │
├───────┼─────────┼──────────┼────────┼────────┼────────┼─────────────┼────────┤
│ 3     │ Level5  │ JACKY    │ JACKY  │ JACKY  │ JACKY  │ SARAH       │ SARAH  │
├───────┼─────────┼──────────┼────────┼────────┼────────┼─────────────┼────────┤
│ 4     │ NAGE    │ MAJIDO   │ MAJIDO │ DURAL  │ MAJIDO │ KAGE        │ KAGE   │
├───────┼─────────┼──────────┼────────┼────────┼────────┼─────────────┼────────┤
│ 5     │ PUNCH   │ JEFFRY   │ JEFFRY │ TAKERU │ TAKERU │ PAI         │ PAI    │
├───────┼─────────┼──────────┼────────┼────────┼────────┼─────────────┼────────┤
│ 6     │ Level7  │ KAGE     │ KAGE   │ DURAL  │ KAGE   │ WOLF        │ WOLF   │
├───────┼─────────┼──────────┼────────┼────────┼────────┼─────────────┼────────┤
│ 7     │ Level7d │ SARAH    │ SARAH  │ AKIRA  │ AKIRA  │ LAU         │ LAU    │
├───────┼─────────┼──────────┼────────┼────────┼────────┼─────────────┼────────┤
│ 8     │ Level8  │ DURAL    │ PAI    │ WILLIE │ WILLIE │ AKIRA       │ AKIRA  │
├───────┼─────────┼──────────┼────────┼────────┼────────┼─────────────┼────────┤
│ 9     │ Level8  │ DURAL    │ DURAL  │ DURAL  │ DURAL  │ DURAL       │ DURAL  │
└───────┴─────────┴──────────┴────────┴────────┴────────┴─────────────┴────────┘

Roster 4's column is the known arcade order exactly — that's the positive control, so the cut-character rows are trustworthy. MAJIDO becomes the round-4 opponent under rosters 0/1/3; TAKERU round 5 and WILLIE round 8 under rosters 2/3 — fightable, not just models on a select screen. Note the script is picked by round, not by character, so a cut fighter runs notation authored for whoever normally occupies that cell.

Two things that fell out of this:

- The ±9 bump at 0xFE17C7 is the mirror match. Roster tables are contiguous on a 9-byte stride, so cell+9 is the same cell of the next table — and roster 4 → roster 5 is the same eight fighters from the other model set. That's what the 0/1, 2/3, 4/5 pairing is for.
- Roster 5 has no successor. Ladder cells are always 0–8 so the bump is always +9; from 0xFD2F24 that reads ptbl__roster_tables itself, yielding record index 0xF7 against a 26-entry table. Latent overrun, only reachable via the roster cheat on table 5 when you pick the round's own fighter.
```

## 

## Stickers over Final Character Info/Names

## Unused Ranking Name Plates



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





# Old Pasela style Sega logo / AM2 animation

# Virtua Racing leftovrs

TODO: how much is VR and how much is shared among other Model 1 games.


Very little of VR's code is still used in the final VF, and what is there is primarily hardware library routines: tilemap renders, text formatting, power-on init, fixed-point math, the TGP coprocessor driver, etc. There is some VR leftovers that go unused, which we'll talk about later, but the most substantial bit of Virtua Racing DNA that still exists in Virtua Fighter is the composition of the character models themselves.


# 1P Mode Opponents are Barely AI

## And They're Broken

Have you ever seen a CPU opponent jump?

No, because the scripting system is broken.


