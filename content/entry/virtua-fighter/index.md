---
title: 'Virtua Fighter - Unused Graphics and Models, Debug Tools, Development History, and Much More'
date: 2026-12-26T04:20:00+09:00
author: Ryou
images:
- img/vf_title_crt.jpg
category: Disassembly / Analysis
tags:
- sega
- debug tool
- unused content
draft: false
---

Near the top of the pantheon of the Great Works of Sega's golden years, alongside legends like Sonic, Bare Knuckle, Phantasy Star, and Sakura Taisen, sits Virtua Fighter. At a time when Street Fighter II was the indisputable master of versus fighting games, Sega rose to challenge and released the first true 3D CG fighter. The impact the game had on the Japanese arcade scene really cannot be overstated, and its port to the Saturn became its first "killer app" that moved initial console sales.

Looking into the game's data felt like treading on holy ground, but what we found was fascinating. I think even long-time, hardcore fans of the game will be surprised by some of this. Let's get into it.

<!--more-->

# Early Development and Design

Before we dive into the data itself, let's talk about the game's development history and the original vision for the game. There is a rather surprising amount of information and materials from the earliest era of Virtua Fighter's existence all the way through to its release. That there has been so much retrospective speaks to the massive importance of the series to fighting game culture and the sizable impact it had on that scene in Japan. Despite this, it seems there hasn't been much in-depth discussion in English about the topic and what is out there has bits of misinformation and misinterpretations. Let's sift through these materials and try to understand the evolution of the game's development and its design.

## Virtua Racing

It's probably no great shock to say that Virtua Racing is the direct ancestor of Virtua Fighter. The code for VR was clearly used as the base for VF, and there are a few bits of code and data from VR that ended up left over. But that is incidental to the discussion: the true lineage of Virtua Fighter begins *inside Virtua Racing itself*.

![](img/vr_pitcrew.png)

