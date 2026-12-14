---
title: 'Virtua Fighter'
date: 2026-09-11T20:06:16+09:00
author: ryou
images:
- img/vf_hakkyokuken_blue.png
category: Disassembly / Analysis
tags:
- sega
- debug tool
- unused content
# - hidden credits
# - input code
draft: false
---

Near the top of the pantheon of great works from Sega's golden years, alongside legends like Sonic, Bare Knuckle, Phantasy Star, and Sakura Taisen, sits Virtua Fighter. At a time when Street Fighter II was the indisputable master of versus fighting games, Sega rose to challenge and released the first true 3D CG fighter. The impact the game had on the Japanese arcade scene really cannot be overstated, and its port to the Saturn became it's first "killer app" that moved initial console sales.

Looking in to the game's data felt like treading on holy ground, but what we found was fascinating. I think even long-time, hardcore fans of the game will be surprised by some of this. Let's get into it.

<!--more-->

## Supplemental Sources

Virtua Fighter - The Beginning - a fan disc full of rare materials, many of which are from the internal VF team.

VIRTUA FIGHTER MANIAX - though primarily serving as a strategy guide and documentation of the vibrant VF scene in Japan, it also has a substantial section on early development.

[Virtua Fighter History/VF4](https://segaretro.org/Virtua_Fighter_History/VF4) - Bonus disc included with the first-press edition of Shenmue 2. Includes a couple video clips of some very early VF tests.

Video Game no Kataribe-tachi

Gamest #117

# Development and Design History

Before we dive into the data itself, let's talk about the game's development history and the original vision for the game. There is rather surprising amount of information and materials from the earliest era of Virtua Fighter's existence all the way through to its release. That there has been so much retrospective speaks to the massive importance of the series to fighting game culture and the sizable impact it had on that scene in Japan. Despite this, it seems there hasn't been much in-depth discussion in English about the topic and what is out there has bits of misinformation and misinterpretationbs. Let's sift through these materials and try to understand the evolution of the game's development and its design.


## The Virtua Racing Pit Crew

There are only a handful of exact dates we can pin down. The rest is informed conjecture and best guesses. We know the earliest tests and planning began around the time Virtua Racing was wrapping up, sometime in mid-1992; the game was completed and on sale in December 1993. That is a remarkably fast timeline for such a pioneering game.

It's probably no great shock to say that Virtua Racing is the direct ancestor of Virtua Fighter. The code for VR was clearly used as the base for VF, and there are a handful of graphics and several dangling bits of code from VR that ended up left over (which we'll discuss later). But that is incidental to the discussion: the true lineage of Virtua Fighter begins *inside Virtua Racing itself*.

![](img/vr_pitcrew.png)