{{< quote cite="SUZUKI Yū, *GAMEST #117,* p.132" >}}
ドライブには使えなかったけど格闘ゲームには使えるだろうとか、格闘には使えなかったけどシューティングには使えるだろうとかいうものがチョロチョロ出てくるんですよ。さらにやっていくと、これを使えば次はこんなのができるなっていう種ができるんです。種をもうちょっと確実にしたいっていうときに、その前に発売するゲームの中で種を少し大きくするような遊びをしたりすることがあるんですよ。バーチャレーシングのピットの人たちがそう。あの人たちを動かしたら結構面白かったんで、もうちょっと動かす練習をそこですることで確実に格闘ができるって確信したんです。そんな感じで作ってましたね。
---
[During a project's development,] you start to see things pop up here and there, like, “we can't use it for a driving game, but maybe it’ll work for a fighting game,” or “we can't use it for a fighting game, but maybe it’ll work for a shooter.” And as things progress, you get "seeds": if we use this, next time we can do something like *that*. And if we want to see the potential of one of those seeds, we'll play around with it a bit in a game that is going to be released, to help it grow larger. The people of the pit crew in Virtua Racing were exactly that. Animating those people turned out to be quite interesting, so by using that to practice animating a bit more, I became convinced we could definitely do a fighting game. That's the sort of way we were working.
{{< /quote >}}

{{< quote cite="SUZUKI Yū, *Beep! MD* 1993 November, p.102" >}}
まずは人間がちゃんとあのハードで動かせるのかということを、密かに『V.R.』のピットクルーで試してみたんです（笑）。『V.R.』のゲーム中では、11人のピットクルーを同時に動かせたんですが、この時点で『よし、CGで格闘ゲームは作れる!』と確信し、『V.R.』の作業終了後にゴーサインが出たわけです。
---
First we secretly tested whether humans could move properly on that hardware, using V.R.'s pit crew (laughs). In V.R. we could move 11 pit-crew members at once, and at that point I was convinced: "right, we can make a fighting game in CG." The go-ahead came after work on V.R. finished.
{{< /quote >}}

In other words, when you see the pit crew, the race queens, and the other humans in the game, you are seeing the earliest prototype of Virtua Fighter. And those Racing characters survived, to some extent, into the final version of Fighter:

![](img/vf_vr_rig_topology.jpg)

Both games have the same 16 elements to their body, with identical indexing. In other words, though the meshes became more detailed and the motions more fluid, the structural composition remained unchanged all the way to the final product.

(You may notice the lack of bones in the hands despite Akira clearly opening and closing his fist in the attract mode. That's because all hand animations in the game are actually separate meshes for each frame of movement.)

### "Motion Test of V.F." Video

At some point towards the end of Virtua Racing's development, Suzuki Yū brought a video tape to the office of managing director Suzuki Hisashi, saying, "This is just something we're messing around with, but..."

{{< quote cite="SUZUKI Hisashi, *Video Game no Kataribe-tachi*, pp.142, 144" >}}
ビデオテープが回ると、『バーチャレーシング』のピットクルーが出てきたんだが、その動きはゲーム中にはなかった、独自のものだったんだ。人型モデルの関節を動かすデモだったんだ。『バーチャファイター』の原型だよ。
...
3DCGで人間を動かせるはずがない、できると考えるほうがおかしい、そう言われる時代に、裕はやりたいと言ってきた。それがアイツのすごいところなんだ。
---
When the tape rolled, *Virtua Racing*'s pit crew came out — but their movements weren't anything in the game; they were original. It was a demo moving the joints of a humanoid model. The origin of *Virtua Fighter*.
...
In an era when people said you couldn't possibly move humans in 3DCG, that it was crazy to think you could, Yu came to me saying he wanted to do it. That's what's so amazing about him.
{{< /quote >}}

Once again, the pit crew and experiments with their motion are highlighted as the impetus for the creation of Fighter, that animated 3DCG humans were possible. Suzuki H. unfortunately does not go into any further detail about what was on the tape.

From the term "pit crew," we probably imagine exactly that: the humans changing the tires and gassing up the car before falling back on to their butts. Not exactly the most impressive piece of animation, especially in the context of trying to demo technology for a future game. But there are a couple key takeaways from the quotes above that repaint the picture.

The quote from Suzuki Y. earlier in this section says that they were able to get 11 pit crew members on screen at once, and that was what convinced him a fighting game could be made - but there certainly aren't 11 pit crew models on screen at once in the game. Suzuki H. says that the pit crew came out, but "their movements weren't anything in the game; they were original."

There is, however, a scene in the game with many human models on screen, doing motions not related to the game directly: the ending.

{{< video "video/vr_ending_notext_web_fade.mp4" >}}

Now, with that in mind, let's turn to the *Virtua Fighter History* disc for Dreamcast. 

{{< youtube XUtHqtjPjo4 >}}

This first video is titled "Virtua Racing - Motion Test of V.F." And instead of the pit crew, it's the ending scene.

We could write this off as the *History* disc producer having the same thought I did, that their notes say "the characters in VR were motion tests for VF" and they used the ending since it's the best example of human movement in the game... but let's take a closer look at the video.

Note that the camera angle is tighter on the drivers than it normally is, and that there are only *two* of those drivers instead of three; there are no photographers or reporters; in the grassy space below the billboard there is an odd yellow object that pops out of existence when the camera rotates; there is no staff roll text overlay; and the podium girl awarding second place does not switch hand models when placing the wreath. It remains stuck to her hand while the winner remains wreath-less.

The scene is buggy and sparse compared to the final. It's clearly an early version of the ending. I don't think there was any mistake on the part of the *History* disc producers. This video was intentionally associated with Virtua Fighter and specifically included on the disc.

There is also this screenshot from the October 1995 issue of *Sega Saturn Magazine,* as part of a retrospective on Virtua Fighter.

![](img/vr_ending_ssm_199510.jpg)

{{< quote cite="*Sega Saturn Magazine*, 1995 October, p.167" >}}
MODEL１の処女作「バーチャレーシング」のラストに出てくるポリゴンキャラ達。**最高11体のキャラの同時表示を果たし、次回作「バーチャファイター」の開発にGOサインが。**
---
The polygon characters who appear at the end of *Virtua Racing*, Model 1's first game. **It achieved up to 11 characters on screen at once, and the next project, *Virtua Fighter*, was given the go-ahead.**
{{< /quote >}}

Here it very clearly makes the connection with the ending and the 11 characters on screen at once claim that Suzuki Y. characterized as pit crew members. (I've only counted 10 at once on screen myself, but I digress - the point is, it was a big scene.)

My belief is that both Suzuki Y. and Suzuki H., when speaking about the "pit crew," are actually referring to the human characters in the game in general. They may be (somewhat erroneously) extending the term to include the race queens, reporters, cameramen, and so on.

And I have a feeling, then, that the "Motion Test of V.F." video is exactly what it's labeled: a test of whether the human characters could move naturally and believably in a relatively complex scene. It was then refined and used as the ending to the game.

It is even possible that this video was the tape shown to Suzuki Hisashi in his office, though that is just conjecture.

The *Sega Saturn Magazine* screenshot has an additional interesting implication. I am pretty confident in my Japanese, but I still asked a couple native speakers about the conjunction in the second sentence. They agreed: the implication is that the second clause is a result of the first. That is to say, *Virtua Fighter got its project approval from the ending scene from Virtua Racing and its 11 on-screen characters.*

I admit, there is a fair bit of assumption and inference here, so if anyone could get Suzuki or Ishii on the line to clear things up, I'd appreciate it.

### "Virtua" as a Series

In Summer 1992, as the development on VR was starting to wrap up, Suzuki Yū appeared on NHK's four part series looking at virtual reality and the future of video games, where he showed off the as-yet-unreleased Virtua Racing and had this to say about its naming:

![](img/nhk_kasougenjitsu_suzuki.jpg)

{{< quote cite="SUZUKI Yū, *NHK BS Natsuyasumi Special: Kasōgenjitsu Yūgi Taizen - Episode 2*, 46:07" >}}
短縮形が常用されてる日本だと、「バーチャル」でバーチャルリアリティまで行っちゃいますからいいんだけど、アメリカの場合は「バーチャルレーシング」だと変な意味になっちゃって。この際ですね、どうせわけ分かんないんだったら、Lを取ってですね。セガとしてですね、これからバーチャルリアリティを意味する言葉として「バーチャ」。バーチャ…バーチャレーシングとか、バーチャバトラーとか、なんかいろいろ「バーチャシリーズ」とかいう形で持っていければと思ってるんですよね。これから新しいマーケットとか、バーチャル関係のものはですね、一つの流れになると思いますね、僕は。なるような気がするんですよ。大きな体感シリーズみたいな一つの流れに、セガでなっていければと思いますね。
---
In Japan, where abbreviations are in everyday use, saying 'virtual' alone takes you all the way to 'virtual reality', so that's fine. But in America, 'Virtual Racing' takes on an odd meaning. So this time — if nobody's going to understand it anyway — we drop the L. For Sega, from now on, the word that means virtual reality will be 'Virtua'. **Virtua Racing, Virtua Battler**, all sorts — I'd like to carry it forward as a 'Virtua series'. I think the new market, things to do with virtual, will become a trend of its own. I have that feeling. I'd like it to become one stream at Sega, like the big *taikan* series.
{{< /quote >}}

Whether the title was not fully decided or whether Suzuki was just being coy we can't say, but name-dropping a "battle" game as part of a new Virtua series was a subtle clue of what was on his mind, I think.

(It's worth noting too that, as we'll [discuss later](#barcode-battle), there was a barcode-based tournament mode in Fighter for a short while, emulating the popular *Barcode Battler* toy at the time. We shouldn't read too much into just one sentence with an off-hand comment, but his use of the word "battler" here is interesting. Such English-origin phrases like that generally arise from trends, and at that time, "battler" would definitely be associated with the toy. It's possible Suzuki at least had an idea of implementing a *Barcode Battler* style into one of his future games, if not Fighter in particular.)

## Ishii as Lead Designer

Suzuki is the name most associated with Fighter's development, and rightly so as the game's director. But much of what made Virtua Fighter as we know it is owed to its lead designer, ISHII Seiichi.

![Ishii Seiichi on the left, with music composer Nakamura Takayuki on the right, July 1993](img/vf_ishii_nakamura_gamest100extra.jpg)

As with most game creators of his generation, Space Invaders had a major impact on his childhood and sparked his desire to make video games himself. He loved arcade games in particular, so after studying graphic design and visual arts, in addition to computer graphics, naturally he applied to join one of the biggest arcade game producers: Sega. Moreover, it was a desire to work with the emerging technology of 3D Computer Graphics (3DCG) that furthered his determination to work in the arcade game space.

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.33" >}}
採用面接や、配属先を決める社内面接では『絶対にアーケードゲームを開発したい』と訴えました。入社後、デザイナーとしての研修を2週間受けた後に配属先が決定されるのですが、採用試験の結果待ちより、配属先が決定するまでのほうが緊張していたくらいです。
...
コンシューマーゲームが本格的に3DCGを使えるようになるのは、PlayStationやセガサターンが発売された1994年以降なので、当時ビデオゲームで3DCGをやるなら、アーケードゲームしかありませんでした。
そのアーケードゲームでも、リアルタイム3DCGのゲーム開発を行っていたのは、当時のナムコだけだったので、セガで、その立ち上げから参加したいと思っていたんです。今ではPCやコンシューマー機でも3DCGが当たり前なので、このときの気持ちはなかなか伝わりにくいですかね……
---
In the hiring interview, and in the internal interview that decides your assignment, I insisted, 'I absolutely want to develop arcade games.' After joining you get two weeks of　designer training and then your assignment is decided — I was more nervous waiting for that　than for the hiring results.
...
Consoles only really became able to use 3DCG from 1994, when the PlayStation and Sega Saturn came out, so at the time, if you wanted to do 3DCG in video games, arcades were the only place.
And even in arcades, the only company doing real-time 3DCG game development then was Namco, so I wanted to be part of it at Sega from the very start. 3DCG is taken for granted now on PC and consoles, so how I felt then is probably difficult for people to understand…
{{< /quote >}}

His wishes were granted when he was hired by Sega in 1990 and assigned to [Sega R&D Division #8](https://segaretro.org/Sega_R%26D_8) (soon to be restructured into the much more well-known [Sega AM2](https://segaretro.org/Sega_AM2)) under the lead of Suzuki Yū. He was at the forefront of 3D polygonal gaming at Sega with his assignment to Virtua Racing.

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.34" >}}
[『バーチャレーシング』の]3DCGデザイナーは自分しかいなかったので、裕さんの直属でした。そのおかげで『バーチャレーシング』ができるまで、ゲーム作りに関していろいろ学ぶことができましたし、それは今でもすごい財産になっていると思います。
---
I was the only 3DCG designer [on Virtua Racing], so I reported directly to Yū. Thanks to that I learned a lot about game making up to the completion of Virtua Racing, and it's still a huge asset to me.
{{< /quote >}}

After Virtua Racing finished, he stayed with AM2 for their next project. Virtua Fighter turned out to be a perfect fit for him as his father had done karate, which had sparked a long time interest in martial arts. Ishii himself did some judō and kendō, and read all sorts of manga like *[Karate Baka Ichidai](https://en.wikipedia.org/wiki/Karate_Master)*, *[Kenji](https://en.wikipedia.org/wiki/Kenji_(manga))*, and, like pretty much every other boy in Japan, *Dragon Ball.*

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.38" >}}
余談ですが、『バーチャレーシング』の開発中、モーションの研究として映画『酔拳』に登場するジャッキー・チェンの動きをトレースしたことがありました。その時はまさか自分が3DCG対戦格闘ゲームに関わるとは思っていませんでしたが……
---
As an aside, during Virtua Racing's development I once traced Jackie Chan's movements from the film Drunken Master as motion research. At that time I never imagined I'd end up working on a 3DCG fighting game…
{{< /quote >}}

Virtua Racing was a commercial and critical success. It was understood that Fighter would have to be even more impressive. The pit crew and race queens of Racing were a good test, but Ishii knew the method behind their motion was too primitive for the level of realism a fighting game would demand.

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.38" >}}
ピットクルーのモーションは、ポーズを数フレームごとに登録し、その間にあるフレームを補完する手法で作りました。それだと、『バーチャファイター』に必要なリアリティのあるモーションはできないと思ったんです。
...
『バーチャファイター』のようなリアルな動きに基づくゲームを作るためには、従来の2Dゲームの方法論とは違ったやり方が必要で、それを模索し、悩んでいました。また、それと並行して、モーションデザインに対する自信のようなものも生まれていたんです。
そんなとき『CGデザイナーやプログラマーが納得する対戦格闘のモーションを作ってしまえば、何かが大きく変わるかもしれない。最初の一歩、ゲームの方向性を決めるものになるのではないか』と思い至ったんです。自転車に乗っての帰宅中だったので、『明日、会社に行ったら自分でモーションを作ってみよう』と決めました。
---
The pit crew's motion was made by registering a pose every few frames and interpolating the frames in between. I didn't think that way was good enough to get the realistic motion Virtua Fighter needed.
...
To make a game based on realistic movement like Virtua Fighter, you needed a method different from 2D game methodology. I was searching for it and agonizing over what to do. In parallel, something like confidence in my own sense of motion design had grown in me.
Then it came to me: 'If I just make fighting motion that the CG designers and programmers accept, maybe something big will change. Couldn't that be the first step — the thing that decides the game's direction?' I was cycling home at the time, so I decided: 'Tomorrow, when I get to work, I'll try making the motion myself.'
{{< /quote >}}

His knowledge of martial arts, his passion for 3D graphics, his schooling in visual arts, and his newfound self-confidence all came together when he sat down the next morning to animate a 3D high kick. He was done before lunch.

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, pp.39-40" >}}
ハイキックが3時間でできたから、1日にいくつかのモーションを作ることだってできる、その気になれば全部自分でできるのではないか、と思いました。
そこから数日で最低限必要な基本のモーションを作り、シリコングラフィックスのIndigoで動くプロトタイプとして完成させました。**ここで作られた基本モーションは、製品版でも変わっていません。**
そのスピードで作れたのは、インバースキネマティックで人体の動きを研究していたことが大きかったと思います。元々あった知識を増幅できる方法を思いついたという感じで、自分の能力を表現する手段を見つけたような気がしました。
---
The high kick took three hours, so I thought I could make several motions a day — that if I set my mind to it, I could do all of it myself.
Over the next few days I made the minimum set of basic motions and finished it as a prototype running on a Silicon Graphics Indigo. **The basic motions made there are unchanged in the retail version.**
I think what let me work that fast was that I'd been studying human movement with inverse kinematics. It felt like I'd hit on a way to amplify knowledge I already had — like I'd found a means of expressing my ability.
{{< /quote >}}

![A period accurate version of Softimage running in an emulated IRIX environment](img/vf_jacky_softimage261_perspective_wire.png)

*Inverse kinematics* is a way of animating a jointed figure from the outside in. With forward kinematics, the animator rotates each joint in turn, shoulder then elbow then wrist, for example, to get the hand where they want it. The inverse, then, has the animator placing the hand or foot where it should end up and the software works backward to find the joint angles that put it there.

The IK tools in Softimage, which were a relatively new feature at the time, allowed Ishii to animate far faster than had been possible on Virtua Racing. 

The details on what exactly went into his demo aside from smooth animation are unclear; we'll theorize on that in the [Development Builds](#development-builds) section below. But whatever it was, it clearly impressed Suzuki. Upon seeing it, he assigned Ishii to the role of Development Lead for Virtua Fighter.

### Test Footage

Aside from the Virtua Racing motion test footage, the *Virtua Fighter History* disc contains a couple more clips from the early days of planning and testing. Presumably, Ishii did some, if not all, of the animation work here.

{{< youtube -FMyWFrS_ak >}}

The first is labeled "Dynamix Material." It features test animations of objects breaking, and then a karate fighter destroying environmental set pieces. It was all clearly done on SGI workstations, with none of it running on the MODEL 1 hardware.

It's interesting footage, but there is no accompanying commentary, nor have I found any mentions of early environment damage or objects breaking tests, so there's not much else we can say about it.

{{< youtube gbACLwnsv2w >}}

The next clip is appropriately labeled "Battle Motion Test." There are essentially two parts: one with a pair of broad-chested brawlers, and then what is clearly an early version of Jacky. The two brawlers exchange some punches and kicks, but the animation is noticeably stiff and slow and unnatural. Meanwhile, the clip of Jacky shadow boxing is fast, fluid and extremely realistic compared to the other two.

I have a feeling that the Jacky clip was part of the inverse kinematics work that Ishii did. Unfortunately there is no high kick in the video clip, which is the one thing we could reliably link, but the difference in motion quality between the two is like night and day.

# Initial Design Philosophy

In 1993, Street Fighter II was at the peak of its mania in Japan. It would be understandable, then, to emulate the style and tropes of that game but in three dimensions. Suzuki and Ishii, however, had their own ideas.

## Martial Arts, Not Street Fights

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, pp.40-41" >}}
そのときに考えたのは、今までの対戦格闘ゲームとは触り心地が違うものにしようということでした。キャラクターたちがリアルに動き、対戦相手のモーションを見て対応できるもの。その結果として、負けても納得できるようなものです。
...
格闘技ならリングアウトもあるだろうし、その一方で飛び道具系の攻撃は絶対に出すべきではない。**また、私闘ではなく競技として誰が一番強いのかを決めるというコンセプトも必須でした。**何でもありの単なる体力勝負ではないし、なんなら自分の意思でリングアウトできる。このようなリアリティの演出は、譲れない部分だったんです。
『バーチャファイター』はルールに則った競技で、キャラクターは自分と一体である……ということを重要視していました。
---
What I thought then [when appointed the role of lead designer] was to make something that felt different to the touch from fighting games so far: characters move realistically, and you can watch the opponent's motion and respond. As a result, something where you accept it even when you lose.
...
If it's a martial art, there'd be ring-outs; on the other hand, projectile-type attacks absolutely should not be in it. **The concept of deciding who is strongest as a competitive sport, not a private brawl, was also essential.** It isn't just an anything-goes contest of stamina — you can even ring yourself out of your own will. That kind of realism was non-negotiable.
I put weight on Virtua Fighter being a sport governed by rules, with the character at one with yourself.
{{< /quote >}}

Ishii's vision for the game was two athletes sparring, of martial artists in the truest sense, and not a scuffle between flashy street fighters with fantastic special attacks.

## Players, Not Characters

The game stores no speed, power or defense for any character, and health is a game difficulty setting applying equally to both players. Everything that separates one fighter from another lives in their movements and the attributes of those movements, like damage, recovery delay, string timing, and knockback. The game is thus balanced by motion and not by character attributes.

(The exception to this is that some characters have different skeletons: Lau, Jacky, Kage and Akira share a "default," while Sarah and Pai have their own, and then Jeffry, Wolf and Dural each have a unique skeleton. This *may* have been part of the last minute "characterization" that we'll [talk about later](#gameplay-changes-per-character), and not a part of the original design.)

To that end, the characters were originally little more than "skins" to identify each player:

{{< quote cite="SUZUKI Yū, *GAMEST #117,* p.133" >}}
登場する8人、本当は性格づけする予定はなかったんです。それほど感情移入させなくてもいいと。プレイして爽快感が味わえるくらいまでのものだったんですよね。
...
アキラになって闘うのではなくて、サラになって闘えるというものではなくて、自分がパワーアップするんですよね。キャラクターはすごく単純な動きしかないんですよ。個性がないといわれるとそれまでなんだけど、ところがもしウチの開発の誰かがやる。そのやっているところは見せない。でも画面を見るだけで誰がやっているのかというのがわかっちゃうんです。これはウチの開発のアイツだってね。
**プレイしている本人がそのまま強くなった形で現れるゲームだったんですよ。**これって面白いなって飛びつきましたね。でもこういうのって宣伝の仕方が難しかったり、わかってもらうにはやってもらうしかなくて。成立させるのが非常に難しかったんですよ。当初はそんな感じでいこうと思っていたんです。
---
The eight who appear [in Virtua Fighter] — we actually had no plan to give them characterization. The feeling was that it didn't need to make you identify with them that much. It was only ever meant to go as far as being exhilarating to play.
...
Not that you become Akira and fight, not that you can become Sarah and fight — you yourself power up. The characters have only very simple movements. If you say that has no individuality, that's the end of it — but suppose someone in our development team plays. You don't get shown them playing. And yet just by watching the screen you can tell who it is that's playing. That's so-and-so from our dev team. It was **a game in which the person playing appears as themselves, made stronger.** I leapt at that as an interesting thing. But with something like this, advertising it is hard, and the only way to get it across is to have people play it. Making it work was extremely difficult. Initially I'd meant to go in that direction.
{{< /quote >}}

In other words, what *character* was chosen was unimportant. We can see this partly reflected in the design of the character select screen from earlier versions of the game: just a small portrait with a name underneath. No full bio with surname, blood type, fighting style and so on like we get in the final version.

What mattered, originally, was the players at the joysticks and how well they could control their avatar on the screen.

## Realistic Collision, Not Hitboxes

We've seen how important motion was to the game's development: the movement of the humans in Racing that convinced Suzuki a fighting game was possible, and the smooth and realistic animation that got Ishii the role as lead designer. But that motion is more than merely spectacle: it *is* the game.

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.37" >}}
『バーチャファイター』は、**モーションそのものがゲームシステムであり、ゲームバランスです。モーションの積み重ねと、そのモーションの効果をスクリプトに記入していくことが、ゲームそのものを作っていくことなんです。**
 それ以前のゲームは、見た目のグラフィックスとコリジョン（当たり判定）、操作性はそれぞれ別に作るものでした。なので、ビジュアルが完成していなくてもゲームとしては成立しているということがあり得たのです。
---
In Virtua Fighter, **the motion itself is the game system and the game balance. Stacking up motions, and writing each motion's effects into a script — that is making the game itself.**
In games before that, the visible graphics, the collision (hit detection) and the controls were each made separately. So a game could work as a game even if the visuals weren't finished.
{{< /quote >}}

Unlike the 2D fighters of its time, Virtua Fighter eschewed large, coarse collision boxes that extended past a fist or foot. Instead it relies on *collision volumes.* All characters use the same 30 spheres, roughly matching the thickness of each body part, attached to their underlying skeleton. These spheres must actually meet in order to register a hit.

![](img/vf_volume_collision.png)

The collision, then, follows the actual motion of the limbs. And when the collision *is* the body, much of the rest follows naturally: how far a strike reaches is how far the limb travels, and how fast it lands is how many frames the motion takes to get there.

This is what Ishii meant when he said, "the motion itself is the game system and the game balance." What you see is what actually hits, and that makes the movement the most reliable information on the screen.

A core philosophy for the game had emerged: elegant simplicity, grounded in reality, with the characters on screen acting as a pure extension of the player at the controls. The truth is that Virtua Fighter leaned further into *sports game* territory than into the style of other fighting games up to that point. Kataoka Hiroshi said as much when contrasting his new game Fighting Vipers with VF:


{{< quote cite="KATAOKA Hiroshi, *Saturn Fan*, 1995 December, p.86" >}}
「『VF』はどちらかというとスポーツの要素が大きい。こちら[ファイティングバイパーズ]はなんでもありのケンカですから」
---
*VF* has more of a sports element. This one [Fighting Vipers] is an anything-goes brawl.
{{< /quote >}}

As we'll see, some elements were forced to change towards the end of development, but the final game still retains much of that original vision.

# Development Builds

The earliest planning for Virtua Fighter began around the time Virtua Racing was wrapping up, sometime in mid-1992. It was completed and on sale in December 1993. That is a remarkably fast timeline for such a game. We have screenshots and footage from various builds along the way that show just how quickly the team was moving.

## Suzuki's Prototype?

Suzuki Yū himself says he did some initial work on the game:

{{< quote cite="*Game Maestro Vol. 2*, p.42" >}}
 ——その『バーチャファイター』はどんなところから作ったんですか。

鈴木　基本形は僕がパソコンで作りました。自分の家のノート型パソコンで。会社に行ったら、グラフィックを作り直して、出来上がったらスタッフに渡して。
---
So where did you start from in making Virtua Fighter?

SUZUKI: I made the basic form on a personal computer, my own notebook PC at home. At the office I redid the graphics, and once it was done I handed it to the staff.
{{< /quote >}}

Unfortunately, that quote is the only time we hear about this "version." It's quite vague: does "basic form" mean design documents? Program code? "Redid the graphics" implies it was some kind of actual game artwork. There really isn't anything further we can say about this "version," but it's worth mentioning just because it comes from Suzuki himself.

## Ishii's Prototype?

When [profiling lead designer Ishii](#ishii-as-lead-designer) above, we briefly discussed his first prototype of VF. What *exactly* this prototype was remains a bit of a mystery.

We quoted extensively from the book *Video Game no Kataribe-tachi (Video Game Storytellers)* above, specifically from Chapter 2: *「バーチャファイター」のプロトタイプに込められた ゲームデザイナー石井精一の人生 (The life of game designer Ishii Seiichi, poured into the Virtua Fighter prototype).*

While there are some great details about Ishii's influences and his history with AM2, about his process and the tooling used, the book does not firmly describe the substance of this "prototype". The most descriptive lines we get are these two.

{{< quote cite="KUROKAWA Fumio, *Video Game no Kataribe-tachi*, p.35" >}}
また、石井は与えられた仕事のかたわらで空き時間を活用し、**1人でコツコツと3DCGゲームのプロトタイプを試行錯誤しながら作っていた。**これがのちの「バーチャファイター」につながっていく。
---
Alongside his assigned work, **Ishii was also using his spare time to build, alone and bit by bit, a prototype 3DCG game by trial and error.** This would lead to *Virtua Fighter*.
{{< /quote >}}

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.39" >}}
そこから数日で最低限必要な基本のモーションを作り、**シリコングラフィックスのIndigoで動くプロトタイプ**として完成させました。
---
Over the next few days I made the minimum set of basic motions and finished it as **a prototype running on a Silicon Graphics Indigo**.
{{< /quote >}}

For a while, I had a hard time believing that Ishii made an actual, running, interactive prototype. No doubt that Ishii is intelligent and knows his way around technology, but he was primarily a designer. A full-fledged fighting game prototype, especially one in true 3D, is not a simple task. I originally had a paragraph suggesting that maybe the use of the word "prototype" wasn't accurate, that it was pre-scripted animations playing. But I think I was just underestimating him and an apology is owed.

Kurokawa says clearly that Ishii was working on a "3DCG game" in his spare time, and qualifies it with "bit by bit" and "by trial and error." Ishii too says that his prototype was *running* on the SGI machine. But what really convinced me was the fact that this demo is what gave Ishii his leadership role. You don't get that with just some animations, even if they are impressive; that's already part of the job of a 3D designer. You get a leadership role by going *above and beyond.*

Given the time frame of the game's development, Ishii's prototype is likely to be the Christmas Eve 1992 prototype.

## Christmas Eve 1992

![from *VF: The Beginning*](img/vf_december_1992.png)

![from *Sega Saturn Magazine, 1993 October, p.167*](img/vf_1992_ssm_199510.jpg)

From here we move out of conjecture and into actual screenshots. We have the first signs of an actual fighting game, running in an IRIX window on an SGI machine. This date is often cited as the true birth of Virtua Fighter. *The Beginning* describes this as the first time the figures had human movement thanks to motion data from Softimage.

Looking at the photo, we already have the familiar square ring with an outline; a light blue sky; and a sandy perimeter. And we can make out two boxy characters, one blue and one red. We have a close-up image of the blue character model:

![from *Virtua Fighter Maniax, p.36*](img/vf_blue_maniax.jpg)

This comes from the *VF Maniax* book, indicating it's the first test model at about 100 polygons. *VF: The Beginning* also has the same image, though it includes a hand written note at the bottom further indicating it is for the IRIS (referring to the Indigo IRIS - Ishii does not specify which model of Indigo the team was working with but given the timeframe, an IRIS is very likely).

{{< quote cite="*VF: The Beginning*" >}}
VFキャラクターの原型であるブルーファイターのそのまた原型、といったところか。
100ポリゴンだと、こんな程度のものになる。
しかし、きちんとファイティングポーズをとっていることからもわかる通り、この状態でも画面で操作することができたのだ。
---
You could call him the prototype of the prototype — the ancestor of Blue Fighter, who was himself the ancestor of the VF characters.
At 100 polygons, this is about what you get.
But as you can tell from the fact that he's holding a proper fighting stance, even in this state he could be controlled on screen.
{{< /quote >}}

This caption in *VF: The Beginning* about the blue character tells us plainly that it was controllable on screen. And this quote from AM2 member Kataoka Hiroshi (who would later lead the development of Fighting Vipers) corroborates that:

{{< quote cite="KATAOKA Hiroshi, *Virtua Fighter 20th Anniversary website*, Interviews" >}}
初代VFのプロトタイプ「バーチャルファイターズ」がCGワークステーション上で動いているのを見た時のことは忘れられません。
ビジュアルは四角い箱の人形なのに、リアルタイムでアニメーションさせると途端に生きているように見えることにすごい衝撃を受けました。パンチとキック、投げが2種類くらいしかないのに夜中まで遊んでいたことを憶えています。
---
I'll never forget seeing the first VF prototype, 'Virtual Fighters', running on a CG workstation. The visuals were dolls made of square boxes, yet the moment they were animated in real time they looked alive, and that was a huge shock. There were only about two kinds each of punch, kick and throw, yet I played it until the middle of the night.
{{< /quote >}}

Dolls made of square boxes and running on a CG workstation - that fits the description of what we see in this photo. 

Silicon Graphics machines of that era came with IRIS GL, the forerunner of OpenGL. Lighting and joint hierarchy were handled by built-in matrix calls, so a pair of 100-polygon box fighters was likely a trivial load. That same library also had a device layer that could poll the keyboard for inputs. Two players could share the keyboard and each keypress could start one of the motions authored in Softimage.

So the pieces were available to construct a playable demo in a relatively short time frame. This is the earliest form of what would become Virtua Fighter.

### The "Be Born" Footage

Before we move on, we need to address a video clip that has been misrepresented over the years.

{{< youtube bkWW1-51Aj4 >}}

This video is sourced from the *Virtua Fighter - History/VF4* disc for Dreamcast that was included as a bonus for the limited first-press edition of Shenmue 2.

The title card says "VF1 PROTOTYPE - Powered by SGI," then fades to another title card reading "Be Born." It switches to multiple brief matches of the characters, with varying polygon counts along the way. It seems to be a test of balancing graphical fidelity with processor load.

The combined implication of the Engrish-y title cards and the polygon count variance is that this is the earliest footage of the game, the birth of Virtua Fighter, with developers still testing hardware capabilities. And that is somewhat true. It *is* the earliest footage... **of the Saturn port.**

The biggest clue is the characters themselves: Akira is present (in his final black gi instead of his initial white gi form); there's no Shiba or GI or Anego or Aniki or Red/Blue Fighter; Jeffry and Lau have their proper names, instead of the earlier Willie/Tao. This is the final lineup in a game that was making changes to the roster all the way to the last minute (we'll talk more about that in depth below).

You see, *The Beginning* has the same footage, though presented slightly differently, with a caption explaining that it is a simulation *for the Saturn version.*

{{< youtube FzrvalvQvc0 >}}

In fact the wording is presented as a "surprise" for the reader: "As you can tell from the low polygon count, this is still in the experimental stage. But something feels off. Why is Akira, who was added at the last minute, here? That's because this is for the Saturn version!"

Virtua Fighter was a Saturn launch day title. The staff working on the port were unfamiliar with the hardware and were uncertain about how many polygons they could push.

{{< quote cite="OKAYASU Keiji, *Sega Video Magazine*, 1994 December" >}}
移植作業もやっぱりオリジナルと同じように張りぼてから作っていって、最初は16ポリゴンくらいしか出さないで、動きの方を中心に作って、動きがある程度見えてから、ポリゴン増やして、キャラクターが。
---
The porting work was done the same way as the original: we built it up from simple mock-ups, at first putting out only about 16 polygons, centered on the motion. Once the motion was more or less visible for the characters we increased the polygons.
{{< /quote >}}

![Early Saturn port tests](img/vf_saturn_proto1.png)

![The characters at 500 polygons each](img/vf_saturn_proto2.png)

According to Okayasu, the lead programmer of the Saturn version, they basically started over from scratch, recreating the same process as the arcade version: motion first, then characters. And the video clips from *The Beginning* and *VF History* disc are from this stage of development.

Unfortunately, the video has been spread around the internet with descriptions incorrectly pinning it as prototype footage from the arcade version. 

{{< youtube EuUPpCifpG4 >}}

Sega themselves have even done this. With their 30th Anniversary, they have this clip running as the "prototype" before the first arcade game. Sigh.

Nonetheless, it is interesting footage and a fascinating look at how they approached the port to the Saturn. It just doesn't tell us much about the early days of the original *Model 1 arcade* game.

Or does it? Let's revisit that photo of the Christmas Eve 1992 milestone.

![](img/vf_december1992_svf_compare.jpg)

It seems that the Saturn testing was done with the same SGI based prototype as the original, with the same simple ring, sky and background, and the same health bar, time, and win count elements. In the original low-res *The Beginning* version of the video, we can even see the border of the IRIX window in which it's running. The only major difference is the models themselves. 

So while we can't see the original Blue and Red fighters going at it, this Saturn demo can at least give a sense of how things looked at that early milestone.

## June 1993

Six months have passed and the game is now fully running on Sega's Model 1 hardware. We are lucky to have some video of this version in motion, coming from the *VF: The Beginning* CD-ROM.

{{< youtube LKkgXf5EMSE >}}

Unfortunately, the video source is *240x180 at 15fps.* Despite the abysmal resolution, it provides us with some extremely valuable information about this period of the game's development when elements of the final game begin to emerge.

The caption for the video on the CD-ROM dates it to June 10th, 1993. This date is corroborated by the December 1995 issue of Sega Saturn Magazine, which published a short retrospective on the first game with coverage of this exact version. The screenshots from that issue give us the clearest pictures of the game at that stage:

![Tsukamoto Manabu hosting the VF retrospective](img/vf_199306_06.jpg)

![](img/vf_199306_01.jpg)

![Some messages are in katakana, such as DRAW here; the final game has these in English](img/vf_199306_02.jpg)

![](img/vf_199306_03.jpg)

![The familiar Adobe "Brush Script" font for the logo had been chosen by this point](img/vf_199306_04.jpg)

The most noticeable difference is the roster. Practically none of the characters here are recognizable, with the exceptions of Kage and Lau who look pretty close to their final versions already. See the ["Character Evolution"](#character-evolution) section below for a closer look at the characters.

The other key difference is that the backgrounds are fully rendered 3D, which necessitated a lower polygon count on the characters themselves. There is a desert stage and an oceanside stage. 

{{< quote cite="Virtua Fighter 3 e no Michi, *Sega Saturn Magazine, 1993 December, p.178*" >}}
よく見ると、この頃の背景はすべてポリゴンで描写されていたのがわかる。中には河から魚が飛び出る演出もあったそうだが、視覚的効果がもう一歩だったため、BGに変更される。
---
Look closely and you can see that the scenery at this time was drawn entirely in polygons. One of them even had a fish leaping out of a river, but the visual effect fell short, so they were changed to BG.
{{< /quote >}}

A more likely reason for the change is that the backgrounds ate into the polygon rendering budget and were sacrificed in favor of more detailed characters.

There are some bits of debugging text in the upper right. It's mostly unreadable, though it does look like the center word on both lines is `CPU`, with the top line possibly being `CPU POWER`.

Listen closely at the 0:24 mark: Red Fighter launches into the air with a kick and a distinct tiger roar sound effect. The final game still uses this concept of sound effects to embellish strong moves/combos, but they are now more subtle. Lau's PPPK string plays the "jet" sound on the final hit, for example.

(The roar was removed from the fighting, but it still exists in the sound test as `tigar` and is used as a sample at the very start of the `music5` track.)

![The instruction card from this version](img/vf_50percent_card.jpg)

### Running in Tournament Mode

Something that is not immediately noticeable about the footage and screenshots from this version is that *the game is playing in a tournament mode.* Look closely at the text beneath the health bars, where the character name would normally go. There appear to be two lines of text, and in some cases in the footage, a third line is added after a K.O. Though the text is unreadable due to the resolution, it appears to change through the scenes and doesn't seem to match the known names of the characters.

These lines of text appear to be the names of the entrants in a tournament. We have two more screenshots of this version. 

![from *VF: The Beginning*](img/vf_devdoc_tournament_ingame.png)

The first is this one, one of the design documents. It's a composite image, with the tournament bracket in the upper left a mockup, but the rest of the image is an actual screencap.

Some of those letters are more visible now. Of the two lines of text below the health bars, the upper line reads BLUE for both sides, possibly with quote marks on either side. This is very likely referencing Blue fighter. The fact that this is the same on both sides despite Lau clearly appearing on the Player 1 side, and that this also seems to be static in the video footage, indicates to me that proper character names were not implemented and that "BLUE" was always present there no matter the character chosen.

The second line is more interesting. It's still a bit blurry, but the P1 side reads TSUKA4 and the P2 side reads D.K.

Now here is the final screenshot we have from this version:

![](img/vf_199306_05.jpg)

{{< quote cite="Virtua Fighter 3 e no Michi, *Sega Saturn Magazine, 1993 December, p.178*" >}}
当初開発が進められていた「トーナメントモード」の原型。結局採用はされなかった。
---
The prototype of the "Tournament Mode" that was being developed at first. In the end it was not included.
{{< /quote >}}

This screenshot actually reads "League Battle" at the top, but that's just a tournament mode settled by points. (Spoiler: that graphic is still in the final game's data; we'll discuss it in greater depth in the [Competition Modes](#competition-modes) section below.) We can also see that the "brushed metal" aesthetic was already in use at this point, though it's probably fair to say it was a recent development.

The takeaway here is the names on the left. These are staff nicknames: ISHII is Ishii Seiichi; SHIN is [Kimura Shin](https://segaretro.org/Shin_Kimura); TSUKA4 is likely [Tsukamoto Manabu](https://segaretro.org/Manabu_Tsukamoto); D.K. is Katagiri Daichi; T.MIT is [Mitsuyoshi Takenobu](https://segaretro.org/Takenobu_Mitsuyoshi); and KAKU is [Kaku Tetsuya](https://segaretro.org/Tetsuya_Kaku).

So it seems that the planned tournament mode allowed players to enter their name and displayed those names during a match. The third line that shows up after a K.O., then, may be the "Next Up" player.

There is a slightly diagonal slash present in the second column for SHIBA and one in the first column for KAKU, likely indicating a draw. Note that one of the screenshots above shows a round ending in a draw, with what appears to be the Shiba character on the left and possibly Aniki on the right. The names below the health bars are blurry, but the left seems to fit SHIBA. So the League Battle screen above may be the results screen after that round.

It also looks like the screenshot from the planning document above has Katagiri fighting Tsukamoto.

This tells us that, aside from the title screen shot, all the images and video we have from this version are running in a tournament mode and never feature the standard 1P or 2P modes.

## July 1993

Though it wasn't published until October, GAMEST #100 and its special appendix booklet presented early coverage of Virtua Fighter from a visit to the Sega offices in July 1993. Though the number of images is sparse, the game already looks *drastically* different from how it did just over a month ago.

![](img/vf_199307_03.jpg)

![](img/vf_199307_01.jpg)

![](img/vf_199307_02.jpg)

![](img/vf_199307_05.jpg)

With the exception of the presence of Shiba/absence of Akira and the different character names (that will continue to vacillate until the very end), the roster is now complete with recognizable characters. We can plainly see the character names in the HUD now, though it still uses the Japanese text for things like RING OUT.

![](img/vf_199307_title_compare.jpg)

The title screen is basically the same as the final version, though it was still going by plural "Fighters" at this point and the coinage and Press Start messages still use the font from the June version.

![](img/vf_199307_04.jpg)

The polygonal backgrounds are gone, but the new backgrounds are not in yet. The clouds background seen here is a placeholder - it's actually the clouds that scroll in the background on the character select screen.

![](img/vf_clouds.png)

## Location Test (Early August 1993)

After another month of development, we're entering the home stretch.

The public first got to play the game on August 1st, 1993 when its location test began at Sega's brand-new flagship game center, [Ikebukuro GiGO](https://segaretro.org/Sega_Ikebukuro_GiGO).

![from *VF: The Beginning*](img/vf_ikebukuro_loctest1.jpg)

![from *VF: The Beginning*](img/vf_ikebukuro_loctest2.jpg)

The images above show the original Megalo 50 cabinet with its "Virtua **Fighters**" signage and a roster missing Akira but with Shiba present. The young man sitting down to play is, according to *The Beginning,* the very first member of the general public to play the game.

This is the only image of the game that is confirmed to be from this version. We can see that the INSERT COIN(S) and CREDITS text are using the same font they have been since the June build, which tells us the serif font version that replaced these was a late change. Other than that, there's not much we can judge about what was actually different.

The location test was, to understate it, a huge success.

{{< quote cite="*HARMONY #122 (Sep–Oct 1993), p.3*" >}}
ショー直前に行われた池袋GIGOでのロケーション・テストでも新記録を樹立。
---
The location test at Ikebukuro GiGO held just before the show also set a new record.
{{< /quote >}}

{{< quote cite="*VF: The Beginning*" >}}
ちなみに、このときのインカムは、一日約900クレジットだったといわれている
---
Incidentally, the take that day is said to have been about 900 credits.
{{< /quote >}}

With each credit costing 200 yen, that's ¥180,000 of income from *one machine.*

![](img/vf_loctest_rule_card.jpg)

The rule card used here is the same one used at the AM Show. *VF: The Beginning* also includes a rule card from an overseas location test:

![](img/vf_loctest_overseas.png)

However, it doesn't provide any detail on where that test took place or on how well it did.

The location test version is likely very similar to the [AM Show version](#1993-am-show-late-august-1993) we'll discuss next, but that is just under a month away. We've seen how much work this team gets done in just a month, so it's possible there were changes made in that time.

## 1993 AM Show (Late August 1993)

![The Sega presence at the show; the row of Super Megalo machines running Virtua Fighters is visible on the left.](img/am_show_1993_sega_sized.jpg)

Later that month, the game received wider exposure at the 31st Amusement Machine Show at the Makuhari Messe convention center in Chiba, Japan, from August 26th to 28th, 1993. The theme of the event that year was "「遊び」が創る21世紀の夢" - that is, "Dreams for the 21st Century That 'Play' Will Create." Typhoon #11 struck the region on the second day, but with a reported 26,000+ attendees, the weather didn't keep people away.

![Sega News, a periodical flyer for operators and resellers, featuring Sega's 1993 AM Show lineup, with "Virtua Fighters" headlining the list.](img/sega_news_am_show_1993.jpg)

Hosted by [JAMMA](https://en.wikipedia.org/wiki/Japan_Amusement_Machine_and_Marketing_Association), this was the largest trade show in Japan for arcade manufacturers. This was where the big companies would show off their best and most promising new titles to wow potential buyers, and Sega always had a massive footprint. Virtua Fighter grabbed the attention of everyone who passed, due in no small part to the massive Super Megalo machines running the game and facing directly along one of the main North-South aisles, right next to one of the main entrances.

We are lucky to have some amateur video of the gameplay:

{{< youtube rWD7SxtyHOo >}}

![from *Amusement Sangyō, 1993 September*](img/vf_amshow_gameplay_amusement_sangyo_199309_web.jpg)

![from *VF: The Beginning*](img/vf_amshow_wide.png)

![from *EGM #51*, 1993 October](img/vf_ringout_egm51.jpg)

![Official Sega promo shots](img/vf_amshow_promo2.png)

![Official Sega promo shots](img/vf_amshow_promo1.png)

We can see the roster is unchanged since July, aside from some renaming. The RING OUT (and presumably other messages like DRAW) have been changed from Japanese to English, as we can see from the EGM shot (and from the footage, if you watch the cabinet that is off screen to the right).

It looks like the backgrounds were still in a bit of a transitionary phase. Several of the shots have backgrounds that are not used in the final game, though they remain in the data. The promo shot above with Shiba and Willy, for example, uses this background:

![](img/vf_unused_bg_bank2_pkg10_1cd13c.png)

The wide shot above of all the occupied machines also shows this unused background:

![](img/vf_unused_bg_bank2_pkg09_1ba380.png)

It turns out these and other unused backgrounds in the game's data were actually pulled from Virtua Racing and given some minor edits. See the [Unused Backgrounds](#unused-backgrounds) section below.

Aside from that, the game looks very close to the final version. Various reports and interviews indicate that the game drew constant attention, with seats rarely free and crowds occasionally completely blocking the machines.

As expected, Virtua Fighter drew much praise for its smooth animation and next-generation CG - but one complaint kept cropping up: the characters were not unique. The GAMEST reviewers made their opinions clear after the show:

{{< quote cite="KAL, *GAMEST #101,* p.53" >}}
キャラが8人もいるのに、ポリゴンだからみんな同じように見えてしまう。やってることがみんな同じなのも…
---
There are eight characters, but because they're polygons they all look the same. And they all do the same things…
{{< /quote >}}

{{< quote cite="ずるずる Zuruzuru, *GAMEST #101,* p. 53" >}}
キャラクターに個性がなく、闘いに充実感が足らないようだ。
---
The characters have no individuality, and the fights seem to lack substance.
{{< /quote >}}

{{< quote cite="石井ぜんじ Ishii Zenji, *GAMEST #101,* p. 55" >}}
ショーの段階では各キャラ間にあまり性能の差がみられませんでしたね。
---
At the show stage there wasn't much difference in performance between the characters.
{{< /quote >}}

In a world where QCF fireballs and gravity-defying spinning kicks dominated the fighting game scene, Suzuki and Ishii's vision of a realistic and evenly-matched battle of joysticks had failed to come through.

The game then began its trade show world tour: Amusexpo in Paris in September; AMOA in Anaheim, California in October; IAAPA in Los Angeles in November; then ATEI in London in January. Reports varied per show, but it was generally well-received wherever it appeared.

## The Rush to The Finish

A release date had not been announced at the show, but the overwhelming positive response undoubtedly meant the business side of Sega wanted to get the game to market as quickly as possible. But the complaints had been heard loud and clear by the AM2 team.

{{< quote cite="SUZUKI Yū, *GAMEST #117,* p.133" >}}
ショーで発表したとき絶対売れるぞと思っていたんだけど、あそこで個性がないとかさんざんいわれて。やってもらえばわかるのに。あそこで**計画を変更して無理矢理8人の性格づけを始めたんです。**かなり後半に無理がかかったわけですよ。8人やっとの思いで性格づけをした。技も変えたから強さのバランスを取るのも大変だった。ジェフリーとウルフが弱くてね。
---
When we exhibited it at the show I thought it would absolutely sell, but there we got told over and over that it had no individuality. Even though you'd understand if you just played it. At that point **we changed the plan and forced ourselves to start giving the eight characters their own personalities.** A great strain was put on the back end of the schedule. We just barely managed to flesh them out in time. And because we changed the moves as well, balancing their strength was hard too. Jeffry and Wolf ended up weak.
{{< /quote >}}

I think Suzuki's quote is telling: "we *changed the plan* and *forced ourselves* to give the eight characterization." I've cut-and-pasted his quotes for brevity, but I recommend reading the whole interview in GAMEST #117. He sounds frustrated that with so little time left before release and against his original idea, they now had to "individualize" each character. 

The game became the top priority for AM2. Projects were put on the back burner for existing members and new hires were brought on.

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi,* p.41" >}}
そこから開発チームの人数が一気に増え、私がモーションの作り方をほかの人へ教えることになりました。しかし、私が納得できるモーションを作れる人は、なかなかいないことが分かったんです。
---
**From then the team suddenly grew,** and I was made to teach others how to make motion. But it turned out there was hardly anyone who could make motion I was satisfied with.
{{< /quote >}}

{{< quote cite="KATAOKA Hiroshi, *Virtua Fighter 20th Anniversary website, Interviews*" >}}
初代VFの頃の私はまだ新人でVFチームのスタッフではありませんでしたが、VF開発の最後の頃はAM2研が総掛かりでとりかかっていたので、私もロケテストの手伝いなどをしていました。
---
For the first VF, I was still a newcomer and not on the VF team, but toward the end of VF's development the whole of AM2 R&D was thrown at it, so I helped with things like the location test.
{{< /quote >}}

Aside from some polish, such as the serif fonts for coinage and Press Start and the finalized background art, all of the changes made in the rush to the finish line were related to the characters in one way or another. The game and its engine were solid, but as we'll see, there was a clear drive to expand on not only the play style of each character, but the larger setting of the game.

### Expanded Roster

The complaint was that the characters were not unique enough, so the first decision was to... add more characters?

![](img/vf_akira_white.png)

One of the tasks given to the team was to come up with a "main character," a face to associate with the game. This resulted in the biggest change: the addition of a new playable character, Akira.

At the same time, it was reported that Shiba had brought in the least income at the location test. Instead of being cut, he was renamed to Majido Ab Dul and demoted from being a playable character.

The abandoned US soldier character concept was revived and given a refresh, which introduced Jeffery Buckman to the cast.

And a design competing with Akira for the main character was further evolved into Ryūshōji Takeru, a kind of "dark" Akira.

![](img/vf_mid_bosses.png)

Together, these three were the "bad guys" who acted as mid-bosses.

The Korscol brothers were also added as adversarial characters as part of a new story setting that was being drawn up.

![](img/vf_korscol_bros.png)

We'll look closer at all these characters in the [Character Evolution](#character-evolution) section below. Just know that most of the planning in this final sprint to the end was done with the intention of 8 playable characters (Tao (Lau), Pai, Wolf, Willie (Jeffry), Sarah, Jacky, Kage, and newcomer Akira) along with three mid-bosses (Jeffery B., Takeru, Majido), three final bosses (the Korscol brothers) and a Bonus Round boss (Dural).


### Gameplay Changes Per Character

{{< quote cite="'K' (programming), *GAMEST #117,* p.121" >}}
ショーの時点で大体決まっていたので、あとはバランスや個性を出したかった。ショーに出したときはキャラの顔や体は別々だけど技は同じだったので、特殊技などで差別化をはかろうということで。
---
At the time of the show it was mostly settled, so after that what we wanted was to bring out the balance and the individuality. When we showed it at the show the characters' faces and bodies were different from one another but the moves were the same, so the idea was to differentiate them by means of special moves.
{{< /quote >}}

The data still looks like that. Each character has an *action table* of 187 slots covering every basic action related to their current status: standing, walking, guarding, getting hit, falling down, getting up, and so on. It also includes simple attacks, like single button punches and kicks. In the final game, 46 of those slots point to the exact same animation for every character, and another 51 are empty for everyone. Only 90 - less than half - actually vary from fighter to fighter. That shared core is what's left of the one moveset everyone used in previous versions.

And that was intentional. For Suzuki (and likely Ishii), the fighters weren't meant to be "characters" in the first place:

{{< quote cite="SUZUKI Yū, *GAMEST #117,* p.133" >}}
本来僕がやりたかったものをいうと、**今のバーチャファイターは、「2」であって「1」はプレイヤーがそのまま出るタイプにしようと思っていたんです。**本当は「2」でやろうとしていたことを「1」でやってしまったから時間的にも難しくなってしまったんですよ。
---
If I say what I originally wanted to make: **the Virtua Fighter that exists now is "2", and for "1" I had intended a type in which the player comes out just as they are.** Because we ended up doing in "1" what we'd actually been going to do in "2", it became difficult in terms of time as well.
{{< /quote >}}

In other words, the eight fighters were meant to be stand-ins for the player, and the personalities were supposed to wait for a sequel. When the show changed the plan, the sequel's work got pulled forward into the last few months of the first game.

As we [mentioned earlier](#players-not-characters), unlike other fighting games, the VF fighters do not have a per-character stat block with numbers for speed, power, defense and so on. Health is the same for both players, as defined by the game's difficulty; damage is stored with a move, not with the character who did it. As Ishii said, "the motion itself is the game system and the game balance."

Thus, "characterization" was a matter of special moves layered on top of the (mostly shared) basic actions. In this case, a special move is one that comes from multiple input commands: P+G, P+K+G, 46P, 3P, etc. Each supported input pattern/combo is mapped to a 50 slot *command table,* with each character having their own. Those tables are notably uneven.

| Character | Move list | Special moves |
|---|---|---:|
| Dural | `0xFDBF76` | 28 |
| Kage | `0xFDBB5C` | 13 |
| Jeffry | `0xFDC390` | 12 |
| Wolf | `0xFDBE18` | 8 |
| Sarah | `0xFDC0D4` | 8 |
| Pai | `0xFDC232` | 7 |
| Jacky | `0xFDB9FE` | 7 |
| Akira | `0xFDC7AA` | 7 |
| Lau | `0xFDB8A0` | 5 |
| Majido | `0xFDBCBA` | 0 |
| Jeffery B. | `0xFDC4EE` | 0 |
| Takeru | `0xFDC64C` | 0 |

Dural has more than three times the moves of a typical fighter (which makes sense, at least, as she is the final boss), and Lau has the fewest of anyone. There's no symmetry to it, which is what you'd expect from moves added by hand, one character at a time, against a deadline.

The three cut characters have none at all: their lists hold a single placeholder entry, identical across all three, which seems to indicate they never had any serious balancing work done.

Where the animation data is stored also tells a story. Motions 1 through 242 are in the mask ROMs, which had to be finalized before they were ordered from the factory. Motions 243 through 882 are in the EPROMs, which could be reburned up to the day the boards shipped, and they use a slightly different data format. Of the 46 animations shared by every character, 39 are in mask ROM. Of the special moves for the eight playable fighters, 82 out of 95 are in EPROM. This lines up neatly with the basic set being finished first and the special moves arriving late.

Some of this "characterization" happened at the code level. Pai's reversals are a good example of that. The engine has a dedicated reversal system, with its own fighter states for "reversing" and "being reversed", and the code that pairs them up works for any two fighters. *But only Pai can use it:*

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00ff04a8: cmp.b   #0x7, 0xc[-0x50[R19]]   ; this fighter's character slot == 7 (Pai)?
00ff04ae: bne     0x00ff04f2              ;   no -> skip the reversal bits entirely
00ff04b0: mov.h   -0x1c[R18], R0          ; opponent's facing angle...
00ff04b4: sub.h   R15, R0                 ; ...minus the bearing between the two fighters
00ff04b7: sub.h   #0x6aa4, R0
00ff04bc: cmp.h   #0x2aa8, R0             ; within 180° ± 30°, i.e. facing Pai?
00ff04c1: bh      0x00ff04f2              ;   no -> skip
00ff04c4: test1   #0xd, -0x36[R18]        ; opponent's attack is active?
00ff04c9: be      0x00ff04f2              ;   no -> skip
00ff04cb: test1   #0x1, -0x36[R18]        ; and its hit data is loaded?
00ff04d0: be      0x00ff04f2              ;   no -> skip
00ff04d2: cmp.b   #0x2, 0x640[R18]        ; attack class 2 (kick)?
00ff04d8: be      0x00ff04eb
00ff04da: cmp.b   #0x1, 0x640[R18]        ; attack class 1 (punch)?
00ff04e0: bne     0x00ff04f2              ;   neither (e.g. a low punch) -> skip
00ff04e2: set1    #0x19, R10              ; bit 25: a punch Pai can reverse
00ff04e9: br      0x00ff04f2
00ff04eb: set1    #0x18, R10              ; bit 24: a kick Pai can reverse
00ff04f2: mov.w   R10, 0x156d[R19]        ; store this fighter's rel_flags
</pre>

While every other move in the game, throws included, is looked up in the command table mentioned above, the reversal check instead starts with a hard-coded test for Pai's character slot (cmp.b #7 at 0xFF04A8). Her two reversals, one against punches and one against kicks, are written directly into the code as fixed values. It's a general mechanism, wired to a single character by hand rather than through the data the rest of the moveset uses. Her reversal animations also sit in the late-added EPROM half of the motion data.

There are about fifteen places in the gameplay code that check for a specific character and do something different, instead of reading it from that character's data. Some of the more interesting ones:

#### Kage hangs in the air longer

The jump code checks for Kage's slot and gives him 44 ticks of air time instead of the 36 everyone else gets. There's a separate table for jump distance, so this could easily have been data, but it wasn't.

#### Lau knocks people higher

When one of Lau's hits launches an opponent, the hit code checks for him by slot, tilts the launch angle up from 45° to about 53°, and adds 20% more launch energy. In MAME, the same kick sends Jacky up 75% higher and keeps him in the air three ticks longer when Lau throws it than when anyone else does. He doesn't land any further away; the extra goes into height and hang time, not distance.

#### Wolf and Jeffry can grab from further away

The standing throw range is 1.5 for everyone, unless the attacker is Wolf or Jeffry, in which case it's 1.6.

#### Wolf borrows someone else's throw

If Wolf's 46P connects, the code chains it straight into a throw by posting motion 113, an animation from Jeffry's and Dural's move lists. Wolf has no entry for it in his own tables at all.

#### Kage's pounce is picked in code

When Kage attacks a downed opponent, the game ignores his move table and chooses between three animations by distance. One of them exists nowhere in the data; it's only ever referenced from this piece of code.

#### Jeffry's throw combo

His 236P+K+G throw only becomes available for 10 ticks after his 2K connects, and that window is a hard-coded check rather than anything in his move data.

The increasing number of changes meant that the game would naturally become unbalanced, so compromises had to be struck. Akira, for example, is a practitioner of Hakkyokuken, a style of martial arts that has no throws. Suzuki didn't want Akira to have any either, but the balance testing demanded otherwise. Akira ended up with three: 4P, 16P, and 43P+K. They're bolted on in a way that shows, too. Every other playable character has a basic Punch+Guard throw; Akira's P+G slot is empty, and his throws exist only as command moves. Suzuki was still unhappy about it after release:

{{< quote cite="SUZUKI Yū, *GAMEST #117,* p.135" >}}
八極拳には投げはないですからねえ。調整しきれなかったからバーチャ「1」では入ってしまっているわけだし、やはり無いものは入れたくない。投げを外したからといって弱くなることはないです。強いものは強いですから。
---
There are no throws in Hakkyokuken, you see. It's in Virtua "1" because we couldn't finish the balancing, and I really don't want to include something that isn't there. Taking the throw out won't make him weak. What's strong is strong.
{{< /quote >}}

(Virtua Fighter 2 kept both of Akira's 16P and 43P+K throws and gave him a P+G throw on top of them.)

Suzuki also cites Jeffry and Wolf as two fighters who were troublesome to get right:

{{< quote cite="SUZUKI Yū, *GAMEST #117,* p.133" >}}
ジェフリーとウルフが弱くてね。この2人が負けた夢をよく見ましたよ。ジェフリー、ウルフが泣いているんですよ。そればかりが気になって。期限は近いし、このままでは発表できないし。やっとの思いで強くしたその日、夢に2人が出てきて、勝って笑っていたんですよね。
---
Jeffry and Wolf were weak, you see. I often dreamed of those two losing. Jeffry and Wolf, crying. It was all I could think about. The deadline was close, and at this rate we couldn't release it. On the very day we finally managed to make them stronger, the two appeared in my dream, winning and laughing.
{{< /quote >}}

Jeffry and Wolf are the two who get the hand-coded throw range boost. We can't say for sure that one caused the other, but a quick 0.1 added to the throw range in the code for these heavyweight characters is a fair "quick fix" when the balance testing turns up a problem and there's no time left to rework the data.

There are code patches outside of the fighting too. Pai has her own losing pose, which is picked by a hard-coded check rather than her animation table; Stage 8 swaps to Akira's ring if either fighter is Akira; Lau, Jeffry, and Akira each get their own bit of code for specific hair or sash movement.

To be very clear, none of this is wrong or a sign of inefficient or unskilled programming, but it isn't what you build when you plan for eight distinct characters from the start. It's what happens when you have eight nearly duplicate characters and a countdown measured in weeks to find ways to tell them apart.

### The Buchanan Connection

We're going to take a slight detour, because it sets up some important context for this time frame. Let's talk about Jeffery. Not the Australian fisherman with a shark vendetta, but rather the soldier character cut from the game.

![](img/gi_jeff.jpg)

{{< quote cite="NAKAJIMA Yasushi, *VF: The Beginning*" >}}
G.Iですね。このキャラはなんでいなくなっちゃったかというと、これはジェフリーの前身なんですよ。話せば長くなるんですが・・・。以前、**米海兵隊だったジェフリーというデザイナーがセガに入社したんです。彼がマッチョな体格の持ち主で、じゃぁ、ジェフリーをモデルに一体作ろう**、っていうことになったんですが、いろいろあって・・・結局はアッチに落ちつきましたね。
---
That's G.I. As for why this character vanished — he's the predecessor of JEFFRY. It's a long story... **A designer called Jeffery, formerly of the US Marine Corps, joined Sega. He had a macho physique, so it was decided we'd build a body modeled on Jeffery** — but for a variety of reasons... in the end we settled on the other one.
{{< /quote >}}

The designer he is referring to is [Jeffery Buchanan](https://segaretro.org/Jeffery_Buchanan), who joined AM2 in September 1993. His CV on LinkedIn indicates he was in the Marine Corps before joining Sega, matching Nakajima's description. Buchanan was a designer/artist on the team, though he does not give details about what exactly he worked on in Virtua Fighter.

Nakajima's statement is slightly incorrect. The picture he's talking about is not G.I., but rather the later Jeffery model. G.I. was in the June 1993 build, as we'll discuss in the later [Character Evolution](#character-evolution) section, but did not survive into the revamped July 1993 build with the near-final roster. So when Nakajima says they modeled a character on their image of Jeffery Buchanan, it more likely means they revived the soldier character concept with his arrival and then gave him a new design.

Now, that's just a comment from one staff member which isn't repeated anywhere else, so we have to take it with a couple grains of salt. But consider that the character's full name is *Jeffery Buckman.* That's quite a similarity to the name of Jeffery Buchanan on whom he is said to be based.

If Buchanan's resume is accurate (and it likely is), he joined AM2 in September 1993 - after the AM Show. And if Nakajima's anecdote is true (which it *probably* is), then the Jeffery model is based on Buchanan. Thus, **any materials with the Jeffery character can be dated to September 1993 or later.**

And that's important, because it tells us pretty definitively that things like the storyline and the wacky bonus stage proposals that we're going to see next were part of the post-AM Show "scramble" and not from earlier in the timeline.

### Early Storyline

As we [discussed above](#initial-design-philosophy) when looking at interviews with Suzuki and Ishii, the original vision for the game seemed to be a refined simplicity, where players squared off with visually distinct but otherwise equally matched characters to determine who was simply more skilled with a joystick. There was no contrived motivation for the characters, no storyline to propel them from stage to stage - it was pure gameplay.

But it seems part of the push to "characterize" after the AM Show included world-building. A storyline was concocted, leaning into the fighting game trope of "a world-wide tournament hosted by a shadowy organization."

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


>**About The "Red Scorpion" Secret Society**
>
>The secret society Red Scorpion is an evil organization born in the days of the former Soviet Union. Its chief aim is to plunge the world into chaos and rule the whole world from the shadows.
>
>The former leader, Sosariev, was an evil master scientist — so much so that he went as far as building a nuclear submarine. In his later years Sosariev threw himself into research on cyborgs. It is said this was to obtain an ageless, undying body, but he died without seeing it completed. Rumor has it that he got as far as human experiments in agelessness and immortality, but because the result was ultimately incomplete, he entrusted the rest of the research to the scientists under him and put himself into cryogenic sleep.
>
>Rekka, eldest of the three Korscol brothers, who succeeded his father, has been using the cyborg technology to create the world's strongest combat soldiers and send them to battlefields around the world. That requires people with tough, powerful bodies, and to find them he pulls the strings from behind the scenes and holds the World Fighting Tournament.

![](img/vf_storyline1.jpg)

![](img/vf_storyline1_en.jpg)

Note that the Russian names are just a guess. We only have the katakana to work from (KORUSUKORU, SOSARIEFU, REKKA, SUKOA, ION) so their proper spellings and the native pronunciations are uncertain.


{{< quote cite="NAKAJIMA Yasushi, *VF: The Beginning*" >}}
赤蠍3闘士は、もともと中ボスって感じで考えていたんです。でも、これもありがちだったので。
---
The three Red Scorpion fighters were originally conceived as mid-bosses. But that was a bit of a cliche too, so...
{{< /quote >}}

The chart shows that those three mid-bosses would be Majido, Takeru and Jeffery Buckman. We'll discuss them further in the [Character Evolution](#character-evolution) section, but it is worth noting that all three of them have character select screen data leftovers, so it seems they would have been unlockable as playable characters.

In that same panel in *The Beginning,* Nakajima supposes the storyline was dropped because it was clichéd, though his wording is notably noncommittal (「うーん、ありがちだったからではないでしょうか。」 - "Yeaaah, maybe it's just because it was such a cliché."). A more pragmatic reason might be that Jeffery B., Takeru, and the Korscol brothers simply wouldn't be ready in time, with balanced gameplay and voice clips and so on. (Majido is the exception, as he was basically finished from the location test period.) The storyline involving them was subsequently dropped.

Nakajima also commented that the Red Scorpion concept is the basis for the later [Judgement 6 storyline](https://virtuafighter.fandom.com/wiki/Judgement_6).

### Bonus Round Silliness

Among the most jarring materials included in the VF 30th Anniversary collection are these mockups of variations of the "Bonus Stage" - which in Virtua Fighter parlance refers to the final stage, where one normally fights Dural.

We know these are from the "final rush" to fill out the game with "character," due to the presence of Jeffery B. and the rename of Willie to Jeffry. Sure, that's not confusing...

![](img/vf_bonus2.jpg)

Upper image:

>最終ステージ  ジェフリーの場合
>
>Final Stage for Jeffry

Lower image:

>憎いサメと最後の戦い!! 
>
>The final battle against that abominable shark!!


>船をかえせ!!
>
>Give me back my boat!!

I mean, the images speak for themselves. In later games, Jeffry's backstory is fleshed out further: he seeks to defeat the one creature that bested him, the eight meter long Satan Shark. The basic concept was around since the first game, it seems, though the use of Jaws as a placeholder is amusing.

![](img/vf_bonus1.jpg)

Upper image:

>最終ステージ  サラの場合  ジャッキーの場合 
>
>Final Stage for Sarah and Jacky

>サラを洗脳した軍人
>
>The soldier who brainwashed Sarah

>タイムアウトになると F-1が 走ってきて ひかれます
>If the round ends in Time Over, an F-1 zooms by and the two are hit.

Lower image:

>この後 VRと同じエンディングが 始まります。
>
>After this, the same ending from VR starts.

>1位ジャッキー / 2位ウルフ / 3位ジェフリー
>
> 1st Jacky / 2nd Wolf / 3rd Jeffery

While still being firmly in the realm of "this is just silly," this is also pretty interesting. We have two direct references to Virtua Racing here: the Bay Bridge stage and the ending. We've also got Jeffery as a character here, though his name is written as JEFFRT for some reason? Once is a typo but twice is suspicious. Maybe the decision to rename Willie had happened but the "original" Jeffery was not yet cut, and the JEFFRT is some kind of differentiating spelling...? Or maybe they misread Y as T... twice?

And at first this seems to reinforce Jeffry's "revised" status as a boss character. He's identified as the one who brainwashed Sarah, so facing him in the final round makes sense. But... he's shown in the Player 1 slot, in both screenshots...?

I understand these are mockups, just ideas thrown at the wall to see if they stick, so we shouldn't give them too much weight, but man, the number of times I said, "what...?"

Now, it's safe to assume these concepts didn't get very far. But there *is* an F-1 car model brought over from Virtua Racing, and all signs point to it being done intentionally and not being an overlooked leftover. We'll say more about the model itself in the [Unused F-1 Car and Abstract Effects](#unused-f-1-car-and-abstract-effects) section below, but was the reason it was added in the first place part of the Jacky/Sarah ending where they get hit by an F-1 car...?

We can only speculate. I can't lie, though, I kind of want to live in a world where Virtua Fighter goes completely off the rails in its last round.

### Toy Mode

There is an intriguing section of the AM2 round-table interview in GAMEST #117.

{{< quote cite="GAMEST #117" >}}
E: 話は変わりますが**トイモード**というのがあるんですよ。オモチャの世界というか、積み木で手足ができていたり、ハートの形でキャラを作ったりしてたんですよ。夏ごろに、どっちがいいかなんて時期もあったんですが。
GAMEST: 結局は日の目を見ることがなかったんですね。これからもないんですか？
K: ないでしょうね。そのトイモードの対極にあるのが、デュラルのような**リアルなキャラ**なんです。どっちの方針で行くか迷ったんですけど。
I: ボーナスステージでアキラとハートが闘ったりしてね。四角い積み木の奴なら胴体にSEGAとか入ってたりして。
GAMEST: 2を作るとして、トイモードの遊び心を反映させたいというのはありますか。
T: それはないですね。やるなら徹底的にトイモード。今の中に入れるみたいなことはしたくないです。
---
E: Changing the subject, there's a thing called **Toy Mode**. A toy world, sort of: limbs made out of building blocks, or characters built out of heart shapes. Around summer there was a period when we were asking which way would be better.
GAMEST: So in the end it never saw the light of day. And it won't in future either?
K: I don't suppose so. The polar opposite of that Toy Mode is a **realistic character** like Dural. We were torn over which direction to go in.
I: In the bonus stage, Akira would fight a Heart, and so on. And the square building-block one would have SEGA or something written on its torso.
GAMEST: Supposing you make [Virtua Fighter] 2, is there any wish to reflect Toy Mode's playfulness in it?
T: No. If we did it, it would be Toy Mode all the way. I wouldn't want to slip it into what we have now.
{{< /quote >}}

(Annoyingly, the staff use single letter pseudonyms paired with roles instead of their actual names. E-san is *probably* Ishii Seiichi as the role description most matches what we know he worked on. He likely chose E so as not to be confused with I-san, who is Ikebuchi Toru, the main programmer. T-san may be Tsukamoto Manabu, and as for K-san, well, there are three programmers with a K surname (Kimura, Kobayashi, Kaku), so it's unclear which of the three was present in the interview.)

Ikebuchi mentions this would happen in a bonus round, which continues with what we saw in the [previous section](#bonus-round-silliness): that the devs considered a "silly" take on the game for the final bonus round.

I assumed, like those bonus round mockups, it was something that never saw the light of day, a passing idea that the devs toyed with (heh) but never took too seriously.

But as it turns out...

{{< youtube wM1pyELRpjI >}}

This is `FUKUOKA.MOV` from, once again, *VF: The Beginning.* It is a brief clip of the video Sega had playing for their "How a 3D Real-Time CG Game Gets Made" exhibition at Manga Media World '95 in Fukuoka on August 12th, 1995. It features brief animations of various characters fighting. Akira is present, so we know this comes from late in the development timeline.

The characters cross fade into each other and posed skeletons are shown, perhaps highlighting that animations can be applied to any character model with the same armature. But watch the fade at 0:30 and again at 0:44, and we see colorful non-human characters fighting, apparently made of circles and hearts.

{{< youtube RiNxIBJFBCo >}}

Luckily, those same clips were re-used in part on the *VF 10th Anniversary: Memory of Decade* DVD as an example of the early stages of the game, giving us a higher-resolution look at them.

The characters appearing in the video are all from the final roster, so we know this was part of that late, post-AM Show development period.

There is no sign of these models in the data, but my feeling is that they never really made it past this demo phase.

In any case, because the characters are so simple, we can attempt to reconstruct them with a fair degree of accuracy:

{{< video "video/vf_toy_block_reconstruction.mp4" loop >}}

{{< video "video/vf_toy_heart_reconstruction.mp4" loop >}}

They're not perfect, but I think this gives a pretty good idea of what they looked like.

### Other Last Minute Changes

One of the more notable last minute changes was the default colors for Akira and Jacky. In the final game, Akira's gi is black, with the alternate color being white. Jacky's default is a brownish red with the alternate being black. When asked about the reason for this:

{{< quote cite="NAKAJIMA Yasushi, *VF: The Beginning*" >}}
そりゃもう、黒の方がカッコイイからです。アキラは黒でいこう!って、リリース直前に決まりまして。
---
Because black just looks cooler. 'Let's go black for AKIRA!' — it was decided right before release.
{{< /quote >}}

He also confirms that Jacky was changed for the same reason.

As a result of this late change, there are many materials from the time of the game's release with images featuring Akira in his white gi and Jacky in his black outfit.

### The Final Change: A Reduced Roster

While the designers were coming up with cliched storylines and shark fights and characters made of abstract shapes, the programmers and testers were working hard to get the game as balanced as it could be. This likely took most of their focus and time, and rightly so, because if the core gameplay is broken, you don't have a game to sell.

I think with the end of the year looming and upper management no doubt pushing them to get the game shipped and sold while it was still hot, the team realized they would not have time to work on the *six* additional characters (Jeffery B., Takeru, Majido, and the three Korscol brothers) that would also need their own special moves and balancing.

The choice was made to keep Virtua Fighter to the eight main characters, with only single player and versus modes. This was, in my opinion, the correct choice in the end. The original vision for the game, after all, was simplicity: a battle to determine who was more skilled at controlling their avatar on the screen, not who had the stronger character.

That vision was muddied a bit at the end by the perceived need to distinguish each character's fighting style, but I think that ended up being an important part of the game's success in the end. After all, you couldn't have the rise of tetsujin like [Shinjuku Jacky and Ikebukuro Sarah](https://virtuafighter.com/media/ikebukuro-sarah-vs-shinjuku-jacky.1020/media) who specialized in one character if they all played the same.

The game released to the public in early December 1993:

{{< quote cite="*Coin Journal,* 1994 January, p.265" >}}
今期一番の注目商品となった同機。セガ社直営ロケから徐々に導入され、12月中旬頃には各オペレーターのロケでも見られるようになった。とはいえ、まだまだタマ数は不足状態で「数カ月待ち」だとか…。
---
It became this period's most watched product. It went in gradually from Sega's own locations, and by about mid-December could be seen at other operators' locations too. Even so, units are still scarce, with talk of a "wait of several months"…
{{< /quote >}}

Many operators were hesitant to spend the money and space on the hefty Super Megalo the game was released on, but as the Astro City version was released early in 1994, the game began to appear in more locations. And the rest, as they say, is history...

# Character Evolution

Now that we have gone through the evolution of the game as a whole, let's look at how the individual characters changed over time.

There are many images of early 3D character models, but they are often presented with questionable and even contradictory notes about how they were used and when they appeared in the development timeline. Here we will look at all the major characters that have appeared through development and how they evolved or went extinct.

## Sketches

There are dozens of hand-drawn pre-production sketches of character designs along with interesting notes, but there's a few too many for us to get into here. We're going to focus primarily on the evolution of the 3D models in particular, referring back to the 2D artwork only when it provides some context.

I highly recommend that those who are interested in the earliest sketches and designs of the characters check out the [VF5 30th Anniversary Edition](https://store.steampowered.com/app/3112260/_Virtua_Fighter_5_REVO_World_Stage/) which has bonus content including a PDF with all sorts of planning materials. There are additional pieces of art not covered there in the *VF: The Beginning* CD-ROM, if you can get a copy of it, and in *Virtua Fighter Maniax.*

## A Character Prototype in Virtua Racing?

Virtua Racing has a number of intriguing leftovers in its data, but perhaps the most interesting is this:

{{< video "video/vr_fig44_posed_web.mp4" loop >}}

It's an unused humanoid figure, distinctly robotic with its bulky chest. It doesn't quite match the shape or style of the 100 polygon Blue fighter above, but with the yellow face and the overt simplicity, I can't help but wonder if this Virtua Racing model was used as a base for what became the models we see in this first prototype.

There is actually a significant number of unused human models in Virtua Racing that may be directly or indirectly related to the testing done for Virtua Fighter. We'll take a closer look at them when we inevitably examine VR someday in a future article...

## Red and Blue

The two earliest characters were Red and Blue, first appearing in that December 1992 milestone. The initial models were essentially a loosely connected collection of boxes, but they were refined for future builds. We see them next in the June 1993 footage. We have a high resolution picture of Red this time, but not Blue:

![](img/vf_red_model2.jpg)

![](img/vf_blue_model2_01.jpg)

![](img/vf_blue_model2_02.jpg)

![](img/vf_blue_model2_03.jpg)

It seems that these June 1993 models had two versions, and it's unclear which is newer and which is older. For example, here is the "alternate" Red and Blue:

![](img/vf_test_red_blue.jpg)

Red is distinctly different from the June build, with full length pants and a kind of tight suspenders. We can also see that Blue is different: though he retains the colorful hat, he now has a white shirt and lacks a chin strap.

On one hand, I'm inclined to think the "alternate" versions are older, if only because the roster changed so drastically by the July version, just one month later. Yet as we'll see with the other alternates, they look more refined, so perhaps they were short-lived updated models...

In any case, Red and Blue did not survive into the July build. Some of their design elements, however, may have been inherited by Jacky; see [his section](#jacky) below.

## Aniki and Anego

Aniki and Anego are another "generic pair" like Red and Blue: Aniki means "older brother" and Anego means "older sister," but in more colloquial terms, it would be like calling them Bro and Sis without any actual family connection. Another way to think of them in terms of their generic-ness is Guy and Girl.

![](img/vf_aniki_199306.jpg)

We do not have a clear picture of Aniki. He appears in the June 1993 footage with a tank top, jeans, red shoes and possibly a flat top. He's actually pretty easy to mix up with G.I. at first glance.

The only labeled image we have is this one from a planning document:

![from *VF: The Beginning*](img/vf_devdoc_tournament.png)

There is also this test model which bears a strong resemblance to Aniki and may be an evolution of his design:

![](img/vf_aniki_model.jpg)

In that post-AM Show rush of new concepts and characters, it seems this design was revived in the form of Kenji:

![](img/vf_1993new_kenji.jpg)

Note the ripped jeans and tank top. The handwritten text above his head reads, "Main Character Type." From there, he may have evolved into Takeru; see [his section](#takeru) below.

As for Anego, we also do not have a decent picture of her from the June 1993 build and again have to rely on captures from the footage:

![](img/vf_anego_199306.jpg)

We can see a short-haired woman with a strapless crop top and bikini bottoms with stockings. The design clearly comes from this early sketch:

![](img/vf_anego_sketch.jpg)

I suppose the skirt attachment would have been too complicated to work into the model.

And like Red/Blue we have an alternate version that looks like a more expressive and refined update:

![](img/vf_anego_model.jpg)

Most sources say Anego is the ancestor of Sarah, though I think that's only true in the sense of both of them fitting the "sexy woman" trope. That said, there is a "missing link" model that clearly combines elements of the face of the refined Anego model above with the blonde ponytail design of Sarah. We'll look at that in [Sarah's section](#sara--sarah).

## G.I. / Jeffery

In the June 1993 build, we have a military character named G.I.

![](img/vf_gi.jpg)

He's easy to mix up with Aniki, but can be identified by his brown boots, green pants, and bright yellow hair. He also appears in planning documents from the time:

![Design for the barcode battle stats preview, with Hattori (Kage) and G.I.](img/vf_barcode_battle_stats.png)

He disappeared with the arrival of the July 1993 build when the newer, "near final" roster didn't include him.

![](img/vf_1993new_jeff.jpg)

However, in the post-AM Show scramble, the American Soldier concept was revived. (We discussed this in more detail in [The Buchanan Connection](#the-buchanan-connection) section above.)

His character model had an update and he was put into the game as Jeffery Buckman:

{{< video "video/vf_botsu_jeffery_set1.mp4" loop >}}

{{< video "video/vf_botsu_jeffery_set2.mp4" loop >}}

Along with Majido and Takeru, he was set up as one of the "bad guys," a mid-boss for the one player game. Though like those other two, he has a full profile card, so it's possible he would have been unlockable or accessible behind an input code.

![](img/vf_profile_buckman.png)

Despite the revival, he was cut again soon after, with his model and graphics still in the game.

## Shiba / Majido

![](img/vf_shiba_199306.jpg)

Shiba was a stereotypical Arabian character, first appearing in the June 1993 build. There he had long white trousers, a long sleeve shirt, and a light green sort of vest. He wears a head scarf and babouche shoes with raised, pointed toes.

![](img/vf_shiba_test_model.jpg)

That design carried over somewhat into a later, transitional test model, but this was replaced with the design first used in the July 1993 build.

In the last stages of development, he was demoted from a playable character to a mid-boss, but was ultimately removed from the final game. His model remains in the game, as well as his voice clips from his time as a main fighter.

{{< video "video/vf_botsu_majido_set1.mp4" loop >}}

{{< video "video/vf_botsu_majido_set2.mp4" loop >}}

And like the other last-minute cut mid-boss characters, he has a full profile, suggesting he may have been unlockable.

![](img/vf_profile_majido.png)

## Takeru

Of the three "new" mid-boss characters introduced near the end of development, one was a redesign of an earlier character and one was an already existing character who was demoted. Only the third, Takeru, was truly new.

Takeru likely evolved from Kenji, a design proposal that specifically called him a "main character type."

![](img/vf_1993new_kenji.jpg)

When the main character became Akira, however, Kenji was reworked into a dark rival for the new hero:

![](img/vf_takeshi_design.png)

>少林寺のスタイル
>Shaolin Temple Style

>打倒アキラ
>Defeat Akira

>（酔拳か蛇拳）
>(Drunken Fist or Snake Fist)

>もしくはムエタイ
>Or maybe Muay Thai

>グレーシー柔術
>Gracie jiu-jitsu

It seems they couldn't decide on a fighting style at first, but eventually settled on his own original "evil" version of Hakkyokuken called Hassatsuken.

{{< quote cite="*Sega Saturn Magazine,* 1995 November, p.186" >}}
【龍昇寺 猛】最後まで晶と主役の座を争ったが、アーケード投入１～２カ月前には左下のマジト、ジェフリーとともに中ボス「赤蠍３闘士」として残っていた。この時の設定は晶の兄弟子で、邪心を持ったため破門され、自ら「八殺拳」を編み出したというものであった。
---
[Ryūshōji Takeru] He competed with Akira for the lead to the very end. One to two months before the arcade release he was still there as a mid-boss, one of the "Red Scorpion Three Fighters," alongside Majido and Jeffry. His setting at that point: Akira's senior fellow disciple, expelled for his evil heart, who devised the "Hassatsuken" himself.
{{< /quote >}}

His design was finalized and he joined Majido and Jeffery B. to form the trio of mid-bosses, before being finally cut near the end of development.

{{< video "video/vf_botsu_takeru_set1.mp4" loop >}}

{{< video "video/vf_botsu_takeru_set2.mp4" loop >}}

And also like the other cut mid-bosses, he has a full profile card intended for the character select screen.

![](img/vf_profile_takeru.png)

## Jacky

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.44" >}}
最初に作ったの[キャラ]はジャッキー（・ブライアント）でした。裕さんから、ドラゴンボールのスーパーサイヤ人をイメージして、と言われたのを覚えています。
---
The first [character] we made was Jacky (Bryant). I remember Yu telling me to picture a Super Saiyan from *Dragon Ball*.
{{< /quote >}}

Jacky is an interesting case. There are a couple of early models with "Super Saiyan" style blonde hair that could arguably be called Jacky prototypes.

![](img/vf_early_jacky1.jpg)

One is the brawler with sunglasses from the first scene in the [Battle Motion Test footage](#test-footage) we looked at earlier.

![](img/vf_early_jacky2.jpg)

And from later in that same video, the brief jump and punch example of what must be the inverse kinematics based animation features a character who comes even closer to the Jacky style.

![](img/vf_early_jacky3.jpg)

But the first time we see Jacky in the context of the game is from that series of renders that look to be improvements on the June 1993 characters, but before the "near final" roster of the July 1993 build. With the black boots, white bracers on his wrists, and a bodysuit with suspenders, his final design is almost in place. The exposed chest and suspender-based bodysuit may have been inherited from the earlier version of Blue fighter, the one seen in the June 1993 footage.

![](img/vf_early_jacky4.jpg)

There is another intermediary design before his final form emerges, where he seems to have inherited a version of the combination chin guard and helmet from the earlier Blue model.

## Sara / Sarah

Though Sarah is associated with Anego in some texts, I would argue that only holds in the context of initially being the token sexy female in the game. The design change was just too different, going from the bob cut brunette to a blonde with a ponytail.

![](img/vf_sara_early1.jpg)

That said there is one render which acts as a sort of "missing link" between the two. Here we can see the shift to the black body suit and the blond ponytail, but with the face of the refined Anego model with the distinctly round and green eyes.

The spelling of her name varies in a couple places, going from Sara to Sarah, but this is almost certainly more to do with non-native English speakers being unsure of the more common spelling with its silent H.

Her new, less revealing wardrobe reflected a personality change too, shifting more towards badass than femme fatale. There was a reason for this:

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.44" >}}
サラは映画『ターミネーター』に登場するサラ・コナーのイメージを膨らませたものです。
---
Sarah expands on the image of Sarah Connor from the film *The Terminator*.
{{< /quote >}}

## Tao / Lee / Lau

Visually, Lau emerged practically unchanged from his original sketches, appearing in all revisions of the game except the earliest prototype up to the final release.

His name, however, went through a couple changes. It seems he was known as Lee for the majority of his existence before briefly becoming Tao in the post AM Show era. He then became Lau at the last minute before release, as we'll see in the [Last Minute Name Changes](#last-minute-name-changes) section.

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.44" >}}
ラウもドラゴンボールの登場人物である桃白白（タオパイパイ）風のキャラクターということで、開発ネームもタオだったんです。なので、娘はパイになりました。
---
Lau, too, was a character in the style of Tao Pai Pai from *Dragon Ball*, so his development name was also Tao. That's why his daughter became Pai.
{{< /quote >}}

![](img/tao_pai_pai.webp)

The resemblance is notable, to say the least. It's easy to see why the name was changed. Actually calling him Tao may have been flying a bit too close to the sun in terms of copyright infringement.

## Pai

There wasn't much evolution with Pai. She first appeared as part of the "near final" roster of the July 1993 build and never saw significant changes after that.

![](img/vf_early_pai1.jpg)

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.44" >}}
そのパイは、お茶のコマーシャルに出演していたモデルの子にインスパイアされて、私がオリジナルのデザインを描きました
---
For Pai, I drew an original design inspired by a girl who was a model in a tea commercial.
{{< /quote >}}

Alas, without a brand name, finding who that model was is likely impossible.

## Willie / Jeffry

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.44" >}}
ジェフリーは当初はウィリーという名前でした。格闘技に詳しい方ならお分かりかと思いますが、“熊殺し”と呼ばれた（空手家の）ウィリー・ウィリアムスから来ています。
---
Jeffry was originally named Willie. Anyone who knows martial arts will get it: it comes from Willie Williams, the karateka known as 'the Bear Killer.'
{{< /quote >}}

But why was he called the Bear Killer? Let me just look that up... HOLY %@#@!!

{{< youtube wCZGbUkabd4 48 >}}

I guess Jeffry's vendetta against the Satan Shark is an extrapolation of Williams' bear fight...?

## Hattori / Yagyu / Kagemaru

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, pp.44-45" >}}
カゲは“定番”の忍者ですが、私がデザインスタッフに『忍者は必要だよ』と言って作ってもらいました。
---
Kage is the 'standard-issue' ninja — I told the design staff 'we need a ninja' and had them make one.
{{< /quote >}}

![](img/vf_kage_early1.jpg)

Hattori too had little change to his design since his original appearance in the June 1993 build. A dark full body costume, a fishnet undershirt, a face mask and hood, and tabi? Yeah, that's a stereotypical ninja, right from the start.

What did change was his name. His original appearance in planning documents called him [Hattori](https://en.wikipedia.org/wiki/Hattori_Hanz%C5%8D), which changed to [Yagyū](https://en.wikipedia.org/wiki/Yagy%C5%AB_Mitsuyoshi) up through the AM Show. Both of those names are commonly associated with ninja in pop media.

For the final release, he was renamed to Kagemaru, shortened to Kage (Shadow) in most places, as part of the evolving storyline where Dural was actually his mother, Tsukikage.

## Wolf

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.44" >}}
ウルフは当時新人だったデザイナーが一晩で考えてきた5案の中から採用しました。
---
**Wolf was picked from five proposals that a then-new designer came up with overnight.**
{{< /quote >}}

![](img/vf_early_wolf1.jpg)

Wolf is another character who changed little from his first appearance in the July 1993 version. The test render shown above gives him a necklace, but other than that, the design is set.

## Yamato / Akira

It seems the search for the "main character" in the post-AM Show overhaul was narrowed down to two designs: Kenji, who we discussed above in the [Takeru](#takeru) section, and Yamato, a judo practitioner.

![](img/vf_1993new_yamato.png)

Yamato won out and evolved into Akira as we know him.

His design (or more accurately perhaps, Yamato's design) was inspired by [Masaaki Satake](https://en.wikipedia.org/wiki/Masaaki_Satake):

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.45" >}}
晶のモデルは、当時K-1で活躍していた佐竹雅昭（さたけまさあき）選手。
---
Akira's model is Masaaki Satake, who was active in K-1 at the time.
{{< /quote >}}

![](img/masaaki_satake.jpg)

There was one minor change to Akira before his release. His original biography card for the character select screen indicated his surname was Ryuzaki. This card was replaced with the one we see in the final game, with a surname of Yuki. We'll have a look at that in the [Biography Stickers](#biography-stickers) section.

Perhaps the name change was related to the development of Takeru and his similar surname of Ryushoji?

## Dural

Dural is interesting, because she was never planned as a character, but over the years has become one of the main faces for the series, second perhaps only to Akira.

![](img/vf_dural.jpg)

She actually began life as a test model for the devs and was only put in as a bonus:

{{< quote cite="ISHII Seiichi, *GAMEST #117,* p.122" >}}
テストのときに人間に近い形でというふうに作ってみたのがあれなんです。で、意外と動きがよかったんでボツにするのは惜しいと思ったんですが、ストーリー的な説明もなくていきなりボスというのもおかしいんでボーナスステージという形で残したんです。
...
もともとはDURALUMIN（ジュラルミン）から取ったんです。
---
That one is something we tried building during testing, as an attempt at a form closer to a human. It moved unexpectedly well, so it seemed a waste to scrap it, but for it to suddenly be the boss with no story explanation would have been odd, so we left it in as a bonus stage.
...
The name was originally taken from "duralumin."
{{< /quote >}}

[Duralumin is a synthetic aluminum-copper alloy](https://en.wikipedia.org/wiki/Duralumin) noted for its increased strength. The connection there is obvious, I think.

That name happens to also be used by a character from Tezuka Osamu's manga *Ribbon no Kishi* and the staff took to calling her "Count Duralumin."

![Archduke Duralumin from *Ribbon no Kishi*](img/count_duralmin.jpg)


# Last Minute Name Changes

The removal of *six* additional characters from the game at the eleventh hour meant not only did their 3D models go to waste, but their name and bio information as well. And not only that, ~~two~~ three characters who did make it to the final were renamed, causing likely unforeseen changes to their name graphics that had to be dealt with quickly.

## Unused Ranking Name Tags and Ordinals

The ranking screen has gold colored headers, matching the character select screen's aesthetic.

![](img/vf_ranking.png)

But the actual text in the listing is a jarring, simple yellow font. It seems that may not have been the case originally.

![](img/name_plates.png)

There is a whole set of character names that go unused, apparently intended for the ranking screen. But when the last minute renames for Tao and Willie came down, they apparently did not have time to make new graphics for them. Thus a dynamic font was chosen.

There is also a whole set of similar gold colored, serif font ordinals that go unused:

![](img/ordinals.png)

Perhaps they decided to not use these to keep the ranking list text consistent.

The name plates, the ordinals, and the ranking headers all appear next to each other in the Bank 3 data, starting at `0x1C43D9`.

## Unused And Quickly Patched Gameplay Names

The names that appear under the health bar during gameplay are preset graphics:

![](img/hud_name_plates.png)

As elsewhere, the gang's all here, including the cut characters. But wait, what about the renamed Lau (Tao) and Jeffry (Willie)?

Well, there is actually a full glyph set for this text:

![](img/hud_name_letters.png)

The majority of these letters are not used. But... let's zoom in a bit and compare Lau and Jeffry to a couple of the other name graphics:

![](img/vf_name_lau_jeffry.png)

Below Akira and Jacky, there is a light blue underline, broken up slightly on either side to give it some "texture." But Lau and Willie don't have that: the line under their name is solid.

As you may have guessed, the solution to the last minute name change was to use the font instead of creating original graphics. Poor Lau and Jeffry (and Dural) don't get fancy name tags.

This full font was probably not created just for the fix (that would have been more work than just creating a couple more name tags). It was probably a remnant of the tournament/league system. As we saw in the [June 1993 build](#running-in-tournament-mode), players could enter a name in this mode and it would be displayed below the health bar during the gameplay.

## Biography Stickers

The two previous examples feel like they were compromises and quick fixes, something that hadn't been considered when the choice to rename was made.

But the character select screen, with the character name in a big font and a full bio below it, had real attention paid to it.

Likely to save on video memory, there is one gold background for the P1 and P2 side where the profile card goes, with the profile text itself (transparent and anti-aliased) layered on tope. We've manually composited the example below for readability.

First let's look at the profile for Lau:

![](img/vf_profile_tao.png)

But of course, that's not how it appears in the game. That's because the game draws over the old name with a "sticker":

![](img/vf_sticker_lau.png)

The other name change victim, Jeffry, has the same situation. Here is his profile graphic in the data:

![](img/vf_profile_willie.png)

It's his older name, Willie Roberts (occasionally spelled Willy). The game places this "sticker" over it:

![](img/vf_sticker_jeffry.png)

And, yes, there was a third character rename, but it's a surname. Before he was known as a Yuki, he was Ryuzaki Akira.

![](img/vf_profile_ryuzaki.png)

In this case, however, there is no sticker. There is a whole second profile graphic for Akira with the only change being his last name. 

While the "stickers" appear in the ROMX section (which implies they were later changes, after the mask ROM cut), the corrected Akira profile text appears immediately after the old one in bank 3. So the rename for Akira probably happened pretty quickly after his addition to the roster.

The hardest of hardcore Virtua Fighter fans may notice something else strange about the Lau and Jeffry profiles: the blood types are incorrect. In the final game, Lau is listed as type B and Jeffry as type A, but we see the opposite in the cards above. Indeed, it wasn't just the names that changed at the last minute:

![](img/vf_sticker_blood_a.png)![](img/vf_sticker_blood_ab.png)![](img/vf_sticker_blood_b.png)![](img/vf_sticker_blood_o.png)

As you can see, there are four blood type graphic "stickers." It wasn't just Lau and Jeffry who had a change, but *more than half the characters:*

| Character | Old Type | Final Type |
|---|---|---|
| Lau | A | B |
| Wolf | A | O |
| Jeffry | B | A |
| Kage | AB | B |
| Sara | B | AB |

In Asia, one's blood type is associated with certain personality traits, similar to star signs in the West. So this was possibly re-aligning the characters with more "accurate" blood types. What each type implies is well beyond my area of knowledge.

# Other Unused Name Graphics

![Bank 3, 0x1D870B](img/vf_old_name_plates_unused.png)

![Bank 3, 0x1D91DF](img/vf_old_name_plates_used.png)

There are a couple sets of name tags in the data that are unused.

The first set is italicized, and was actually used in the [Barcode Tournament mode](#the-am-show-barcode-tournament) that we'll discuss later.

The one without italics may originally be a remnant of the older character select screen that appeared in the July and AM Show versions:

![](img/char_select_3_vfmaniax2.jpg)

And while it is indeed unused in normal gameplay, it is actually used by some unreferenced code: the tournament mode character select:

![](img/vf_tournament_select_dan.png)

Both sets of labels are definitely from a period before the "near final" roster. But there are 12 slots - which would be the final count of characters in that final phase (the main 8 plus Majido, Jeffery B., Takeru and Dural). So perhaps the repeating names were placeholders.

The names themselves are a mess: Jackie instead of Jacky, Willy instead of Willie, Sara instead of Sarah, and -- wait a minute, who the hell is DAN?

As if there wasn't enough name craziness, this Dan name comes out of left field. It appears only in this one label set. There are no strings in the data that match, no other graphics with the name, and I haven't seen it in any magazine screenshots or interviews. It's a mystery.

# Removed Configuration Options

The Game Assignment submenu in the Service Menu normally has nine entries, like so:

![](img/vf_settings.png)

The pointer table for these strings is at `0xFCD000` with the actual text immediately following it:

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

The width of the stage and the maximum player health are both set by the game's difficulty, and the Game Assignment menu displays their value per difficulty level. This seems to indicate those two values were changeable in an earlier version, likely for debugging rather than as planned operator options.

The stage width/max energy settings in the config are not read anywhere in the actual game, though it turns out the other cut options (Replay, Voice, Start Round) have their functionality intact.

Start Round plainly identifies itself as a debug function, setting the initial stage when starting a game. Replay enables or disables the end of round replay, enabled by default. Voice enables or disables the in-game announcer commentary, disabled by default.

Wait, announcer commentary?? Yup! We'll discuss that in [greater depth later](#announcer-commentary), but spoiler: there was an option to have the announcer call out attacks during gameplay.

Removing the start stage as an option is understandable and expected, but I have no idea why they removed Replays and the announcer as toggle options...

There were at least two *more* entries on this page (or somewhere in the game config menu). Among the other sets of "possible value" strings for the options, we have two sets of unused pointer tables and strings.

The first is at `0xFCD150`:

```
NORMAL
TOURNAMENT
LEAGUE
TOURNAMENT BARCODE
```

This is pretty easy to understand. These are competition modes for the machine, replacing the usual one and two player modes. These modes were, of course, removed in the final version, but there are other remnants of them in the data besides this unused configuration option. See the [Competition Modes](#competition-modes) section below for more on that.

And not far below is the second set at `0xFCD1CE`:

```
REAL1
REAL2
TOY1
TOY2
SELECT1
SELECT2
```

This one is a bit more mysterious: REAL, TOY, and SELECT.

We discussed the proposed ["toy mode"](#toy-mode) earlier, and "toy" is such a distinct word that it's hard to imagine these options could be associated with anything *but* that. In the interview discussing toy mode, programmer "K" specifically used the word "real" to describe the opposite of Toy Mode. Perhaps this was the switch: set player 1 or 2 as Real(istic), as a Toy, or let the player Select.

But as we said earlier, there's no sign of anything toy related in the final data, and these strings are unreferenced, so all we can do is guess.

## Technical

The game configuration is stored in a block of 128 bytes within NVRAM, beginning at `0x40FF00`. It is partitioned into 8 groups of 16 bytes each, with entries added sequentially to each group and the tail kept unused, probably for adding related settings later. In other words, the game config data does not run together in a continuous block, but has gaps at the end of groups that do not fully fill out the 16 byte line.

The map of which menu option is stored at which offset in this block is defined at `0xFCCFDC`. It is a seven entry array, one for each of the configurable options on the Game Assignment page. Four of those seven are in the 0x30 group: 0x30 (Match Count 1P), 0x31 (Match Count VS), 0x37 (Enable Continue), and 0x3A (Enable Attract Mode Sound). With 0x3A as the upper bound, we are missing 0x32 to 0x36, then 0x38 and 0x39. That's seven config bytes unaccounted for.

The five removed options are very likely among those. Their menu strings and their config grouping info were removed, but the actual space for them is still reserved in NVRAM. We just don't know which byte does what.

The only way to figure it out is to find that actual functionality in the code and hope it still reads from the config in NVRAM. Well, we're lucky that three of them do just that: `REPLAY` uses byte 0x35 (checked at `0xFE2671`); `VOICE` uses 0x36 (checked at `0xFE0179`); and `START ROUND (DEBUG)` uses 0x39 (checked at `0xFCC9EC`, `0xFE0C2C`, `0xFE3106`).

What about the other two, the Stage Width and Max Health settings? Though they do have space in NVRAM at 0x32 and 0x33 (assumed by matching the ordering of other strings and by the default values), they are not read by any code. Both of these settings were rolled into aspects of Game Difficulty.

That leaves two bytes in the 0x30 row: 0x38 for the [roster select](#multiple-rosters) and 0x34 for the [competition mode](#competition-modes), both of which will be discussed in depth later.

So our Game Configuration bytes in the 0x30 row look like this:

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

There isn't a simple way to restore the entries to the Game Assignment menu; it would require changes in several locations for something that would ultimately just be a visual fix. It's much simpler to just set the values directly in NVRAM.

A caveat though: the config block of NVRAM is verified on startup with a CRC16 checksum of the settings. This means if you want the settings to persist, you will need to go to the test menu, then Game Assignment, set the cheat, then go to Exit. This will apply your NVRAM setting with a properly calculated checksum. If you want to reset to the default setting after you've previously changed it and saved it, do the same process but toggle the cheat on then back off while on the Game Assignment screen to force the value to update, then Exit to save.

A second, related caveat: while the program reads the replay and round start settings directly from NVRAM and thus can be changed with a cheat as the game runs, the VOICE option is instead read once at startup, which sets a gameplay flag that is used as the actual check for whether to use the announcer voice or not. This means the only way to enable the VOICE setting "properly" is to use the NVRAM save routine as detailed in the previous paragraph, so that the CRC check passes on startup. The workaround is to set that gameplay flag directly at runtime, which bypasses the NVRAM setting directly. Either has the same result but the "direct" method is faster, especially if you just want to test it.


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
		<comment>The announcer calls out some moves during gameplay. This requires an NVRAM save to enable.</comment>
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

There is no code in the game that ever sets the two enable bits, so it's unclear how they were originally activated. Only bit 0x00 can actually be raised on a real cabinet, and only with an undocumented DIP switch flipped (more on that [below](#pause--frame-advance)).

The other, more intractable blocker for the debug tools is the fact that all of their calling sites have been removed. That is always a bummer, as it means we can't know for sure where and when they would have been used. (Say it with me: "No reference, no context.")

Well, we're in a bit of luck here. All of these debug tools only make sense if they run during real-time gameplay. So we need to call them from somewhere that only runs during gameplay.

Remember those task names from the [previous section](#task-names)? The task called `ParmD` is responsible for drawing the health bars, the win markers, and the timer, as well as some other current-state bookkeeping. The full meaning of the task is likely "Parameter Display," and since it only runs during a round, that's a perfect place to hook in calls to the debug tools.

The master cheat below diverts the call at the end of the task code to unused ROM space at `0xFFDF00`. There we build a dispatcher with "slots" filled by default with NOPs that can be selectively replaced with individual calls to the debug tool with other cheats. This means you can run any combination of the tools at once, and with the master switch on but no tools enabled, the game behaves exactly as normal.

**tl;dr: Make sure this cheat is on first before using any of the other cheats below!**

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

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00fd9d67: test1   #0x0,-0x80[R25]                 ; test one bit of the status word
00fd9d6c: setf    #0x5,RB0                        ; RB0 = that bit
00fd9d74: jsr     0xff3533{gfx__draw_number}      ; draw 0 or 1
00fd9d7a: movea.w 0xfd9d95,R0                     ; the label for this bit
00fd9d84: jsr     0xff3505{gfx__draw_string}      ; draw it
00fd9d8c: add.w   #0x80,R1                        ; next row
00fd9d93: br      0x00fd9d9f                      ; skip over the string
00fd9d95: "rob_close",0
</pre>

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

The tool's main routine is at `0xFCF954`. It runs the same block of code twice, once for each fighter. Each pass draws that fighter's data column with `0xFCFA81`, draws the move name line (see the [next section](#animation-name-display)), and then runs the controls handler at `0xFCFD8B`:

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00fcf954: mov.w   0x50130c{ptr__fighter_struct_base},R19        ; player 1
;; data column at tilemap 0x700706, move name at 0x701706
00fcf9da: mov.w   0x40bf80{input__latched_current},R5
00fcf9e1: rot.w   #0xf0,R5                                      ; R5 = input bits 16-23, the P1 controls
00fcf9e5: bsr     0xfcfd8b{dead__dbg__manipulate_fighter}
00fcf9e8: mov.w   0x50130c{ptr__fighter_struct_base},R19
00fcf9ef: add.w   #0x1800,R19                                   ; player 2
;; data column at tilemap 0x700750, move name at 0x701750
00fcfa72: mov.w   0x40bf80{input__latched_current},R5
00fcfa79: rot.w   #0xe8,R5                                      ; R5 = input bits 24-31, the P2 controls
00fcfa7d: bsr     0xfcfd8b{dead__dbg__manipulate_fighter}
</pre>

The only difference between the two passes is the rotate count, which selects which player's inputs are passed to the controls handler.

The data dump uses a neat trick. Each row is a load, a call to a print routine, and then the label stored inline immediately after the call:

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00fcfa81: mov.w   -0x62[R19],R0                             ; the value
00fcfa85: jsr     0xfd0044{dead__dbg__print_value_word}     ; print it
00fcfa8b: "xpos",0                                          ; label stored right after the call
00fcfa90: mov.w   -0x5e[R19],R0                             ; the next row starts after the label
</pre>

The print routine uses its own return address to find the label, draws it, then returns to the address *after* the string:

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00fd00c1: mov.w   0x4[SP],R0                         ; the return address points at the label
00fd00c5: add.w   #0xe,R1
00fd00c8: bsr     0xfd00e9{dbg__print_inline_label}  ; draw it
00fd00cb: pop     R1
00fd00cd: add.w   #0x80,R1                           ; next row
00fd00d4: add.w   #0x4,SP                            ; drop the return address
00fd00d7: jmp     [R0]                               ; resume past the label
</pre>

There are three print routines for different kinds of values: a plain value (`0xFD0044`), a speed value scaled through the geometry coprocessor (`0xFD0078`), and a raw value (`0xFD00AB`). A fourth one for floating point values (`0xFD0026`) is never used. All of them begin by testing debug flag bit 0x1A and draw nothing if it is clear. The controls are handled separately, though: with bit 0x1A clear, the main routine skips the drawing and goes straight to the controls handler, so the controls work even without the display.

The labels in the dump also give us the layout of the fighter data structure, which was a big help when working through the rest of the game code.

`0xFCF954` has no callers. The data dump routine is called from just two places, both inside `0xFCF954`, so the whole tool is cut off from the rest of the program at a single point. And as noted above, bit 0x1A is never set anywhere. Like the State Monitor, it was presumably called every frame during gameplay.

Here's the cheat to see it in action. 

The cheat sets debug flag bit 0x1A and calls `0xFCF954` every frame.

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

### Animation Name Display

As part of each fighter's readout, the tool draws one more line further down the screen, which seems to have originally printed the name of the current animation for that character.

The line is drawn from within `0xFCF954`, in each fighter's pass:

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00FCF9BC: mov.w   0x200000{ptr__anim_block__null}, R0
00FCF9C3: movz.hw -0x38[R19], R1                 ; current motion number
00FCF9C7: jsr     0x00ff4370{dbg__motion_name_lookup_stub}
00FCF9CD: movea.w 0x701706, R1                   ; tilemap destination
00FCF9D4: jsr     0x00ff3505{draw_string}
</pre>

The routine at `0xFF4370` was presumably the string lookup for the motion number, but is a single `rsr` (return) instruction in the final version.

Since nothing changes `R0`, it is still `0x200000` when the string is drawn. That address holds a pointer to a block of 50 zero bytes, so the game draws an empty string.

## Pause / Frame Advance

The game has a pause mode along with a single frame advance. Holding P2 Guard and pressing P2 Start pauses gameplay. While paused, P1 Start advances by one frame, and P2 Start resumes.

It also has a feature that makes it a bit more interesting: a breakpoint on reversals. With one of the undocumented DIP switches set, the debugger pauses the game automatically on the next reversal, no button press needed. (Though it should be stated that only Pai has reversals in the game, her Back + Punch counter.)

The only problem is... the part of its functionality that actually stops the system tasks when the pause flags are set is missing.

### Technical

The pause controller code starts at `0xFCFEEE`. It uses six (0x00, and 0x1B to 0x1F) of the seven defined bits in the debug flags word. The pause system is disabled in two ways: the controller code is never called from anywhere and bit 0x1F (the pause system master enable) is never set by any code.

Bits 0x1E and 0x1C are both runtime status bits. Bit 0x1B makes the input code compare button presses against the last game tick rather than the last video frame, so a button held through several paused frames doesn't register as several presses. That's a "quality of life" detail that indicates the system was probably used often. 

Most of the implementation is there. What's missing is the code that actually stops the game while bit 0x1D, the "hold this frame" flag, is set. The pause controller sets it on every paused frame and clears it for exactly one frame when you step, so whatever read it was the thing that froze the game.

That's not something that can be restored easily. It would require changes in several places, and at that point, I wouldn't be comfortable calling it a restoration.

And normally, in that case, I wouldn't release a cheat for it. My goal, generally speaking, is to *restore* functionality, not invent it. In this case, though, it's clear from what remains how the system was supposed to act, and since the cheat was already written, I'm going to go ahead and include it (along with its technical notes) while stating plainly that this is a *hack.*

```xml
  <cheat desc="Research hack: pause and frame-step (reconstructed)">
    <comment>Hold P2 Guard + P2 Start to freeze, P1 Start to advance one frame, P2 Start to resume. Everything stops, the round clock included. With DSW3:2 on, a reversal also freezes it with no button pressed. Needs the Debug MASTER SWITCH on.</comment>
    <script state="on">
      <!-- (A) runs the game's own pause controller every in-match frame. (B), (C) and (D) stop
           the game while the controller holds the frame (dbg__flags bit 0x1D): the task
           dispatcher skips the tasks, the program-state machine (which counts the round clock
           down) is skipped, and the display-list flip is skipped, so the last finished 3D frame
           stays on screen unchanged. The DSW3:2 breakpoint is the game's own: motion__pair_throw
           raises dbg__flags bit 0x00 behind a DSW3:2 test (0xFEAE0B, on its reversal branch,
           act 0x26, not on ordinary throws), and the controller reads that bit at 0xFCFFA4. -->
      <!-- (A) This cheat's body at 0xFFE020, called once per frame from slot 3:
             FFE020  set1    #1F, 5012A4            dbg__flags master enable; the ROM never sets it
             FFE02C  jsr     FCFEEE                 dbg__pause_step_controller: reads P2 Guard+Start,
                                                    P1 Start and P2 Start; sets bit 0x1D
                                                    ("hold this frame") while paused
             FFE032  rsr -->
      <action>maincpu.mq@FFE020=0xF30000001FF48097</action>
      <action>maincpu.mq@FFE028=0xFEEEF3E8005012A4</action>
      <action>maincpu.md@FFE030=0xFFCA00FC</action>
      <!-- Slot 3 of the MASTER SWITCH dispatcher (0xFFDF24): jsr 0xFFE020. Switching off
           clears only this slot. -->
      <action>maincpu.md@FFDF24=0xE020F3E8</action>
      <action>maincpu.mw@FFDF28=0x00FF</action>
      <!-- (B) Task gate at 0xFFE100, entered from task__dispatcher for every task:
             FFE100  test1   #1D, 5012A4            frame on hold?
             FFE10C  be      FFE12B                 no: run the task as normal
             FFE10E  test1   #1F, -80[R25]          task disabled: skip it
             FFE117  be      FFE140
             FFE119  cmp.w   #400100, R25           ParmD (its R25 is fixed)?
             FFE120  be      FFE13A
             FFE122  cmp.w   #400080, R25           Windw?
             FFE129  bne     FFE140                 neither: skip
             FFE12B  test1   #1F, -80[R25]          replay the displaced test
             FFE134  jmp     FE05D1                 back to the dispatcher's be
             FFE13A  jsr     FFDF06                 ParmD: run only the MASTER SWITCH
             FFE140  jmp     FE05D7                 skip this task's resume
           ParmD's resident body hosts the MASTER SWITCH dispatcher and with it this controller,
           so skipping ParmD outright would leave nothing to step or resume; while held it runs
           only the debug slots (0xFFDF06: push, six slots, pop, return), not its HUD or round code.
           Windw only copies a constant 8-dword viewport block into the display list, so it
           runs, keeping a step frame's list complete. JMP leaves the flags alone, so the replayed
           test1 still decides the be at 0xFE05D1. -->
      <action>maincpu.mq@FFE100=0xF30000001DF48087</action>
      <action>maincpu.mq@FFE108=0x80871F64005012A4</action>
      <action>maincpu.mq@FFE110=0x6480190000001FF4</action>
      <action>maincpu.mq@FFE118=0x00400100F439BC29</action>
      <action>maincpu.mq@FFE120=0x400080F439BC1A64</action>
      <action>maincpu.mq@FFE128=0x001FF48087176500</action>
      <action>maincpu.mq@FFE130=0x05D1F3D680190000</action>
      <action>maincpu.mq@FFE138=0x00FFDF06F3E800FE</action>
      <action>maincpu.md@FFE140=0x05D7F3D6</action>
      <action>maincpu.mw@FFE144=0x00FE</action>
      <!-- Hook task__dispatcher's per-task enable test (0xFE05C8, test1 #0x1F,-0x80[R25]):
           jmp 0xFFE100, then three nops over the rest of the 9 bytes. -->
      <action>maincpu.mq@FE05C8=0xCDCD00FFE100F3D6</action>
      <action>maincpu.mb@FE05D0=0xCD</action>
      <!-- (C) Program-state gate at 0xFFE150. The round clock (0x501285) is counted down by the
           in-match program state (0xFE2190), which runs before the task loop, not in a task.
             FFE150  mov.w   508004, 508008         the displaced moves, replayed every frame:
             FFE15C  mov.w   508000, 508004         backdrop-scroll history (see below)
             FFE168  test1   #1D, 5012A4            frame on hold?
             FFE174  bne     FFE17C                 yes: skip the program state
             FFE176  jsr     FE0620                 game__program_state_dispatch
             FFE17C  jmp     FE05A9                 back after the displaced bsr
           The history moves stay live because the vblank routine 0xFF49BC interpolates the
           backdrop scroll between 0x508004 and 0x508008; frozen with two different values in
           them, the sky band would jitter between the two every frame. -->
      <action>maincpu.mq@FFE150=0xF300508004F3802D</action>
      <action>maincpu.mq@FFE158=0x00F3802D00508008</action>
      <action>maincpu.mq@FFE160=0x00508004F3005080</action>
      <action>maincpu.mq@FFE168=0xF30000001DF48087</action>
      <action>maincpu.mq@FFE170=0xF3E80865005012A4</action>
      <action>maincpu.mq@FFE178=0x05A9F3D600FE0620</action>
      <action>maincpu.mw@FFE180=0x00FE</action>
      <!-- Hook task__dispatcher at 0xFE058E: jmp 0xFFE150 over the two history moves and
           bsr 0xFE0620 (27 bytes; the rest are nops). The last md also rewrites 0xFE05A9 with
           its own ROM value (0x2D). -->
      <action>maincpu.mq@FE058E=0xCDCD00FFE150F3D6</action>
      <action>maincpu.mq@FE0596=0xCDCDCDCDCDCDCDCD</action>
      <action>maincpu.mq@FE059E=0xCDCDCDCDCDCDCDCD</action>
      <action>maincpu.md@FE05A6=0x2DCDCDCD</action>
      <!-- (D) Display-list flip gate at 0xFFE190, inside tgp__swap_display_list:
             FFE190  test1   #1D, 5012A4            frame on hold?
             FFE19C  bne     FFE1A6                 yes: keep showing the finished list
             FFE19E  xor.h   #8, 500510             the displaced instruction, replayed
             FFE1A6  jmp     FE0330                 writes 0x500510 to 0x680000 as before
           Without this the skipped tasks would leave the 3D scene empty: the list is rebuilt
           every frame and only the 2D layers persist. -->
      <action>maincpu.mq@FFE190=0xF30000001DF48087</action>
      <action>maincpu.mq@FFE198=0x80B20A65005012A4</action>
      <action>maincpu.mq@FFE1A0=0xF3D600500510F3E8</action>
      <action>maincpu.md@FFE1A8=0x00FE0330</action>
      <!-- Hook 0xFE0328 (xor.h #8, 0x500510): jmp 0xFFE190, two nops. -->
      <action>maincpu.mq@FE0328=0xCDCD00FFE190F3D6</action>
    </script>
    <script state="off">
      <!-- Release slot 3; other slots are left alone. -->
      <action>maincpu.md@FFDF24=0xCDCDCDCD</action>
      <action>maincpu.mw@FFDF28=0xCDCD</action>
      <!-- Restore test1 #0x1F, -0x80[R25] at 0xFE05C8. -->
      <action>maincpu.mq@FE05C8=0x190000001FF48087</action>
      <action>maincpu.mb@FE05D0=0x80</action>
      <!-- Restore mov.w 0x508004, 0x508008 / mov.w 0x508000, 0x508004 / bsr 0xFE0620. -->
      <action>maincpu.mq@FE058E=0xF300508004F3802D</action>
      <action>maincpu.mq@FE0596=0x00F3802D00508008</action>
      <action>maincpu.mq@FE059E=0x00508004F3005080</action>
      <action>maincpu.md@FE05A6=0x2D007A48</action>
      <!-- Restore xor.h #8, 0x500510 at 0xFE0328. The stubs stay in free space, unreachable:
           erasing them could pull code out from under a call that is still returning there. -->
      <action>maincpu.mq@FE0328=0x00500510F3E880B2</action>
      <!-- Drop the pause bits 0x1B-0x1F, so a frame held at switch-off is released. -->
      <action>maincpu.pd@5012A4=maincpu.pd@5012A4 BAND 0x07FFFFFF</action>
    </script>
  </cheat>
```

# Competition Modes

Perhaps the biggest finds are the remains of the competition modes, including a tournament mode, a league mode, and a *barcode battle* mode.

These were meant for special events and were only available via the Game Assignment screen in the operator menu. They allowed a maximum of eight players to face off against each other and to eventually determine a singular champion for the event. We lump all three together with the term "competition modes" to differentiate them from standard one- or two-player gameplay.

Gameplay itself in these competition modes would be identical to standard versus mode. The big difference is the automatic orchestration of those matches. Instead of a "referee" at a whiteboard manually updating a bracket or scoreboard, the game would take care of tracking wins and losses, signaling who was up next, and drawing the standings diagram.

We briefly mentioned these modes earlier, in the [cut config options section](#removed-configuration-options). The available options were:

```
NORMAL
TOURNAMENT
LEAGUE
TOURNAMENT BARCODE
```

Internally, the values for choices are 0, 1, 2, and 3, and the chosen option was stored in `0x40FF34` in NVRAM, back when it was a working entry in the config menu.

Let's dive in and take a look at what was planned, how each mode played, and what remains in the final version of the game.

## Tournament Mode

A tournament is a single-elimination bracket, meaning that if you lose a match, you're out for good. If you win, you advance to the next opponent. You're eventually left with only two players, and that outcome determines the overall victor.

Such tournaments are usually visualized as a horizontal "tree," with each branch indicating a match pairing. Incredibly, *The Beginning* disc has a couple images from the dev team's planning document that indicate this was exactly the plan:

![](img/vf_devdoc_tournament.png)

![](img/vf_devdoc_tournament_ingame.png)

Here we can see a mockup of their plan for the bracket screen. And in the second image we can also see a bracket "minimap" during gameplay, though this is a composite over the actual screenshot and not something on the actual screen.

But more importantly, we can see how it was actually implemented in this shot from the AM (JAMMA) Show in August 1993, also taken from *The Beginning*:

![](img/vf_am1993_tournament.png)

{{< quote cite="*VF: The Beginning*" >}}
バーコードバトルトーナメントモードの司会に熱く燃える光吉氏。
驚いたことに、衣装は自前。この頃、すでにレコードを出していたということなので、その関係で使った衣装か。

まさか、
この日のために新調したのでは・・・？

それにしても、楽しそうである。
---
Mr. Mitsuyoshi, burning with enthusiasm as MC of the Barcode Battle tournament mode.
Astonishingly, the outfit is his own. He had apparently already released a record by this point, so perhaps it's a costume from that line of work.

Surely he didn't
have it made specially for the day...?

Either way, he looks like he's having a great time.
{{< /quote >}}

This is MITSUYOSHI Takenobu, a member of AM2's sound team who is now best known as the voice behind *DAY-TOOO-NAAA*, hosting a tournament. Though the image is low resolution and dithered to oblivion, we can see a bracket, a character name list, character head icons (with Majido and no Akira), a banner at the top, and the brushed-metal blue background reading *Virtua Fighters*.

(Per the commentary on the image, this is actually from the *barcode* tournament, but as we'll discuss when we get to [that section](#the-am-show-barcode-tournament), the bracket and progression were very likely the same. And a secondary note to anyone going to the *VF: The Beginning* source: the captions for this image and for others in this range indicate the images are from "AOU Show '93." This is a mistake: this is the 1993 JAMMA (AM) Show. The AOU Show took place earlier, in Spring, and Virtua Fighter was not even announced at that point.)

So clearly this mode was complete enough to be actually used. Yet by the time the game came out three months later, it had been removed.

Well, not totally removed... While the code for the tournament screen itself was gutted, some graphics remain.

![](img/vf_bank3_1d4785_banner_tournament.png)

In ROMO Bank3 at `0x1D4785` is this banner, "Tournament Battle", which we can see at the top of the screen from the AM Show tournament photo.

![](img/vf_2d8a48_2d8a54_tournament_bars.png)

And in ROMX at `0x2D8A48` and `0x2D8A54` we have these two single quad polygons. While their use isn't clear, the coloring of each matches the red and yellow lines on the tournament bracket. Although we can't be 100% sure since they're orphaned, I'd bet money that these were dynamically resized at runtime to form the lines of the bracket.

![](img/vf_2d8a3c_tournament_maybe_ball.png)

Immediately before the bracket line quads we have this simple sphere with a base color identical to the red line in the bracket. If it were rendered without any lighting, it would appear as a flat red circle, exactly matching the color of the red line. It doesn't appear in the photo we have, but its color and adjacency to the line polygons hints that it may have been part of the Tournament mode in some way.

The heads themselves are a bit interesting. At first I thought they were the "single piece" heads, but that doesn't seem to be the case. Note that Pai seems to have her hat but does not have her braids, just as she appears in the standard character select.

In any case, we have pretty much everything we need to recreate this screen:

![](img/vf_tournament_recreation.jpg)

The only significant difference is the background. The one in the photo reads "Virtua Fighters" (plural) but that graphic did not survive to the final data. Instead we're using the "Virtua Fighter" (singular) version from the final game.

There's more to the tournament mode left in the data, but for now let's switch over to...

## League Mode

League mode is slower than a tournament. Here, each competitor goes one match with every other player with points tallied for wins and losses. The player with the highest score at the end is the champion.

We have one photo of league mode, published in the December 1995 issue of *Sega Saturn Magazine* as part of their Virtua Fighter retrospective.

![](img/vf_199306_05.jpg)

We discussed this briefly earlier when looking at the [June 1993 prototype](#running-in-tournament-mode).

As with Tournament mode, the banner at the top of the screen is still present in ROMO Bank3 at `0x1D4643`:

![](img/vf_bank3_1d4643_banner_league.png)

Which means it should be relatively simple to recreate this screen as we did with the Tournament bracket. The only problem is the font shown in the image is not present in the final game's data. Namely, the "A" is a straight angle from top to bottom, while all the fonts in the final game have the A straighten out vertically about halfway down.

There's also the somewhat diagonal slash appearing in the chart on the SHIBA and KAKU rounds, indicating they were at a draw. That symbol is not present anywhere in the final either.

Well, let's try our best. One of the fonts that looks good here is an unused one in Bank 2 at `0x1A239C` (even though it's yellow):

![](img/league_recreation_A_photo_1A239C.png)

Close enough.

Something to keep in mind, however, is that the screenshot of the League mode comes from the June 1993 version. The tournament bracket shot we have is from the AM Show version, in late August.

This means that the league mode screen may have had some updates to how it looked. There is some evidence for this.

Immediately following that banner in the data, we have these two sets of symbols.

![](img/vf_bank3_1d48f1_league_result_marks.png)

![](img/vf_bank3_1d48c7_league_columns.png)

The first are icons commonly used in Japan to indicate outcomes: ◯ for good, ✕ for bad, and △ for any other situation (like a tie, or one person injured, etc), with the ・ likely being a placeholder.

The second is a set of kanji: 名 前 勝 敗 分 得 失 点. The first two were almost certainly put together to form 名前 *namae* (Name). The rest are 勝 *kachi* (Wins), 敗 *hai* (Defeats), 分 *bun* (Draws), 得 *toku* (Gains), 失 *shitsu* (Losses), 点 *ten* (Points).

These would have been column header labels for various point values. Wins, Defeats, and Draws are pretty self explanatory (and align with ◯/✕/△). The next two, 得 and 失, very likely combined with 点 for 得点 *tokuten* and 失点 *shitten* - set wins and set losses. In other words, overall wins and losses for a *round* are tracked with *kachi/hai,* while the results of *individual fights within each round* are tracked by *tokuten/shitten.*

Taken together, these symbols imply a standings chart for tracking wins, losses, and points. It seems more than likely that they would have been shown on the league standings chart, an improvement added after the June footage that we have.

But as with the Tournament bracket, though some graphics survive, the code to actually lay them out on the screen has been removed. So once again, let's take a guess at how the standings table may have looked with the additional symbols:

![](img/league_recreation_D_midleague_white_1A239C.png)

It's a little messy, but it is a plausible use of those symbols.

## Tournament/League Remnant Code

There are some bits of competition mode code that still exist orphaned in the final version, as well as references and checks against now-unused variables on live code paths.

Unfortunately, there is not enough code to run any of the competition modes as they were intended. The largest chunk of still-functioning program code is a character select screen unique to these modes.

### The Select Screen

Both the Tournament and League modes use an older style of character select.

![](img/vf_tournament_select01.png)

![](img/vf_tournament_select02.png)

![](img/vf_tournament_select03.png)

![](img/vf_tournament_select04.png)

![](img/vf_tournament_select05.png)

The first things that jump out are the old name "Virtua Fighters" (plural) and the use of the [old name labels](#other-unused-name-graphics) that we looked at earlier. Also notable is how simplistic the design is: flat colors and basic fonts (hello again, Helvetica!). That is due to the unfinished state of the game at the time, of course, and less a statement about the designers.

The screens above are not recreations. Not only are these graphics still present, the character select code still works as well!

It's a little quirky, however. The icon, name plate, and rendered 3D head do not align at all. That is somewhat correctable by changing the roster ID to the one that matches the icon order. The nameplates, though changed with the roster list, still do not match however.

The Japanese on the countdown panel reads "Tournament", "Game Entries Now Being Accepted", and "x Seconds Remaining". Pressing start changes the entry countdown panel to player select. After selecting a character, the panel will revert to the countdown, waiting for additional players to join in the tournament. For each player that joins, the panel changes to a new color.

An interesting feature of this version of player selection is that you cannot choose a previously chosen character - there are no mirror matches here. The low byte of game flags at `0x501272` is an eight-bit "already taken" map for the select grid. The cursor will jump over previously selected characters and over the character the opponent currently has highlighted.

(A remnant of this is still active in the final game: the standard character select also sets the flags in the "already taken" byte, though nothing there reads the values and it has no effect.)

The character select runs as a set of tasks. The screen driver is the `SelDs` task (at `0xFCE3AE`). It first draws the sky backdrop used in the preview windows, then checks the competition mode setting and installs a handler for that mode:

- mode 0 (normal) gets the standard select screen (at `0xFCE5F5`)
- modes 1 (Tournament) and 2 (League) jump to their own unique character select screen (at `0xFCE360`)
- mode 3 (Barcode Tournament) had its functionality removed: it branches to a lone `rsr` instruction (at `0xFCE533`)

The two instances of the per-player task, `Slct` (at `0xFCEACE`), make the same kind of split: modes 0 and 3 get the standard select code, while modes 1 and 2 jump to a unique handler at `0xFCEFF4`, which gives player 1 and player 2 the first and last of the eight panel colors. So modes 1 (Tournament) and 2 (League) work identically for their character select. Mode 3 (Barcode Tournament) is a bit more broken, but we'll discuss that in the [Barcode Battle](#barcode-battle) section below.

If you were to force the competition mode to anything besides mode 0 and then enter the character select, you would be met with a screen full of broken graphics. This is because the graphics for the standard character select (package 3) are hardcoded by default. The panel, cell and name plate drawing functions all reference package 4's tiles instead. The wrong package getting loaded is why the screen is a garbled mess when you force the mode on.

At `0xFE0FD6`, at the very end of the character select screen setup, there's a test for "any competition mode?" whose branch target is the very next instruction. Whatever code lived behind that branch was removed, with the test left in place. This area is also where the graphics actually get loaded, so it's quite possible the package 4 load was what the empty branch at `0xFE0FD6` originally did.

Only one routine has a genuinely bad pointer. `competition_select__draw_countdown` (`0xFCF0E0`) draws the two digits of the entry countdown (`締切まで __ 秒`, "__ seconds until closing") using digit record `0x1C1DCD` at tile base `0x1900`. That is the large digit sheet from package 1, which the shipped game uses. Package 4 has its own smaller digit sheet at tile `0x1800`, already used on the same screen for the numbers in `PLAYER 1` and `PLAYER 2` (record `0x1D45FD`). With package 4 loaded, the countdown draws garbage until it's pointed at that sheet.

We can put all that together into a cheat that lets us experience the tournament mode character select:

```xml
  <cheat desc="Tournament Mode Character Select">
    <comment>Sets TOURNAMENT mode and fixes the select screen's graphics</comment>
    <script state="on">
      <action>maincpu.mb@FE0E29=0x10</action>
      <action>maincpu.md@FCF14D=0x001D45FD</action>
      <action>maincpu.mb@FCF154=0x30</action>
      <action>maincpu.md@FCF185=0x001D45FD</action>
      <action>maincpu.mb@FCF18C=0x30</action>
    </script>
    <script state="run">
      <action>maincpu.pb@40FF34=1</action>
    </script>
    <script state="off">
      <action>maincpu.mb@FE0E29=0x0C</action>
      <action>maincpu.md@FCF14D=0x001C1DCD</action>
      <action>maincpu.mb@FCF154=0x32</action>
      <action>maincpu.md@FCF185=0x001C1DCD</action>
      <action>maincpu.mb@FCF18C=0x32</action>
      <action>maincpu.pb@40FF34=0</action>
    </script>
  </cheat>
```

### Entrant Table

Once a character is chosen from the competition mode character select, it is recorded in an entrant table, and that machinery is surprisingly complete.

The entrant count lives at `0x505000`. It's reset to 0 every time the select screen opens. When a player joins, they are given a "seat" number (at `0xFCF03A`). So the Nth player to join takes seat N. No more joins are allowed when the count reaches eight. There's no minimum, however: the event would run with however many people joined before the countdown ran out.

The table itself is the memory block of the `Leagu` task (pointer at `0x501350`). That block is `0x400` bytes, exactly eight records of `0x80` bytes. Only one byte of each record is ever written, though: the grid cell the player picked, written at `0xFCF4D2`, so the majority of the data remains empty. Presumably, this space would have been used for the state of the player as the tourney or league match went on.


### Pairing

Once the entrants were seated, something had to decide who fights whom. Four nearly identical blocks in the two match setup routines are what's left of that: `0xFE17D6`, `0xFE1935`, `0xFE1BEF` and `0xFE1D4E`, one per player in each routine. Each bit of code reads an opponent seat number, multiplies by `0x80`, and pulls that entrant's chosen character out of the `Leagu` table. No branch in the game can reach any of them.

Even if they could be reached, the seat numbers they read, `0x505001` for player 1 and `0x505005` for player 2, are never written by anything. The code that ran the event, filling in those seats each round, recording results and ranking the standings, is gone.

The most likely place it lived is the `Leagu` task itself. It's still in the task table as entry 18, but its entry point at `0xFF9B6B` is a bare `rsr` in the middle of a run of five of them, and no code in the ROM ever enables the task. It is the only task whose memory is the entrant table, and a block sized to exactly eight records is hard to explain otherwise. That's still an inference, though; nothing ties the empty task to the missing scheduler directly.

### Live Checks

There is one check against the mode setting that has a real effect on a live code path. The end of the match setup, at `0xFE14C5`, runs at the start of every match. In normal mode it sets bit `0x13` of the game flags variable, which in turn signals other code to draw the credit prompt and accept a challenger joining mid-match. In any competition mode it clears that bit instead. Which makes sense: an event with a fixed list of entrants can't take a walk-up challenger, so the "insert coin" prompt and the mid-fight join are switched off intentionally.


# Barcode Battle

One of the most unique features planned for Virtua Fighter was the inclusion of a *Barcode Battler*-style versus mode.

*Barcode Battler* was a toy first released in 1991 that used barcodes to generate players, enemies and powerups. Players could then battle each other or the CPU. It was a game of numbers, with the screen itself nothing more than a simple LCD panel displaying digits. It was a glorified calculator with a barcode reader.

![](img/barcode_battler.jpg)

But it was also a game of imagination. Aside from an array of original RPG-style wizard- and warrior-themed cards, there were many tie-ups with other brands and IPs that were popular with young boys, so you could finally settle who would win in a fight, Doraemon or Mario. But the official cards were not necessary to actually play the "game." The reader was compatible with any standard Japanese consumer product barcode. A candy wrapper or a soda bottle could be a powerful warrior or weapon. The search to find the very best barcodes enthralled kids around Japan, and the toy was a tremendous success.

With Barcode Battle mania in full swing as development of Virtua Fighter began, it's not totally surprising that they decided to integrate that mechanic into the game.

{{< quote cite="VF: The Beginning" >}}
ただし、操作の難しさが開発スタッフからも少なからず指摘されていたのである。そこで、子供たちにも遊んでもらえる方法をと考えられたのが、この「バーコードバトル」だったのだ。
...
でも、流行の要素をサッとゲームに取り入れちゃうあたり、AM2研らしいという気はしますよね。
---
However, the development team had pointed out on more than a few occasions that the game was difficult to play. As a result, the "Barcode Battle" concept is what they came up with in an effort to create a game that even children could enjoy.
...
Still, whipping a hot new trend straight into the game does feel very AM2, doesn't it?
{{< /quote >}}

The idea was that a barcode could be scanned to play the game automatically, in place of the human. The target was small children who have a hard time on their own against the CPU. Or they could go up against their friends to see who had the stronger 'code. This would allow young kids to participate while also enjoying the (at the time) popular hunt for the strongest product and would give operators the added bonus of selling sweets and snacks for their barcodes.

The concept had been on the table since a relatively early phase. Planning documents from the early 1993 era include mockups of its screens:

![](img/vf_barcode_battle_stats.png)

![](img/vf_barcode_battle_tournament.png)

This document from a later revision shows a two-player versus screen with two "slots" below the player portraits for 1P and 2P Barcode Entry. 

![](img/vf_player_select_with_barcodes.png)

This was likely the original idea: choose a cool looking character and scan a barcode to give them a fighting "personality" and see how they do against your opponent.

Another method of using the barcodes was in a tournament. We mentioned this briefly in the [previous section](#competition-modes) as it is part of the Competition Mode configuration.

And there was also a third, not fully understood method where scanning a barcode sets up a predictably-configured CPU opponent for you to fight.

Unfortunately, nothing seems to remain from that primary way of playing, of scanning a code on the versus screen to represent you. There are, however, some important barcode-related functions still in the code as well as graphics from the Barcode Tournament mode.

Let's talk first about the barcode tournament mode, since that is what we have the most information about.

## The AM Show Barcode Tournament

On the second day of the 1993 AM Show, a barcode battle tournament was held, open to any attendees at the show. As far as we know, this is the only time the barcode functionality was shown in public.

![](img/vf_am1993_tournament.png)

We used this image [earlier](#tournament-mode) to illustrate how the tournament bracket looked, but it is actually from that barcode event. Look closely at the right side of the image:

![](img/vf_amshow_barcodes.jpg)

We can see Mitsuyoshi's assistant bent over a kind of open "box" with different colored panels, sitting on the seat of the Megalo cabinet. This, it seems, was the actual barcode reading device.

Fingers crossed that we get better quality photos of the setup someday...

The colored panels are interesting when you consider that the Tournament mode character select uses similar colors:

![](img/vf_tournament_entry_panels.png)

Keep that in mind; we'll return to that topic soon.

## Unused Barcode Tournament Registration Graphics

There is a set of graphics in the game related to barcode tournament registration. They are (almost) all completely unused by the game.

![Bank 3, 0x1D491F](img/vf_barcode_frame_b3_1D491F.png)

It seems this would be the frame while the smaller images below filled it at various stages. The top line reads, "Now Accepting Entries for Barcode Tournament."

![Bank 3, 0x1D7AE3](img/vf_barcode_explain_b3_1D7AE3.png)

This is an explanation and barcode example card. "The barcode data you enter will fight in your place in the tournament. Once you've scanned a barcode, you can enter the tournament."

![Bank3, 0x1D6EBB](img/vf_barcode_char_select_b3_1D6EBB.png)

The character select windows here are too big for the 2D portraits. Presumably they would have been filled with the 3D head models and the scrolling clouds background like the standard character select screen from the AM Show version. Perhaps something like this quickly thrown together mockup:

![](img/barcode_player_select_mockup.png)

Once your code was scanned, your character stats were generated and your card was filled in.

![Bank 3, 0x1D606B](img/vf_barcode_card_b3_1D606B.png)

![Bank 3, 0x1D870B](img/vf_old_name_plates_unused.png)

![Bank 3, 0x1D8EF5/0x1D8F5F/0x1D6C93/0x1D6DA7](img/vf_barcode_details.png)

The three stats are 攻撃力 *kōgekiryoku*, 防御力 *bōgyoryoku*, and 技術力 *gijitsuryoku*, meaning Attack, Defense and Skill. When complete, it may have looked like this:

![](img/barcode_entry_card_mockup.png)

After all players had gone through this registration process, the game likely turned to the same code paths as the main tournament mode, where players would be matched up and play. The big difference, of course, is that both players on screen would be CPU controlled, with the humans cheering them on from the side.

I mentioned at the start that *almost* all of the graphics are unused. There is one orphaned routine at `0xFCEF49` which is the control for the cursor on the character select screen. It does not load any graphics and was meant to be called after the screen was already set up. But we can see from the code where the cursor aligned on the screen. 

![](img/select8_cursor_walk.gif)

Simulating it, we can see the cursor would land exactly on the portrait boxes.

That doesn't exactly help us, but it does indicate there is at least *some* code associated with these graphics. And it's not a piece of code that could stand on its own: it would need to be part of the larger char select functionality. That signals that there was probably additional code that was removed.

## Barcode Tournament Character Select

As we mentioned in the [Competition Modes](#the-select-screen) section above, there are two tasks that run in tandem for the character select screen: `SelDs` which sets up the display and two `Slct` instances which handle the per-player tasks (joining, moving the cursor, drawing the player's panel, confirming the pick).

In barcode tournament mode, `SelDs` no longer has any code (its mode 3 branch now lands on a lone `rsr`), but `Slct` still has its mode 3 logic: once a player joins, it hands them over to the ordinary tournament entry panel.

(There are no name labels or character head meshes, however, as those would have been loaded by the `SelDs` task. There are also broken graphics in the background, which are the remnants of it trying to load the character profile from the normal character select screen.)

![](img/vf_barcode_tourn_select.png)

In other words, the barcode tournament registration ends up with the same colorful panels as the normal tournament mode. Considering half of this screen (the `SelDs` task) is gutted for this mode, we can't really be sure if this is intentional or if the code was just patched together to compile correctly and this is how it ended up.

It's interesting that all the purpose-made graphics for the barcode registration that we just examined went unused. Perhaps they were considered unfinished... or perhaps it was because it was such a boring design. They're bland and almost clinical, just flat colors (mostly black) on white fields. Not something very exciting to show off at a trade show, especially for a mode that is ostensibly for young kids to get excited about.

Recall that [comparison we made earlier](#the-am-show-barcode-tournament) of the colorful barcode reader at the AM Show to the colorful panels of the tournament character select. My read on the situation is that there was a quick patch to use the colorful tournament entry/character select code for the barcode battle entry at the show. We have no evidence for this save for the tenuous link between the barcode reader and the tournament panels, but it is at least plausible.

In any case, here is a cheat to set the mode to barcode tournament so you can see for yourself:

```xml
  <cheat desc="Barcode Tournament Mode Character Select">
    <comment>Sets BARCODE TOURNAMENT mode and fixes the select screen's graphics</comment>
    <script state="on">
      <action>maincpu.mb@FE0E29=0x10</action>
      <action>maincpu.md@FCF14D=0x001D45FD</action>
      <action>maincpu.mb@FCF154=0x30</action>
      <action>maincpu.md@FCF185=0x001D45FD</action>
      <action>maincpu.mb@FCF18C=0x30</action>
    </script>
    <script state="run">
      <action>maincpu.pb@40FF34=3</action>
    </script>
    <script state="off">
      <action>maincpu.mb@FE0E29=0x0C</action>
      <action>maincpu.md@FCF14D=0x001C1DCD</action>
      <action>maincpu.mb@FCF154=0x32</action>
      <action>maincpu.md@FCF185=0x001C1DCD</action>
      <action>maincpu.mb@FCF18C=0x32</action>
      <action>maincpu.pb@40FF34=0</action>
    </script>
  </cheat>
```

## Leftover Barcode Program Code

So the barcode tournament entry is kind of a mess in the final game's data. But there are a couple of core functions for the barcode system that tell us how it worked.

The first is at `0xFE59E7`, which we'll call `fill_barcode_entrant_profile`. This fills out an existing barcode entrant record in the table at `0x506000`. It takes the thirteen ASCII digits in the record (the length of a standard JAN-13 Japanese retail barcode) and folds them into a rolling hash which is used to re-seed the game's random number generator briefly to get a key. That key is then used with an algorithm to produce the fighter's parameters, which are stored in the record. Because the RNG is seeded from the barcode, the same product always produces the same fighter.

(Note that the above *fills* a record, not *create.* The entrant record creation is one of the missing pieces. Presumably it was a function that called the scanner device to read the barcode and would then save that value to a new record in the table.)

The second is at `0xFE5B01`; let's call it `load_barcode_entrant_profile`. This routine essentially sets up a normal CPU controlled opponent but modifies it to use the stats coming from the barcode. We'll talk in further depth about the AI system in the [next section](#cpu-opponent-logic-is-kind-of-a-mess), but in particular, it sets six of the fourteen play style attributes: jab, caution, signature attack, poke chance, commitment, and hesitation. (The other play style attributes are not set, *nor are they cleared,* which means they'll be unchanged from whenever they were last set, likely from a standard vs CPU match. This is either an oversight (less likely), or the CPU AI was a simpler system when this code was written and the other attributes did not exist then.)

It then uses the rest of the data in the profile as probabilities to create a 64-step input gameplay script, just like the ones the CPU AI uses in a normal match. In other words, a barcode generated fighter was simply a CPU controlled opponent following the same AI rules as they do during normal gameplay, but with a reproducible initial configuration generated from a barcode.

These functions are *not* orphaned. There is live code in the game that can call them.

Each fighter in a match has a control byte that says who is driving it: 0 means a human at the controls, while a value from 1 up to 0x3F means a CPU opponent running one of the hand-typed behavior scripts. And a value of 0x80 or higher means a barcode entrant: 0x80 is the first entrant record, 0x81 the second, and so on.

The final game still honors that last range. Every round, the character setup checks each fighter's control byte, and if it finds a barcode entrant, it calls `fill_barcode_entrant_profile` that we described above. The routine that prepares the CPU opponent makes the same check and calls `load_barcode_entrant_profile` when it matches. All of this is live code that runs in every match.

It just never matches, because nothing ever writes a barcode value into the control byte. Only a handful of instructions in match setup do, and every one of them is unreachable. They describe two ways barcodes were meant to enter a match.

### Barcode Versus Barcode

The first is the one the whole system was built around: two barcodes fighting each other. Match setup still contains an arm that sets player 1 to barcode entrant 0x80 and player 2 to 0x81.

Oddly, it sits inside the setup for the attract mode demo. That's the branch used when neither side is a human. It first assigns both fighters a CPU script, then hits an unconditional branch that jumps straight over the barcode assignments to the shared setup code.

Just before that, the code loads the address of the operator settings into a register and then never uses it. That's a sign of a leftover settings check that once decided which of the two paths to take. The check was cut out, and only its first instruction was left behind. With the test gone, the demo always gets the CPU scripts.

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00FE13B5: movea.b $0040ff00{cfg__base}, R20                     ; settings base loaded; there was likely a test here that switched on one of the settings
00FE13BC: mov.b   #$1, $00501299{gameplay__input_source_mode}        ; P1 = CPU script 1
00FE13C4: mov.b   #$2, $0050129a{gameplay__input_source_mode__p2}    ; P2 = CPU script 2
00FE13CC: br      $00fe14c5{match_setup_tail}            ; skips the barcode arm
00FE13CF: mov.b   #$80, $00501299{gameplay__input_source_mode}       ; P1 = barcode entrant 0
00FE13D8: mov.b   #$81, $0050129a{gameplay__input_source_mode__p2}   ; P2 = barcode entrant 1
00FE13E1: br      $00fe14c5{match_setup_tail}
</pre>

Replace that one three-byte branch with no-ops and the barcode arm runs. Put two barcodes in the entrant records (remember that the entrant record creation code is gone), and the match becomes two barcode-generated fighters playing each other with nobody at the controls. There's no character select on this path. Each fighter's character is chosen by a checksum of its barcode.

So, if we force the match type to "demo," and if we patch out the jump over the input source being set to barcode entrant, and if we manually enter a barcode... we can see this in action.

```xml
  <cheat desc="Barcode Versus Battle">
    <comment>This cheat must be manually modified.</comment>
    <!--
      A Japanese JAN barcode is 13 digits.
      Each line below in the barcode section represents one digit.
      Set the number to the second digit, after the 0x3.
      For example, for 6, the value below should be 0x36
      -->
    <script state="on">
      <action>maincpu.mb@FE13CC=0xCD</action>
      <action>maincpu.mb@FE13CD=0xCD</action>
      <action>maincpu.mb@FE13CE=0xCD</action>
    </script>
    <script state="run">
      <action>maincpu.pb@501298=0x02</action>
      <output format="P1 Barcode: %c%c%c%c%c%c%c%c%c%c%c%c%c" condition="maincpu.pb@501299 ge 0x80">
        <argument count="13">maincpu.pb@(0x506000+(maincpu.pb@501299-0x80)*0x20+argindex)</argument>
      </output>
      <output format="P2 Barcode: %c%c%c%c%c%c%c%c%c%c%c%c%c" condition="maincpu.pb@50129A ge 0x80">
        <argument count="13">maincpu.pb@(0x506000+(maincpu.pb@50129A-0x80)*0x20+argindex)</argument>
      </output>

      <!-- PLAYER 1 BARCODE -->
      <action>maincpu.pb@506000=0x34</action>
      <action>maincpu.pb@506001=0x39</action>
      <action>maincpu.pb@506002=0x36</action>
      <action>maincpu.pb@506003=0x30</action>
      <action>maincpu.pb@506004=0x39</action>
      <action>maincpu.pb@506005=0x31</action>
      <action>maincpu.pb@506006=0x33</action>
      <action>maincpu.pb@506007=0x39</action>
      <action>maincpu.pb@506008=0x30</action>
      <action>maincpu.pb@506009=0x39</action>
      <action>maincpu.pb@50600A=0x39</action>
      <action>maincpu.pb@50600B=0x36</action>
      <action>maincpu.pb@50600C=0x37</action>

      <!-- PLAYER 2 BARCODE -->
      <action>maincpu.pb@506020=0x34</action>
      <action>maincpu.pb@506021=0x39</action>
      <action>maincpu.pb@506022=0x37</action>
      <action>maincpu.pb@506023=0x34</action>
      <action>maincpu.pb@506024=0x33</action>
      <action>maincpu.pb@506025=0x36</action>
      <action>maincpu.pb@506026=0x35</action>
      <action>maincpu.pb@506027=0x33</action>
      <action>maincpu.pb@506028=0x31</action>
      <action>maincpu.pb@506029=0x35</action>
      <action>maincpu.pb@50602A=0x36</action>
      <action>maincpu.pb@50602B=0x33</action>
      <action>maincpu.pb@50602C=0x34</action>
    </script>
    <script state="off">
      <action>maincpu.mb@FE13CC=0x7A</action>
      <action>maincpu.mb@FE13CD=0xF9</action>
      <action>maincpu.mb@FE13CE=0x00</action>
    </script>
  </cheat>
```

There's no simple way to type a barcode into MAME as it's running, so you'll need to modify the cheat every time you want to change the barcode. The stored barcode data is *ASCII numbers* rather than actual values. The quick explanation there is to just put 0x3 in front of your number (e.g. 0x36 is 6, 0x32 is 2, etc).

Note that in this mode, despite being brought through the character select screen, the character is chosen from the barcode.

### A Human Against a Barcode

The second use put a barcode on the other side of a normal one-player game. Match setup has two one-player paths, one for each side a player can start on. Each sets the starting player to human and then gives the other side a choice: a CPU script, or a barcode entrant.

The one-player paths have the same pattern as the demo version above: an unused settings load paired with an unconditional branch over the barcode assignment. The player picks a fighter on the normal select screen. The opponent's character and fighting style come from the barcode.

Restoring this path takes one more patch. At every round setup, the ladder writes the current stage number into the CPU side's control byte, which is how each stage in one player mode gets its own CPU script. That store has no exception for barcodes, so it would turn the barcode opponent back into a CPU script before the first round even began. Remove it, and you face the barcode based opponent.

But nothing in the ladder was ever written with a barcode opponent in mind. With the cheat on, every stage is the same barcode fighter, which is just a side effect of removing that store.

On that note, this is kind of a strange mode, right? If you set the stats for your opponent... what is the progression path? Was it meant to be a single challenge match? There's nothing left to tell us, unfortunately.

Nonetheless, we can force this to work via a cheat as well:

```xml
  <cheat desc="Unused: barcode tournament - fight a barcode (1P)">
    <comment>This cheat must be manually modified.</comment>
    <!--
      A Japanese JAN barcode is 13 digits.
      Each line below in the barcode section represents one digit.
      Set the number to the second digit, after the 0x3.
      For example, for 6, the value below should be 0x36
      -->

    <script state="on">
      <action>maincpu.mb@FE1424=0xCD</action>
      <action>maincpu.mb@FE1425=0xCD</action>
      <action>maincpu.mb@FE1475=0xCD</action>
      <action>maincpu.mb@FE1476=0xCD</action>
      <action>maincpu.mb@FE16BA=0xCD</action>
      <action>maincpu.mb@FE16BB=0xCD</action>
      <action>maincpu.mb@FE16BC=0xCD</action>
      <action>maincpu.mb@FE16BD=0xCD</action>
      <action>maincpu.mb@FE16BE=0xCD</action>
      <action>maincpu.mb@FE16BF=0xCD</action>
      <action>maincpu.mb@FE16C0=0xCD</action>
      <action>maincpu.mb@FE16C1=0xCD</action>
    </script>
    <script state="run">
      <output format="Opponent: %c%c%c%c%c%c%c%c%c%c%c%c%c" condition="maincpu.pb@50129A ge 0x80">
        <argument count="13">maincpu.pb@(0x506000+(maincpu.pb@50129A-0x80)*0x20+argindex)</argument>
      </output>

      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==1)">maincpu.pb@4002D7=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==1)">maincpu.pb@400320=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==1)">maincpu.pb@400321=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==1)">maincpu.pb@400324=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==1)">maincpu.pb@40032C=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==1)">maincpu.pb@40032D=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==1)">maincpu.pb@40032E=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==1)">maincpu.pb@400339=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==0)">maincpu.pb@4004D7=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==0)">maincpu.pb@400520=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==0)">maincpu.pb@400521=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==0)">maincpu.pb@400524=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==0)">maincpu.pb@40052C=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==0)">maincpu.pb@40052D=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==0)">maincpu.pb@40052E=0x00</action>
      <action condition="(maincpu.pb@501138==8) and (maincpu.pb@501297==0)">maincpu.pb@400539=0x00</action>

      <!-- OPPONENT BARCODE -->
      <action>maincpu.pb@506000=0x34</action>
      <action>maincpu.pb@506001=0x39</action>
      <action>maincpu.pb@506002=0x36</action>
      <action>maincpu.pb@506003=0x30</action>
      <action>maincpu.pb@506004=0x39</action>
      <action>maincpu.pb@506005=0x31</action>
      <action>maincpu.pb@506006=0x33</action>
      <action>maincpu.pb@506007=0x39</action>
      <action>maincpu.pb@506008=0x30</action>
      <action>maincpu.pb@506009=0x39</action>
      <action>maincpu.pb@50600A=0x39</action>
      <action>maincpu.pb@50600B=0x36</action>
      <action>maincpu.pb@50600C=0x37</action>
    </script>
    <script state="off">
      <action>maincpu.mb@FE1424=0x6A</action>
      <action>maincpu.mb@FE1425=0x17</action>
      <action>maincpu.mb@FE1475=0x6A</action>
      <action>maincpu.mb@FE1476=0x16</action>
      <action>maincpu.mb@FE16BA=0x09</action>
      <action>maincpu.mb@FE16BB=0x41</action>
      <action>maincpu.mb@FE16BC=0xC0</action>
      <action>maincpu.mb@FE16BD=0xF2</action>
      <action>maincpu.mb@FE16BE=0xDF</action>
      <action>maincpu.mb@FE16BF=0xFB</action>
      <action>maincpu.mb@FE16C0=0x51</action>
      <action>maincpu.mb@FE16C1=0xFF</action>
    </script>
  </cheat>
```

### What Isn't There

Just as telling is what's missing. There's no versus-mode arm with a barcode on one side: the two-player setup assigns two humans and has no barcode branch at all. And no arm puts a barcode on the player's own side against the CPU ladder, which is the "scan a barcode and let it fight for you" plan in the select-screen sketch in The Beginning.

# CPU Opponent Logic Is Kind Of A Mess

Before criticizing anything, let's be clear: writing the logic and code for gameplay AI is a complex task. A computer opponent is a big pile of "if this, then do that" decisions while weighing the difficulty setting, what the player is doing, the state of the round and a dozen other things. And it has to make those decisions each frame while trying not to look stupid. The point here isn't that the CPU opponent is bad; plenty of people played against it without complaint. The point is that once you take it apart, you can see the layers of a system that was built, rebuilt and patched under pressure, and a surprising number of pieces that never worked the way they were meant to.

There are two main parts to the CPU's AI: a set of play style attributes that describe how a CPU opponent tends to act, and a rule list that looks at the state of the fight on every tick and picks what to do. The rule list is checked in a fixed order, and the first rule that applies wins. The attributes come into play inside those rules, used as a measure against a dice roll to determine whether to act. Thus the same situation can play out very differently against a timid opponent and an aggressive one. And if no rule acts, the CPU falls back on a pre-written script.

We can generally break this list up into three groups: profiled response, general response, and initiative. The first group is reactions based on the behavior of the player; the second group reacts to the current state of the round in some way; the last group performs some action to keep the game moving.

## Play Style Attributes

Every CPU opponent carries a set of fourteen numbers that define how it plays: how quickly it throws out a jab, how cautious it is, how eager it is to throw, how hard it follows up, and so on. 

![The initial settings for each round.](img/vf_ai_attributes.svg)

The rules we'll look at next decide what the CPU *could* do in a given situation, while these attributes refine that decision into whether it actually follows through. Most rules work by rolling a die from 0 to 255 and going ahead only if the roll comes in at or under the matching attribute. A high number means the CPU does that thing often; zero means almost never.

The attributes are set and modified throughout a match in three steps:

1. Which opponent you're facing: Each fight on the ladder has its own initial attribute set, and they generally rise as you go: the first opponent is timid, the last two are aggressive.
2. The DIFFICULTY setting: but only for the first three opponents. From the fourth fight on, all four difficulty levels load identical numbers. EASY and HARDEST play exactly the same from there.
3. The health bar: Every decision, the CPU compares its health with yours. From round 4, if it's behind, it scales its attributes up, to as much as three times normal when it's nearly out. In the first three rounds it works the other way, easing off when it's ahead.

## Profiled Response

{{< quote cite="*GAMEST #117,* p.123" >}}
GAMEST: 学習機能に関して教えていただけますか？
I: コインを入れてスタートしてからゲームオーバーになるまでです。またコインを入れたら初期状態にもどります。
---
GAMEST: Could you tell us about the learning function?
I: From putting a coin in and starting, until game over. And if you put another coin in, it returns to its initial state.
{{< /quote >}}

The quote above is from main programmer Ikebuchi, and it's the only mention from the developers I've found of the CPU "learning" from the player. The interviewer brought up 学習機能 *gakushū kinō* — "learning functionality" — as if it were already a known feature, but Ikebuchi's response is light on detail. There may be a reason he was so cagey.

There is, indeed, a subsystem that watches what lands on the CPU and keeps a small "profile" of the player, and the first rules in the list respond to it:

1. **Land five punches in a row** (without a kick or elbow in between) and the CPU crouches under your attacks for about a second while you're close. If you're standing still instead, it answers with a counter-move chosen by which round of the ladder you're on, and keeps answering for as long as you stay put. This only applies from round 4, or earlier if the CPU is behind on health.
2. **Throw often** (at least once every ten seconds of play) and from round 3 the CPU rushes in with canned attack strings whenever you're in range, about once every five seconds, and plays more aggressively in between.
3. **Land certain signature moves** and the CPU becomes steadily more likely to react to them.

That's it. That's the extent of Virtua Fighter's "learning functionality." It's... somewhat lackluster.

To make matters worse, the first rule is arguably unfinished and that second rule is broken.

The first rule actually has two counters for hits: one for hits from punches, which is used, and another that is wired up to count but doesn't match against any of the signals used to determine what body part caused the blow. Thus we don't know what kind of attack would be counted, though kicks are a safe guess. The counter always stays at zero, though the reaction code never reads that value anyway, so it looks like a planned but unimplemented rule.

For the second rule, a player who has *not thrown at all* will still trigger the increased aggression starting in round 3.

This is because the game stores play time divided by throws landed, in hundredths of a second per throw. That is, a small number means you, the human player, throw often. The rule treats anything at or below 1000 (10 seconds per throw) as such a player.

To avoid dividing by zero, the tally only calculates that average once you've landed at least one throw:

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00ffbf86: test.b  0x50320A{cnt_throws_landed}     ; any throws yet?
00ffbf8c: be      0xffbfa8                        ;   no -> leave the average alone
00ffbf8e: mov.w   0x503210{play time}, 0x50320B   ;   yes -> average = play time / throws
00ffbfa1: div.w   R0, 0x50320B
</pre>

Until then the average keeps its starting value of zero, because the whole profile block is cleared when the cabinet returns to attract mode. The rule then reads that average without checking whether any throws have actually happened:

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00fe6486: cmp.w   #1000, 0x50320B{cs_per_throw}   ; <= 1000 hundredths of a second per throw?
00fe6492: bgt     0xfe64b7                        ;   no  -> not a frequent thrower
</pre>

There is evidence of a fourth pattern that was never finished. When the CPU gets up from the ground with you close by, it checks one more flag in the profile; if that flag were set, it would always roll away instead of choosing its get-up at random. However, nothing ever sets that flag in the player profile. Whether it was unfinished or removed is unclear.

## General Response & Initiative

After the profiled responses, the AI continues down a list of rules based on the current situation - things like "is the player jumping at me?" and "is the player crouching?" The responses can be offensive or defensive, or can be no response at all. And even if a rule matches, whether that response follows through or the degree of its effect depends on the current play style attributes.

Here's a sample of some of those rules (and their quirks):

- It never blocks early on. The rule that blocks your incoming attack only fires if the Caution attribute is above zero, and Caution is zero for the first three fights at every difficulty. Against the first three opponents, the CPU essentially never blocks an attack it sees coming.
- The attack rule almost never fires. The rule meant to pick throws, dash-ins and pokes accounts for under half a percent of the CPU's inputs. Most of its offense comes from per-character routines and the canned strings they start.
- The rule list can't throw. The AI sets a flag at the start of every decision that locks out the command moves, which includes every throw. It only clears the flag in a few places. In practice, the CPU throws only from inside canned attack strings.
- The wake-up rule is the single biggest rule, at about a quarter to a third of all inputs. It picks a get-up by distance: guard, quick stand, rising kick or back roll. The branch that would roll away from you is cut off by an unconditional jump, so it never runs.
- It jumps on you when you're down, but never at the ring edge. From fight 3, the CPU may pounce on a downed player. It won't if you're near the edge, unless you're under 30 HP or it's losing.
- Character quirks are hard-coded. Akira's CPU never jumps from the rule list. Sarah and Kage jump freely. Everyone else has jumps stripped on every other decision, based on whether a frame counter is odd or even. Kage alone has a rule for protecting a lead in the last moments of a round. Akira's offense routine is a byte-for-byte copy of Dural's. Half of Jeffry's dash-in picks land on empty table slots and do nothing.
- It sometimes waits on purpose. About 1 in 16 decisions, the CPU waits a second or so, or takes a single step.
- It keeps pressing buttons while helpless. No rule checks whether the CPU can act at all. While airborne or lying down, other rules and the script keep committing inputs, and whatever is held when the lying animation ends decides the get-up.

We won't go through the rules in detail as the list gets long and starts to branch out quite a bit. But the individual rules seem reasonable, and are sometimes surprisingly specific: the CPU watches for the moment your attack becomes active, times its anti-airs to your jump, and has separate plans for when you're lying down, getting up, or turning your back. It's how they're stitched together that's shaky.

## The Gameplay Scripts

After running through the list of general actions the CPU could take and ultimately choosing none, it arrives at the final and the most curious piece of the AI subsystem: the gameplay scripts.

These are nine plain text strings, one per ladder round, under names the developers gave them: `Level1`, `JUMP`, `Level5`, `NAGE`, `PUNCH`, `Level7`, `Level7d`, and `Level8`, with the last one used twice, for the final Dural fight. They're written in fighting-game notation. Here's the start of the first one, for example:

       button  _P___K__P_P__P_P__K_P_P__K__K__KPP__P_P_P___K__P_P__P_K_P___K___
    direction  _8_8___Q_81_B_8_684__8_F88_8___8____8_____88_____Q1___38888_____

`P`, `K` and `G` are punch, kick and guard. The directions use numpad notation (`8` is up, `2` is down, `6` is forward), and each column lasts about half a second.

The scripts are essentially a pre-recorded "tape" of actions to take over time. When the AI reaches this point, it looks at the script for the current time in the round and selects a joystick and button input, if there is one for that time frame.

Even then, the script rarely gets to attack. Before a script column plays, its punch and kick buttons must win a dice roll against one of those play style attributes. In round 1 at the default difficulty, that roll succeeds 13% of the time; the rest of the time the CPU only acts on the script's movement. Put the odds together and the typed script throws a punch or kick on roughly one decision in a hundred, about once every three seconds.

And even *then,* what does get through is hindered by broken code: the table that turns script directions into joystick bits has two entries one place off. Every `8` makes the CPU crouch and every down-direction throws a punch, so the scripts can never make it jump. In 9,236 frames of attract demos the scripts asked for Up 2,450 times and the fighter received Up zero times. The script the developers named `JUMP` never jumps.

After a whole gauntlet of AI decision making which is likely to match first anyway, why even have these pre-recorded gameplay scripts?

Look at how the scripts are built and they make more sense as the *original* opponent than as a fallback. Each row is about 35 seconds long, roughly one round with its intro. There's a row for each round of a match and a script for each opponent, with names that read as a difficulty curve from `Level1` to `Level8`. That is exactly what you'd write if a script played the entire fight on its own. The rule list, with its own difficulty table keyed to the same rounds, looks like it was built on top later.

In other words, it looks like these scripts were an early version of the CPU "AI," a quick way to get the CPU player moving before a true system was built out.

Whoever built it didn't switch the script off. They wired it in as the last resort, added a dice roll to throttle its attacks, and hard-coded rounds 8 and 9 to strip them entirely, leaving its footwork. What nobody did was adapt the script to that new role. It still rolls along like a tape, gets sampled in fragments, with buggy movements and attacks that rarely pass through.

# Multiple Rosters

It turns out there are multiple rosters of characters in the data:

| # | table | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | FD2EF7 | BOSS1 | JEFFRY_1 | SARAH_1 | KAGE_1 | LAU_1 | MAJIDO_1 | JACKY_1 | WOLF_1 | DURAL_1
| 1 | FD2F00 | PAI_1 | JEFFRY_1 | SARAH_1 | KAGE_1 | LAU_1 | MAJIDO_1 | JACKY_1 | WOLF_1 | DURAL_1
| 2 | FD2F09 | JEFFB_1 | TAKERU_1 | AKIRA_1 | BOSS1 | BOSS2 | BOSS3 | JACKY_1 | WOLF_1 | BOSS1
| 3 | FD2F12 | JEFFB_2 | TAKERU_2 | AKIRA_2 | KAGE_2 | LAU_2 | MAJIDO_2 | JACKY_2 | WOLF_2 | BOSS1
| 4 | FD2F1B | AKIRA_2 | PAI_1 | LAU_1 | WOLF_1 | JEFFRY_1 | KAGE_1 | SARAH_1 | JACKY_2 | DURAL_1
| 5 | FD2F24 | AKIRA_1 | PAI_2 | LAU_2 | WOLF_2 | JEFFRY_2 | KAGE_2 | SARAH_2 | JACKY_1 | DURAL_1

These lists determine who will appear in the character select and what order opponents appear in a one player ladder. The number after a name indicates the costume variant for that character.

Rosters 4 and 5 are the ones used by the final game. For the mirror match, the code uses the player's character's index in the roster plus 9 to point to the data for the doppelganger. In other words, the second list acts as the alternate costume version for each character, which means that every two rows are actually paired to form one roster.

(Note the costume IDs for Akira and Jacky are reversed, reflecting the last minute decision to change their default colors.)

We discussed the [removed configuration options](#removed-configuration-options) earlier and how several of those options are still used by the code even if the way to change them has been removed. This is one of those settings, the Roster Select at offset 0x38 in NVRAM. It is initialized to 4 and stays that way. But the code does still use that setting, and hacking a value in will change the characters who appear in the one player ladder.

So what is the meaning of the other two rosters? What were they used for? 

There is a certain amount of archaeological "layering" here. Have a look at the character select from the AM Show version:

![](img/vf_amshow_charselect.jpg)

The order of the characters here is exactly the same as the first two rows, except for that first entry in the first row.

(Technically, this screenshot is from a slightly later revision after Jeffry was renamed; he was called Willie at the AM Show. But the point still stands.)

There are also no "set 2" costumes listed in the second row. This is due to the fact that the game did not originally allow selecting the same character in versus mode and did not have a mirror match in the single player mode. Thus, there were no "set 2" costumes to account for.

In the second pair, 2 and 3, we see the inclusion of the set 2 costumes. We also see the first three fighters are Jeffery B, Takeru, and Akira, followed by the three Korscol brothers (who do not have a set 2 costume). Those are all the new characters added in the post-AM Show rush.

So here's what I think happened: There was originally only one row of roster data: the first one, at `0xFD2EF7`. And so it stayed for most of the dev timeline. But then, with the final phase of development, there are several new characters added. They aren't playable characters though - they're boss characters. Your character select screen still only has eight slots.

So how do you quickly test these new characters?

It looks like, at first, they modified the roster table directly to get the character they wanted available then rebuilt the code and loaded it up. That would explain the `BOSS1` that sticks out in the first entry of the first row. But this is a slow process, so they came up with a better idea: a secondary roster and some code to choose which roster to work from.

First, the original roster was duplicated just to meet the new pairing requirement with the addition of the set 2 costumes. Then the secondary roster pair was added after that, with all the new characters. (Note that Majido/Shiba is missing; this makes sense, since he was already a playable character and already on the main roster.)

Then a third roster was added, the one meant for actual use in the game, containing the new Akira character and the final character layout.

An option for setting the roster was then added to the game configuration, so testers and programmers could quickly switch what characters are available to them. That option was removed in the final build, and we're left with a tiny piece of the development story of the game.

# The Hidden Utilization Ramp

Have you ever noticed that the box behind the TIME label in the HUD changes color?

![](img/vf_utilization_ramp.png)

Like nearly every arcade game, Virtua Fighter has a DIFFICULTY setting in its operator menu, with four levels from EASY to HARDEST. The manual describes it the usual way: the operator picks a level and the game plays at that level.

That isn't quite what happens. The operator's choice is a *ceiling*. The level the game actually uses is worked out by the cabinet itself, from how much of the last 38 minutes it spent with someone playing it. That number is kept in battery-backed RAM, so it survives the machine being switched off. An idle cabinet plays at its easiest level no matter what the operator chose. A busy one ramps up to the chosen level, and as it climbs, the fighters get less health and the ring gets smaller.

## How It Works

Once per frame, the bookkeeping routine at 0xFE43A7 checks whether a game is in progress. If it is, it adds one to a play counter. Every 131,072 frames (which we'll call a "utilization window") it uses that count of active playtime to determine the difficulty for the next window. That window is approximately 37.98 minutes at the machine's 57.52 Hz refresh rate.

That is done by determining the "rank" of the window. That time frame is subdivided into 8 segments of 16,384 frames (approximately 4.75 minutes each). Each segment filled by the count of the *active play time* counts as one rank.

![](img/vf_utilization_ramp_timing.svg)

Thus, the rank is really an occupancy reading: rank 4 means the cabinet was in use half the time, and rank 7 means 87.5% or more.

The rank and the DIFFICULTY setting chosen by the operator then index a 4×8 table at 0xFDFF40, and that yields the *effective difficulty* the game actually uses:

| DIFFICULTY | rank 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| EASY | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| NORMAL | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| HARD | 0 | 0 | 1 | 1 | 2 | 2 | 2 | 2 |
| HARDEST | 0 | 1 | 2 | 2 | 3 | 3 | 3 | 3 |

The first column is zero in every row: a cabinet that saw no play (or less than 4.75 minutes - not enough to fill 1 rank) in the last window always drops to the easiest level. The EASY row is zero all the way across, so an operator who sets EASY has effectively switched the system off.

The four levels of effective difficulty affect two things: the max health of both players and the size of the stage:

| Effective difficulty | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Max health | 220 | 200 | 180 | 160 |
| Stage width | 1500 | 1400 | 1300 | 1200 |

So, ultimately, **the more busy a cabinet is, the quicker matches will finish** due to the smaller ring and lower initial health of both players.

And that brings us back to the coloring behind the TIME label. Blue indicates an effective difficulty of 0, green of 1, yellow of 2, and red of 3.

Measured in emulation, a credit where the player never touches the controls and loses the first match lasts about 83 seconds. A player who mashes buttons lasts about two minutes. The game over and attract sequence before the next credit can start takes a fixed 22 seconds.

Health and stage width both reach their minimums at rank 4, in every DIFFICULTY row. Rank 4 takes about **fourteen short credits within one 38-minute window**, which a line of people at a popular cabinet would likely manage easily. Rank 7 can't be reached on short credits at all, because the fixed "Game Over gap" between credits keeps occupancy under 87.5%. It needs players who win and keep playing to reach that highest rank.

# Announcer Commentary

One of the planned features was the announcer calling out certain attacks as they land: "turning kick", "high kick", "overhead throw" and so on. Here's the whole playlist of announcer calls:

{{< audio "audio/vf_announcer_used_lines.opus" >}}

This is the same announcer voice heard at the beginning and end of a round: "Fight 1", "Ready, Go" and "KO" and so on, but the attack callouts have never been heard before as they are not included in the sound test list.

The system is locked behind a game configuration option that was removed from the menu. Re-enabling it is really just as simple as manually setting that value in the config stored in NVRAM (see the [Removed Configuration Option](#removed-configuration-options) section above).

The concept appears to be fully implemented and working. Why the option to use it was removed is unknown.

## Additional Unused Commentary

But it doesn't end there. It turns out the commentary lines used by the announcer when the disabled option is set are just a subset of what was fully recorded! 
Within the ROM for the second MultiPCM chip, right alongside the used lines, are *58 additional, unused phrases:*

{{< audio "audio/vf_announcer_unused_lines.opus" >}}

These are particularly interesting because they include many Japanese lines, such as "ura nage" and "ōuchigari." In the latter half there is actual commentary and not just move names: "It was a too easy victory", "For the finishing blow", "What happened?" and so on. 

![](img/vr_virt.png)

Especially given the direct lineage of the game from Virtua Racing, one can't help but make a comparison to Virt McPolygon, the race commentator in the optional live screen for Virtua Racing and on unused terminals on Virtua Formula.

Wait... did VF have a Live mode planned?

# Live Mode

![GAME-yū, 1993 November](img/am_show_game_yuu_1993_11_live_mode.jpg)

![Amusement Sangyō, 1993 September](img/vf_live_mode_amusement_sangyo_199309_sized.jpg)

Yes, Virtua Fighter had a live mode not only planned, but apparently fully implemented during the 1993 AM Show.

Both photos above have a LIVE graphic in the corner of a monitor. In the second image, we can clearly see that both the monitor and the cabinet to its right have the same scene on the screen, but from different angles: Jacky with his head back, apparently struck by a punch from ~~Lee~~ Lau, with matching health bars on both screens. It appears to be the exact same concept as Virtua Racing's Live mode.

The extra announcer voices discussed in the [previous section](#additional-unused-commentary) were probably used in this mode, based on one source. Long-time partner in video game crime and ~~Vanessa~~ Virtua Fighter superfan [Devil REI](http://gaming.moe/) sent me a tip about a rare doujinshi, "The Truth of AM R&D." It was written by former AM1 staff and mentions Fighter a bit. In particular, it has this anecdote:

{{< quote cite="The Truth of AM R&D, p. 82" >}}
JAMMAショーバージョンはライブモニターと**実況中継ＳＥ**が入っていたよね。
---
(The JAMMA Show version had a live monitor and **real-time coverage sound effects**, didn't it?)
{{< /quote >}}

That LIVE graphic still exists in the final data with a matching smaller version, at `0x1C1055` and `0x1C10B9` respectively.

![](img/vf_live_large.png)

![](img/vf_live_small.png)

Right next to them is a pair of similarly styled REPLAY graphics, at `0x1C1283` and `0x1C1327`:

![](img/vf_replay_large.png)

![](img/vf_replay_small.png)

The second one, the smaller of the two, is the one used by the game during the end of round replay while the larger one is not. Perhaps the larger one was meant for the spectator monitor during end of round replays, in the corner where LIVE is shown during the match.

## Leftover Code

As we've mentioned, Fighter was built from Racing's codebase. There are dangling bits of Racing code here and there which are ultimately harmless but prove the game's lineage. Of these leftover bits, several are related to the communications board, the piece that connected multiple Racing machines together. That includes the optional spectator monitor with the Live Mode on screen. The final version of Fighter does not support this board, of course, so any code trying to touch it has no effect.

But there is still reserved space in the game configuration for the old Virtua Racing comm board settings, including the Link ID to indicate whether the machine is Master, Slave, Live or network disabled. This setting was removed from the menu, of course, but its value is still checked in a couple places in the code.

One of those places is the main program mode dispatch, where it checks if the link is enabled at all and if the cabinet is set to master. If both checks are true, it increments a synchronization "heartbeat" counter. There's no way to enable those settings without hacking, of course, but nonetheless, in every frame of the final game is a tiny remnant of that link system.

The other is the Insert Coin draw routine at `0xFE4C6C`, which skips the coin prompt entirely if the link ID is set to Live, just like Racing. Racing's Credits routine had the same check, so its Live screen showed neither. Fighter dropped that one, so a Live monitor would still show the credit count. On a free-play show machine that would have been a harmless FREE PLAY caption.

Whether this is left over from Racing or from the show's Live mode is unclear, but the Insert Coin routine offers a clue. Nearly everything in it was rewritten for Fighter: the graphics, the logic that picks the message, the screen position, the blink. The Live check is one of the few things to survive. If the programmer reworked the routine line by line and kept that check, it was probably still in use.

# Kage Unmasked

This is already known by the community, but it's worth mentioning for completeness's sake: Kage's face mask can be knocked off in gameplay, revealing a scar on his cheek.

![](img/vf_kage_unmasked.png)

The only requirement is that the game have 540 hours of gameplay logged. The code only counts up to 6 hours towards this total in a 24 hour period, so this works out to about 90 days of operation with at least 6 hours a day. The Backup Data Clear function doesn't reset the flag once it's been reached - only a dead battery that wholly wipes NVRAM would clear it.

This is the only time-based easter egg in the game.

# The Dural Exploit

Nearly a year after the game was released, a rumor began to spread that there was a way to get Dural as a playable character.

GAMEST presented a two page "big scoop" all about it:

![](img/gamest132_p28_dural_control_command_web.jpg)

![*GAMEST #132*, 1994 December 15, pp.28-29](img/gamest132_p29_dural_control_command_web.jpg)


{{< quote cite="K.K 雪風, *Gamest* No.132, p.28" >}}
①まず、コインクリアをする。②エンディング中に2コイン投入する。③エンディング終了後、すばやく1Pボタンを押す。④キャラセレクト画面を時間切れまで待つ。⑤自動的にアキラが選択され、画面が切り替わる瞬間に2Pボタンを押して乱入する。
---
① First, clear the game. ② Insert 2 coins during the ending. ③ After the ending finishes, quickly press the 1P button. ④ Wait out the character select screen until time runs out. ⑤ Akira is selected automatically. At the instant the screen switches, press the 2P button to jump in.
{{< /quote >}}

It adds that if you get the timing perfect, the "HERE COMES A NEW CHALLENGER" message never appears, and it calls the command 「現段階では正式なものではない」, "not official at this stage". Basically, a polite way of calling it an exploit.

In short:

1. Clear the game, beating Dural.
2. During the ending's staff roll, put in two more credits.
3. When the title screen comes back, start a game right away (before the attract demo starts) and pick any fighter.
4. Wait for the select screen timer to run down, and just before round 1 begins, as the screen flashes, press Start on the other side.

If the press lands at the right moment, the second player is Dural. It works from either side, and it costs three credits in all. On a 100 yen cabinet that's 300 yen, and double that on the many machines set to 200 yen a play.

## How It Works

There are two separate bugs that line up to make this workable.

First, each fighter's data includes a byte saying which roster cell that fighter is. When a round is set up, the game writes the CPU opponent's cell into it, and for the bonus round that's cell 8, Dural.

Nothing after the final match clears that byte: the ending, the ranking screen, the title screen and the next game's character select all leave it alone. The only thing that overwrites it is the attract demo, which is why you have to start the next game straight away. So when the new game begins, the side you didn't play on is still holding Dural.

Second, the character select code checks for a second player joining every game tick, and the same routine also checks if the timer has run out:

<pre class="pdasm pdasm-arch-nec-v60" data-pdasm-caption="vf">
00fe0ffd: jsr     0x00fe49ba{check_credit_and_p1_start}   ; credit in and Start pressed?
00fe1007: jsr     0x00fce231{handle_player_join}        ; flag the other side's select task: "player joining"
00fe1011: jsr     0x00fe4a5c{use_p1_credit}               ; take the credit
          ...
00fe1075: test.w  0x50113c{program_state_timer}            ; select timer still running?
00fe107b: bge     0x00fe1146                                    ;   then stay on the select screen
00fe10cf: clr1    #0x1f, -0x80[R0]                              ; otherwise: switch off BOTH players' select tasks
          ...                                                   ;   and go to match setup
</pre>

Joining doesn't happen immediately. Instead, it sets a flag for that player's selection task, a separate piece of code that runs later in the same tick and will see that flag, clear the fighter data (including the byte indicating Dural, still leftover from the last round), and enable the cursor.

But there is other code to be run *before* those tasks get called, including checking the countdown timer. If your Start press happens in the very same tick the countdown timer ends, the select code switches the tasks off before they are run. Your credit is taken and the fighter data indicating the character is Dural is never overwritten.

The match setup then sees both players flagged as credited and sets up a two-player match. Each side's fighter is read from that byte: the first player's fresh pick, and the second player's leftover Dural.

VF's game logic runs at about 30 ticks a second, once per two video frames, and the window to pull this off is exactly one of those updates. That's *1/30th of a second.* I wonder how many 100 yen coins were lost trying to get this exploit working in the arcades...

# Unused Backgrounds

![](img/vf_unused_bg_bank1_pkg08_1b0360.png)

![](img/vf_unused_bg_bank1_pkg09_1c7950.png)

![](img/vf_unused_bg_bank1_pkg10_1d32c4.png)

![](img/vf_unused_bg_bank2_pkg08_1a78b0.png)

![](img/vf_unused_bg_bank2_pkg09_1ba380.png)

![](img/vf_unused_bg_bank2_pkg10_1cd13c.png)

There are three unused stage backgrounds in bank 1, following the 8 that are used, as well as three more in bank 2.

It turns out several of these were in use in the AM Show version, and likely the location test. See the [AM Show version](#1993-am-show-late-august-1993) section above for examples of that.

![](img/vf_vr_backdrops_compare.png)

It *also* turns out that four of them are actually backgrounds from Virtua Racing, with some shifting and palette edits. So they were likely always meant to be temporary, likely a leftover of the transition from 3D polygonal backgrounds in the June version to the flat tiled background of the final.

# Unused Title Logos

Hakkyoku-ken (or bājíquán in its native Chinese) is the style of martial arts practiced by Akira. But remember that Akira was a pretty late addition to the game. It seems that hakkyoku-ken had earlier connections to the game.

{{< quote cite="ISHII Seiichi, *Video Game no Kataribe-tachi*, p.44" >}}
『拳児』の単行本には、至るところに付箋が貼ってありました。部長の裕さんにも強く勧めましたし、スタッフにも参考資料として読んでほしいと紹介したのを覚えています。
裕さんはかなり拳児にハマってしまったようで、会社のブックスタンドに置いてあった単行本を海外出張に持って行ってしまったこともありました。
そんな経緯もあり、裕さんはタイトル名を『バーチャファイター 八極拳（はっきょくけん）』にしたがっていましたが、もし、そうなっていたら、まったく違う世界観のゲームになっていたかもしれませんね。
---
My volumes of [martial arts manga] *Kenji* had sticky notes everywhere. I recommended it strongly to Yū, the department head, and I remember introducing it to the staff as reference I wanted them to read.
Yū seems to have got quite hooked — he once took the volumes off the office bookstand with him on an overseas business trip.
Partly because of that, Yū wanted the title to be *Virtua Fighter Hakkyoku-ken,* and if that had happened, the game might have ended up with a completely different worldview.
{{< /quote >}}

Ishii was a big fan of the *Kenji* manga, which he used for inspiration when designing his moves for the early prototype. The titular main character is a practitioner of hakkyoku-ken, and apparently this struck a chord with Suzuki Yū.

(Minor side note about hakkyoku-ken: if we look at the actual kanji for hakkyokuken/bājíquán, 八極拳, the meaning of each character literally is *eight-extremes fist*. The "extremes" referred to here are part of the [ancient Chinese cosmology](https://en.wikipedia.org/wiki/Chinese_mythology#Cosmology), so that is already a set meaning. But I do find it interesting that the count of characters was *eight* nearly the entire time. The hakkyoku-ken connection to the count of eight characters is not addressed in any interviews, so it's purely speculation, but I think it could have made for some mild word play for a native Japanese speaker.)

It seems the title change was more than just a passing whim, as within the game's data are what appear to be several unused title cards featuring the Hakkyoku-ken text.

![](img/vf_hakkyokuken_card1.png)

![](img/vf_hakkyokuken_card2.png)

![](img/vf_hakkyokuken_card3.png)

![](img/vf_hakkyokuken_card4.png)

The gold "filling" of the text in these is actually a separate graphic, but as it is the same size as the background, it's clear the two are meant to be overlaid together.

There is also a version of the familiar blue brushed background with the Hakkyoku-ken subtitle that goes unused:

![](img/vf_hakkyokuken_blue.png)

(The version we see in the final, without the subtitle, is in the ROMX area, implying it was a relatively late change.)

There are also three polygon objects (2952 to 2954) that spell out "Hakkyokuken."

![](img/vf_obj_2952-2954_hakkyokuken.svg)

And near them, objects 2955 and 2956 are unused polygonal logos for AM2 and the game's title:

![](img/vf_obj_2955.svg)

![](img/vf_obj_2956.svg)

Considering these are polygons, they may have been planning for some kind of title screen animation with them.

# Unused Sega Logos

In bank 3, at `0x1C2C03`, is an unused, simple Sega logo screen:

![](img/vf_romo_bank3_1C2C03_sega_logo.png)

There is also an unused music clip in the sound test, appropriately named `segalogo`:

{{< audio "audio/vf_segalogo.opus" >}}

And there is an unused AM2 logo, larger than the one on the ranking screen, at `0x1C4D19`:

![](img/vf_1C4D19_am2_logo.png)

Those who are more familiar with the Saturn or 32X versions of the game will recognize these, as they were later implemented in the home console versions. There, each logo fades in, then a pre-rendered shadow also fades in behind the logo.

But much more interesting than that (in my opinion) is this unused set of polygons:

![](img/sega_logo_maskrom.svg)

These four letters are stored in the polygon mask ROMs, as objects 3106 to 3109, though they are ordered as A, E, G, S in the data. This stylized Sega logo was used for their amusement centers opened in the first half of the 1990s, perhaps most notably at the Ueno Pasela location.

![](img/Sega_Ueno_Pasela_Front_entrance_gamepia_199301.jpg)

This style was primarily used for game center signage, though it is used in a couple of Sega's arcade games (such as Soreike Kokology).

Each of the polygons is its own object. They are entirely unreferenced and don't seem to have any other related data.

Things get more interesting, however, as in the ROMX block we have two sets of four pointers, beginning at 0x2DD000. The data they are pointing to is glyph polygons:

![](img/sega_am2_logo_romx.svg)

It's the same Sega logo stored in the mask ROM, but this time ordered as SEGA. There is also a similarly styled "AM2." word. But there's something hidden here: the number of triangles (faces) per character is the same for both logos:

S = 61 faces
E = 7 faces
G = 52 faces
A = 3 faces

A = 61 faces
M = 7 faces
2 = 52 faces
. = 3 faces

This is a pretty strong suggestion that one was meant to *morph into the other:*

![](img/vf_sega_am2_morph.gif)

To be clear, these logos are entirely unused and there doesn't appear to be any accompanying code or keyframe/interpolation data. The morph animation is just a theory. 

But the identical face counts are too big of a coincidence to ignore, in my opinion - there's no way that A in AM2 needs *61 triangles* to draw such a simple shape. A morph is the most plausible explanation.

# Unused F-1 Car and Abstract Effects

Within the Virtua Fighter data is the F1 car from Virtua Racing (object 2958), along with its wheels (objects 2959 to 2962):

{{< video "video/vr_f1_car_turnaround.mp4" loop >}}

At first, one thinks, "Oh, it's a leftover from VR." Only 50 of the 386 car faces use the same palette index number as VR, but 385 of 386 come out the same RGB. In other words, the color entries were re-indexed into VF's differently ordered palette, which takes a conversion step. A leftover copy would not do that. *It was added intentionally.*

Moreover, it is located towards the end of the object list, indicating it was a late addition to the data.

Earlier we discussed the [wacky bonus rounds](#bonus-round-silliness) that were briefly considered, with one of them involving the F-1 car from Virtua Racing hitting the fighters if the time ran out on the stage. It's possible the car was added in preparation for that; it *is* the only direct reference to VR and an F-1 car among the planning materials. But I have a feeling that wasn't the case. I just think the staff was too busy with gameplay balance to actually move forward with any of those silly ideas.

I have another theory. It has no real evidence, but nonetheless...

The F-1 car and its wheels immediately follow the unused logos we discussed in the [Unused Title Logos](#unused-title-logos) section - the polygon versions of the Virtua Fighter logo and the AM2 logo. After the car itself are a number of abstract polygonal shapes and particle effects.

A couple examples:

{{< video "video/3018-3024_quad.mp4" loop >}}

{{< video "video/2963-2992_quad.mp4" loop >}}

My feeling is that these shapes and particles are those coming from tire smoke and exhaust and road dirt and such - elements that make the car driving by look realistic.

And after all those particles, we have those four stylized SEGA logo letters:

![](img/sega_logo_maskrom.svg)

(These are not the ones that "morph" - recall that there is a duplicate set of these letters, the ones that probably morph, located in EPROM, and these, in the mask ROMs.)

What I'm getting at here is that this F-1 car and its environmental elements are sandwiched between logos that would probably have been showing during the attract mode.

What if the F-1 car drove past the SEGA logo, causing the letters to spin? And then maybe they fade away, replaced by the AM2 logo. The F-1 car zooms by again, back from the other direction, spinning the AM2 logo as it passes...

How exactly the car and the logos would have interacted is up to your imagination.

Again, there's no *real* evidence for this. It's based entirely on the location of the data in relation to other data, which I'm always wary of drawing conclusions from.

But man, that would have been a cool logo animation...

# Unused Saturn Version / Home Video Countdown Graphics

![](img/vf_for_sale_banners.jpg)

Now this one is kind of a head scratcher. It is several Japanese words split into individual graphics. Taken altogether, it seems to describe a message counting down the release of either the Saturn home port of the game, or possibly a home video of some sort.

None of these graphics are referenced, sitting alongside the rest of the unused graphics in Bank 2.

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

Phrases like *hatsubai* "Goes On Sale" and *made ato* "Remaining Until", especially paired with *nichi* "Day(s)" set a clear overall meaning for the screen: X Days Until Y Goes On Sale. Thus, there was likely a dynamically generated number for the countdown itself, though which font would have been used is unclear. The *chū* "Currently" and *zessan* "Rave Reviews" indicate phrasing for after that day passes: Y Now On Sale To Rave Reviews. That may seem somewhat presumptive to write ahead of time, but this is actually pretty standard Japanese advertising copy.

But *what exactly* was going on sale? The remaining words are "Home Video" as well as "For Home Use," "Saturn" and "Version."

The first thing that stands out is "Saturn Version," perhaps prefixed with For Home Use. It's a possibility - but was a Saturn version even in the cards at this point? Note that the graphics are in Bank 2, part of the mask ROM and not in the "quick fix" ROMX area. These are older graphics.

Even if we assume it's talking about a Saturn port, what is this Home Video it mentions? Things are made even more muddied by the fact that commercial video cassettes in Japan were released in two versions - for Rental and *For Home Use,* the exact same phrasing that also appears here.

The first VF related video tape to come out was [the CGMV tape](https://www.youtube.com/watch?v=-Qqv6wlf0OU), released in February 1994. It features arcade game footage and discusses strategies. That's only a couple months after the game's release, so it's a possibility, though an unlikely one, in my opinion.

It's possible the message was counting down *two* things: a Saturn version, and a home video tape, with two countdown timers.

But there's a shadow looming over all of this: *the Model 1 has no real time clock.* There is no way to set a current date and it has no way to mark the passage of time. The only way I can imagine it working is if the remaining days was manually set in the game config, making it a daily task for the operator.

What exactly the wording was, where it was shown, why it was even present on hardware that doesn't have a clock are all unknown. Unless one of the developers decides to comment on the topic, this one remains a mystery.

# Red Eyes?

Among the pre-production artwork on *The Beginning* disc is this image:

![](img/vf_red_eyes.png)

{{< quote cite="VF: The Beginning" >}}
ジャッキーの原型イラスト。
この時点で、「金髪」「ぴっちりコスチューム」というイメージは固まっていたようだ。
靴などはむしろVF2のジャッキーに近い点も興味深い。
しかし、なぜ目が赤いのだろう・・・。
---
The prototype illustration for Jacky.
By this point the image — "blond hair," "skin-tight costume" — seems to have been locked in.
It's also interesting that details like the shoes are actually closer to VF2's Jacky.
But why on earth are his eyes red...?
{{< /quote >}}

He has an angry face and piercing red eyes, hinting at a kind of "beast mode." On its own, I would call this a passing idea, an idea an artist sketched out that never went anywhere.

But then, situated among the objects for Pai's second outfit are these unused meshes:

![](img/vf_pai_red_eyes_obj.jpg)

When applied to her full model:

![](img/vf_pai_red_eyes.png)

And while not quite exactly the same, we see something similar with this reference sheet of Shiba/Majido's model:

![](img/vf_shiba_red_eyes.jpg)

There are also older and unused variants of the character's heads in the data (which we'll look at in the [next section](#old-heads)). Majido's unused set 2 head has those red eyes:

![](img/vf_majido_red_eyes.png)

Unfortunately, there's nothing more to say about this: there's no mention of a "rage mode" or red eyes in any interviews or documents that I've seen. Whatever it was meant for is a mystery.

# Unused Character Model Variants

There are older versions of hands and heads of character models that go unused, and in some cases they're notably different from the final version.

The only characters without these older versions are the Korscol bosses and Dural.

## Old Hands

The original hand for all characters was modeled as a closed fist. All hands were later replaced with a set of 32 meshes per limb, one for left and right, with each mesh being a "frame" of the hand opening from a fist into an open palm.

The original versions are still present, however. They are generally a bit more blocky and lack the details of the final version.

![Old and new hands for Pai](img/vf_old_hands_pai.png)

![Old and new hands for Takeru](img/vf_old_hands_takeru.png)

![Old and new hands for Kage](img/vf_old_hands_kage.png)

## Old Heads

Like the hands, the heads were originally one solid mesh. Later, things like chain physics (for hair) and facial expressions (which work like the new hands - a group of meshes for each frame of the animation) were added.

There is a head for set 1 and set 2. In several cases, the set 2 head is notably different, suggesting the set 1 head was updated at some point while the set 2 head was not.

![](img/vf_old_heads_lau.png)

The color of Lau's collar for the second set indicates there was once a white outfit instead of the orange one in the final.

![](img/vf_old_heads_pai.png)

The set 2 head for Pai is drastically different: blush marks, different eye shapes, purple lipstick, and, while her second outfit is pink, the accent is yellow, not red as it appears on her collar and the top of her hat.

![](img/vf_old_heads_sarah.png)

Not drastically different, though some of her strands of hair are modeled differently on her (likely older) set 2 head.

![](img/vf_old_heads_jackie.png)

The set 2 head for Jacky is a reddish brown; in the final, his hair is blond in both costumes.

![](img/vf_old_heads_kage.png)

Set 1 is pretty much identical to the final, while the set 2 head has a bright red hood and the kanji 月 *tsuki,* likely for Tsukikage, on his headband.

![](img/vf_old_heads_wolf.png)

Wolf's set 2 apparently once had darker skin and blue facepaint.

![](img/vf_old_heads_jeffery.png)

Jeffery's set 1 and set 2 heads look pretty much identical in design, but the set 2 version looks notably more rough, blockier and less refined.

![](img/vf_old_heads_akira.png)

Aside from the static headband tails, the older set 1 head is pretty close to the final version; the set 2 head, however, uses a red headband that gets him dangerously close to looking a certain Street Fighter...

![](img/vf_old_heads_takeru.png)

The two are pretty close to identical, except for the eyebrows.

![](img/vf_old_heads_majido.png)

Though Majido's set 2 outfit is black in the final version, his head scarf stays white. In the old set 2 head, however, it is black. We already mentioned his red eyes in the [previous section](#red-eyes).

![](img/vf_old_heads_jeffb.png)

Jeffery B.'s hat and glasses are both removable accessories in a fight in the final game, but apparently the hat was to be part of the set 2 costume at some point. Note that the hat is more of a yellow-brown shade here while the final version has a green shade.


## Unused Win Markers

Let's close things out by something that has plagued the game since its release, something that will no doubt shock the Virtua Fighter community.

Look closely at the win count markers below the HP bar.

![](img/vf_hud_win_icon_example.png)

Notice anything? Look at the HP bar *frame* on both player sides, then at the win count markers again.

The HP bars have mirrored shading, with the "lighting" on the lower left of P1 and lower right of P2. The win count markers do not: they are identical on both sides, with the lighting on the lower right for both.

Now, I don't mean to cause panic, but this means that... *the P1 side win markers are misaligned by two pixels.*

![](img/vf_win_icon_alignment.png)

But there is a set of unused, properly mirrored markers in the data, for use on the P1 side. Here they all are, for comparison.

![](img/vf_hud_win_icon_compare.png)

It seems this was missed somehow in the final QC phase. In any case, we can fix it with a cheat:

```xml
  <cheat desc="Fix P1 win markers">
    <script state="on">
      <action>maincpu.mb@FF98FB=0x67</action>
      <action>maincpu.mb@FF990B=0x77</action>
    </script>
    <script state="off">
      <action>maincpu.mb@FF98FB=0x97</action>
      <action>maincpu.mb@FF990B=0x87</action>
    </script>
  </cheat>
```

Crisis averted!

---

Ladies and gentlemen, this concludes our deep dive into the original arcade version of Virtua Fighter. It's been an incredibly fun and fascinating journey through not only the game's data but the mountain of supplemental material as well.

If you enjoyed and appreciate the work we did here, [consider a tip via Ko-fi](https://ko-fi.com/suddendesu), or [monthly support via Patreon](https://www.patreon.com/cw/SUDDENDESU), where we post early updates on new and interesting finds.

We wish you a prosperous and happy new year in 2027!