{{< quote cite="SUZUKI Yū, *Gamest #117,* p.132" >}}
ドライブには使えなかったけど格闘ゲームには使えるだろうとか、格闘には使えなかったけどシューティングには使えるだろうとかいうものがチョロチョロ出てくるんですよ。さらにやっていくと、これを使えば次はこんなのができるなっていう種ができるんです。種をもうちょっと確実にしたいっていうときに、その前に発売するゲームの中で種を少し大きくするような遊びをしたりすることがあるんですよ。バーチャレーシングのピットの人たちがそう。あの人たちを動かしたら結構面白かったんで、もうちょっと動かす練習をそこですることで確実に格闘ができるって確信したんです。そんな感じで作ってましたね。
---
[During a project's development,] you start to see things pop up here and there, like, “we can't use it for a driving game, but maybe it’ll work for a fighting game,” or “we can't use it for a fighting game, but maybe it’ll work for a shooter.” And as things progress, you get "seeds": if we use this, next time we can do something like *that*. And if we want to see the potential of one of those seeds, we'll play around with it a bit in a game that is going to be released, to help it grow larger. The people of the pit crew in Virtua Racing were exactly that. Animating those people turned out to be quite interesting, so by using that to practice animating a bit more, I became convinced we could definitely do a fighting game. That's the sort of way we were working.
{{< /quote >}}


{{< quote cite="- SUZUKI Yū, *Beep! MD* 1993 November, p." >}}
まずは人間がちゃんとあのハードで動かせるのかということを、密かに『V.R.』のピットクルーで試してみたんです（笑）。『V.R.』のゲーム中では、11人のピットクルーを同時に動かせたんですが、この時点で『よし、CGで格闘ゲームは作れる!』と確信し、『V.R.』の作業終了後にゴーサインが出たわけです。
---
First we secretly tested whether humans could move properly on that hardware, using V.R.'s pit crew (laughs). In V.R. we could move 11 pit-crew members at once, and at that point I was convinced: "right, we can make a fighting game in CG." The go-ahead came after work on V.R. finished.
{{< /quote >}}

In other words, when you see the pit crew, the race queens, and the other humans in the game, you are seeing the earliest prototype of Virtua Fighter. And those characters survived, to some extent, to the final version of the game:

![](img/vf_vr_rig_topology.jpg)

Both games have the same 16 elements to their body, with identical indexing. In other words, though the meshes became more detailed and the motions more fluid, the structural composition remained unchanged all the way to the final product.

(You may notice the lack of bones in the hands despite Akira clearly opening and closing his fist in the attract mode. Indeed, they are not articulated and any finger animations are achieved by replacing the entire hand mesh for each keyframe.)

Ishii Seiichi, the lone 3DCG designer on Racing and later the project lead for Fighter, was also doing extra animation work during VR's development:

>3DCGデザイナーは自分しかいなかったので、裕さんの直属でした。そのおかげで『バーチャレーシング』ができるまで、ゲーム作りに関していろいろ学ぶことができましたし、それは今でもすごい財産になっていると思います。
>
>...
>
>I was the only 3DCG designer, so I reported directly to Yu. Thanks to that I learned a lot about game making up to the completion of Virtua Racing, and it's still a huge asset to me.

- ISHII Seiichi, *Video Game no Kataribe-tachi*, p.34

>余談ですが、『バーチャレーシング』の開発中、モーションの研究として映画『酔拳』に登場するジャッキー・チェンの動きをトレースしたことがありました。その時はまさか自分が3DCG対戦格闘ゲームに関わるとは思っていませんでしたが……
>
>...
>
>As an aside, during Virtua Racing's development I once traced Jackie Chan's movements from the film Drunken Master as motion research. At the time I never imagined I'd end up working on a 3DCG fighting game…

- ISHII Seiichi, *Video Game no Kataribe-tachi*, p.38

While not stated directly, his role as the only 3D artist and his direct-report status means it's probable that Ishii's kung fu movie tracing was done with Suzuki's knowledge and perhaps even at his behest.

In Summer 1992, as the development on VR was starting to wrap up, Suzuki Yū appeared on NHK's four part series looking at virtual reality and the future of video games, where he showed off the as-yet-unreleased Virtua Racing and had this to say about its naming:

![](img/nhk_kasougenjitsu_suzuki.jpg)

>短縮形が常用されてる日本だと、「バーチャル」でバーチャルリアリティまで行っちゃいますからいいんだけど、アメリカの場合は「バーチャルレーシング」だと変な意味になっちゃって。この際ですね、どうせわけ分かんないんだったら、Lを取ってですね。セガとしてですね、これからバーチャルリアリティを意味する言葉として「バーチャ」。バーチャ…バーチャレーシングとか、バーチャバトラーとか、なんかいろいろ「バーチャシリーズ」とかいう形で持っていければと思ってるんですよね。これから新しいマーケットとか、バーチャル関係のものはですね、一つの流れになると思いますね、僕は。なるような気がするんですよ。大きな体感シリーズみたいな一つの流れに、セガでなっていければと思いますね。
>
>...
>
>In Japan, where abbreviations are in everyday use, saying 'virtual' alone takes you all the way to 'virtual reality', so that's fine. But in America, 'Virtual Racing' takes on an odd meaning. So this time — if nobody's going to understand it anyway — we drop the L. For Sega, from now on, the word that means virtual reality will be 'Virtua'. **Virtua Racing, Virtua Battler**, all sorts — I'd like to carry it forward as a 'Virtua series'. I think the new market, things to do with virtual, will become a trend of its own. I have that feeling. I'd like it to become one stream at Sega, like the big *taikan* series.

- SUZUKI Yū, *NHK BS Natsuyasumi Special: Kasōgenjitsu Yūgi Taizen - Episode 2*, 46:07

Whether the title was not fully decided or whether Suzuki was just being coy we can't say, but name-dropping a "battle" game as part of a new Virtua series was subtle clue of what was on his mind, I think.

Probably around this same time, Suzuki Yū brought a video tape to the office of managing director Suzuki Hisashi, saying, "This is just something were messing around with, but..."

>ビデオテープが回ると、『バーチャレーシング』のピットクルーが出てきたんだが、その動きはゲーム中にはなかった、独自のものだったんだ。人型モデルの関節を動かすデモだったんだ。『バーチャファイター』の原型だよ。
>...
>3DCGで人間を動かせるはずがない、できると考えるほうがおかしい、そう言われる時代に、裕はやりたいと言ってきた。それがアイツのすごいところなんだ。
>
>...
>
>When the tape rolled, *Virtua Racing*'s pit crew came out — but their movements weren't anything in the game; they were original. It was a demo moving the joints of a humanoid model. The origin of *Virtua Fighter*.
>...
>In an era when people said you couldn't possibly move humans in 3DCG, that it was crazy to think you could, Yu came to me saying he wanted to do it. That's what's so amazing about him.

- SUZUKI Hisashi, *Video Game no Kataribe-tachi*, p.142, 144

What exactly was on the tape that Suzuki H. saw is unclear. Perhaps it was the "secret tests" that Suzuki Y. spoke of; maybe it was the Jackie Chan animation Ishiii did; or perhaps something entirely different. (There's some more speculation on this in the Demo Reels section below.)

Whatever it was, Suzuki felt the animation was good enough to show to his superiors. Virtua Fighter got the greenlight after Racing was released, likely due to that game's overwhelming success.

## Improving the Motions

Ishii stayed with AM2 and began work on Fighter. As the 3D designer on Racing, he knew firsthand that the methods used for the human motion in VR were too primitive for the level of realism the new project was aiming for.

>ピットクルーのモーションは、ポーズを数フレームごとに登録し、その間にあるフレームを補完する手法で作りました。それだと、『バーチャファイター』に必要なリアリティのあるモーションはできないと思ったんです。
>...
>『バーチャファイター』のようなリアルな動きに基づくゲームを作るためには、従来の2Dゲームの方法論とは違ったやり方が必要で、それを模索し、悩んでいました。また、それと並行して、モーションデザインに対する自信のようなものも生まれていたんです。
>そんなとき『CGデザイナーやプログラマーが納得する対戦格闘のモーションを作ってしまえば、何かが大きく変わるかもしれない。最初の一歩、ゲームの方向性を決めるものになるのではないか』と思い至ったんです。自転車に乗っての帰宅中だったので、『明日、会社に行ったら自分でモーションを作ってみよう』と決めました
>
>...
>
>The pit crew's motion was made by registering a pose every few frames and interpolating the frames in between. That way, I didn't think you could get the realistic motion Virtua Fighter needed.
>...
>To make a game based on realistic movement like Virtua Fighter, you needed a method different from 2D game methodology, and I was searching for it and agonising. In parallel, something like confidence in motion design had grown in me.
>Then it came to me: 'If I just make fighting motion that the CG designers and programmers accept, maybe something big will change. Couldn't that be the first step — the thing that decides the game's direction?' I was cycling home at the time, so I decided: 'Tomorrow,when I get to work, I'll try making the motion myself.'

- ISHII Seiichi, *Video Game no Kataribe-tachi*, p.38

Earlier in the same chapter, he explained that he had always been interested in martial arts, with his father being a karate practitioner and having done some judo and kendo himself. He also read all sorts of martial arts manga like *Karate Baka Ichidai*, *Kenji*, and, like pretty much every other boy in Japan, *Dragon Ball.*

So he had a good idea of what he wanted to see when he sat down in the morning to animate a 3D high kick. He was done before lunch.

>ハイキックが3時間でできたから、1日にいくつかのモーションを作ることだってできる、その気になれば全部自分でできるのではないか、と思いました。
>そこから数日で最低限必要な基本のモーションを作り、シリコングラフィックスのIndigoで動くプロトタイプとして完成させました。ここで作られた基本モーションは、製品版でも変わっていません。
>そのスピードで作れたのは、インバースキネマティックで人体の動きを研究していたことが大きかったと思います。元々あった知識を増幅できる方法を思いついたという感じで、自分の能力を表現する手段を見つけたような気がしました。
>
>...
>
>The high kick took three hours, so I thought I could make several motions a day — that if I set my mind to it, I could do all of it myself.
>Over the next few days I made the minimum set of basic motions and finished it as a prototype running on a Silicon Graphics Indigo. The basic motions made there are unchanged in the retail version.
>I think what let me work that fast was that I'd been studying human movement with inverse kinematics. It felt like I'd hit on a way to amplify knowledge I already had — like I'd found a means of expressing my ability.

- ISHII Seiichi, *Video Game no Kataribe-tachi*, pp.39-40

*Inverse kinematics* is a way of animating a jointed figure from the outside in. With forward kinematics, the animator rotates each joint in turn, shoulder then elbow then wrist, for example, to get the hand where they want it. The inverse, then, has the animator placing the hand or foot where it should end up and the software works backward to find the joint angles that put it there.

The IK tools in Softimage, which were a relatively new feature at the time, let Ishii animate far faster, and far more easily, than had been possible with Racing's pit crew. It was an authoring tool only, however: Fighter itself does no IK calculation, and stores its animations as keyframed joint angles that it interpolates during play, just as Racing did.

The demo running on his workstation clearly impressed Suzuki. After seeing it, he assigned Ishii the role of Main Designer/Development Lead for the new game.

## Christmas Eve 1992

Work continued on the SGI workstations, with the turning point arriving on Christmas Eve 1992.

![](img/vf_december_1992.png)

Here we have the first signs of an actual fighting game, running in an IRIX window on an SGI machine. Like all the other rare internal materials, this photo comes from the *The Beginning* disc. The description for the photo says it's the first time the characters moved with a genuinely human motion, the birth of Virtua Fighter as an actual video game. A better description is probably that is the first time all the animations made so far had come together on a (simulated) fighting game stage with (simulated) health bars.

The two characts on the screen are the lovingly named Blue Fighter and Red Fighter. While we don't have an image of Red, we do have one of Blue.

![](img/vf_blue_maniax.jpg)

This comes from the *VF Maniax* book, indicating it's the first test model at about 100 polygons. *The Beginning* also has the same image, though it has a hand written note at the bottom further indicating it is for the IRIS (likely referring to the Indigo IRIS - Ishii does not specify which model of Indigo the team was working with but given the timeframe, an IRIS is probable).

Now that a solid foundation for the animnation was in place, it was time to turn to the actual gameplay.

[TODO Kataoka interview where he says he played it]

Silicon Graphics machines of 1992 came with IRIS GL, SGI's own real-time 3D library and the forerunner of OpenGL. A program redrew the whole scene every frame into a double-buffered window, with a z-buffer for hidden surfaces. Lighting and the joint hierarchy were handled by built-in matrix calls, so a pair of 100-polygon box fighters was a trivial load. The same library had a device layer that could poll whether any key was held at that instant (getbutton), which is all a fighting game needs. Two players could share the keyboard and each keypress could start one of the motions authored in Softimage. A handful of hand-coded punch/kick/throw clips, like the "about two of each" Kataoka remembers, fits exactly that shape of program.

## Motion and Collision

Under Ishii's leadership, the core philosophy of the game took shape.

>そのときに考えたのは、今までの対戦格闘ゲームとは触り心地が違うものにしようということでした。キャラクターたちがリアルに動き、対戦相手のモーションを見て対応できるもの。その結果として、負けても納得できるようなものです。
>...
>格闘技ならリングアウトもあるだろうし、その一方で飛び道具系の攻撃は絶対に出すべきではない。**また、私闘ではなく競技として誰が一番強いのかを決めるというコンセプトも必須でした。**何でもありの単なる体力勝負ではないし、なんなら自分の意思でリングアウトできる。このようなリアリティの演出は、譲れない部分だったんです。
>『バーチャファイター』はルールに則った競技で、キャラクターは自分と一体である……ということを重要視していました。
>
>...
>
>What I thought then \[when appointed the role of lead designer\] was to make something that felt different to the touch from fighting games so far: characters move realistically, and you can watch the opponent's motion and respond. As a result, something where you accept it even when you lose.
>...
>If it's a martial art, there'd be ring-outs; on the other hand, projectile-type attacks absolutely should not be in it. **The concept of deciding who is strongest as a competitive sport, not a private brawl, was also essential.** It isn't just an anything-goes contest of stamina — you can even ring yourself out of your own will. That kind of realism was non-negotiable.
>I put weight on Virtua Fighter being a sport governed by rules, with the character at one with yourself.

- ISHII Seiichi, *Video Game no Kataribe-tachi*, pp.40-41

His vision for the game was realism: no ki blasts here, just two athletes sparring in a ring to determine who was the champion. For him, it was *martial arts* in the truest sense and not a street fight with flashy characters and fantastic special attacks.

We've seen how important motion was to the game's development: the movement of the humans in Racing that convinced Suzuki a fighting game was possible, and the smooth and realistic animation that Ishii created that got him the role as lead designer. But the motion was more than just spectacle:

>『バーチャファイター』は、**モーションそのものがゲームシステムであり、ゲームバランスです。モーションの積み重ねと、そのモーションの効果をスクリプトに記入していくことが、ゲームそのものを作っていくことなんです。**
> それ以前のゲームは、見た目のグラフィックスとコリジョン（当たり判定）、操作性はそれぞれ別に作るものでした。なので、ビジュアルが完成していなくてもゲームとしては成立しているということがあり得たのです」
>
>...
>
>In Virtua Fighter, **the motion itself is the game system and the game balance. Stacking up motions, and writing each motion's effects into a script — that is making the game itself.**
>In games before that, the visible graphics, the collision (hit detection) and the controls were each made separately. So a game could work as a game even if the visuals weren't finished.

- ISHII Seiichi, *Video Game no Kataribe-tachi*, p.37

Unlike the 2D fighters of its time, Virtua Fighter eschewed large, coarse collision boxes that extended past a fist or foot. Instead it relies on *collision volumes.* All characters use the same 30 spheres, roughly matching the thickness of each body part, attached to their underlying skeleton. These spheres must actually meet in order to register a hit.

![](img/vf_volume_collision.png)

The collision, then, follows the actual motion of the limbs. And when the collision *is* the body, much of the rest follows naturally: how far a strike reaches is how far the limb travels, and how fast it lands is how many frames the motion takes to get there.

This is what Ishii meant when he said, "the motion itself is the game system and the game balance." What you see is what actually hits, and that makes the movement the most reliable information on the screen.

## Players, Not Characters

The game stores no speed, power or defense for any character, and health is a game difficulty setting applying equally to both players. Everything that separates one fighter from another lives in their movements and the attributes of those movements, like damage, recovery delay, string timing, and knockback. The game is thus balanced by motion and not by character attributes.

(The exception to this is that some characters have different skeletons: Lau, Jacky, Kage and Akira share a "default," while Sarah and Pai have their own, and then Jeffry, Wold and Dural all have each of their own. This *may* have been part of the last minute "characterization" that we'll talk about later, and not a part of the original design.)

To that end, the characters were originally little more than "skins" to identify each player:

> 場する8人、本当は性格づけする予定はなかったんです。それほど感情移入させなくてもいいと。プレイして爽快感が味わえるくらいまでのものだったんですよね。
>...
>アキラになって闘うのではなくて、サラになって闘えるというものではなくて、自分がパワーアップするんですよね。キャラクターはすごく単純な動きしかないんですよ。個性がないといわれるとそれまでなんだけど、ところがもしウチの開発の誰かがやる。そのやっているところは見せない。でも画面を見るだけで誰がやっているのかというのがわかっちゃうんです。これはウチの開発のアイツだってね。
>**プレイしている本人がそのまま強くなった形で現れるゲームだったんですよ。**これって面白いなって飛びつきましたね。でもこういうのって宣伝の仕方が難しかったり、わかってもらうにはやってもらうしかなくて。成立させるのが非常に難しかったんですよ。当初はそんな感じでいこうと思っていたんです。
>...
>本来僕がやりたかったものをいうと、**今のバーチャファイターは、「2」であって「1」はプレイヤーがそのまま出るタイプにしようと思っていたんです。**
>
> "The eight who appear \[in Virtua Fighter\] — we actually had no plan to give them characterization. The feeling was that it didn't need to make you identify with them that much. It was only ever meant to go as far as being exhilarating to play.
>...
>Not that you become Akira and fight, not that you can become Sarah and fight — you yourself power up. The characters have only very simple movements. If you say that has no individuality, that's the end of it — but suppose someone in our development team plays. You don't get shown them playing. And yet just by watching the screen you can tell who it is that's playing. That's so-and-so from our dev team. It was **a game in which the person playing appears as themselves, made stronger.** I leapt at that as an interesting thing. But with something like this, advertising it is hard, and the only way to get it across is to have people play it. Making it work was extremely difficult. Initially I'd meant to go in that direction.
>...
> If I say what I originally wanted to make: **the Virtua Fighter that exists now is "2", and for "1" I had intended a type in which the player comes out just as they are.**

- SUZUKI Yū, *Gamest #117,* p.133

In other words, what *character* was chosen was unimportant. What mattered, originally, was the players at the joysticks and how well they could control their avatar on the screen.

Between Ishii's goal of a real-world martial arts competition and Suzuki's vision of players who "power up" and by becoming the character on the screen, Virtua Fighter was leaning further into *sports game* territory than any other fighting game up to that point.

## June 1993 Build

Once again, *The Beginning* provides us with some extremely valuable, if low resolution, information about this otherwise nebulous middle period of the game's development.

https://www.youtube.com/watch?v=LKkgXf5EMSE

The caption for the video dates it as June 10th, 1993, which is our first hard date after the initial Christmas Eve 1992 demo. This date is also backed up by the December 1995 issue of Sega Saturn Magazine, which published a short retrospective on the first game with coverage of this version.

*The Beginning* does not explicitly say so, but this is likely the "50% VERSION" that was available for Sega employees to play test, given the time frame.

![The play card from the Sega internal playtest. We can see that all characters had the same Back Breaker and Shoulder Throw move at this point. (from *The Beginning*)](img/vf_internal_test_playcard.png)

The most noticeable difference is the roster. Practically none of the characters here are recognizable, with the exceptions of an earlier version of Kage and a near final version of Lau. See the "Character Evolution" section below for a close look at the characters.

The other key difference is that the backgrounds are fully rendered 3D, which necessitated a lower polygon count on the characters themselves. There is a desert stage and an oceanside stage. The ring outline appears identical to the later "early Saturn version test," which means it is likely the same as the one from the Christmas Eve version (see the "Be Born" prototype footage below for more detail about the ring).

Listen closely at the 0:24 mark: Red Fighter launches into the air with a kick and a distinct tiger roar sound effect. The final game still uses this concept of sound effects to embellish strong moves/combos, but they are now more subtle (Lau's PPPK string plays the "jet" sound on the final hit, for example).

(The roar was removed from the fighting, but it still exists in the sound test as "tigar" and is used as a sample at the very start of the "music5" track.)

### Player Names?

Eagle-eyed viewers may have noticed that underneath the health bars, there appears to be two lines of text, not just a single character name as we see in the later versions. Moreover, while the upper line never seems to change, the lower line does. It seems to have periods in it and it doesn't seem to match any of the names we know of from this period.

We do have one *relatively* clear shot of this version of the game, and that is one of the planning documents from *The Beginning*:

![](img/vf_devdoc_tournament_ingame.png)

Some of the letters are at least visible now. Of the two lines of text below the health bars, the upper line reads BLUE for both sides, with possibly quote marks on either side. This is very likely referencing Blue fighter. The fact that this is the same on both sides despite Lau clearly appearing on the Player 1 side, and that this also seems to be unchanging in the video footage, indicates to me that proper character names were not implemented and that "BLUE" was always present there.

The second line is more interesting. It's still a bit blurry, but the P1 side reads TSUKAI and the P2 side reads D.K. (The only reason we're sure of these spellings is due to a screenshot of the League Mode that we'll discuss later, where these same names are used - they're likely staff nicknames.)

What can we make of this? Well, between the "nicknames" here and in the League Mode shot, it seems pretty likely that there was a name entry function at one point. It is also likely that the June 1993 version footage that we have is from a tournament. This assumption is based on the idea that entering a name for a simple two player versus game would be time consuming - but it makes sense for a long-running tournament where a participant may play multiple times. The text that appears below the nickname after a K.O. in the footage, then, may be the "next up" player. Moreoer


## Location Test

![](img/vf_ikebukuro_loctest1.jpg)

![](img/vf_ikebukuro_loctest2.jpg)

The public first got to play the game on August 1, 1993 when it opened for its location test at Sega's brand-new flagship game center, [Ikebukuro GiGO](https://segaretro.org/Sega_Ikebukuro_GiGO). The images above show the original Megalo 50 cabinet with it's "Virtua **Fighters**" signage and a roster missing Akira but with Shiba/Majido present. The young man sitting down to play is, according to *The Beginning,* the very first member of the general public to play the game. The machine earned around 900 credits that first day, with each credit costing 200 yen.

![](img/vf_loctest_rule_card.jpg)

Unfortunately, we do not have any screenshots or video that are confirmed to be from this exact version. It is likely very similar to the AM Show version we'll discuss next, but with nearly a month gap between the two, there are likely to be at least some minor changes.


## 1993 AM Show

![The Sega presence at the show; the row of Super Megalo machines running Virtua Fighters is visible on the left.](img/am_show_1993_sega_sized.jpg)

Later that month, the game received wider exposure at the 31st Amusement Machine Show at the Makuhari Messe convention center in Chiba, Japan, from August 26th to 28th, 1993. The theme of the event that year was "「遊び」が創る21世紀の夢" - that is, "Dreams for the 21st Century That 'Play' Will Create." Typhoon #11 struck the region on the second day, but that didn't keep people away as there were reportedly more than 26,000 attendees.

![Sega News, a periodical sales flyer for operators and resalers, featuring Sega's 1993 AM Show lineup, with "Virtua Fighters" headlining the list.](img/sega_news_am_show_1993.jpg)

Hosted by [JAMMA](https://en.wikipedia.org/wiki/Japan_Amusement_Machine_and_Marketing_Association), this was the largest trade show in Japan for arcade manufacturers. This was where the big companies would show off their best and most promising new titles to wow potential buyers, and Sega always had a massive footprint. Virtua Fighter grabbed the attention of everyone who passed, due in no small part to the massive Super Megalo machines running the game and facing directly along one of the main North-South aisles, right next to one of the main entrances.

As expected, the game drew much praise for its smooth animation and next-generation CG - but one complaint apparently kept cropping up: the characters were not unique. The Gamest reviewers made their opinions clear after the show:

>キャラが8人もいるのに、ポリゴンだからみんな同じように見えてしまう。やってることがみんな同じなのも…
>
>There are eight characters, but because they're polygons they all look the same. And they all do the same things…
- KAL, Gamest #101, p.53

>キャラクターに個性がなく、闘いに充実感が足らないようだ。
>
>The characters have no individuality, and the fights seem to lack substance.
- ずるずる Zuruzuru, Gamest #101, p. 53

>ショーの段階では各キャラ間にあまり性能の差がみられませんでしたね。
>
>At the show stage there wasn't much difference in performance between the characters.
- 石井ぜんじ Ishii Zenji, Gamest #101, p. 55

In a world where QCF fireballs and gravity-defying spinning kicks dominated the fighting game scene, Suzuki and Ishii's vision of a realistic and evenly-matched battle of joysticks had failed to come through.

>ショーで発表したとき絶対売れるぞと思っていたんだけど、あそこで個性がないとかさんざんいわれて。やってもらえばわかるのに。あそこで**計画を変更して無理矢理8人の性格づけを始めたんです。**かなり後半に無理がかかったわけですよ。8人やっとの思いで性格づけをした。技も変えたから強さのバランスを取るのも大変だった。ジェフリーとウルフが弱くてね。
>
>...
>
>When we exhibited it at the show I thought it would absolutely sell, but there we got told over and over that it had no individuality. Even though you'd understand if you just played it. At that point **we changed the plan and forced ourselves to start giving the eight characters their own personalities.** A great strain was put on the back end of the schedule. We just barely managed to flesh them out in time. And because we changed the moves as well, balancing their strength was hard too. Jeffry and Wolf ended up weak."

- SUZUKI Yū, *Gamest #117,* p.133

I think Suzuki's quote is telling: "we *changed the plan* and *forced ourselves* to give the eight characterization." I've edited his quotes together for brevity, but I recommend reading the whole interview in Gamest #117. He sounds frustrated that with so little time left before release and against his original ideas, they had to give different characters different moves. This ultimately led to issus with balance and with realism.

For example, when Shiba was cut due to an apparent lack of popularity during the location test, Akira stepped in to replace him. Suzuki admits there was no time to research the moves added for balance, and says Akira uses moves that aren't in his fighting style, Hakkyokuken. His throw is the clearest case:

>八極拳には投げはないですからねえ。調整しきれなかったからバーチャ「1」では入ってしまっているわけだし、やはり無いものは入れたくない。投げを外したからといって弱くなることはないです。強いものは強いですから。投げを外したからといって弱くなることはないです。強いものは強いですから。
>
>...
>
>There are no throws in Hakkyokuken, you see. It's in Virtua "1" because we couldn't finish the balancing, and I really don't want to include something that isn't there. Taking the throw out won't make him weak. What's strong is strong.

- SUZUKI Yū, *Gamest #117,* p.135

The trade show took place in the last week of August; Virtua Fighter was set to release in December. Factoring in the time needed to produce mask ROMs and boards and paperwork and so on, there was likely only a couple months or so left for the team to completely reconsider the characters.








# A Constantly Shifting Roster

The collection of characters in the game is a bit of a roller coaster, with characters added, removed, renamed all throughout the development cycle.

Some characters remained pretty much unchanged through the whole development saga - Pai, Wolf, Sarah and Jacky in particular didn't have much variance, but everyone else sure did.

## Early Designs

I highly recommend those who are interested in the earliest sketches and designs of the characters to check out the [VF5 30th Anniversary Edition](https://store.steampowered.com/app/3112260/_Virtua_Fighter_5_REVO_World_Stage/) which has bonus content including a PDF with all sorts of pre-production and plannig materials.


## Prototype Roster

The first 3D models were Red Fighter and Blue Fighter, appearing on screen on Christmas Eve 1992, as we talked about earlier. Those two models were superseded by newer versions of themselves as well as some new characters.

### Red and Blue

### Anego 


Aniki

Lau, G.I.

## Character Evolution

There are many images of early 3D character models, but they are often presented with questionable and even contradictory notes about how they were used and when they appeared in the development timeline. Here we will attempt to 

### Internal Playtest

The two earliest charcaters were Red and Blue, first appearing in that December 1992 milestone. As we discussed above, we have an image what is probably the Blue Fighter on the screen, but not Red.

![](img/vf_red_model2.jpg)

![](img/vf_blue_model2_01.jpg)
![](img/vf_blue_model2_02.jpg)
![](img/vf_blue_model2_03.jpg)

Blue and Red were given a refresh and appeared in the internal Sega play test. At this point in development, we have a high resolution image of Red, but not of blue

Aniki / Jackie

![](img/vf_proto_roster.jpg)

Though their overall archetypes were decided early on, several final characters had name changes throughout development.

The ninja character, for example, initially had the name Hattori, before becoming Yagyu up through the location test, then finally settling on Kage-maru. 

Jacky had a minor change, as his name originally had the alternate spelling of Jackie.

Sara arguably had a name change from Anego, though my take on this is that A) Anego was always a placeholder name and B) the design changed drastically enough that it may as well be a different character.

All of those changes had been decided well in advance. For a couple characters, though, changes were being made up to the last minute.






## Cut Characters in the Final Version

Probably the most well-known of Virtua Fighter's cut content is several additional character models. The roster as it appeared close to release included three additional fighters: Majido, Jeffry, and Takeru. 

### Majido

{{< video "video/vf_botsu_majido_set1.mp4" loop >}}

{{< video "video/vf_botsu_majido_set1.mp4" loop >}}

Majido very nearly made it into the final game. He was present in the Ikebukuro location test as well as the AM Show demo later that month, but apparently was the least chosen character, thus putting him on the chopping block when the last-minute character "redesign" occurred.



He had existed from at least as early as the June prototype, where he had a moderately different appearance. He was originally known as Shiba up through the location test, before changing to Majido at the last minute before being cut.

![](img/vf_profile_majido.png)

He retains a profile card, name labels, and a voice set which go unused in the final game, making him the most complete of the cut characters. He was essentially complete.

### Jeffery

{{< video "video/vf_botsu_jeffery_set1.mp4" loop >}}

{{< video "video/vf_botsu_jeffery_set2.mp4" loop >}}

A US military themed character was considered from at least the mid-point of the game's development, as the design documents from around the time of the game's internal play test show a character called GI - as in G.I., not the Japanese word "gi".

![Design for the barcode battle stats preview, with Hattori (Kage) and G.I.](img/vf_barcode_battle_stats.png)

He was eventually given the name Jeffery:

>G.Iですね。このキャラはなんでいなくなっちゃったかというと、これはジェフリーの前身なんですよ。話せば長くなるんですが・・・。以前、米海兵隊だったジェフリーというデザイナーがセガに入社したんです。彼がマッチョな体格の持ち主で、じゃぁ、ジェフリーをモデルに一体作ろう、っていうことになったんですが、いろいろあって・・・結局はアッチに落ちつきましたね
>
>...
>
>That's G.I. As for why this character vanished — he's the predecessor of JEFFRY. It's a long story... A designer called Jeffery, formerly of the US Marine Corps, joined Sega. He had a macho physique, so it was decided we'd build a body modelled on Jeffery — but for a variety of reasons... in the end we settled on the other one.

- NAKAJIMA Yasushi, *VF: The Beginning*

The designer he is referring to is [Jeffery Buchanan](https://segaretro.org/Jeffery_Buchanan), who joined AM2 in September 1993. His CV on Linkedin indicates he was in the Marine Corps before joining Sega, matching Nakajima's description. Buchanan was a designer/artist on the team, though he does not give details about what exactly he worked on in Virtua Fighter.

As with the other characters, he has a profile card in the data:

![](img/vf_profile_buckman.png)

It wasn't just his likeness that was copied, it seems: the surnames Buchanan and Buckman are notably similar.

Something doesn't quite add up, however. We see the American soldier archetype character, G.I., in the design documents, likely dating to the first half of 1993 with the internal Sega play test, but Buchanan's resume says he joined Sega in September 1993 (likely in the wake of the AM Show and the rush to "fix up" the game), long after the characters had been fleshed out from their early forms as Anego (Sarah), Hattori (Kage), and so on. Nakajima says they decided to "build a body modelled on Jeffery [Buchanan]" but the G.I. character idea had clearly already been around for sometime. Perhaps he means they revived the concept and redesigned him to match Jeffery?

(I reached out to Mr. Buchanan on LinkedIn, but have not heard back as of the time of publication. If he responds, I'll be sure to update the article. For now, the "variety of reasons" for being cut remain unknown.)

His name went to the Jeffry we know of today, who previously went by the name Willie, as we'll see below. Note the difference in spelling: Jeffery with an extra 'e' was the U.S. Marine, while Jeffry is the Australian fisherman in the final game.

### Takeru

{{< video "video/vf_botsu_takeru_set1.mp4" loop >}}

{{< video "video/vf_botsu_takeru_set2.mp4" loop >}}

![](img/vf_profile_takeru.png)

![](img/vf_takeshi_design.png)

Kenji -> Takeshi? -> Takeru?

### Sub-Bosses

{{< video "video/vf_botsu_boss_a.mp4" loop >}}

{{< video "video/vf_botsu_boss_b.mp4" loop >}}

{{< video "video/vf_botsu_boss_c.mp4" loop >}}


## Late Cut Characters

Kenji and Yamato

![](img/vf_botsu_yamato.png)

![](img/vf_botsu_kenji.png)

## Name Stickers 


The elderly Chinese fighter we know of as Lau was known as Lee for a while, but then almost became Tao in the final game. This is what his profile card graphic looks like in the data:

![](img/vf_profile_tao.png)

But of course, that's not how it appears in the game. That's because the game draws over the old name with a "sticker":

![](img/vf_sticker_lau.png)

This replacemant graphic is stored in the ROMX segment, which mostly contains motion and model data. ROMX is stored on a flashable EEPROM and not on the more expensive and permanent mask ROM chips where most of the game's media is stored. In other words, the decision for the change was so late that the lithography to produce the mask ROMs was already or nearly complete. So any further changes to the graphics had to be "hacked" in.

And that's baically what this is: it's the developers hacking in a last minute change.

Jeffry has the same issue. Here is his profile graphic in the data:

![](img/vf_profile_willie.png)

It's his older name, Willie Roberts (occasionally spelled Willy). The game places this "sticker" over it:

![](img/vf_sticker_jeffry.png)

Yamato -> Akira

Akira appeared very late in development, but even he didn't escape the name change craze. Here's his original profile card, where his surname is Ryuzaki rather than Yuki:

![](img/vf_profile_ryuzaki.png)

In this case, however, there is no sticker. There is a whole second profile graphic for Akira with the only change being his last name. This newer profile graphic apppears in the mask ROM, immediately after the older, unused version in the data. So the name change was made before the mask ROM cut was made.

The hardest of hardcore Virtua Fighter fans may notice something else strange about the Lau and Jeffry profiles: the blood types are incorrect. In the final game, Lau is listed as type B and Jeffry as type A, but we see the opposite in the cards above. Indeed, it wasn't just the names that changed at the last minute:

![](img/vf_sticker_blood_a.png)![](img/vf_sticker_blood_ab.png)![](img/vf_sticker_blood_b.png)![](img/vf_sticker_blood_o.png)

As you can see, there are four blood type graphic "stickers." It wasn't just Lau and Jeffry who had a change, but *most of the characters:*

| Character | Old Type | Final Type |
|---|---|---|
| Lau | A | B |
| Wolf | A | O |
| Jeffry | B | A |
| Kage | AB | B |
| Sara | B | AB |

In Asia, one's blood type is associated with certain personality traits, similar to star signs in the West. So this was possibly re-aligning the characters with more "accurate" blood types. What each type implies is well beyond my area of knowledge.


## The Mystery of Censored Willy

[TODO why are there several images where Willy/Willie/Jeffry's name is blocked or clearly edited?]

Sega Saturn Magazine 1995-10


## Other Last Minute Changes

One of the more notable last minute changes were the default colors for Akira and Jacky. In the final game, Akira's gi is black, with the alternate color being white. Jacky's default is a brownish red with the alternate being black. When asked about the reason for this:

>そりゃもう、黒の方がカッコイイからです。アキラは黒でいこう!って、リリース直前に決まりまして。
>
>...
>
>Because black just looks cooler. 'Let's go black for AKIRA!' — it was decided right before release.

- NAKAJIMA Yasushi, *VF: The Beginning*

He also confirms that Jacky was changed for the same reason.

As a result of this late change, there are many materials with images featuring Akira in his white gi and Jacky in his black outfit.

## Other Unused Name Graphics

[TODO unused ranking name labels - including Dan (???)]




# Early Storyline

As we discussed above when looking at interviews with Suzuki and Ishii, the original vision for the game seemed to be a refined simplicity, where players squared off with visually distinct but otherwise equally matched characters to determine who was simply more skilled with a joystick. There was no contrived motivation for the characters, no storyline to propel them from stage to stage - it was pure gameplay.

Somewhere along the line, that began to change. The primary complaint from the AM Show in August 1993 was that all the characters played the same, that there was no variety. The dev team scrambled to change things up, giving unique moves to different characters, even at the expense of some balance.

While not stated directly, my feeling is this is when the team decided to also lean into some of the fighting game tropes, such as a world-wide tournament and a shadowy organization. What they camne up with was the Red Scorpion Organization.

Here is the background story and organization chart:

![](img/vf_storyline2.jpg)


>**秘密結社レッドスコーピオンとは**
>
>秘密結社レッドスコーピオンは、
>旧ソ連時代に誕生した悪の組織である。
>その主たる目的は、世の中を混乱に陥れて、
>全世界を裏から支配することにある。
>
>前首領ソサリエフは、悪の大科学者であり、
>原子力潜水艦を造ってしまうほどだった。
>ソサリエフは晩年、改造人間の研究に打ち込んだ。
>それは、不老不死の体を手に入れるためだったと
>言われているが、その完成を見ぬまま死去した。
>噂では、不老不死の人体実験までは行ったが、
>結局それは不完全であったため、
>研究の続きは、部下の科学者に託して、
>自分は冷凍睡眠についたとも言われる。
>
>父の跡を継いだコルスコル3兄弟の長男レッカは、
>改造人間の技術を活かして、世界最強の戦闘兵士を
>造りだし、世界各地の戦場に送り込んでいた。
>そのためには強靭な肉体を持つ人間が必要であり、
>その人間を見つけ出すために、裏から手を引いて、
>世界格闘トーナメントを開いている。


>**What Is the Secret Society "Red Scorpion"?**
>
>The secret society Red Scorpion is an evil organisation born in the days of the former Soviet Union. Its chief aim is to plunge the world into chaos and rule the whole world from the shadows.
>
>The former leader, Sosariev, was an evil master scientist — so much so that he went as far as building a nuclear submarine. In his later years Sosariev threw himself into research on cyborgs. It is said this was to obtain an ageless, undying body, but he died without seeing it completed. Rumor has it that he got as far as human experiments in agelessness and immortality, but because the result was ultimately incomplete, he entrusted the rest of the research to the scientists under him and put himself into cryogenic sleep.
>
>Rekka, eldest of the three Korscol brothers, who succeeded his father, has been using the cyborg technology to create the world's strongest combat soldiers and send them to battlefields around the world. That requires people with tough, powerful bodies, and to find them he pulls the strings from behind the scenes and holds the World Fighting Tournament.

![](img/vf_storyline1.jpg)

![](img/vf_storyline1_en.jpg)

Note that the Russian names are just a guess. We only have the katakana to work from (KORUSUKORU, SOSERIEFU, REKKA, SUKOA, ION) so their proper spellings and native pronunciations are uncertain.

The organization chart mentions Akira in particular, and all the cut characters that are in the game's data appear as well, so this may be one of the last original things designed.

Nakajima Yasushi offers some commentary in *The Beginning*:

>赤蠍3闘士は、もともと中ボスって感じで考えていたんです。でも、これもありがちだったので。
>
>...
>
>The three Red Scorpion fighters were originally conceived as mid-bosses. But that was a bit of a cliche too, so...

- NAKAJIMA Yasushi, *VF: The Beginning*

Those three fighters would be Majido, Takeru, and Jeffery B. But Nakajima is likely either misremembering or not entirely informed. Majido, after all, was a regular, playable character in the location test and was only cut after he was shown to be the least chosen fighter. So perhaps he was *re-worked* to be a mid-boss along with Takeru and Jeffry B., but being conceived as such "originally" seems unlikely. Takeru and Jeffery B, as we saw above, have full character profiles and name plates and such - things I wouldn't expect from mid-bosses. (Unless they had plans to be unlockable, I suppose.)

In that same panel in *The Beginning,* Nakajima supposes the storyline was dropped because it was clichéd, though his wording is notably non-commital (「うーん、ありがちだったからではないでしょうか。」 - "Yeaaah, maybe it's just because it was such a cliché."). A more pragmatic reason might be that Jeffry B., Takeru, and the Korscol brothers simply wouldn't be ready in time, with balanced gameplay and voice clips and so on. (Majido is the exception, of course, as he was basically finished from the location test period.) The storyline involving them was subsequently dropped.

Nakajima also commented that this was the Red Scorpion concept is the basis for the later [Judgement 6 storyline](https://virtuafighter.fandom.com/wiki/Judgement_6).

# Multiple Rosters

The actual ordered list of characters in the game data is an intriguing topic. Let's start by looking at these two shots of the older character select as it appeared in the location test/AM Show version:

![from Gamest #101 (November 1993)](img/gamest101_char_select.jpg)

![from EGM #51 (October 1993)](img/egm51_199310_char_select.jpg)

Both images are similar, but the ordering and a couple of names are different. Lau is known as "Lee" in one and "Tao" in the other, while Jeffrey is known as "Willy" in one and, somewhat surprisingly, as "Dural" in the other. The date on these publications is only a month apart, though it's probably safe to assume that EGM, being a publication outside Japan, got their information a little later and the two shots may be even closer together in date.

We could judge the Gamest one to be newer, as it uses Tao, which was the name that Lau *almost* shipped with (as mentioned in the "stickers" section above). On the other hand, we could say the EGM shot is newer based on the same logic for the name Willy that Jeffrey *almost* shipped as (as also mentioned above). All we can say for certain was that at this point the roster of characters and their names was being actively juggled.

Now let's look at the actual data in the game. Surely that will offer some clarity, right?

It turns out their are *six* rosters of characters in the data:

| # | table | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|---|
| 0 | FD2EF7 | DURAL_BOSS1 | JEFFRY_1 | SARAH_1 | KAGE_1 | LAU_1 | MAJIDO_1 | JACKY_1 | WOLF_1 || DURAL_1
| 1 | FD2F00 | PAI_1 | JEFFRY_1 | SARAH_1 | KAGE_1 | LAU_1 | MAJIDO_1 | JACKY_1 | WOLF_1 || DURAL_1
| 2 | FD2F09 | WILLIE_1 | TAKERU_1 | AKIRA_1 | DURAL_BOSS1 | DURAL_BOSS2 | DURAL_BOSS3 | JACKY_1 | WOLF_1  || DURAL_BOSS1
| 3 | FD2F12 | WILLIE_2 | TAKERU_2 | AKIRA_2 | KAGE_2 | LAU_2 | MAJIDO_2 | JACKY_2 | WOLF_2 || DURAL_BOSS1
| 4 | FD2F1B | AKIRA_2 | PAI_1 | LAU_1 | WOLF_1 | JEFFRY_1 | KAGE_1 | SARAH_1 | JACKY_2 || DURAL_1
| 5 | FD2F24 | AKIRA_1 | PAI_2 | LAU_2 | WOLF_2 | JEFFRY_2 | KAGE_2 | SARAH_2 | JACKY_1 || DURAL_1

These lists determine who will appear in the character select and what order opponents appear in a 1 player match. The number after a name indicates the color variant for that character.

Rosters 4 and 5 are the ones used by the game. For the mirror match, the code uses the player's character's index in the roster plus 9 to point to the data for the doppleganger. That is, the second list acts as the mirror for each character. (Note that Akira and Jacky are reversed, reflecting the last minute changes to their default colors.)

So what about the other four roster lists? What were they used for? Frankly... I have no idea.

There is a certain amount of archaeological "layering" here. The first two are amost identical, though notably the second list lacks a color variant. This is likely due to the fact that the game did not originally allow selecting the same character in versus mode and likely did not have a mirror match in the single player mode. There is dead code in the game, likely from the old player select screen shown above, that specifically skips over the cursor ofthe currently highlighted other player. This is also the behavior of the Tournament Mode character select, which we'll look at later on.

For rosters 2 and 3, we see the pairing of the color variants emerge, though roster 2 differs with the inclusion of the 3 mid-bosses.




there were no mirror characters at first - old code for tournament character select allows only one appearance of a character - double check if we have the code for the 1p char select

My theory - the roster list is "layers" of archaeology
roster 0 and 1 are practically identical, and 1 matches the AM show select. My feeling is this is a copy and paste, with perhaps that first slot of roster 0 being a "quick test" for devs to put anyone there for quick testing

Roster 2 and 3 are the first revision after the results of the AM show. Note that roster 3 has the 2nd variant, something that didn't exist before the AM Show. THe big difference here is the presence of the cut sub-bosses in roster 2 - why they're there is a bit confusing - perhaps testing them as rivals?

and of course 4 and 5 are used in game.




 Interestingly, #1 is the ordering for the older player select that appeared at the AM Show.

Which roster is chosen is actually a configuration settings (cfg__roster_select) that has been removed as an option from the menu, but whose valus is till read by live code. It is initialized to 4 - but you could set it to any of the 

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










# Prototype Footage

There are a number of videos of Virtua Fighter in a very early state floating around the internet. All of them came from one of two sources.

The first is *VF: The Beginning* which we've already drawn from extensively in the article and will continue to do so. It is an aboslute treasure trove of information. It's a fan made disc, but it's clear that the people behind it were in close contact with the development staff, with internal photos and scans that could have come from the team. It includes several videos, including 3 of VF in various prototype states.

The second is the *Virtua Fighter History* disc for Dreamcast, bundled with the first-press edition of Shenmue II. There is far less information here overall, but there are two video clips of early VF content.


Those two clips are paired into one video here on youtube:

https://www.youtube.com/watch?v=l123vCUALDU

## Virtua Racing - Motion Test of VF

It starts with "Virtua Racing -Motion Test of VF-" which reinforces how Racing was, essentially, the earliest prototype of Fighter. The segment, however, appears at first glance to be nothing more than the normal "good" ending for Virtua Racing.

But if you look closely, you'll see the camera angle is tighter on the drivers; there are no photographers or reporters; in the grassy space below the billboard there is an odd yellow object that pops out of existence when the camera rotates; and the podium girl awarding second place does not switch hand models when placing the wreath. It remains stuck to her hand while the winner remains wreath-less.

The scene is buggy and sparse compared to the final. I am fairly confident it's a clip of a (late) prototype VR rather than of anything directly related to VF.

Or is it? It raises the question: why did the dev staff talk so much about the pit crew and but never mention the ending? It has many more humans on screen with far more dynamic movement than just a pit stop. Animating this ending scene had to take a fair amount of work, especially if animating was as rough as Ishii implied.

And then to use a prototype version of that ending as the "Motion Test of VF" is interesting. Maybe Racing's ending has more to do with the animation tests than initially thought. The content of the tape that Suzuki Hisashi saw is never explained, just that it was the pit crew with movements unlike what were in the game. It is *possible* that the tape shown to him contained this prototype ending, which then went on to be refined and used in the game.

It's all conjecture, of course, but for me, this video clip is the biggest remaining mysteries from my research into the game.

## Dynamix Material

This was more test footage clearly done on SGI workstations. It highlights the animation of materials breaking into pieces. While there is the an Akira-like figure, it otherwise has practically nothing to do with VF. Perhaps one of the seeds Suzuki talked about, testing breakable materials here for use somewhere else... but who knows.

## Battle Motion Test

Unfortunately, we have no information on this segment's background. There are essentially two parts: one a pair of broad-chested brawlers, and then what is clearly an early version of Jacky. The two brawlers exchange some punches and kicks, but the animation is noticably stiff and slow and unnatural. Meanwhile, the clip of Jacky shadow boxing is fast, fluid and extremely realistic compared to the other two.

I have a feeling that the Jacky clip was part of the inverse kinematics work that Ishii did. Unfortunately there is no high kick in the video clip, which is the one thing we could reliably link, but the difference in quality between the two is like night and day. It's easy to see how Ishii was promoted if this was the kind of animation he was producing at that early stage.

## VF 1 Prototype - Be Born

This is probably the most misrepresented Fighters prototype video online, so let's set the record straight.

The final section begins with two titlecards: "VF1 PROTOTYPE - Powered by SGI" and then "Be Born."

(Those title cards aren't present in the youtube clip above, but they are shown when plaued from the original Dreamcast source and are included in the below copy.)

https://www.youtube.com/watch?v=f0QjutkidDs

The video has multiple brief matches of the characters, with varying polygon counts along the way. It seems to be a test of balancing graphical fidelity with processor load.

The combined implication of the Engrish-y title cards and the polygon count variance is that this is some of the earliest footage of the game, the birth of Virtua Fighter as a working fighting game, with developers still testing hardware capabilities. And that is somewhat true. It *is* some of the earliest footage... of the Saturn port.

The biggest clue is the characters themselves: Akira is there (in his final black gi instead of the early white gi version); there's no Majido/Shiba or GI or Anego or Aniki or Red/Blue Fighter; Jeffry and Lau have their proper names, instead of the earlier Willie/Tao. This is the final lineup in a game that was making changes to the roster all the way toi the last minute (which we'll talk about in an upcoming section).

You see, *The Beginning* has the same footage, though presented differently, with commentary explaining that it is a simulation *for the Saturn version.* In fact the wording is presented as a "surprise" for the reader: "As you can tell from the low polygon count, this is still in the experimental stage. But something feels off. Why is Akira, who was added at the last minute, here? That's because this is for the Saturn version!"

Virtua Fighter was a Saturn launch day title. The staff working on the port were unfamiliar with the hardware and were uncertain about how many polygons they could push.

>移植作業もやっぱりオリジナルと同じように張りぼてから作っていって、最初は16ポリゴンくらいしか出さないで、動きの方を中心に作って、動きがある程度見えてから、ポリゴン増やして、キャラクターが。
>
>...
>The porting work was done the same way as the original: we built it up from simple mock-ups, at first putting out only about 16 polygons, centred on the motion. Once the motion was more or less visible for the characters we increased the polygons.

- OKAYASU Keiji, *Sega Video Magazine*, 1994 December

![](img/vf_saturn_proto1.png)

![The Saturn roster at 500 polygons each](img/vf_saturn_proto2.png)

According to Okayasu Keiji, the lead programmer of the Saturn version, they basically started over from scratch, recreating the same process as the arcade version: motion first, then characters. And the video clips on The Beginning and on the VF History disc are from this stage of development.

So while they are interesting clips, they unfortunately don't tell us much about the early days of the original *Model 1 arcade* game.

Or do they? Let's revisit that photo of the Christmas Eve 1992 milestone.

![](img/vf_december1992_svf_compare.png)

It is somewhat difficult to tell since everything is postage stamp resolution and dithered to oblivion, but it seems that the Saturn testing was done in the same Softimage setup as the original, with the same simple ring, sky and background, and the same health bar, time, and win count elements. The only major difference is the models themselves.

So while we can't see the original Blue and Red fighters going at it, we can at least get a sense of how things looked at that early milestone.

# Virtua Racing Leftovers

Now that we've discussed the early days of the game's development through the voice of staff interviews and footage of prototype builds and demo reels, let's begin to actually look at the final game's data.

Virtua Fighter was built on top of Virtua Racing's code base. 

[TODO how much is VR and how much is shared among other Model 1 games.]


Very little of VR's code is still used in the final VF, and what is there is primarily hardware library routines: tilemap renders, text formatting, power-on init, fixed-point math, the TGP coprocessor driver, etc. There is some VR leftovers that go unused, which we'll talk about later, but the most substantial bit of Virtua Racing DNA that still exists in Virtua Fighter is the composition of the character models themselves.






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

These are stored with other Game Assignment menu strings and enumerate the options for a given entry. The entries associated with these two groups of options are gone. So while we don't know exactly how they were labeled, we know from other discoveries what they do.

The first set is obvious: alternate competition modes. We'll talk about those in greater depth in the Competition Modes section below.

The second set is more mysterious: REAL, TOY, and SELECT. While we're still not 100% certain what they relate to, see the Toy Mode section later in the article for our theory.

## Technical

The game configuration is stored in a block of 128 bytes beginnig at `0x40FF00` within NVRAM. It is partitioned into 8 groups of 16 bytes each, with entries added sequentially and the tail kept unused, probably for adding related settings later. In other words, the game config data does not run together in a continuous block, but has gaps at the end of groups that do not fully fill out the 16 byte line.

The map of which menu option is stored at which offset in this block is defined at `0xFCCFDC`. It is a seven entry array, one for each of the configurable options on the Game Assignment page. Four of those seven are in the 0x30 group: 0x30 (Match Count 1P), 0x31 (Match Count VS), 0x37 (Enable Continue), and 0x3A (Enable Attract Mode Sound). With 0x3A as the upper bound, we are missing 0x32 to 0x36, then 0x38 and 0x39. That's seven config bytes unaccounted for.

The five removed options are very likely among those. Their menu strings and their config grouping info were removed, but the actual space for them is still reserved in NVRAM. We just don't know which byte does what.

The only way to figure it out is to find that actual functionality in the code and hope it still reads from the config in NVRAM. Well, we're lucky that three of them do just that: `REPLAY` uses byte 0x35 (checked at `0xFE2671`); `VOICE` uses 0x36 (checked at `0xFE0179`); and `START ROUND (DEBUG)` uses 0x39 (checked at `0xFCC9EC`, `0xFE0C2C`, `0xFE3106`).

What about the other two, the Stage Width and Max Health settings? Though they do have space in NVRAM at 0x32 and 0x33 (assumed by matching the ordering of other strings and by the default values), they are not read by any code. Both of these settings were later rolled into aspects of Game Difficulty.

That leaves two bytes in the 0x30 row: 0x38 for the roster select and 0x34 for the competition mode, both of which will be discussed in depth later.

So our map of game config options in the 0x30 row looks like this:

|NVRAM offset|Description|Default Value|Notes|
|---|---|---|---|
|0x30|MATCH COUNT(1P)|02||
|0x31|MATCH COUNT(VS)|02||
|0x32|ENERGY MAX|0x14|Option removed|
|0x33|STAGE WIDTH|0x07|Option removed|
|0x34|Competition mode|00|Option removed|
|0x35|REPLAY|01|Option removed|
|0x36|VOICE|00|Option removed|
|0x37|CONTINUE|01||
|0x38|Roster select|04|Option removed|
|0x39|START ROUND|01|Option removed|
|0x3A|ADVERTISE SOUND|01||

## Cheats

There isn't an easy eay to restore the entries to the Game Assignment menu; it would require changes in several locations for something would ultimately just be a visual fix. It's much simpler to just set the values directly in NVRAM.

A caveat though: the config block of NVRAM is verified on startup with a CRC16 checksum of the settings. This means if you want the settings to persist, you will need to go to the test menu, then Game Assignment, set the cheat, then go to Exit. This will apply your NVRAM setting with a properly calculated checksum. If you want to reset to the default setting after you've previously changed it and saved it, toggle the cheat on then back off while on Game Assignment to force the value to update, then Exit to save.

A second, related caveat: while the program reads the replay and round start settings directly from NVRAM and thus can be changed with a cheat as the game runs, the VOICE option is instead read once at startup, which sets a gameplay flag that is used as the actual check for whether to use the announcer voice or not. This means the only way to enable the VOICE setting "properly" in NVRAM is to go to the settings menu and save, as detailed in the previous paragraph, so that the CRC check passes on startup. The workaround is to set that gameplay flag directly at runtime, which bypasses the NVRAM setting directly. Either has the same result but the "direct" method is faster, especially if you just want to test it.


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
		<comment>The announcer calls out some moves during gameplay. This requires a settings save to enable.</comment>
    <script state="on">
      <action>maincpu.pb@40FF36=01</action>
    </script>
    <script state="off">
      <action>maincpu.pb@40FF36=00</action>
    </script>
  </cheat>

  <cheat desc="Enable VOICE option (DIRECT)">
    <comment>The announcer calls out some moves during gameplay. Applied immediately; does not require restart or settings save.</comment>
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

# Task Names

At `0xFD018C` is an array of 32 task definitions which are installed at startup by the initializer at `0xFE04A1`. Each of these tasks represents some core part of program execution and gameplay. And this table is especially useful to someone disassembling the game since there is a five character string attached to each one which gives a hint as to what that code does!

These strings are unused in the final game, but they were probably part of a runtime debugger that indicated which task was currently being executed.

Here is the full list of task names:

```
Windw  ParmD  AdvDs  Enemy  Play0  Ctrl0  Ctrl1  Acti0  Acti1  Coli_
Aftr0  Aftr1  Enin0  Enin1  Camra  Disp0  Disp1  Expnd  Leagu  PEfc0
PEfc1  Efct0  Efct1  Efct2  Efct3  Efct4  AreaD  SelDs  Slct0  Slct1
Sound  GCrak
```

You'll notice some have 0 and 1 suffixes, indicating two instances of the same code but with different contexts in memory. These are the code for the two players. There are two consecutive strings at `0xFD0178` (right above the task list) that read `PLAYER1` and `PLAYER2` - these too were likely part of that task debugger, indicating which player "owned" that task.



# Debug Tools

Virtua Fighter still has a handful of debugging tools in its code: a collision system state monitor; a live fighter data readout with a position editor; a move name readout; and a pause with frame advance. All of them are intact, or nearly so, but none of them can be reached by live code.

The debug tools are disabled by two factors. First, there is a debug tool settings and status word at `0x5012A4`. It primarily controls the pausing mechanism, though it also enables the fighter data readout:

|Bit|Purpose|
|---|---|
|0x00|Breakpoint on throws|
|0x1A|Enables the fighter data readout|
|0x1B|Pause: read button presses per game tick instead of per video frame|
|0x1C|Pause system active|
|0x1D|Pause: do not advance this frame|
|0x1E|Game is paused|
|0x1F|Enable the pause system|

There is no code in the game that ever sets the two enable bits, so it's unclear how they were originally activated. Only bit 0x00 can actually be raised on a real cabinet, and only with an undocumented DIP switch flipped (more on that below).

The other, more intractable blocker for the debug tools is the fact that all of their calling sites have been removed. That is always a bummer, as it means we can't know for sure where and when they would have been used. (Say it with me: "No reference, no context.")

Well, we're in a bit of luck here. All of these debug hese tools only make sense if they run during real-time gameplay. So we need to call them from somewhere that only runs during gameplay.

Remember those task names from the previous section? The task called `ParmD` is responsible for drawing the health bars, the win markers, and the timer, as well as some other current-state bookkeeping. The full meaning of the task is likely "Parameter Display," and since it only runs during a round, that's a perfect place to hook in calls to the debug tools.

The master cheat below diverts the call at the end of the task code to unused ROM space at `0xFFDF00`. There we build a dispatcher with "slots" filled by default with NOPs that can be selectively replaced with individual calls to the debug tool with other cheats. This means you can run any combination of the tools at once, and with the master switch on but no tools enabled, the game behaves exactly as normal.

**tl;dr: Make sure this cheat one on first before using any of the other cheats below!**

```xml
  <cheat desc="Debug: MASTER SWITCH - enable this first">
    <comment>Turn on FIRST, then any combination of the Debug tools. If you enable it after a tool, toggle that tool off and on. Nothing visible on its own. The tools only run during a match.</comment>
    <script state="on">
      <action>maincpu.md@FFDF00=2DA5C0E8</action>
      <action>maincpu.md@FFDF04=79EF00FD</action>
      <action>maincpu.md@FFDF08=72EF73EF</action>
      <action>maincpu.md@FFDF0C=61EF65EF</action>
      <action>maincpu.md@FFDF10=CDCD60EF</action>
      <action>maincpu.md@FFDF14=CDCDCDCD</action>
      <action>maincpu.md@FFDF18=CDCDCDCD</action>
      <action>maincpu.md@FFDF1C=CDCDCDCD</action>
      <action>maincpu.md@FFDF20=CDCDCDCD</action>
      <action>maincpu.md@FFDF24=CDCDCDCD</action>
      <action>maincpu.md@FFDF28=CDCDCDCD</action>
      <action>maincpu.md@FFDF2C=CDCDCDCD</action>
      <action>maincpu.md@FFDF30=CDCDCDCD</action>
      <action>maincpu.md@FFDF34=60E7CDCD</action>
      <action>maincpu.md@FFDF38=65E761E7</action>
      <action>maincpu.md@FFDF3C=73E772E7</action>
      <action>maincpu.md@FFDF40=F3D679E7</action>
      <action>maincpu.md@FFDF44=00FF8CC0</action>
      <action>maincpu.md@FF8CBA=DF00F3D6</action>
      <action>maincpu.mb@FF8CBE=FF</action>
      <action>maincpu.mb@FF8CBF=00</action>
    </script>
    <script state="off">
      <action>maincpu.md@FF8CBA=2DA5C0E8</action>
      <action>maincpu.mb@FF8CBE=FD</action>
      <action>maincpu.mb@FF8CBF=00</action>
    </script>
  </cheat>
```

## State Monitor

![](img/vf_round_state01.png)
![](img/vf_round_state02.png)

This is a column of eighteen labeled flags, each showing 0 or 1, which track what is happening between the two fighters from moment to moment: whether they are close to each other, whether either one has landed a hit, whether a throw is in progress, whether someone is knocked down or in the air, and so on.

The labels are a mix of English and romanized Japanese. Anything with *tyuu* as a suffix is an alternate transliteration of the more common *chuu,* meaning "currently doing" in this case.

|Bit|Label|Notes|
|---|---|---|
|0x00|rob_close|The fighters are within range of each other|
|0x01|hit_s|P1 landed a hit|
|0x02|hit_d|P2 landed a hit|
|0x03|hara_stop_s|*hara* = belly|
|0x04|hara_stop_d||
|0x05|matchless|invincibility?|
|0x07|attack_moment|the frame a hit connects, either side|
|0x08|nagetyuu|a throw is happening|
|0x09|downtyuu|a fighter is knocked down|
|0x0A|kuutyuu|a fighter is mid-air|
|0x0B|katahou_air|*katahou* = one side|
|0x0C|hit_guard|A hit was blocked|
|0x0D|attacktyuu|During an attack|
|0x0E|te_coli_off|*te* = hand, hand collision disabled|
|0x0F|attack_moment_s|the frame P1's hit connects|
|0x10|attack_moment_d|the frame P2's hit connects|
|0x11|attacktyuu_s|P1 is attacking|
|0x12|attacktyuu_d|P2 is attacking|


The `_s` and `_d` suffixes are P1 and P2 respectively, and they name the attacking side: `hit_s` is set when P1 hits P2. The letters themselves are never explained anywhere, but our guess is *source* and *destination*.

### Technical

The monitor is at `0xFD9D5D` and runs to `0xFDA1A9`. For each bit, it tests the flag, draws a 0 or 1 with the same number routine the test menu uses (`0xFF3533`), then draws the label with the test menu's string routine (`0xFF3505`). The labels are stored right inside the code, with a branch to jump over each one:

```
00fd9d67: test1   #0x0,-0x80[R25]                 ; test one bit of the status word
00fd9d6c: setf    #0x5,RB0                        ; RB0 = that bit
00fd9d74: jsr     0xff3533{gfx__draw_number}      ; draw 0 or 1
00fd9d7a: movea.w 0xfd9d95,R0                     ; the label for this bit
00fd9d84: jsr     0xff3505{gfx__draw_string}      ; draw it
00fd9d8c: add.w   #0x80,R1                        ; next row
00fd9d93: br      0x00fd9d9f                      ; skip over the string
00fd9d95: "rob_close",0
```

The routine expects `R25` to point to a data structure, with the flags located 0x80 bytes before that address. Nothing in the code tells us which structure it was meant to watch, so we had to work it out from the labels. These match the status word of the collision task (`Coli_` in the task list), whose work area pointer is at `0x50132C`. The collision code sets and clears exactly these bits: bit 0 when the two fighters come into range, and bits 1 and 2 when P1 or P2 lands a hit.

Requires the master switch. The cheat code loads the collision work area into `R25` and calls `0xFD9D5D`.

```xml
  <cheat desc="Debug: character status-flag monitor">
    <comment>Needs the Debug MASTER SWITCH on.</comment>
    <script state="on">
      <action>maincpu.md@FFDF60=2CF3392D</action>
      <action>maincpu.md@FFDF64=E8005013</action>
      <action>maincpu.md@FFDF68=FD9D5DF3</action>
      <action>maincpu.mw@FFDF6C=CA00</action>
      <action>maincpu.md@FFDF12=DF60F3E8</action>
      <action>maincpu.mw@FFDF16=00FF</action>
    </script>
    <script state="off">
      <action>maincpu.md@FFDF12=CDCDCDCD</action>
      <action>maincpu.mw@FFDF16=CDCD</action>
    </script>
  </cheat>
```

## Runtime Data Readout

![](img/vf_player_state01.png)
![](img/vf_player_state02.png)

This is a live dump of each fighter's internal data, with one labeled column per player. It shows world position, the position of the fighter's center of mass (`hara`, belly) and their position on the ground, facing angles, speeds, the current motion number and how far into it they are, the remaining recovery frames, the angle to the opponent, and more. All values update every frame.

It's more than just a readout, though. It also lets each player move their own fighter around with their controller. Holding Guard enables the controls: Guard + Punch + Up or Down rotates the fighter, while Guard + Kick + a direction slides them across the stage. Each controller only affects its own fighter, so P1's controls do nothing to P2 and the reverse.


### Technical

The tool's main routine is at `0xFCF954`. It runs the same block of code twice, once for each fighter. Each pass draws that fighter's data column with `0xFCFA81`, draws the move name line (see the next section), and then runs the controls handler at `0xFCFD8B`:

```
fcf954  R19 = [fighter base]              ; player 1
  ...   data column at tilemap 0x700706, move name at 0x701706
fcf9e1  rot.w #0xf0,R5                    ; R5 = input bits 16-23, the P1 controls
fcf9e5  bsr   0xfcfd8b{dbg__manipulate_fighter}

fcf9e8  R19 = [fighter base] + 0x1800     ; player 2
  ...   data column at tilemap 0x700750, move name at 0x701750
fcfa79  rot.w #0xe8,R5                    ; R5 = input bits 24-31, the P2 controls
fcfa7d  bsr   0xfcfd8b{dbg__manipulate_fighter}
```

The only difference between the two passes is the rotate count, which selects which player's inputs are passed to the controls handler.

The data dump uses a neat trick. Each row is a load, a call to a print routine, and then the label stored inline immediately after the call:

```
mov.w <field>[R19],R0        ; the value
jsr   <printer>              ; print it
"label",0                    ; label stored right after the call
```

The print routine uses its own return address to find the label, draws it, then returns to the address *after* the string:

```
00fd00c1: mov.w 0x4[SP],R0     ; the return address points at the label
00fd00c8: bsr   0x00fd00e9     ; draw it
00fd00cd: add.w #0x80,R1       ; next row
00fd00d4: add.w #0x4,SP        ; drop the return address
00fd00d7: jmp   [R0]           ; resume past the label
```

There are three print routines for different kinds of values: a plain value (`0xFD0044`), a speed value scaled through the geometry coprocessor (`0xFD0078`), and a raw value (`0xFD00AB`). A fourth one for floating point values (`0xFD0026`) is never used. All of them begin by testing debug flag bit 0x1A and draw nothing if it is clear. The controls are handled separately, though: with bit 0x1A clear, the main routine skips the drawing and goes straight to the controls handler, so the controls work even without the display.

The labels in the dump also give us the layout of the fighter data structure, which was a big help when working through the rest of the game code.

`0xFCF954` has no callers. The data dump routine is called from just two places, both inside `0xFCF954`, so the whole tool is cut off from the rest of the program at a single point. And as noted above, bit 0x1A is never set anywhere. Like the State Monitor, it was presumably called every frame during gameplay.

### Cheat

Requires the master switch. The cheat sets debug flag bit 0x1A and calls `0xFCF954` every frame.

```xml
  <cheat desc="Debug: developer tool (both fighters, interactive)">
    <comment>Hold Guard, then Guard+Punch+Up/Down to rotate your fighter, or Guard+Kick plus a direction to slide them. P1 pad drives P1, P2 drives P2. Needs the Debug MASTER SWITCH on.</comment>
    <script state="on">
      <action>maincpu.md@FFDFE0=1AF48097</action>
      <action>maincpu.md@FFDFE4=F3000000</action>
      <action>maincpu.md@FFDFE8=005012A4</action>
      <action>maincpu.md@FFDFEC=F954F3E8</action>
      <action>maincpu.mb@FFDFF0=FC</action>
      <action>maincpu.mb@FFDFF1=00</action>
      <action>maincpu.mb@FFDFF2=CA</action>
      <action>maincpu.md@FFDF1E=DFE0F3E8</action>
      <action>maincpu.mb@FFDF22=FF</action>
      <action>maincpu.mb@FFDF23=00</action>
    </script>
    <script state="off">
      <action>maincpu.md@FFDF1E=CDCDCDCD</action>
      <action>maincpu.mb@FFDF22=CD</action>
      <action>maincpu.mb@FFDF23=CD</action>
    </script>
  </cheat>
```

## Move Name Display

As part of each fighter's readout, the tool draws one more line further down the screen, which was meant to show the name of the move the fighter is currently performing. With the readout running, that line is always blank. It's the one debug feature in the game that can't be restored, because the data it needs is not in the game.

### Technical

The line is drawn from within `0xFCF954`, in each fighter's pass:

```
00fcf9bc: mov.w   0x200000{dead__ptr__anim_block__null}, R0
00fcf9c3: movz.hw -0x38[R19], R1                 ; current motion number
00fcf9c7: jsr     0x00ff4370{dead__dbg__motion_name_lookup_stub}
00fcf9cd: movea.w 0x701706, R1                   ; tilemap destination
00fcf9d4: jsr     0x00ff3505{gfx__draw_string}
```

It starts with the base address of the data ROM in `R0` and the motion number in `R1`, then calls a lookup routine that should turn those into a pointer to the move's name. The result is then drawn as a string.

The lookup routine at `0xFF4370` is a single `rsr` (return) instruction and nothing else. It isn't the tail end of a neighboring function either: `0xFF436F` is the return that ends the previous routine, so `0xFF4370` is a second return that exists only to be called. The body of the function was removed and the call to it was left in place.

Since nothing changes `R0`, it is still `0x200000` when the string is drawn. That address holds a pointer to a block of 50 zero bytes, so the game draws an empty string. (The data ROM's actual motion data table starts one dword later, at `0x200004`.) Elsewhere in the code there is a default string of `null` padded to thirty characters, so the developers were expecting a name table to exist in the data ROM.

It wasn't left behind, though. We searched both the program ROM and the full 1 MB data ROM for anything resembling a list of move names, and found nothing. The names only existed in a development build, and they were removed along with the lookup code.

### Cheat

There is nothing to restore. The line is drawn by the Runtime Data Readout cheat above, and will always be empty.

## Pause / Frame Advance

<!-- DRAFT NOTE: not in the original outline, but the article already had this heading. Remove if not wanted. -->

The game has a freeze frame debugger. Holding P2 Guard and pressing P2 Start pauses gameplay. While paused, P1 Start advances by one frame, and P2 Start resumes.

It also has a feature that makes it much more interesting: a breakpoint on throws. With one of the undocumented DIP switches set, the debugger pauses the game automatically on the next throw, no button press needed.

### Technical

The pause controller is at `0xFCFEEE` and is controlled entirely by bits 0x1B to 0x1F of the debug flags. Bit 0x1F is the master enable, which is never set, and nothing calls the controller. Bit 0x1D is the one that actually stops the game: on a step, the controller clears it for exactly one frame. Bit 0x1B makes the input code compare button presses against the last game tick rather than the last video frame, so a button held through several paused frames doesn't register as several presses. That's the sort of detail you only add after using the tool for real.

What's missing is the other half of this system: the code that skips the game logic while bit 0x1D is set. The bit is still read elsewhere, but nothing stops the game from advancing on it anymore. So the cheat restores that check.

There's more evidence that this was a working tool at some point. In the round flow code there are two copies of this check, at `0xFE2763` and `0xFE2A47`:

```
00FE2763: test1 #0x1f, 0x005012a4{dbg__flags} ; enabled?
00FE276F: be    0x00FE278E                    ;   no  -> normal Start handling
00FE2771: test1 #0x1e, 0x005012a4{dbg__flags} ; paused?
00FE277D: be    0x00FE278E                    ;   no  -> normal Start handling
00FE277F: test1 #0x1d, 0x005012a4{dbg__flags} ; mid-step?
00FE278B: be    0x00FE283B                    ;   yes -> skip the Start check entirely
00FE278E: mov.w 0x0040bf88, R0                ; 1P Start / 2P Start
```

These are screens that move on when someone presses Start. But while the game is paused, the Start buttons are also the debugger's controls, so without this check, stepping a frame would also skip the screen. Somebody ran into that while using the debugger and fixed it, and the fix shipped in a game where the debugger can't be enabled.

Now, about that breakpoint. Bit 0x00 of the debug flags is set in exactly one place, at the end of the throw handling code, and only when DIP switch DSW3:2 is on:

```
00FEAE0B: test1 #0x11, 0x0040bfa0{dsw1__mirror}   ; DSW3:2
00FEAE17: be    0x00FEAE21                        ;   off -> do nothing
00FEAE19: set1  #0x0,  0x005012a4{dbg__flags}     ;   on  -> raise bit 0 on this throw
```

At first it looks like nothing ever reads that bit, as there is no `test1 #0x0` anywhere. But on the V60, `clr1` is "bit test and clear": it sets the CPU flags to the bit's value *before* clearing it. The pause controller does this every frame:

```
00FCFFA4: clr1 #0x0, 0x005012a4{dbg__flags}   ; clear bit 0, keeping its old value
00FCFFAC: bne  0x00FCFFC7                     ; it was set -> straight to PAUSE
00FCFFAF: test1 #0x1a, 0x0040bf80             ; otherwise, require P2 Guard...
00FCFFBD: test1 #0x5,  0x0040bf88             ; ...and P2 Start
00FCFFC7: set1 #0x1e, 0x005012a4{dbg__flags}  ; PAUSE
```

So with DSW3:2 on and the debugger enabled, the game freezes on its own on the next throw. Of all the code that runs during a match, the throw is the only place that raises a debug flag. Out of everything in the game, throws were what the developers wanted to stop on.

DSW3:2 has no effect without the debugger, so this breakpoint does nothing on a real cabinet.

### Cheat

Requires the master switch. The cheat sets the master enable bit and calls the controller every frame. It also adds the missing pause check to the fighters' movement/animation task and their control task, so the fighters and their inputs stop while everything else continues to draw. Note that the round timer keeps running, so a long enough pause can still result in a time over.

To try the breakpoint, set DSW3:2 to on in MAME's DIP switch menu (MAME lists all of the Model 1 I/O board switches as unused) and throw someone.

```xml
  <cheat desc="Debug: pause and frame-step">
    <comment>Hold P2 Guard + P2 Start to freeze, P1 Start to advance one frame, P2 Start to resume. The round clock keeps running, so a long pause can still TIME OVER. With DSW3:2 on it also freezes by itself on the next throw. Needs the Debug MASTER SWITCH on.</comment>
    <script state="on">
      <action>maincpu.md@FFE020=1FF48097</action>
      <action>maincpu.md@FFE024=F3000000</action>
      <action>maincpu.md@FFE028=005012A4</action>
      <action>maincpu.md@FFE02C=FEEEF3E8</action>
      <action>maincpu.mb@FFE030=FC</action>
      <action>maincpu.mb@FFE031=00</action>
      <action>maincpu.mb@FFE032=CA</action>
      <action>maincpu.md@FFDF24=E020F3E8</action>
      <action>maincpu.mb@FFDF28=FF</action>
      <action>maincpu.mb@FFDF29=00</action>
      <action>maincpu.md@FFE100=1DF48087</action>
      <action>maincpu.md@FFE104=F3000000</action>
      <action>maincpu.md@FFE108=005012A4</action>
      <action>maincpu.md@FFE10C=0DCA0364</action>
      <action>maincpu.md@FFE110=B7841936</action>
      <action>maincpu.md@FFE114=F3D6E036</action>
      <action>maincpu.md@FFE118=00FEAC96</action>
      <action>maincpu.md@FEAC8F=E100F3D6</action>
      <action>maincpu.mb@FEAC93=FF</action>
      <action>maincpu.mb@FEAC94=00</action>
      <action>maincpu.mb@FEAC95=CD</action>
      <action>maincpu.md@FFE140=1DF48087</action>
      <action>maincpu.md@FFE144=F3000000</action>
      <action>maincpu.md@FFE148=005012A4</action>
      <action>maincpu.md@FFE14C=0DCA0364</action>
      <action>maincpu.md@FFE150=95841933</action>
      <action>maincpu.md@FFE154=1800F433</action>
      <action>maincpu.md@FFE158=F3D60000</action>
      <action>maincpu.md@FFE15C=00FE8754</action>
      <action>maincpu.md@FE8749=E140F3D6</action>
      <action>maincpu.md@FE874D=CDCD00FF</action>
      <action>maincpu.mb@FE8751=CD</action>
      <action>maincpu.mb@FE8752=CD</action>
      <action>maincpu.mb@FE8753=CD</action>
    </script>
    <script state="off">
      <action>maincpu.md@FFDF24=CDCDCDCD</action>
      <action>maincpu.mb@FFDF28=CD</action>
      <action>maincpu.mb@FFDF29=CD</action>
      <action>maincpu.md@FEAC8F=8419360D</action>
      <action>maincpu.mb@FEAC93=B7</action>
      <action>maincpu.mb@FEAC94=36</action>
      <action>maincpu.mb@FEAC95=E0</action>
      <action>maincpu.md@FE8749=8419330D</action>
      <action>maincpu.md@FE874D=00F43395</action>
      <action>maincpu.mb@FE8751=18</action>
      <action>maincpu.mb@FE8752=00</action>
      <action>maincpu.mb@FE8753=00</action>
    </script>
  </cheat>
```



# Barely Used "Input matcher" Subsystem

`dead__dbg__draw_cmd_matcher_record` (`0xFFDCC2`) has **no reference of any kind**, and putting it
back exposes a whole subsystem the shipped game barely uses.

### The instrument

It takes `R11` = one matcher record and `R1` = a text-RAM cursor, and prints record bytes 1, 0, 2
and 3 through `gfx__draw_number`:

```
00ffdcc2: movz.bw 1[R11], R0        ; frames left before the command lapses
00ffdcc6: jsr     0x00ff3533{gfx__draw_number}
00ffdccc: add.w   #0xC, R1          ; next column, six cells over
00ffdccf: movz.bh 0[R11], R0        ; current step opcode
00ffdcd3: jsr     0x00ff3533{gfx__draw_number}
00ffdcd9: add.w   #0xC, R1
00ffdcdc: movz.bh 2[R11], R0        ; step index into the command's stream
00ffdce0: jsr     0x00ff3533{gfx__draw_number}
00ffdce6: add.w   #0xC, R1
00ffdce9: movz.bh 3[R11], R0        ; matched flag
00ffdced: jsr     0x00ff3533{gfx__draw_number}
00ffdcf3: add.w   #0xC, R1
00ffdcf6: add.w   #0x50, R1         ; and on to the next text row
00ffdcfd: rsr
```

`gfx__draw_number` writes a sign cell and five digits — six cells, twelve bytes — so four numbers
plus that trailing `0x50` comes to exactly `0x80`, **one full 64-cell text row.** The routine is
built to be called once per record from a loop and to leave the cursor on the next line. The loop
is the only thing missing, which is why restoring it takes nine instructions.

### The matcher it watches

`input__command_matcher__tick` (`0xFFDB43`) runs every frame from `boot__main`, for both players.
It tracks **five** commands per player in a 4-byte record each (`0x508100` for P1, `0x508200` for
P2), against a notation language of **51 opcodes** — button presses, the four cardinals, all eight
diagonals, eight *release* transitions, three button chords, and twenty-five direction+button
combinations. The language and the record layout are in `FORMATS.md` §6a.

The five commands the shipped ROM defines:

| # | input, step by step | window per step | flag at | read by |
|---|---|---|---|---|
| 0 | Right → Down-Right → *release Right* → Punch | 50 frames | `+0x03` | **nothing** |
| 1 | Punch+Guard → Kick+Guard → Punch+Kick+Guard | 50 frames | `+0x07` | **nothing** |
| 2 | Up-Left+Punch → Up+Punch → Up-Right+Punch → Right+Punch | 50 frames | `+0x0B` | **nothing** |
| 3 | Down-Left → Down → Down-Right | **3 frames** | `+0x0F` | `fighter__command_interpreter` |
| 4 | Down-Right → Down → Down-Left | **3 frames** | `+0x13` | `fighter__command_interpreter` |

Commands 3 and 4 are a mirrored pair of very tight quarter-rolls along the bottom of the gate, and
they are the only two with a consumer. `fighter__command_interpreter` picks move-table entry `0x17`
or `0x18` from them depending on which way the fighter faces.

**Commands 0, 1 and 2 are matched every frame, for both players, and their results are read by
nothing.** Two of the three are the shape of a fighting-game special-move input — a quarter-circle
finished with Punch, and a sweep across the top of the gate holding Punch. The third is a pure
three-chord button sequence with a generous 50-frame window between chords, which is the shape of a
developer unlock rather than a move.

⚠️ **The consumer takes its record offset indirectly out of ROM,** so an address sweep does not find
it:

```
00fe8d8f: test.b  [0x00ffded7](R0)      ; R0 = 0x508100 or 0x508200; the +0x0F comes from ROM
00fe8dd4: test.b  [0x00ffdee2](R0)      ; likewise +0x13
```

Those two bytes are the ones that sit immediately after each command stream's `0xFF` terminator,
and each equals `4n+3` — the offset of command *n*'s matched flag. **There are exactly two
instances of that addressing idiom in the whole 512 kB image**, and both resolve to commands 3 and
4. Together with zero cross-references to the three orphan flags and no 32-bit literal naming them,
that is what makes the negative solid.

### Measured

With the readout restored, tapping Punch+Guard, then Kick+Guard, then all three walks command 1 to
its match — on the shipped ROM, with nothing else patched:

```
opcode column   5  23  41  13  11      <- first step of each of the five streams
idle            timer 0   step 0   matched 0     (all five)
after P+G       cmd 1: timer 46  opcode 24  step 1
after K+G       cmd 1: timer 46  opcode 25  step 2
after P+K+G     cmd 1: opcode 23  step 0  MATCHED 1
```

`media/cmd_matcher/matcher_readout_sheet.png` is the four states, cropped to the readout.

Cheat: **`Debug: input command matcher readout`** (needs the Debug MASTER SWITCH).


# Competition Modes

Perhaps the biggest finds are the remains of the competition modes, including a tournament mode, a league mode, and a *barcode battle* mode.

These were meant for special events and were only available via the Game Assignment screen in the operator menu. They allowed a maximum of eight players to face off against each other and to eventually determine a singular champion for the event. We lump all three together with the term "competition modes" to differentiate them from standard one- or two-player gameplay.

Gameplay itself in these competetion modes would be identical to standard versus mode. The big difference is the automatic orchestration of those matches. Instead of a "referee" at a whiteboard manually updating a bracket or scoreboard, the game would take care of tracking wins and losses, signaling who was up next, and drawing the standings diagram.

We briefly mentioned these modes earlier, in the [cut config options section](#removed-configuration-options). The available options were:

```
NORMAL
TOURNAMENT
LEAGUE
TOURNAMENT BARCODE
```

Internally, the values for choices are 0, 1, 2, and 3, and the chosen option was stored in `0x40FF34` in NVRAM, back when it was a working entry in the config menu.

Let's dive in and take a look at what was planned, how each mode played, and what remains in the final version of the game. A bit of a warning: this section is somewhat messy. All three competition modes, by their nature, share some components, so it's difficult to introduce one thing at a time, individually. We'll go over each mode and the graphics that remain, then we'll jump back and discuss what sort of functionality still exists for all three.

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

The heads themselves are a bit interesting. At first I thought they were the "single piece" heads, but that doesn't seem to be the case. Note that Pai seems to have her hat but does not have her braids, just as she appears in the standard character select.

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

The first things that jump out are the old name "Virtua Fighters" (plural) and that Akira is missing from the icon set, with Majido in his place. Also notable is how simplistic the design is: flat colors and basic fonts (hello again, Helvetica!). That is due to the unfinished state of the game at the time, of course, and less a statement about the designers.

The screens above are not recreations. Not only are these graphics still present, the character select code still works as well!

It's a little quirky, however. The icon, name plate, and rendered 3D head do not align at all. That is somewhat correctable by changing the roster ID to the one that matches the icon order. The nameplates, though changed with the roster list, still do not match however.

The Japanese on the countdown panel reads "Tournament", "Game Entries Now Being Accepted", and "x Seconds Remaining". Pressing start changes the entry countdown panel to player select. After selecting a character, the panel will revert to the countdown, waiting for additional players to join in the tournament. For each player that joins, the panel changes to a new color.

An interesting feature of this version of player selection is that you cannot choose a previously chosen character - there are no mirror matches here. The cursor will jump over previously selected characters and over the character the opponent currently has highlighted.

Despite the text reading "Tournament," this was also used for the League mode. The code in the `SelDs` task at `0xFCE3AE` specifically checks the competion type either 1 or 2 (Tournament or League) and routes to this screen if true. Which makes sense: the player entry and setup is the same process. Had the feature made it to shipment, it presumably would have been fleshed out a little more.

Barcode Tournament does land on this character select screen as well, but this is very likely not the original intention. We'll discuss that more in its own section below.


## Barcde Tournament

One of the most unique features planned for Virtua Fighter was the inclusion of a *Barcode Battler*-style versus mode.

*Barcode Battler* was a toy first released in 1991 that used barcodes to generate players, enemies and powerups. Players could then battle each other or the CPU. It was a game of numbers, with the scren itself nothing more than a simple LCD panel displaying digits, essentially a glorified calculator.

 the cards with the barcodes had colorful illustrations with a fantasy RPG theme.

But it also a game of imagination. The most interesting feature was compatibility any standard, consumer product barcode. A candy wrapper or a soda bottle could be a powerful warrior or weapon. The search to find the very best barcodes enthralled kids around Japan, and the toy was a tremendous success.

So successful that an improved version - Barcode Battler 2 - was released in 1992, now with an output port to connect to other devices. Nintendo released adapters for the Famicom and Super Famicom along with several games that interfaced with the Barcode Battler, essentially turning it into a simple barcode scanner while the action happened on screen.

With Barcode Battle Mania in full swing as development of Virtua Fighter began, it's not totally surprising that they decided to integrate that mechanic into the game.

*The Beginning* has a fair bit of commentary and background information on this mode:

>ただし、操作の難しさが開発スタッフからも少なからず指摘されていたのである。そこで、子供たちにも遊んでもらえる方法をと考えられたのが、この「バーコードバトル」だったのだ。
>
>...
>
>でも、流行の要素をサッとゲームに取り入れちゃうあたり、AM2研らしいという気はしますよね。
>
>However, the development team had pointed out on more than a few occasions that the game was difficult to play. As a result, the "Barcode Battle" concept is what they they came up with in an effort to create a game that even children could enjoy.
>
>...
>
>Still, whipping a hot new trend straight into the game does feel very AM2, doesn't it?

![](img/vf_barcode_battle_stats.png)

## Technical

```
00fceace: cmp.b  #0x3, 0x0040ff34   ; mode 3 (BARCODE)?
00fcead6: be     0x00fceae2         ;   -> the shipped select screen
00fcead9: test.b 0x0040ff34         ; mode 0 (NORMAL)?
00fceadf: bne    0x00fceff4         ;   modes 1 and 2 -> A DIFFERENT SELECT
```



## Remnant Code

There are some bits of competition mode code that still exists orphaned in the final version, as well as references and checks against now unused variables on live code paths.

Unfortunately, there is not enough code to run any of the competition modes as they were intended. The largest chunk of still-functioning program code is the character select for Tournmanet/League modes that we discussed earlier.

### Entrant Table

Once a character is chosen from the competition mode character select, 

There are still some quirks, of course. First there doesn't seem to be a background.

0xFCE3AE - task__SelDs - live in the code, but checks the competition type setting in NVRAM - does nothing in mode 3, calls fce360 competition_select__display_entry for modes 1 & 2; mode 0 (normal) shows the standard char select screen

there are a couple inert checks on barcode mode - see 0fce3d6 and 0fe0fd6

Q: how is uk__game__select_variant 501298 differnet from cfg__competition_mode 40ff34?

0xFCE9C2 competition_select__draw_cell
0xFCF0E0 competition_select__draw_countdown
0xFCF1DD competition_select__draw_panels

" the wrong graphics package gets loaded by program_state__06__select_setup hardcoding package 3 instead of 4, while the panel-drawing functions correctly reference package 4, and only competition_select__draw_countdown has a genuinely bad pointer (using package 1's digit sheet). "

# Toy Mode

There is an intriguing section of the AM2 round-table interview in Gamest #117.

> E: 話は変わりますが**トイモード**というのがあるんですよ。オモチャの世界というか、積み木で手足ができていたり、ハートの形でキャラを作ったりしてたんですよ。夏ごろに、どっちがいいかなんて時期もあったんですが。
> Gamest: 結局は日の目を見ることがなかったんですね。これからもないんですか？
> K: ないでしょうね。そのトイモードの対極にあるのが、デュラルのような**リアルなキャラ**なんです。どっちの方針で行くか迷ったんですけど。
> I: ボーナスステージでアキラとハートが闘ったりしてね。四角い積み木の奴なら胴体にSEGAとか入ってたりして。
> Gamest: 2を作るとして、トイモードの遊び心を反映させたいというのはありますか。
> T: それはないですね。やるなら徹底的にトイモード。今の中に入れるみたいなことはしたくないです。
>
>...
>
>E: Changing the subject, there's a thing called **Toy Mode**. A toy world, sort of: limbs made out of building blocks, or characters built out of heart shapes. Around summer there was a period when we were asking which way would be better.
> Gamest: So in the end it never saw the light of day. And it won't in future either?
> K: I don't suppose so. The polar opposite of that Toy Mode is a **realistic character** like Dural. We were torn over which direction to go in.
> I: In the bonus stage, Akira would fight a Heart, and so on. And the square building-block one would have SEGA or something written on its torso.
> Gamest: Supposing you make [Virtua Fighter] 2, is there any wish to reflect Toy Mode's playfulness in it?
> T: No. If we did it, it would be Toy Mode all the way. I wouldn't want to slip it into what we have now.

(Annoyingly, the staff use single letter psuedonyms paired with roles instead of their actual names. E-san is *probably* ISHII Seiichi as the role description most matches what we know he worked on. He likely chose E so as not to be confused with I-san, who is IKEBUCHI Toru, the main programmer. T-san may be TSUKAMOTO Manabu, and as for K-san, well, there are three programmers with a K surname (Kimura, Kobayashi, Kaku), so it's unclear which of the three was present in the interview.)

After reading this, my first thought was that mysterious set of removed options from the config menu:

```
REAL1
REAL2
TOY1
TOY2
SELECT1
SELECT2
```

"Toy" is such a distinct term that it's hard to imagine these options could be associated with anything *but* this nebulous Toy Mode. Moreover, K-san specificlaly used the word "real" to describe the opposite of Toy Mode. Perhaps this was the switch: set player 1 or 2 as Real(istic), as a Toy, or let the player Select.

While it was a fascinating concept, I assumed it was something that never saw the light of day, a passing idea that the devs toyed with (heh) but never implemented. But then, while watching the video clips from *The Beginning* for the 30th time, something new caught my eye.

https://www.youtube.com/watch?v=wM1pyELRpjI

This video clip is labeled `FUKUOKA.MOV` on the disc. It is a brief clip of the video Sega had playing for their "How a 3-D Real-Time CG Game Gets Made" exhibition at the Manga Media World '95 exhibition in Fukuoka on August 12th, 1995. It features brief animations of various characters fighting. It's definitely recorded from a near-finished version as the final roster of characters are present, though Akira has his white gi and Jacky his black outfit.

The characters cross fade into each other and and posed skeletons are shown, perhaps highlighting that animations can be applied to any character model with the same armature. But watch the fade at 0:30 and again at 0:44...

![](img/vf_toy_shot1.jpg)

![](img/vf_toy_shot2.jpg)

The video resolution is microscopic and the characters only appear for a few seconds, but that's *definitely* the toy characters. We can clearly see the character "built out of heart shapes" that Ishii described.

There are no sign of these models in the data, but because the characters are so simple, we can reconstruct them with a fair degree of accuracy:

<video width="90%" controls  >
  <source src="video/vf_toy_block_reconstruction.mp4" type="video/mp4">
</video>

<video width="90%" controls  >
  <source src="video/vf_toy_heart_reconstruction.mp4" type="video/mp4">
</video>

They're not perfect, but I think this gives a pretty fair idea of what they looked like.



# Bugs

## Dural's broken brainbuster



# The Hidden Utilization Ramp

![](img/vf_utilization_ramp.png)

Like nearly every arcade game, Virtua Fighter has a DIFFICULTY setting in its operator menu, with four levels from EASY to HARDEST. The manual describes it the usual way: the operator picks a level and the game plays at that level.

That isn't quite what happens. The operator's choice is a *ceiling*. The level the game actually uses is worked out by the cabinet itself, from how much of the last 38 minutes it spent with someone playing it. That number is kept in battery-backed RAM, so it survives the machine being switched off. An idle cabinet plays at its easiest level no matter what the operator chose. A busy one climbs toward the chosen level, and as it climbs, the fighters get less health and the ring gets smaller.

## How It Works

Once per frame, the bookkeeping routine at 0xFE43A7 checks whether a game is in progress. If it is, it adds one to a play counter. Every 131,072 frames it converts that counter into a "rank" from 0 to 7 and resets it to zero. The Model 1 refreshes at 57.52Hz, not 60Hz, so that works out to every 37.98 minutes.

    rank = min(play_frames >> 14, 7)

Each rank step is 16,384 frames of play, about 4.75 minutes, and eight steps exactly fill the window. So the rank is really an occupancy reading: rank 4 means the cabinet was in use half the time, and rank 7 means 87.5% or more.

The rank and the operator's DIFFICULTY then index a small 4×8 table at 0xFDFF40, and that table gives the difficulty the game actually uses:

| DIFFICULTY | rank 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| EASY | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| NORMAL | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| HARD | 0 | 0 | 1 | 1 | 2 | 2 | 2 | 2 |
| HARDEST | 0 | 1 | 2 | 2 | 3 | 3 | 3 | 3 |

The first column is zero in every row: a cabinet that saw no play in the last window always drops to the easiest level. The EASY row is zero all the way across, so an operator who sets EASY has effectively switched the system off.

![](img/vf_utilization_ramp_timing.svg)

## How busy is "busy"?

Measured in MAME with a player feeding in credits nonstop, a credit where the player never touches the controls and loses the first match lasts about 83 seconds. A player who mashes buttons lasts about two minutes. The GAME OVER and attract sequence before the next credit can start takes a fixed 22 seconds.

Health and stage width both reach their minimums at rank 4, in every DIFFICULTY row. Rank 4 takes about **fourteen short credits within one 38-minute window**, which a line of people at a popular cabinet would manage easily. Rank 7 can't be reached on short credits at all, because the fixed gap between credits keeps occupancy under 87.5%. It needs players who win and keep playing.

Ranks 0–7 need 0, 4.75, 9.5, 14.25, 19, 23.75, 28.5 and 33.25 minutes of play in one window.
A credit lasts 1.4–2.1 min for a losing player and is followed by 22 s of GAME OVER and attract, so rank 7 is only reachable by players who win.


## What it changes

At the start of every round, the game calls `difficulty__apply` (0xFCCA02) with this computed value instead of the operator's setting. That routine sets exactly two things: maximum health and the size of the ring.

| Effective difficulty | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Max health | 220 | 200 | 180 | 160 |
| Stage width | 1500 | 1400 | 1300 | 1200 |

We know what Sega called these two values because the operator menu tells us. Highlighting DIFFICULTY in GAME ASSIGNMENTS shows a preview of `ENERGY` and `STAGE WIDTH` for the selected level. The stage width is more than a number on that screen: the stage model is scaled by it, and it is the boundary for ring outs. In testing, shrinking it mid-round caused an immediate ring out with no damage dealt.

Two things about this are notable.

First, **both fighters get the same health**. The CPU never gains an advantage over the player. Rounds simply end sooner: at full utilization there is 27% less health to chip away, and the ring edge is four fifths as far away, which is 36% less floor. The number of rounds and the round timer don't change. A mechanic meant to make the game harder would treat the two sides differently. This one makes every credit shorter, which is exactly what you would want with a line of players waiting.

Second, **the operator's setting still controls one thing outright: the CPU opponent's behavior.** The AI parameter rows (`tbl__cpu_ai_parameter_rows`, 0xFDFD00) are chosen by the raw operator setting, never the computed one. But the four difficulty columns only differ for the first three opponents. From round 4 onward they are (nearly) byte-for-byte identical. So the setting the manual calls *the* difficulty control tunes the CPU for three fights and acts as a ceiling for everything else.



## You can see it

![](img/rank_time_plate_bands.png)

The rank does have one visible effect. `rank__set_hud_palette` (0xFF991D) changes the color of the plate behind the round TIME at the top of the screen in four bands: blue at ranks 0–1, green at 2–3, yellow at 4–5, red at 6–7. Set DIFFICULTY to EASY, so the health and the ring never change, and the four bands differ in exactly 76 pixels, all inside that plate.

The color follows the raw rank, not the computed difficulty, so it shows how busy the machine is, not how hard the game is. An EASY cabinet with a line of players shows red while playing exactly the same game as an idle one. It looks a lot like a developer's diagnostic indicator that was never removed.

In practice you would rarely see blue anyway. It sits against a nearly identical blue background on that stage and practically disappears.

## Side effects

- **It survives power cycles.** The rank lives in battery-backed RAM and is only cleared by the operator's bookkeeping-clear option. Otherwise it drops only after a full 38-minute window with no play.
- **Changing DIFFICULTY does nothing right away.** The computed value is only rewritten at the next recompute, which can be up to 38 minutes later.
- **Two identical cabinets can play differently.** Same ROM and same settings, but different recent traffic means different starting health and ring size.
- **CABINET TYPE affects health too.** Setting it to ASTRO CITY2 takes another 10% off maximum health (220 becomes 198). The menu preview shows this, but nothing about a cabinet setting would make an operator expect it to change the game.
- **The Dural bonus round triples the ring.** In round 9 the stage width is multiplied by 3.0 after the difficulty is applied, which is why Dural's arena is so hard to be thrown out of.


## A fresh board starts at red
(PUT THIS AS A SIDE EFFECT ABOVE)
Nothing initializes the rank at power-on. It is only ever written by the 38-minute recompute. On a board with blank backup RAM (every byte reads 0xFF), the frame counter wraps to zero on the very next frame, so the recompute fires almost immediately. It reads a play counter of 0xFFFFFFFF, which gives rank 7. The operator settings haven't been loaded yet at that point, so the table lookup uses the EASY row, and the computed difficulty comes out as 0.

The result latches for the next 38 minutes: a red TIME plate signaling maximum utilization, on a game playing at its easiest with the most health it can give. The two readings are at opposite ends of their ranges, and both are wrong. A freshly installed or battery-replaced cabinet would show red from its very first credit.

## Sega told operators to do this by hand

Page 1 of the operator bookkeeping screen shows `PLAYTIME RATIO`, the fraction of powered-on time the cabinet spent being played. Sega's Model 1 manual defines it as "the ratio of play time as against the total POWER-ON time." On the settings page it then tells the operator: "Refer to these as a standard when setting the DIFFICULTY, etc."

So the documented procedure was to read the utilization figure and adjust DIFFICULTY by hand. Meanwhile the ROM was already doing it automatically, and treating whatever the operator chose as an upper limit. The two counters even sit in adjacent instructions:

00fe43fa: test.b  0x0040bf01{game__in_progress}   ; only while a game is running
00fe4402: inc.w   0x0040f900{rank__play_frames}   ; the hidden ramp
00fe4408: inc.w   0x0040bf10                      ; the operator's play timer



One counter feeds a number printed for a person to act on. The other feeds the system that had already acted.







Mechanism:Counts frames while a game is in progress.

Every 131,072 frames (~38 min), rank = min(play_frames>>14, 7).

Effective difficulty = table 0xFDFF40[cfg_difficulty×8 + rank].

Column 0 is 0 in every row, so an idle cabinet plays at its easiest; the operator's DIFFICULTY is only a ceiling.

F 9333–9388.

What it changes:Max HP runs 220→160, the same for both fighters.

STAGE WIDTH narrows 20%, which is 36% less floor.

Both saturate at rank 4, about 14 short credits per window.

CPU AI rows follow the raw operator byte.

F 9462–9740.

Visible: the palette behind TIME is blue/green/yellow/red by rank. Blue is nearly invisible against the backdrop. A blank-NVRAM board latches red. F 9784–9840; media/rank_time_plate_bands.png, stage_width_bands.png.

Sega's Model 1 manual tells operators to set DIFFICULTY by hand from the bookkeeping figure PLAYTIME RATIO. The ramp automates the same number, and the two counters increment in adjacent instructions. F 9842–9871.

Side effects:It persists across power cycles.

CABINET TYPE ASTRO CITY2 takes 10% off HP.

Round 9 (Dural) triples the ring width.

F 9742–9889.


# CPU Opponent Logic Is Kind Of A Mess

Before criticizing anything, let's be clear: writing the logic and code for gameplay AI is a complex task. A computer opponent is a big pile of "if this, then do that" decisions, weighing the difficulty setting, what the player is doing, the state of the round and a dozen other things, and it has to make those decisions each frame while trying not to look stupid. The point here isn't that the CPU opponent is bad; plenty of people played against it without complaint. The point is that once you take it apart, you can see the layers of a system that was built, rebuilt and patched under pressure, and a surprising number of pieces that never worked the way they were meant to.

There are two main parts to the CPU's AI: a set of play style attributes that describe how a CPU opponent tends to act, and a rule list that looks at the state of the fight on every tick and picks what to do. The rule list is checked in a fixed order, and the first rule that applies wins. The attributes come into play inside those rules, used as a measure against a dice roll to determine whether to act. Thus the same situation can play out very differently against a timid opponent and an aggressive one. And if no rule acts, the CPU falls back on a pre-written script.

At a high level, there is a hierarchy of rules that are checked thirty times a second, and the first rule that matches wins. We can generally break this list up into three groups: profiled response, general response, and initiative. The first group is reactions based on the behavior of the player; the second group reacts to the current state of the round in some way; the last group performs some action to keep the game moving.

## Play Style Attributes

Every CPU opponent carries a set of fourteen numbers that define how it plays: how quickly it throws out a jab, how cautious it is, how eager it is to throw, how hard it follows up, and so on. The rules we'll look at next decide what the CPU *could* do in a given situation; these attributes decide whether it actually does. Most rules work by rolling a die from 0 to 255 and going ahead only if the roll comes in at or under the matching attribute. A high number means the CPU does that thing often; zero means almost never.



The attributes are set in three steps:

1. **Which opponent you're facing.** Each fight on the ladder has its own set, and they generally rise as you go: the first opponent is timid, the last two are aggressive.
2. **The DIFFICULTY setting**, but only for the first three opponents. From the fourth fight on, all four difficulty levels load identical numbers. EASY and HARDEST play exactly the same from there.
3. **The health bar.** Every decision, the CPU compares its health with yours. From round 4, if it's behind, it scales its attributes up, to as much as three times normal when it's nearly out. In the first three rounds it works the other way, easing off when it's ahead.

That last step works by multiplying, which has a side effect: an attribute set to zero stays at zero no matter how desperate the CPU gets. And some important ones are zero:

- **Caution** controls ducking and blocking attacks the CPU sees coming, and it's zero for the first three opponents at every difficulty. Those opponents almost never duck or block an attack they've read.
- **Punishing your get-up** is zero until the eighth fight, and its **anti-air kick** until the sixth.
- **Reaction delay**, the one attribute meant to make the CPU slower, is zero everywhere. More on that later.



"Values at DIFFICULTY = NORMAL, from tbl__cpu_ai_parameter_rows (0xFDFD00). Fights 1–3 change with DIFFICULTY; 4–9 are identical at every setting. Most are chances out of 256. R22 = 0x400300 (CPU on P1 side) or 0x400500 (P2 side)."


## Profiled Response

>Gamest: 学習機能に関して教えていただけますか？
>
>I: コインを入れてスタートしてからゲームオーバーになるまでです。またコインを入れたら初期状態にもどります。
>
>...
>
>Gamest: Could you tell us about the learning function?
>
>I: From putting a coin in and starting, until game over. And if you put another coin in, it returns to its initial state

- *Gamest #117,* p.123

The quote above is from main programmer Ikebuchi, and it's the only mention from the developers I've found of the CPU "learning" from the player. The interviewer brought up 学習機能 *gakushū kinō* — "learning functionality" — as if it were already a known feature, but Ikebuchi's response is light on detail. There may be a reason he was so cagey.

There is, indeed, a subsystem that watches what lands on the CPU and keeps a small "profile" of the player, and the first rules in the list respond to it:

1. **Land five punches in a row** (without a kick or elbow in between) and the CPU crouches under your attacks for about a second while you're close. If you're standing still instead, it answers with a counter-move chosen by which round of the ladder you're on, and keeps answering for as long as you stay put. This only applies from round 4, or earlier if the CPU is behind on health.
2. **Throw often** (at least once every ten seconds of play) and from round 3 the CPU rushes in with canned attack strings whenever you're in range, about once every five seconds, and plays more aggressively in between.
3. **Land certain signature moves** — two of Wolf's and two of Akira's — and the CPU becomes steadily more likely to react to them.

That's it. That's the extent of Virtua Fighter's "learning functionality." It's... somewhat lackluster.

To make matters worse, the first rule is arguably unfinished and that second rule is broken.

The first rule actually has two counters for hits: one for hits from punches, which is used, and another that is wired up to count but doesn't match against any of the signals used to determine what body part caused the blow. Thus we don't know what kind of attack would be counted, though kicks are a safe guess. The counter always stays at zero, though the reaction code never reads that value anyway, so it looks like a planned but unimplemented rule.

For the second rule, a player who has *not thrown at all* will still trigger the increased aggression starting in round 3.

This is because the game stores play time divided by throws landed, in hundredths of a second per throw. That is, a small number means you, the human player, throw often. The rule treats anything at or below 1000 (10 seconds per throw) as such a player.

To avoid dividing by zero, the tally only calculates that average once you've landed at least one throw:

00ffbf86: test.b  0x50320A{cnt_throws_landed}     ; any throws yet?
00ffbf8c: be      0xffbfa8                        ;   no -> leave the average alone
00ffbf8e: mov.w   0x503210{play time}, 0x50320B   ;   yes -> average = play time / throws
00ffbfa1: div.w   R0, 0x50320B

Until then the average keeps its starting value, and that's zero, because the whole profile block is cleared when the cabinet returns to attract mode. The rule then reads that average without checking whether any throws have happened:

00fe6486: cmp.w   #1000, 0x50320B{cs_per_throw}   ; <= 1000 hundredths of a second per throw?
00fe6492: bgt     0xfe64b7                        ;   no  -> not a frequent thrower

If you want to see the throw rule behave as intended, this cheat holds the average far above both thresholds until your first throw actually lands:

```
  <cheat desc="Fix: a player who never throws is not a frequent thrower">
    <comment>Repairs a shipped bug. As shipped, a player who has not landed a throw counts as the most frequent thrower possible, so from round 3 the CPU rushes in with canned attacks and keeps an attack dial maxed until the first throw lands. See the article.</comment>
    <script state="run">
      <action condition="maincpu.pb@50320A==0x0">maincpu.pd@50320B=0x00FFFFFF</action>
    </script>
  </cheat>
```

There is evidence of a fourth pattern that was never finished. When the CPU gets up from the ground with you close by, it checks one more flag in the profile; if that flag were set, it would always roll away instead of choosing its get-up at random. However, nothing ever sets that flag in the player profile. Whether it was unfinished or removed is unclear.

## General Response & Initiative

Most of the decisions below aren't simple yes-or-no checks: they roll dice against a row of numbers, the CPU's "dials", that decide how bold it is. The operator's DIFFICULTY setting chooses those dials, but only for the first three opponents. From the fourth fight on, all four difficulty settings load identical numbers, and the only thing that moves the dials is the health bar: a CPU that's behind turns everything up, to as much as three times normal.

After the player profile rules, the list continues in this order:

1. **You jump at it**: it guards early in your jump and jabs you if you're late coming down.
2. **It's in the middle of a combo string**: it presses the next step. ⚠️ This keeps going even while the CPU is flying through the air after being hit, so strings started at the wrong moment throw their first steps away and resume mid-string on landing.
3. **You're far away**: it walks or runs in.

   *(At this point a per-character "jump damper" kicks in: from here on, Akira can never press Up, Sarah and Kage always can, and everyone else is blocked on every other frame.)*

4. **You use certain moves**: it ducks or blocks your heavy kicks, punishes your standing kicks from round 3, and has specific answers to a few of Kage's, Wolf's and Akira's moves.
5. **It's at mid range**: each character runs a small attack routine of its own. Lau and Pai go for sweeps, Jacky picks from ten attack strings, and Kage, Wolf and Jeffry go for a throw when they aren't winning.
6. **It's been knocked down**: it gets up, choosing how by distance. ⚠️ While it lies there, other rules keep pressing buttons, and whatever is held at the moment it rises decides the get-up, often not this rule's choice. Akira also can't use the quick get-up, because it needs Up.
7. **You're crouching**: it kicks low or steps back.
8. **You're lying on the ground**: it keeps its distance, steps in, or, from round 3 (round 2 if it's losing), jumps on you.
9. **You're getting up**: it backs off, jumps over or blocks your rising kick, then punishes.
10. **Your back is turned**: it walks in and hits you.
11. **Attack**: it rolls the dice and picks a throw, a dash-in attack string or a close poke. ⚠️ This is the "real" attack logic, and it barely ever runs: under half a percent of the CPU's inputs. The offense you actually face comes from the rules above.
12. **Idle poke**: after standing around long enough, a quick jab-jab or jab-jab-jab. Sarah is the exception, with thirteen strings to pick from.
13. **Reposition**: back off, hop in with a kick, hop back with a kick.
14. A few more reactions that only get a turn when the CPU has decided not to attack: guarding an incoming attack, poking you while you recover, closing in when you're idle, kicking you out of the air.
15. **Pause**: about one time in fifteen, it stands still for half a second to a second and a half, or takes a single step.
16. If nothing at all applied, **it plays part of a script**.  We'll talk more about this piece soon.

Whatever the list decides goes straight to the CPU's joystick. There's a proper reaction-time handicap built in for exactly this spot: a 64-entry buffer that can hold the CPU's input back by a set number of frames, wired to one of the dials the difficulty setting controls. Every one of those dials is set to zero, at every difficulty, for every opponent. The CPU reacts the instant you do something, even on EASY.

We won't go through every rule in detail, as that's outside the scope of what we're looking at. The individual rules are reasonable, sometimes surprisingly specific: the CPU watches for the moment your attack becomes active, times its anti-airs to your jump, and has separate plans for when you're lying down, getting up, or turning your back. It's how they're stitched together that's shaky.

## The Script

The most curious piece of the AI subsystem is the presence of gameplay scripts. These are nine plain text strings, one per ladder round, under names the developers gave them: `Level1`, `JUMP`, `Level5`, `NAGE`, `PUNCH`, `Level7`, `Level7d`, `Level8`, and `Level8` again for Dural, who reuses round 8's script byte for byte. They're written in fighting-game notation. Here's the start of the first one, for example:

    btn  _P___K__P_P__P_P__K_P_P__K__K__KPP__P_P_P___K__P_P__P_K_P___K___
    dir  _8_8___Q_81_B_8_684__8_F88_8___8____8_____88_____Q1___38888_____

`P`, `K` and `G` are punch, kick and guard. The directions use numpad notation (`8` is up, `2` is down, `6` is forward), and each column lasts about half a second.

A script isn't a routine the CPU runs. It's more like a tape that starts when the round starts and keeps rolling whether anyone is listening or not. When the rule list falls through, the CPU plays whatever column the tape has reached: maybe half a dash, maybe the middle of a punch string. That happens about a quarter of the time overall, about a third in round 1, and as little as one decision in ten against an aggressive player in the later rounds.

Even then, the script rarely gets to attack. Before a script column plays, its punch and kick buttons must win a dice roll against one of the dials. In round 1 at the default difficulty, that roll succeeds 13% of the time; the rest of the time the CPU only gets the script's movement. Put the odds together and the typed script throws a punch or kick on roughly one decision in a hundred, about once every three seconds.

![](img/vf_ai_script_gauntlet.png)

And what does get through is broken:

![](img/vf_ai_script_lanes.png)

- **Jump is wired to crouch, and crouch to punch.** The table that turns script directions into joystick bits has two entries one place off. Every `8` makes the CPU crouch and every down-direction throws a punch, so the scripts can never make it jump. In 9,236 frames of attract demos the scripts asked for Up 2,450 times and the fighter received Up zero times. The script the developers named `JUMP` never jumps.
- **Akira's and Dural's scripts are stripped.** In rounds 8 and 9 the punch and kick buttons are removed from the script outright, before the dice roll even happens. Nearly every column of those two scripts is a punch or a kick. Ironically, those two rounds have the most generous dice roll in the table, 82%, and it's never used.
- **Most of each script never plays.** A script has eight rows, one per round of a match. At the default best-of-three, rows 4 through 8 are never reached.

## Why have a script at all?

Look at how the scripts are built and they make more sense as the *original* opponent than as a fallback. Each row is about 35 seconds long, roughly one round with its intro. There's a row for each round of a match and a script for each opponent, with names that read as a difficulty curve from `Level1` to `Level8`. That is exactly what you'd write if a script played the entire fight on its own. The rule list, with its own difficulty table keyed to the same rounds, looks like it was built on top later.

Whoever built it didn't switch the script off. They wired it in as the last resort, added a dice roll to throttle its attacks, and hard-coded rounds 8 and 9 to strip them entirely, leaving its footwork. What nobody did was adapt the script to that new role. It still rolls along like a tape, gets sampled in fragments, can't jump, and in its last two rounds can't attack.

# Announcer Commentary

Apparently one of the features during development was the announcer calling out certain attacks when they land: "turning kick", "high kick", "overhead throw" and so on. Here's the whole playlist of announcer calls:

{{< audio "audio/vf_announcer_used_lines.opus" >}}

This is the same announcer voice heard at the beginning and end of a round: "Fight 1", "Ready, Go" and "KO" and so on, but the attack callouts have never been heard before as they are not included in the sound test list.

This concept got pretty far along, as the functionality for it is implemented in the game and locked behind a removed game config option. Re-enabling it is really just as simple as manually setting that value in the config stored in NVRAM (see the [Removed Configuration Option](#removed-configuration-options) section above).

## Additional Unused Commentary

But it doesn't end there. It turns out the commentary lines used by the announcer when the disabled option is set are just a subset of what was fully recorded! 
Within the ROM for the second MultiPCM chip, right alongside the used lines, are *58 additional, unused phrases:*

{{< audio "audio/vf_announcer_unused_lines.opus" >}}

These are particularly interesting because they include many Japanese lines, such as "ura nage" and "ōuchigari." In the latter half there is actual commentary and not just move names: "It was a too easy victory", "For the finishing blow", "What happened?" and so on. 

Especially given the direct lineage of the game from Virtua Racing, one can't help but make a comparison to Virt McPolygon, the race commentator in the options live screen for Virtua Racing and on unused terminals on Virtua Formula.

Wait... did VF have a Live mode planned?

# Live Mode?

![](img/vr_virt.png)

There is some evidence in the data that a spectator mode, similar to the Live Mode in Virtua Racing was in the game.

The most direct evidence in the data is two graphics sitting in Bank 3 at 0x1C1055 and 0x1C10B9:

![](img/vf_live_large.png)

![](img/vf_live_small.png)

It's a large and small yellow LIVE graphic, alongside the other gameplay messages (DRAW, K.O. CHALLENGER COMES, etc), most of which are used.

The LIVE graphics and the announcer commentary clips are strong proof of a spectator mode. Apart from that there is some circumstantial evidence in the code as well. As we've mentioned, Fighter was built from Racing's codebase. There are dangling bits of Racing code here and there which are ultimately harmless but prove the game's lineage. Of these leftover bits, several are related to the communications board, the piece that connected multiple Racing machines together. That includes the optional spectator monitor with the Live Mode on screen. Fighter does not have this board so any code trying to touch it has no effect.

But there is still reserved space in the game configuration for the old Virtua Racing comm board settings, including the Link ID to indicate whether the machine is Master, Slave, Live or network disabled. This setting was removed from the menu, of course, but it value is still checked in a couple place in the code.

One of them is in the main program mode dispatch, where it increments a synchronization counter if set to Master. So on every frame in the final version, it's checking the link ID type, which always resolves to network disabled and thus skips the increment.

The other is in the Insert Coin draw routine, at 0xFE4C6C. Here it checks if the link ID is set to Live and skips drawing the coin prompt entirely if it is. This is the same behavior as Racing.

In fact, this Insert Coin draw code is very similar to Racing's. It was clearly re-used and modified. There was another check in the Credits draw routine such that the Live screen in Racing did not display either Insert Coin or Credits. This check was removed in Fighters: with the otherwise unused Live link config setting set, Insert Coin is not drawn, but the Credits count remains.

Unfortunatly, this is not strong evidence. This could very easily just be overlooked leftovers in what was a pretty fast development cycle. There aren't any signs the code was written in C, and if it was all in assembly, something like these checks may have just been glossed over.

But equally unprovable is that this was *not* intentionally carried over, with some comm board code left in in case they decided to ultimately go that route.

## Yes, there was a Live Mode

The above is what I originally wrote when trying to make my case that a Live mode was at least considered if not fully implemented. Then, as the article was nearing completion, I found this image in the November 1993 issue of GAME-You:

![](img/am_show_game_yuu_1993_11_live_mode.jpg)

It's another photo of the 1993 AM Show, similar to the one we saw earlier in the Tournament Mode discussion, almost from the same angle. And what's that in the lower left of the screen...? Oh, it's our unused LIVE graphic!

(The man on the microphone does not appear to be Mitsuyoshi, as this same person also appears in that other photo, preparing or fixing something on the cabinet's seat. It suggests it was taken on the same day as the barcode tournament.)

Unfortunately we can't see what's on the screen of the actual cabinet, but the person sitting there does seem to be actively playing, with both hands at the console. All signs point to the TV screen being hooked up to a non-interactive terminal with a live view of the gameplay, just like Virtua Racing.

As for the unused announcer commentary, we do have one source that puts it in the live mode. Long-time partner in video game crime and ~~Vanessa~~ Virtua Fighter superfan [Devil REI](http://gaming.moe/) sent me a tip about a rare doujinshi, "The Truth of AM R&D," which was written by former AM1 staff. It discusses Fighter a bit. In particular, page 82 has this anecdote:

>（JAMMAショーバージョンはライブモニターと実況中継ＳＥが入っていたよね）
>
>...
>
>(The JAMMA Show version had a live monitor and real-time coverage sound effects, didn't it?)

While not exactly professional journalist coverage, I think the photo above corroborates it and makes the information about the extra announcer voice clips credible.

On a related note, right next to the LIVE graphics, at 0x1C1283 and 0x1C1327, are two REPLAY graphics:

![](img/vf_replay_large.png)

![](img/vf_replay_small.png)

The second one, the smaller of the two, is the one used by the game during the end of round replay while the larger one is not.

Only REPLAY and LIVE have pairs like this, and to me that shows some kind of relationship. Perhaps the larger, unused Replay graphic was meant for the spectator screen during the replay segment?

# Unused Stage Backgrounds

![](img/vf_unused_bg_bank1_pkg08_1b0360.png)

![](img/vf_unused_bg_bank1_pkg09_1c7950.png)

![](img/vf_unused_bg_bank1_pkg10_1d32c4.png)

![](img/vf_unused_bg_bank2_pkg08_1a78b0.png)

![](img/vf_unused_bg_bank2_pkg09_1ba380.png)

![](img/vf_unused_bg_bank2_pkg10_1cd13c.png)

bank 1 packages 0 to 7 are the used stage backgrounds - the three unused in bank 1 are packages 8, 9, 10, so they directly follow the used stages

in bank 2, the three unused are also packages 8, 9, 10, but this appears to be coincidence.

(not the same as the character select background)

there are 6 unused charcters in the game...

# Unused Sega Logos

At ROMO bank 3 `0x1c2c03` is an unused, simple sega logo screen:

![](img/vf_romo_bank3_1C2C03_sega_logo.png)

There is also an unused music clip in the sound test, appropriately named `segalogo`:

{{< audio "audio/vf_segalogo.opus" >}}

The two were likely paired together. Both are orphaned in the final version.

But much more interesting than either of these (in my opinion) is this unused set of polygons 

TODO media/objects_above_2948/ objects 3106-3109, same as pasela style logo, but no matching AM2 - looks like earlier version

no animation data at all

To make things even more intriguing, in the ROMX section, beginning at 0x2DD000:

![](img/vf_sega_am2_logo.png)

It's the Pasela style Sega logo along with AM2, the game's development team. But there's something hidden here: the number of triangles (faces) per character is the same for both logos:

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



# Unused Title Logos

Hakkyoku-ken (or bājíquán in its native Chinese) is the style of martial arts practiced by Akira. But remember that Akira was a pretty late addition to the game. It seems that hakkyoku-ken had earlier connections to the game.

>『拳児』の単行本には、至るところに付箋が貼ってありました。部長の裕さんにも強く勧めましたし、スタッフにも参考資料として読んでほしいと紹介したのを覚えています。
>
>裕さんはかなり拳児にハマってしまったようで、会社のブックスタンドに置いてあった単行本を海外出張に持って行ってしまったこともありました。
>
>そんな経緯もあり、裕さんはタイトル名を『バーチャファイター 八極拳（はっきょくけん）』にしたがっていましたが、もし、そうなっていたら、まったく違う世界観のゲームになっていたかもしれませんね
>
> ...
>My volumes of [martial arts manga] *Kenji* had sticky notes everywhere. I recommended it strongly to Yū, the department head, and I remember introducing it to the staff as reference I wanted them to read.
>
>Yū seems to have got quite hooked — he once took the volumes off the office bookstand with him on an overseas business trip.
>
>Partly because of that, Yū wanted the title to be *Virtua Fighter Hakkyoku-ken*.

- ISHII Seiichi, *Video Game no Kataribe-tachi*, pp.44

Ishii was a big fan of the *Kenji* manga, which he used for inspiration when designing his moves for the early prototype. The titular main character is a practitioner of hakkyoku-ken, and apparently this stuck a chord with Suzuki Yū.

It seems the title change was more than just a passing whim, as within the game's data are what appear to be some unused title cards featuring the Hakkyoku-ken text. In fact, given the relative sizing, he may have even been considering the primary name as Hakkyoku-ken with Virtua Fighter as a subtitle.

![](img/vf_gold_center.png)

![](img/vf_hakkyokuken_gold_center.png)

![](img/vf_hakkyokuken_card1.png)

![](img/vf_hakkyokuken_card2.png)

There is also a version of the familiar blue brushed background with the hakkyoku-ken subtitle that goes unused:

![](img/vf_hakkyokuken_blue.png)

(The version we see in the final, without the subtitle, is in the ROMX area, implying it was a relatively late change.)

TODO also mention the polygons for hakkyokuken, obnjects 2952, 2953, 2954

Another interesting note about hakkyoku-ken: if we look at the actual kanji for hakkyokuken/bājíquán, 八極拳, the meaning if each characters literally is *eight-extremes fist*. The "extremes" referred to here are part of the [ancient Chinese cosmology](https://en.wikipedia.org/wiki/Chinese_mythology#Cosmology), so that is already a set meaning. But I do find it interesting that the roster of characters was *eight* the entire time. They never added or removed characters; they only replaced them. That was the only real constant of the roster throughout development: eight characters. The hakkyoku-ken connection to the count of eight characters is not addressed in any interviews, so it's purely speculation, but I think it could make for some mild word play for a native Japanese speaker.

# Other Unused Logos

AM2

2D raster image:

![](img/vf_1C4D19_am2_logo.png)

Also as a flat textured polygon (obj 2955): 

![](img/vf_obj2955__am2_logo.png)

Colored VF logo, flat polygon:

![](img/vf_obj2956_logo.png)

# Saturn Version / Home Video Countdown

![](img/vf_for_sale_banners.jpg)

Now this one is kind of a head scratcher. It is several Japanese words split into individual graphics. Taken altogether, it seems to describe a message counting down the relase of either the Saturn home port of the game, or possibly a home video of some sort.

None of these graphics are referenced, sitting alongside the rest of unused graphics in Bank 2.

The graphics exist in the data in the order presented here, from the left column going down then the right column. In that order we have:

|   |   |   |
|---|---|---|
|日|*nichi*|Day|
|ホームビデオ|*hōmu bideo*|Home Video|
|まであと|*made ato*|Remaining Until|
|中|*chū*|Currently|
|絶賛|*zessan*|Rave Reviews|
|発売|*hatsubai*|On Sale|
|家庭用|*kateiyō*|For Home Use|
|サターン|*sataan*|Saturn|
|Version||Version|

As they appear, there's no real grammar to speak of. Consider also that all the 2D graphics went through a tile deduplication pass, and the same logic likely applies here: when constructed for its intended display, any of these words could be used multiple times.

Phrases like *hatsubai* "Goes On Sale" and *made ato* "Remaining Until", especially paired with *nichi* "Day(s)" set a clear overall meaning for the screen: X Days Until Y Goes On Sale. Thus, there was likely a dynamically generated number for the countdown itself, though which font would have been used is unclear. The *chū* "Currently" and *zessan* "Rave Reviews" indicate phrasing for after that day passes: Y Now On Sale To Rave Reviews. That may seem somewhat presumptive to write ahead of time, but this is actually pretty standard Japanese advertising copy

But *what exactly* was going on sale? The remaining words are "Home Video" as well as "For Home Use," "Saturn" and "Version."

The first thing that taht stands out is "Saturn Version," perhaps prefixed with For Home Use. It's a possibility - but was a Saturn version even in the cards at this point? Note that the graphics are in Bank 2, part of the mask ROM and not in the "quick fix" ROMX area. These are older graphics.

Even if we assume it's talking about a Saturn port, what is this Home Video it mentions? Things are made even more muddied by the fact that commercial video cassettes in Japan were released in two versions - for Rental and *For Home Use,* the exact same phrasing that also appears here.

The first VF related video tape to come out was [the CGMV tape](https://www.youtube.com/watch?v=-Qqv6wlf0OU), released in February 1994. It features arcade game footage and discusses strategies. That's only a couple months after the game's release, so it's a possibility, though an unlikely one, in my opinion.

It's possible the message was counting down *two* things: a Saturn version, and a home video tape, with two countdown timers.

But there's a shadow looming over all of this: *the Model 1 has no real time clock.* There is no way to set a current date and it has no way to mark the passage of time. The only way I can imagine it working is if the remaining days was manually set in the game config, making it a daily task for the operator.

What exactly the wording was, where it was shown, why it was even present on hardware that doesn't have a clock are all unknown. Unless one of the developers decides to comment on the topic, this one remains a mystery.

# Red Eyes?

Among the pre-production artwork on the The Beginnig disc is this image:

![](img/vf_red_eyes.png)

>ジャッキーの原型イラスト。
>この時点で、「金髪」「ぴっちりコスチューム」というイメージは固まっていたようだ。
>靴などはむしろVF2のジャッキーに近い点も興味深い。
>しかし、なぜ目が赤いのだろう・・・。
>
>...
>
>The prototype illustration for Jacky.
>By this point the image — "blond hair," "skin-tight costume" — seems to have been locked in.
>It's also interesting that details like the shoes are actually closer to VF2's Jacky.
>But why on earth are his eyes red...?

He has an angry face and piercing red eyes, hinting at a kind of "beast mode." On its own, I would call this a passing idea, an idea an artist sketched out but never went anywhere. However, situated among the object's for Pai's second outfit are these unused meshes:

![](img/vf_pai_red_eyes_obj.jpg)

When applied to her full model:

![](img/vf_pai_red_eyes.jpg)

Pai is the only character with this set of red eyes. Unfortunately, there's nothing more to say about this: there's no mention of a "rage mode" or red eyes in any interviews or documents that I've seen. Whatever it was meant for is a mystery.

# Unused Character Model Variants

## Old Hands

All characters have a left and right hand mesh grouped with the rest of their body that goes unused. It is modeled as a closed fist. All hands were later replaced with 

## Boss 2 has the wrong head

Should use Boss 3 per the dev materials - uses Boss 1 instead

# Other Unused Models and Bonus Round Silliness

Effects, including splash; VR F1 Model


# Other Unused Tile Graphics

## Win Markers

Look closely at the the win count icons below the HP bar.

![](img/vf_hud_win_icon_example.png)

Notice anything? Look at the HP bar *frame* on both player sides, then at the win icons again.

The HP bars have mirrored shading, with the "lighting" on the lower left of P1 and lower right of P2. The win icons do not: the lighting is on the lower right for both.

But there is a set of unused, properly mirrored icons in the data, as shown here with the unused set on top and the used set on the bottom:

![](img/vf_hud_win_icon_compare.png)

Each of the 16x16 icons have been resized to 64x64 and given a blue background here for visibility. This illustrates the 2 pixel margin that they have. And because those margins exist...

![](img/vf_win_icon_alignment.png)

The icons are ever so slightly misaligned in the final game.

## HUD Name Font

Some names are hardcoded, some are spelled out using a full font

b3_1C1FB9__b0_128390__used__ix-hud-name_letters.png

