# Product

Human-authored. The machine reads this as binding intent and edits it only with the human's explicit
approval (Redlines). Section shape is fixed by `.intentfold/readme.md`. The human's words are quoted
where they carry the intent.

## Contract

**What this product is**

An interactive Skat course at skatgo.com, in German and English. Eleven lessons take a learner from "what is this
deck" to a full game: each lesson teaches with cards the learner can touch, then checks with
exercises that are judged on the spot and explain every wrong answer. Overall progress is visible from
the course map, and the last lesson is a whole game against two computer players. The aim, in the
human's words: 「只要进度走完，就能短时间把skat学会，学到可以和已经会的人打牌的水平」. For whoever
wants to play first, "Skat in 5 Minuten" under the course (SKATGO-89) is the twelve rules the human told
his son, after which he could play on SkatGo (「他听完就会在skatgo上打牌了」) — kept as the human said
them, translated and nothing added — then the way to the table.

A daily Skat tournament at `/daily`: every day the same 6 deals for every player (SKATGO-62), each deal
played against two computer players, Lina and Noah, and scored by Seeger-Fabian; one entry per player per
day; scores are the server's, from the cards actually played. Playing it needs a free account (SKATGO-123,
the human: 「要求参加锦标赛必须登录」); its page and boards are open to everyone. A player who sees too many deals ahead does
not start (the human, 2026-10-10: 「用户看到太多，就不想打了」). The second, twelve-deal tournament of SKATGO-77
is gone (SKATGO-119, the human: 「取消每日锦标赛12幅牌的，只保留6幅牌。数据库可以先不删」): nothing shows or
serves it, and its stored deals and entries stay in the database.
Results are ranked and compared by the player's own Seeger-Fabian total, the standard German players
know from their clubs and tournaments (SKATGO-81, the human: 「按他们习惯的标准来」). The tournament has a
leaderboard per day, which can be looked at for seven days, today's included (SKATGO-80, the human:
「要保留显示最近7天的」), ranked by that total; every entry stands by its own. A finished entry stands on
its board at once, with nothing to fill in (SKATGO-90, the human: 「让用户填名字，太麻烦了」), under the player's
name: the one they set before, or a name of two friendly German words given at random — never the
email address, never words of cards, a number only when every name without one is taken; the same
device, or the same account, keeps its name. An account sets its nickname on its profile (in the settings until SKATGO-232), to a name no other
player holds, and it shows everywhere at once — on every day's board, earlier days' included, the XP board and the
forum (SKATGO-126, the human: 「允许用户给自己搞个昵称，从设置里可以搞，然后排行榜就用这个昵称，改一次，整体都改」); the board
itself offers no renaming (「禁止改名了」). The system never changes a player's name (the human's red line:
「禁止改变任何已经有的用户的名字……这是绝对红线」). A name cannot be hidden from the boards: the name is the
player's own choice, the default one says nothing about who plays (SKATGO-126). The AI stands on it too, for
everyone, today's board included: its total over the tournament from the player's seat, among the
players', after any player with the same, taking no rank — its total only, never a deal (SKATGO-80, the
human: 「都显示，只在leader board上显示总成绩即可」). There is no other measure on the daily board (SKATGO-81, the
human: 「saldo都移除吧」).

The deal of the day (SKATGO-131, the human: 「每日一副就是一副，每日6副就是6副。否则玩家有残缺感」): every day one deal,
the same for everyone, played once and done — a competition of its own beside the six deals, with its own board ranked
by its Seeger-Fabian score and the AI's row on it. A guest may play it (the human: 游客能打); only the
six deals need an account. It is chosen, not just dealt (「每日一副要挑选那种好玩的，刺激的，最好不要让玩家一直被压着打的」): of
fresh random deals, only one where the AI in the player's seat declared and won with 61–89 card points, won a Null, won
Schneider or better, or defended and brought the declarer down — never the same kind two days running, the contract
rotating (「不要每天选一样的」). It is the front page's main way in; once played, the page says it is done and asks the player
to share it so friends try the same cards — no scores, no place (「我不懂你显示这些垃圾干什么」, 「1 played today · you're #1
这个不要显示」) — with the ways to share it, and the card it goes out with under them that tells nothing of the cards: to WhatsApp,
Facebook, Telegram and X by their own share addresses, through the phone's share sheet, or the link copied — no
Instagram and no picture to download (SKATGO-132, the human: 「至少这五个平台」, then 「picture不要了，不分享instagram」). What goes out is a card on white — the day, the score,
the table's three Seeger-Fabian scores with the declarer badged, the challenge to play the same cards; no AI, no place,
no card, contract or name (「分享出去要有精美的卡片」, 「就显示三家的fabian分数，不要显示ai的」, 「不要显示排名」) — and a link to the shared result, read from
a code so no one can make it say what was not played; whoever opens it plays the same deal: on its day as the day's
deal, after it as practice on no board (「点击就能也打这一副牌」, 「过期的牌开放练习」).

Beside the daily boards stand the experience points, XP (SKATGO-172, replacing SKATGO-123's Elo; the human:
「看和ai的得分差距，比ai高了x分，一样了y分，低了z分，都加分，但是根据差值换算，作为经验值，可以每周重置」, 「那就不要平均值」, 「elo的卡片和
算法都删除」): every deal a signed-in player plays against the AI — free play, the deal of the day, the tournament's deals
— earns XP by its Seeger-Fabian score against the AI's in the player's seat on the same cards: 50 or more below 4, 1 to
49 below 6, the same 10, 1 to 49 above 14, 50 or more above 20 (a deal without the AI's result counts as the same), and
2 more when the player declared, won or lost, so taking a game is never worse for XP than passing it by (on the
regulars' 941 deals the declared ones earned 8.13 a deal, the rest 9.50; 4 made a lost game nearly free; the human:
「同意你的决定」, then 「改成+2」); a replayed deal earns none. A player's XP sums all their deals from Monday 2 November 2026 on, the last weekly board continued, and never starts again
(SKATGO-179, the human: 「把weekly去掉，不要每周刷新一次」, 「经验就从上周开始算起，就是延续上周的表」; until then a week's, starting at 0 every Monday); no average. The front page shows every account with XP, the most first — rank, name, win rate and
XP over those deals — the player's own row marked, and how XP is earned. No days in a row anywhere: missing a day must not make a
player feel guilty (SKATGO-178, the human: 「把那个连续登录去掉，我觉得会影响用户体验，不连续登录了有内疚感。可以把胜率放上去，替换steak那个列。然后排序还是按经验值排序」). After each deal the player sees
its XP and why as the result's first line, every deal against the AI the deal of the day's included (SKATGO-173); a guest is told that signed-in players earn XP. One person under
several ids counts as one, as the human names them (「ju开头那几个人，算一个人……mark也是同一个人」, 「alice跟olena是一个人」).

Synthetic players are permitted to support online participation and improve the experience of the existing
games and competitions (SKATGO-180, the human, 2026-11-09: 「允许 Synthetic players来解决在线人数支撑，提高玩家游戏体验」).
They are persistent simulated player personas, with different strengths, bidding styles, activity schedules,
thinking times and interruption tendencies developed through the project skill
(「首先写这个多个拟人角色的skill，放在本项目级别的skill目录，然后用这个skill指导生成相关代码和配置」).
They may participate in the daily one- and six-deal boards, free-play activity and cumulative XP, and fill
assigned computer seats in the existing private rooms. They also take the empty seats of the League's rounds (SKATGO-204,
the human: 「有人则匹配人，没人则匹配AI」), the one matchmaking there is; there is no other arena or public matchmaking.
Their scores and XP come from completed legal games under the applicable existing rules; ties remain possible.
Their identities and records stay separate from accounts and private player profiles. Room play does not gain
daily entries or XP merely because a Synthetic player sits there. The standard AI comparison and Lina and Noah
do not change. The capability starts disabled; production activation and deployment remain separate decisions.
Terms do not address participant composition: no statement about the presence, absence or possible presence of
Synthetic players, and no statement that all players are human.

After each deal the player sees the deal's result and how the computer, named "AI", played the same deal from their
seat (SKATGO-42) — the most important first, each fact once (SKATGO-166, the human: 「以常玩的用户的视角，重要的在前面。信息不重复。
不要用超过4种层级的字体。一个信息只出现在一个地方……红框和绿框里的东西不要塞太多」; before it SKATGO-127/145/146/148). First, in a box green
when the player's side won and pink when it lost, only who won or lost which game ("Lina won Spades") and, in one line,
why: the card points, or how a Null went, and Schneider, Schwarz, an announcement missed, an overbid or a deal decided
early. Under it each seat's Seeger-Fabian score of the deal and the running totals — the board's — in the board's order;
then the skat, and how the score is counted in one line, without the scores. A private table's result is this and the
way on. Against the AI there follows the AI's side (SKATGO-145, the human: 「先显示叫牌和ai的不同，再显示打的和ai最不同（打的最不好的一个
trick），其他不显示」): "If the AI had played your cards" and its deal told as the result tells the player's (「你那个+86是什么意思？然后70 50
什么意思，然后为啥不写ai打的时候，最后每个人得几分呢」): the bidding only where it bid otherwise, who won or lost which game and
why, and each seat's score of its deal; then the one trick
where the player's card was furthest from the AI's: which card the AI would have played, the cards already on the table,
the player's hand at that moment with their card and the AI's marked, and who took the trick with its card points —
ranked over every play, with no threshold (the human: 「通过10墩排序的方式，选出最差的」); last, folded, every trick against the
AI (SKATGO-153, after a player's word in the forum — "Now I am not seeing the AI difference for each Stich … These were
excellent learning tools!" — the human: 「放到最下面一个明显的折叠卡片里，点了后就跟删掉的内容一样」; kept by SKATGO-166, 「最后那个ai打的如何的10
tricks的东西要保留」): opened, the play record trick by trick with the AI's card under the player's wherever it differs and
the hand before a tapped trick; then the way on. A deal all passed has the same result, "All three passed", in a white
box. No hint comes back to
free play: its deals feed the record of play (SKATGO-153, the human: 「同意，去掉叫牌建议，只做逐墩对比」). A deal where every card was the AI's choice says so in one
line; a deal all players passed has no trick. It is the engine's record and SkatZero's choices only: no language
model explains it (the human, 2026-10-11: 「解读太麻烦了」), and SkatZero's own numbers are not shown (only free play's win chances
show its chances, as the AI's, SKATGO-177). The tournament's page keeps a row per
finished deal with the player's and the AI's score, opening to that deal's bidding and trick, and under the rows the
score sheet of the whole tournament so far; the newest row opens after
each deal and on the tournament's page mid-day (SKATGO-48). The page lists all of the
tournament's deals from the start (SKATGO-63): the finished ones in that comparison, the rest by number
as in progress or not yet played, never with their cards.

Free play at `/play`: a round of six deals against the same two computer players, the deal going round
as at a real table, so the player sits in each position twice (SKATGO-88: 「自由对局也要换发牌人……默认6
deals」); unranked, free and without an account (SKATGO-40, SKATGO-50). After a deal the player may play the same cards again
(SKATGO-170, the human: 「重打这幅牌……不计入到任何记录和数据里，只是为了让用户反思一下，自己试试。仅限于free play」): the first time counts as ever, once; the
replay counts in nothing — not the round, the record of play or any event — the server refusing to record it, whatever the
page says. The deal of the day may be played again the same way by whoever has finished it (SKATGO-177, the human: 「每天1deal的，
应该也能复盘」): the same cards against the same AI, on no board, no XP, no record, with the review against the AI at its end;
no one plays it unranked before playing it. Its table gives no hint (SKATGO-130; SKATGO-177, the human: 「不要出牌提示，出牌提示让人不思考，没用」); its help is
three power-ups, free and as often as wanted for now (SKATGO-177, the human: 「先把记牌器，叫牌胜率，该扣那两张，做成三个道具，放在灯泡
打开的页面里，设计要美观。先不考虑橡果，这三个道具自由免费在free play里用」): a lightbulb on the felt's left edge opens the one that serves the
moment, nothing to choose (「点这个灯泡之后就显示这个阶段适用的工具，不要让用户去选择了」), each seeing only what the player's seat may
see: **win chances** while bidding — what the ten cards make each game worth, without and with Hand, and the
AI's chance to make it at the number on the table after picking up the skat, over every skat it could find (Null's fixed
values, no chance), and again once the player has picked up the skat — with the twelve cards, the chance at the bid won
with the skat found, then with the two picked to put away — before they are put away (「胜率应该根据我要放回去的牌而改变吧」)
— and put away (「在选合约阶段，也显示这个胜率表，根据用户skat的牌，让胜率自适应显示」), never
which two to put away or which game to play (「不留看ai的扣法」; the put-away tips that stood there are gone: 「我觉得这个灯泡
提示不行……你那个放skat技巧的，删掉」); **card counter** while the cards are played — per trumps and side suit which cards are still out (no
count, 「你就显示具体剩了哪些牌就行了」) and who has shown a suit missing, one or both; no points (「your side 几分这个不用显示」). Never in the tournament, at a private table or in an exercise;
lesson 11's game keeps its hints. SKATGO-157's bid calculator is gone (SKATGO-176). Acorns to pay for power-ups come later. There is no
AI assistant on the site any more (SKATGO-130: 「先开单子砍ai助手」, 「彻底删」). The table shows which deal of
six it is and the player's Seeger-Fabian total so far. A finished deal shows the tournament's result,
bidding against the AI — the same deal played by the computer from the player's seat (SKATGO-86: 「打完了能显示AI打这幅牌叫的啥，打几分」)
— and trick, then the way to the next deal; after the sixth, the round in one row per deal, each opening to its
bidding and trick, and its score sheet, as at the end of a tournament, and a new round. Lesson 11's game is one game with the same result. Changing the language
mid-round keeps the game and the round (SKATGO-79, SKATGO-88), and so does a reload or coming back within a
day (SKATGO-96: 「刷新一下页面，当deal丢了，连game也丢了」). The player may give up a round for a new one,
never one deal alone, so a round's total stays honest; the tournament cannot be given up.
At free play's and the daily tournament's tables Lina and Noah talk while a deal is played (SKATGO-142, the human: 「就像真人打牌时，根据打的好坏或叫的好坏，
碎碎念的一些话，一局里3次，尽量放到牌局里，不要牌局打完了说」, then 「对手赢牌，或者输牌时，说一句即可，叫赢了也可以说，总共不超过3次」): three
lines a deal, all while it is played — the bidding just won when it is worth a word (the player won it, bid too high or
passed too early, or it reached 30), and tricks Lina or Noah took or lost, spread over the play; a deal decided early by a
claim gets a line on that — never on the tenth trick or after the deal. Each is written there and then by the site's
model in the page's language, Lina quick, competitive and dry, Noah warm, a little superstitious and laughing at himself
(「人设同意」). How good the player's own bid or card was is SkatZero's judgement; the line only says it, as the speaker's own — the model is told "I", never SkatZero's name (SKATGO-146, the human: 「不要提及SkatZero这个东西，如果AI要自指，用I就行了」). A line names nothing
not yet played and never says what to play or bid; the two may tease each other, never the player. Free play and
the daily tournament, its six deals and the deal of the day alike (「只开自由对局」, then 「锦标赛也加进去，1deal和6deal都加」);
not a private table or the course. The settings switch it off.

A signed-in player's record of play at `/profile` (SKATGO-128, the human: 「每个用户的打牌档案页面，每天打了几副牌，就按deal算，
而且每个deal都要算和ai的差值，做成一个曲线」): every deal they played against the AI on the same cards — the daily tournament's,
from its first day, the twelve-deal tournament's kept rows included (「他的全档案必须建立好」), and free play's (lesson 11's game included), recorded from SKATGO-128 on for a signed-in player
when the deal's comparison is worked out — counted per day. A deal is judged against the whole table and against the AI (the human: 「每个deal的差值=用户-lina+
用户-noah……然后比较用户的差值和ai的差值，算这个差值的差」): the player's Seeger-Fabian score minus each opponent's, less the
same for the AI's game of the same cards from the same seat, so defence counts too. The curve is one point a day, the
day's average per deal, so whether the player gets better shows from the first days, not after a fixed number of
deals (「30副不行」); the last day stands against the days before, better or worse only beyond the noise of single
deals, also under a finished tournament, as the reason to come back (「我主要想让这个做为一个留存点」). The weeks' analyses
written by hand are gone (SKATGO-232, the human: 「skat profile里的每周分析，删掉，去掉这个功能」). It is the player's own: no one else sees it.
The ids one person plays under count as one, as on the XP board. Free play stays free and needs no account. At its
top an account's avatar, as the forum shows it (SKATGO-232, the human: 「每个用户打开profile页面，可以点击，刷新自己的头像。还能上传……
大小自动压缩到一个行业惯例的中小尺寸」, 「上传过还要能重复上传，还要能刷新。上传过的刷新，要有提示，会移除上传的头像」): a new look drawn at
a tap, or a picture of their own uploaded, cut square and made small (256 pixels) in the browser and kept by SkatGo; a new
upload replaces the one before, and a new look after an upload asks first, then deletes the picture. Under it the forum's
latest mentions of the player, and its nickname. It is the one profile (the human: 「这里的 your profile，有两个，混乱……一个
profile页面，放在setting的第一个大按钮。然后内容就合并当前的profile和skat profile」): the settings open with the way to it, and
the nickname and the account's deletion are on it. The way is common and simple, as the human asked (「我说的流程可能不标准，你才取常见的但是简洁的流程」). A first version, to be refined with the human (「我看到后，开始和你讨论如何优化和细化」).

A guest's games are kept too (SKATGO-182, the human: 「游客存档，登录后合并进账号」): every free deal and deal of the day a guest
finishes on a device, from SKATGO-182 on, under that device. Signing in on the device takes them all into the account —
its XP, win rate and record of play — while the past days' boards stay as they were. The record's page starts with every
game, newest first (「历史可以放在打开的页面的顶部，默认折叠（不登录时，那就不折叠，因为就这一个）」): folded for an account, whose
record follows unchanged (「登录了就和当前一样」); open for a guest, whose games of the device are all they have there, with the
sign-in that keeps them. The front page's "History & analysis" (「卡片名称 my progress改为my history and analyse」, then without "My") is the way in (「我建议my progress作为入口，没登录就显示打的牌的历史列表」): for whoever has
played, account or guest, their games, each the game and whether they were its declarer, their jacks, aces and tens, the day,
and how far above or below the AI they finished on those cards (SKATGO-189: 「不要出现别人的名字……只限显示 BA10这三张，然后日期，是否坐庄，
合约是啥」; until then the ten cards they were dealt) (「每一行显示用户拿到了啥牌，以及和ai差几分，不管是否登录，这个my progress卡片都显示这个，想点击，必须登录」); opening it
takes an account. Each game can be played again (「可以replay，不是复盘，就是让该人再打一盘，就如同正规的
free play的replay，不计入任何分。但是呢，想点此处的复牌，必须登录」): the same cards against the same AI, counted nowhere — an account's
only; a guest signs in first.

The League at `/league` (SKATGO-204, the human: 「分场天梯先做，而且人机匹配，有人则匹配人，没人则匹配AI」, 「我认为分场天梯事强留存
手段」): seven tiers named as Duolingo and Chess.com name theirs, never by card suits (「不要用方块红心，否则会让用户困惑混淆」) —
Bronze, Silver, Gold, Platinum, Ruby, Diamond and Legend, German Bronze, Silber, Gold, Platin, Rubin, Diamant, Legende ("Gold-Liga",
"Legenden-Liga"; the top one Legend, 「最高级的钻石改为传奇」; Platinum and Diamond as a European ranks them, under Legend; Ruby
between them since SKATGO-252, the human: 「考虑增加一个场次（比如红宝石啥的，防止有些玩家升段太快）」) —
played a deal at a time at a table of three (SKATGO-205, the human: 「能否不管round，就从一个deal里，用简单直观的方法，让
玩家觉得打一个deal就有一个获得感」), each deal costing 4, 4, 5, 5, 6, 6 and 6 coins from Bronze to Legend — Ruby's 6 since SKATGO-252, the rest since SKATGO-240 (the human: 「价格改为4-4-5-5-6-6」; 4 in every tier from SKATGO-235, the human: 「100个，每tier都是4个……还是90个……我觉得高级场不够了也不行。但是其实用户还
可以攒金币」; 3, 4, 5, 6, 10, 12 from SKATGO-210, 3, 4, 5, 7, 8, 10 before), taken when it is dealt and kept if the player
leaves during it; the player leaves the table whenever they like. Coins come only from checking in: a signed-in player's first open of SkatGo on a
day gives 100 since SKATGO-240, up to 200 held (「每天100个，200个封顶」: two days' worth, so a player who skips a day can play twice as much the next; 25 deals a day in Bronze and Silver, 20 in Gold and Platinum, 16 in Ruby, Diamond and Legend), 90 from SKATGO-235 — 22 deals and a half a day, a little under what the two players who played most did (20.6 and 26.6 a
day; the human: 「尽量满足它们，稍微欠一点，留个念想」) (「不打开游戏就不给，打开了就能积累」; 100 from SKATGO-219, with the lines half as far again: 「增加每天的金币量，然后增加升级要的局数，
让玩家有更多的时间玩，但是要在过瘾和厌倦中找到平衡，不要给太多导致厌倦，也不要给的太少不过瘾」; 60 from SKATGO-210: 「每天自动给的金币太多了，没意思」, then 「60」; 100 before it), the day the daily
tournament's; what is left carries over to the 200 and no further, a balance above it coming down to it at the next check-in — no
weekly reset since SKATGO-240 (SKATGO-210's 「必须每周金币清零」 is replaced); they cannot be
bought for now (「暂时不开放购买」) and are never exchanged for money or goods (「金币只要不能换实物就行」). Too few coins
stops the League only: the player gets up after the deal they are in. A table waits five seconds for other people of the
same tier (「就等5秒」), then personas of that tier's strength take the empty seats, the higher the tier the stronger: each
keeps the tier's share of its own card errors — all in Bronze, 85, 70, 55, 40 and 25 % up the tiers, none in Legend, whose
cards are the AI's (SKATGO-252; the human's 「所有拟人玩家都用最强AI，不要打折了」 gave way to this, as weaker players would
have stayed in Bronze for good: 「你的方案我都同意」); a person who leaves or is away when the next deal comes is replaced by one, and with nobody left
the table ends. Each deal brings League points, never the difference to the AI: the player's Seeger-Fabian score minus the
average of the other two at the table (SKATGO-216, the human: 「我们搞这么复杂，你思考一下，用sf是不是更好？或者用标准记分？或者稍微改一下，
巧用一下它们的算分系统。」, then, of 「我-A+我-B」 and the average, 「哪个比较直观好理解？符合一些原理？」 and 「开工单改成SF减两家平均，
+1000/-1000，直接上线」) — a game worth 36 won, the declarer +86 and each defender −43; lost, the declarer −162 and each
defender +81; all passed 0. The average, not the sum against each, so the declarer's points are their score on the result;
a half rounds to the nearest whole number (「我不太喜欢这里引入小数」). A table's points add up to 0, and a player rises
while they play better than the tier's table, settling where they belong (「主要是要让厉害的玩家能爬上去，一般的玩家落到他自己的档次」) —
a little above it since SKATGO-251, as the cards favour the people at the table (below): a player as good as the tier's
table rises slowly too. Before it: SKATGO-205's +3 for their side won, −3 for their own game lost and −1 for a
lost defence (「庄赢+3，防赢+3，庄输-3」, 「我建议就1」), with SKATGO-210's and 214's 0 for a defence that took 31, then 40 card
points, and SKATGO-215's −2 — rules that let everyone climb by playing more (「这样太无聊了，不刺激了」). Each tier starts
the player at 1000 points; 2000 moves them up a tier and 0 down one, at 1000 again there, the same lines in every tier
(SKATGO-238, the human: 「1000吧， 好理解」 — halfway, easy to remember; SKATGO-237: 「2000分比较好，3000分我感觉升级太慢，用户没有
获得感」, with a start of 1500 until SKATGO-238; SKATGO-219: 「每个tier的升级分数都要一样，别乱搞」; 1500, 3000 and 0 from SKATGO-219;
1000, 2000 and 0 from SKATGO-217: 「每个档次，初始给1000分。达到2000了晋级，达到0了降级。这样好理解吧？」; from 0, +1000 up and −1000
down before) — about eleven deals won in a row go up a tier, one better than the tier's table by about 15 a deal in
about 70; climbing slows by itself as each tier's table is stronger, so each player settles at the first tier whose
table beats them by more than the cards give them. The League's cards (SKATGO-251, the human: 「我发现必须提高联赛的胜率了，这两个玩家
长时间没前进……升段太难」, 「我觉得要改发牌，要让玩家玩的开心，还不要太影响公平」, 「必须随机出牌啊……你随机出牌后，把分数高的一套，按更高的概率给
真人玩家」, 「每天预先生成好一套，放到db，今天都从这个池子里取」): each Berlin day has its own 300 freshly shuffled deals, made the
day before, and every League deal of the day comes from them — yesterday's too while today's are not all made; an account
is never dealt the same deal twice, though two people may each be dealt the same one on their own tables. A person alone
at the table holds the deal's strongest hand — the one SkatZero's bidding would win the auction with — in the tier's share
of the deals (about a third by chance), fewer up the tiers (SKATGO-252, the human: 「青铜场，拿到最好一手牌的概率是50%」,
「传奇场，这个概率变为30%」): 50, 47, 44, 41, 39, 37 and 30 % from Bronze to Legend; two or three people at one table each at
most that and an equal part (half in every tier until SKATGO-252). So a player as strong as the AI goes up a tier in about
18 deals in Bronze and about 90 in Diamond, about 250 in all to Legend, and holds Legend at about even (「我觉得钻石这个250副
太多了」 set Diamond's numbers). Both numbers of every tier are kept so they can be changed by themselves (「这个强牌概率和对手失误
保留最好可以调整，以后我要方便调整」). Nothing on
any page says so (the human: 「肯定不加啊，你别给我加任何文案」). Free play and private tables keep free play's pool. SKATGO-238 changed nobody's points, the two lines staying where they were. The page
states the two lines, never the distance to them (「你不用给分差，只用说明这个0和2000就行了。易于理解。」), and the points are
never below 0. Bronze has no relegation and its points stop at 0 (SKATGO-207, the human: 「我看青铜最低是0吧，有人玩了，说搞那么负，没动力爬了」) and Legend no promotion, its points running on past 2000; a player who moves gets up and sits down again in their new tier. The points earned before
SKATGO-205, and again before SKATGO-216, started again from 0, tiers and coins kept; SKATGO-217 added 1000 to every
player's, keeping their distance to the lines; SKATGO-219 multiplied every player's by 1.5, to a whole number, keeping their
place between the lines (the human: 「现有玩家的分数，按照新的3000分，按比例换算一下覆盖到db里，不要给人家清零了」); SKATGO-237
multiplied every player's by 2/3, to a whole number, keeping their progress to the new 2000 line (the human:
「确保他们这个进度不变，分数按百分比换算」); SKATGO-252's Ruby moved nobody, Diamond's and Legend's players staying there with
their points and coins. Standings
never start again — no week, no season. Each deal ends in free play's result with the AI's game, under its League points, and earns XP as any
deal against the AI does. A deal counts only when the player sees it to its result (SKATGO-206, the human: 「没进入结算页面就不算
打完，就不进历史。离桌多久应该算输，比如1分钟？如果是庄家就-3，如果是防家就-1」): left during it — the button, or away a minute,
which counts as leaving — it is lost for them: their side loses the game played out, their own game at its value when their seat declared, the declarer's game made against them when another did, 0 when all passed (SKATGO-216; −3 and −1, then −2, before), so leaving never costs less than playing it out; the AI plays their seat out for
the others; it goes into no record of play and earns no XP. A deal that ended while they were away counts as it came out
once they come back to its result within the minute, and is lost otherwise. Its page shows the
player's tier, points and how far from moving, the coins, the fees and, at its bottom, the League's board (SKATGO-206, the
human: 「只要打了一局的就要上榜」, 「按照档次和档次的分数排名」): every account that has played a League deal, by tier, then
its points in it; a guest sees the tiers and the board and signs in. The front page's colour card that was the bidding practice's is the League's; the bidding practice was the fourth
picture card (the human: 「同意」), and is among the Skat Tricks since SKATGO-234.

Private tables at `/with-friends` (SKATGO-61) are rooms since SKATGO-163 (the human: 「一个人开一个房间，可以打2个ai。另一个人
可以加入进来，需要6位数字邀请码，是房间号。还能再加入一个人，替换掉ai。如果三人满了，输入房间号就不能再加人了」, 「用同类游戏的最常见的实践，
但是是简洁直观版，不要复杂化」): a room waits first, showing its six-digit number with its link to copy; friends come in
with the number, or the link, and sit down at once; the host gives a seat nobody takes to the AI, or takes it back, and
starts the game once every seat is taken (「房间建好后，房主点进去，应该有个等待的页面，显示口令，复制按钮，然后等待拿到口令的人加入（或者设置为
AI），点开始游戏」). Once it plays, a friend coming in takes a computer's seat from the next deal, starting at 0; with three
people the number lets nobody else in. Every human participant at the table has an account, the room's host and
whoever comes in alike (the human: 「我打算把私人桌改成必须三个玩家都登录」), and sits under the name the boards show;
Synthetic players use separate internal identities for assigned computer seats, not account admission; an
account is in one room at a time — the League's table counting as one — and the new table settles it: opening a room,
entering one or playing the League takes the account out of every other table, as its own Leave would (a private seat
to a computer, a League seat left by the League's rule), never refused (SKATGO-235, the human: 「如果用户开新桌，自动从所有
老桌退场。不要让用户被卡死」). The page offers two cards, a new room and a room to come into, or, while the account
is in one, the way back to it (「私人桌进入后，两张卡片，新建房间，加入房间。如果已经在了一个房间，则显示回到房间」). At the table the
room's number is an item of the table's menu, and a tap copies its link (「点击后复制链接，而不只是房间号」, then, the
corner not working: 「我建议放到退出按钮里，加一个菜单项」); a room's menu button is the table's, not the way out of other
tables (「私人牌桌中，不要退出按钮，而要一个牌桌按钮。以示不同。然后菜单内容还相同」).
The seat of someone away, whom a computer plays for, may be taken by someone coming in; the host may take a person out,
who may come back with the number (「别人可以占用，但是房主可以踢人」, 「踢了还可以自己加，基于信任」). Leaving passes the host's role
on; the last human leaving closes the room. A deal's end waits until every human participant at the table has asked for the next
(SKATGO-165, 「需要所有非ai玩家点了next deal后，才能进入next deal」); someone away, whom the AI plays for, does not hold it. The
table counts its deals ("Spiel 3", no total) and keeps every finished one for its statistics. A newcomer who signs up to come into a room is recorded once as brought by its
host (SKATGO-117), so it shows who brings players in; nothing else is recorded about it, and it needs no consent banner.

About SkatGo at `/about` (SKATGO-134): the questions people ask, how the daily Skat is played, scored and ranked, and how a
private table goes — what the game pages no longer explain (the human: 「我现在特别讨厌游戏页面里那么多垃圾的文字……所有seo的都专门
做seo页面」). The game pages keep a title and a line; their search entry stays their own title and description.

The big online Skat sites side by side at `/skat-sites-compared` (SKATGO-228; German `/de/skat-online-vergleich`): a search
entry for the people who look for Skat Palast, Skatstube, Euroskat and the others by name. It speaks well of every provider
and leads to SkatGo (the human: 「可以比较，但是都说好话，主要是导流到skatgo首页」): a matrix of what stands out, opponents,
platforms, rules, competition and learning, SkatGo's own screens and strengths, a short guide, a portrait of each provider in our own words from
what it says about itself, and questions people ask; a box at its top, after SkatGo's part and at its end says SkatGo is free with
no sign-up and opens the front page, and nothing links away to the other providers. Nothing negative or sensitive about another provider is said — no ads, no money play — and on the comparison
page none of their pictures is shown; every statement about them comes from their own pages on the date the page names, and the human updates
it by hand, never a scheduled crawl. Its one way in is the footer (「可以放到footerlink里……但是别在其他地方乱搞入口」).
Under it, one page for each of the biggest brands people search by name — Skat Palast, Skatstube, Euroskat and Skat-Online
(SKATGO-229, the human: 「好，按这个方案做」 to pages per brand rather than "alternative" or "vs" pages, which nobody searches): the
brand in our own words, what it offers, it and SkatGo side by side, the questions asked about it, and the same boxes leading to
SkatGo's front page. Each page's words are its brand's, never a template with the name swapped. Beside its intro stands a
screenshot we took of the brand's public start page, with the site and the month it was taken (SKATGO-230, the human:
「弄点人家的截图，有机的插进去」) — never the brand's own artwork — and under it SkatGo's strongest point, "open the page and
play": SkatGo's table as it opens, three steps, no account, app or download (「突出免注册，打开网页就能玩」); the side-by-side
table opens with playing without signing up. They are reached only from the
comparison, each portrait there linking its brand's page, and each leads back to it; the footer keeps its one link.

A rules reference: the whole rules at `/rules`, with anchors for what people look up by name (Grand,
Null ouvert, Ramsch); the bidding table; and two printables, a score sheet and a short version of the
rules, each also as a PDF (SKATGO-29, SKATGO-50, SKATGO-53). Every number in them is the rules
engine's.

Skat-Tricks at `/skat-tricks` (SKATGO-82, SKATGO-103): practice and strategy articles for players past the
basics. The section's own page is its exercises. First come twenty open-card endgames (SKATGO-110, the
human: 「把tricks卡片的内容，彻底改成明牌残局练习」): positions from real deals with three to five tricks to go, every hand
open, where with both sides at their best exactly one of the learner's cards wins, as declarer or as a
defender. They climb in order as numbered levels (SKATGO-111, the human: 「像那种两步杀，消消乐那种……简洁，
直接，内聚」). A puzzle is played on the game's own table, the learner's side's card points against what that
side needs — 61 as declarer, 60 as the defenders (SKATGO-115) — and the others answer each card with their
best. A wrong card is not marked: the learner plays on until the game is decided and is told then, with the
mistake and the card that would have won (SKATGO-111, the human: 「打完后告诉它错了，记下来，但是可以重试」);
any puzzle can be played again. The first two are free; from the third the learner signs in (SKATGO-109,
the human: 「前2题不登录可以做，第三题必须登录才可以做」), and every answer is recorded — a guest's in this
browser, an account's on the server — so the levels show which were solved and which went wrong, and how
often. Under them come the kinds SKATGO-110 had hidden, shown again since SKATGO-119 (the human:
「恢复以前删掉的那些专题练习题」): the "Sieg sichern" ladder of closed-card endgames and twelve kinds of three
exercises each, since SKATGO-253 one card, the Skat Quiz (German Skat-Quiz; the human: 「现在skat tricks里那些只有3道题的细碎项目我想
合成一个」), its 33 exercises in five groups by a deal's stages — bidding, the skat, play, counting, Null — each kind's old address
leading to it; the three open-card endgames asked as questions joined the twenty's levels as 21 to 23, one record (the
human: 「endgame都放到2号卡片，不要单独拆开，还是题目grid的形式」); they need no
account and record nothing. Every answer is an exact solver's or the rules engine's; positions may draw on Skat books (the
human, SKATGO-103: 「可以参考书上的」). The list of exercises is a search entry in both languages, a single
exercise is not (the human: 「单页不收录，但是题目页要收录」). The articles are in plain
words — the human: 「文章要写得深入浅出，让用户能看懂，别故作高深」 — and are SkatGo's posts in the forum, nowhere else on the site (SKATGO-120, the human: 「移除这个文章在app里的所有其他引用的，就放论坛里」). The
first, twelve tricks for bidding, playing alone and defending, written for the search "Skat Tricks", is one
post, in English, read in German as its translation (SKATGO-124, the human: 「12 个 Skat 技巧会出现两次。保留英文版」;
the German post deleted, SKATGO-125: 「你彻底删掉」), each trick linking to the exercises that practise it; its old address,
`/skat-tricks/12-tricks`, and the German post's lead to it. SkatGo's announcement is in English too, its German the
translation, made ahead (「公告也保留英文版，德语用翻译的，但是提前做好」). A later article is another post,
for its own search term. The articles are for search engines (the human, SKATGO-105: 「只用于seo」): the
site's ways in — the front page's picture card "Skat Tricks" (named after the search term since SKATGO-234, the human:
「practive改名为skat tricks？我记得这个有个高搜索的关键词」), the course, the header — lead to the exercises. Every article leads to the daily tournament, where each trick can be tried and
compared with the AI. The articles' text is SkatGo's own: no book's passages, examples or order are copied,
and the articles recommend no books.

A bidding practice at `/bidding-practice` (SKATGO-149, the human: 「practice卡片的位置，做成一个叫牌练习的东西，只叫牌」), one of the
Skat Tricks since SKATGO-234 (the human: 「bidding融入practice」) — the last entry of their page, its own front card gone:
ten cards and the seat at the bidding; nothing is played or put away. Since SKATGO-151 it asks in the order a learner
thinks (the human: 「我想的是我能打什么合约」, 「答题分两步吧，先点什么合约，再点最高叫到几点」): first what do you play — a suit,
Grand, Null (「你还没说null呢」) or pass, every contract offered on every hand — then, unless the AI passes, how high you can
bid with the AI's contract, whatever was chosen first, so the counting is practised on every hand it plays. Each step
says right or wrong at once; then why, step by step as asked (the human: 「为啥你现在这个解析反而还不如以前详细了？」): the
contract — the trumps of every suit and the cheat sheet's rule the hand meets ("Trumps per suit: ♣ 3 · ♠ 4 · ♥ 3 · ♦ 6. 6
trumps and an Ace: a good game."; for a pass "The most is 3: too few"; Grand's count), said only as far as the facts go;
the bid — the matadors card by card, game, the base ("Without 1 (♣B not in your hand), plus 1 for game = 2, × 9 = 18"), or a
Null's fixed value; then a contract chosen instead, its trumps and Aces by the same rules, and a wrong number, what it
would have needed ("27 = 3 × 9 would need with or without 2"). The answer is SkatZero's highest bid for those cards from that
seat (「这个不用skatzero吗」) and the game it plays there: at that bid it picks up and plays that game in most skats
(SKATGO-154, the human: 「你看看叫牌练习的第五题，答案对吗」) — a number that only happens to match a game is not a question.
Since SKATGO-159 (the human: 「叫牌练习感觉搞的太简单了……基本就是看有几个B，然后再看哪个花色多」, 「不用600个，可以减少，但是要
稍微难一点，不要我说那种套路，套路应该有，但是是基础的，低难度的」) the run is about 150 questions: a few the rules of thumb answer
— the suit with most trumps, played with 6 trumps, 5 and an Ace, or 2 Buben and 2 Aces, bid to its count — open it;
every other one the rules of thumb get wrong in a step: a pass with such a hand, a game without one, another game than
the longest suit, or a bid below the count ("how far", the human: 「加入」; SkatZero bids past the count only in a Hand
game, which is not asked). Those are explained with SkatZero's own
numbers, which SKATGO-149 kept off the page, said as the AI's (SKATGO-146), each once: the chance it makes a game at a bid, over every skat — of each number offered,
of the longest suit beside the game it plays, of the routine's game where it passes — and a bid off the count is asked
only where that chance falls right above it, or for a borderline game said at 18. The run goes from the rules of thumb's
questions to those where they miss the bid or pass and play, then those where they miss the game. A bidding cheat sheet
opens beside the question (「这个要做成一个卡片弹窗放在叫牌页面，用户点开就能看，名字叫叫牌秘籍之类的」): the order to think in,
the rules of thumb, the point count with its thresholds, Grand's count, how high to bid, the seat and Null — every point
of the Skat books' teaching, clearer and never twice (「你必须覆盖刚才书上原文所有的点，还要写的更好更易懂，但是不能啰嗦和重复」),
in SkatGo's own words. A guest answers two, from the third an account (「不登录可以练2题」), the sign-in saying why in one
short line — to keep the mistakes and the analysis (SKATGO-150: 「登录时为了保存用户的错题本，帮助用户提高，文字要精简」). Each
question's first complete attempt is recorded — an account's on the server, a guest's two in the browser until it signs
in — and whether it was put right since (SKATGO-150, 「用户能记录下来他哪个题出错了吗」). The answers to the questions before SKATGO-159 are
deleted, an account's and a browser's, and the run starts again at 1 (the human: 「用户已经答过的，可以删除记录，不要影响新版」). Under the question the player sees
their own bidding as shares, no AI (「最好有个比率分析」): how many answered, then right, the contract wrong and the bid wrong —
the two steps' outcomes, three rows adding up (SKATGO-154, the human: 「问题是item太多了，名字莫名其妙，百分比倒没啥」); the wrong
contract covers the human's 「超叫还是不敢叫还是叫错」 in one. Only first attempts count. Beside the place in the run, every
question by number in a dialog, the mistakes not yet put right in red, each opening its question again — but only those
reached: the questions run in order from the first, any before can be done again (SKATGO-156, the human: 「最好不要让用户能
选择后面的题，要从1题开始按顺序做，但是能回到之前的题」). There is no set of ten (「不要10题，你就自然，先不用这个复杂」). It is a
search entry.

Hard hands at `/hard-hands` (SKATGO-248, the human: 「要做一个刻意挑战，针对特定的牌型，给出合约，去打」, 「我要新模块难牌挑战」),
"Hard hands" / "Schwere Blätter", from its own picture card on the front page: hands anyone wins teach little (「谁都能打赢
BBAA这种牌型」), so these are the hard ones, by kind — a suit game with one Jack (five or six trumps), a suit game with few
trumps (four or fewer), a Grand with one Jack, a Null with one weak spot whichever two are put away, each counted in the
twelve cards with the skat (SKATGO-249, the human: 「题库按拿底牌后的牌重做」 — the game is set before the skat is seen, so
the skat must not make it another kind), a good hand in a bad seat
(「坏位置的赢牌」: a hand SkatZero makes from forehand at least nine times in ten, played from middlehand) — the player always
the declarer (「这五种是庄还是防？」). A sixth, so the kinds are an even six (SKATGO-249, the human: 「能否改为6个，偶数」, then
「Schneider 挑战」): Schneider as the aim — a hand anyone wins (three or four Jacks, played as a Grand, or seven trumps or more),
where the aim is Schneider, 90 points or more, said with the game; its deals are those SkatZero makes with Schneider in
50–90 %, and passing one is Schneider made, or missed where SkatZero missed it too. The game is set and said before the skat is picked up; there is no bidding and no Hand; the
two put away are the player's, then the game is declared for them. Each kind is thirty fixed deals, picked offline from
random ones for the kind's pattern and for SkatZero, declaring the same game, making it in 50–90 % of the ways the other twenty
cards can lie, spread evenly from the easiest (the highest rate) to the hardest (「同意这个方案」); a deal is opened by its
number, then the next. After a deal its result stands beside SkatZero's run of the same cards with the same game; the same
hand can be played again, the player's ten and the skat kept and the other twenty dealt anew. Nothing is counted: no
record, no XP, no board, no League (SKATGO-248's grill); a guest plays every deal. Each kind keeps its progress
(SKATGO-249, the human: 「这几个东西的每个卡片应该有进度条」, 「先做每类的进度吧，要个bar」): the deals of it passed — won, or lost
where SkatZero's run of the same cards lost too, since the hardest are lost about half the time however well they are
played — and a pass is never undone; its card opens the first deal not passed. An account's progress is the account's;
a guest's stays in the browser and joins the account on signing in. A roguelike run through the kinds was discussed and
put off (「rouguelike的先不做」).

An advanced course at `/advanced-course` (SKATGO-234, the human: 「去掉的卡片，新增一个进阶课程，或者高级课程之类的，用来放之前就规划的
那个书上的专题等」), "Advanced course" / "Fortgeschrittenenkurs", from the course's page (from the front page's picture card in the
bidding practice's place until SKATGO-248, the human: 「我想把高级课程也放到learn里面」): one topic a lesson for players who know the rules, after SKATGO-225's plan — the topics
and their order follow two Skat books' advanced chapters, the text is SkatGo's own, written anew and plainer than the books,
never their passages, example hands or pictures (the human: 「你要参考他的结构和主题点，顺序，然后要参考原文，重写，不是改写，你重写的
要比原文更加深入浅出」); each lesson's title and address name the topic people search for, never "lesson n". A lesson plays
like the course's: teaching cards and exercises whose every answer the rules engine or the solver proves. The first is
Schneider (the human chose it from three): the 90 and the 31, its worth, the silent Schneider, announcing one, and smearing
out of one. More come one at a time (SKATGO-225), each seen by the human before it goes live.

A forum at `/forum` (SKATGO-118), in the product's own code: the human wanted
「官方发公告，官方发一些技术的文章，用户可以评论，用户也可以发文章……就做一个简单版本的。以后既能用来seo又有个公告和用户交流，放文章的地方」.
One list since SKATGO-247 (the human: 「论坛继续改，不区分声明和讨论的，全部都一个板块，谁都能往上发东西」): SkatGo's posts and
the players' together, and anyone signed in starts a post in it as SkatGo does. SKATGO-234's two lists — the
announcements, which only SkatGo wrote, and the discussion — are gone, their posts all in the one list at their addresses;
the advanced course, SKATGO-231's third list, had left the forum for the advanced course below. No post carries the logo: each has a picture
drawn from its title, each player one from their name (the human: 「每个帖子都根据标题自动生成一个这样的图片」, then 「我觉得E比较好」, and since
SKATGO-233 exactly E as the comparison sheet drew it: 「截图里的这一版e不错……就跟你图上的参数一样」, every skin tone) — or, since SKATGO-232, the new look they drew or the picture they uploaded on `/profile` — and a line
shows the players who commented. The list is plain lines, never cards, searched by words in a post's title or text and sorted by time or
by how many comments (the human: 「每个主题，都是一系列列表，然后可以检索和排序（时间， 互动量）……列表不要做成卡片」). A post shows its text and pictures, then its comments (「点进列表项后，是图文显示，下面可以评论」).
Under every post, comments in the order written, flat — no reply to a comment; whom one
means is "@Name" in the text (the human: 「评论不要搞嵌套，太麻烦，用户自己 @ 一个人就行，也不用通知」), which "Reply" writes into the
comment box (SKATGO-231: 「点回复时自动at即可」). A player named so learns it on the site only, never by email or push
(SKATGO-232, the human: 「如果有人在论坛里at这个用户，就要显示提示角标，profile里显示最新的at的消息，点了跳转到论坛相应位置」): a count
on their account's picture until they open `/profile`, where the latest are listed, each leading to where it was written. Anyone reads; writing takes an account, and a player writes under their leaderboard name, never
an email address; SkatGo writes as SkatGo. SkatGo's posts are for search engines; a player's post only once SkatGo
marks it. SkatGo's newest post also stands as one line on `/daily` for two weeks (on the front page
too until SKATGO-131). The least moderation the law asks of a host: anyone signed in may report a post or comment,
SkatGo hides with a reason its author sees, an author may delete their own, and each account writes only so much
a day. It is one forum for both languages (the human, in review: 「德语和英语论坛不要分开」): its own words follow the
site's language, and a post or comment is in whatever language its author writes (「别人想发什么语言就发什么语言」);
and each reader sees it in the language they read the site in: machine-translated by the site's model, once per text
and language and kept, saying so in a small line with the text as written one tap away (SKATGO-124, the human:
「不管用户发啥语言的帖子，看到的都是他ui上的语言的翻译版。用便宜的翻译功能实现」, 「用户可以点击查看原文，有个非常小的链接式的
小按钮」); a text already in the reader's language, or saying it in both, stands as written. The Skat-Tricks' articles
are SkatGo's posts in it (SKATGO-120, SKATGO-231). Not in it, by the
human's agreement (「都同意」): notifications beyond the mentions on the site, nested replies, pictures in players' posts (SkatGo's own posts may show the site's own pictures, one per
language — SKATGO-129, the human: 「给论坛增加加图片的功能」), public profiles, likes, blocking (with the
apps later) and competitions (later, in the product itself).

SkatGo for Android (SKATGO-185, the human: 「我打算做成google play app了……不要因为套web什么的被不许上架」): the site itself, opened
full-screen as an app from Google Play — no second product beside it; the site goes on as it is (「我网页版也要运营」), and what
changes on the site changes in the app. An account is deleted by its owner, from the settings or on a page anyone can open,
the address Google Play is given: the account goes, and everything SkatGo holds under it — its name, its places on the
boards, its games and those of the devices signed in to it, its practice answers, its shared results, its avatar and
uploaded picture and the mentions of it (SKATGO-232) — while its forum
posts and comments stay, under a deleted player (「帖子改匿名」). What the browser keeps, the course's progress among it, is the
device's and stays. Without a network the site answers with a page of its own, not the browser's.

**Who it is for**

Learners from 6 to 99 (the human, 2026-09-21: 「年龄改为6-99岁」), who want to be able to sit down at a
table with people who already play.

English-speaking Skat players come first: people who already play Skat but have nobody to play
with — the ISPA circle in North America, the UK, German families abroad (human, 2026-10-18,
SKATGO-114: 「去服务那些有需求却一直没被满足的人」). Next come English speakers who want to learn Skat;
Germany remains the large long-term market. The first market counts as proven when, of the people who
come from the English Skat community, 30% come back to play on 3 different days within two weeks; if
that does not happen, this positioning is to be reconsidered.

**What good looks like**

A learner who finishes the progress can play with people who already know the game. On the way, it is
「不枯燥的」 — they keep going rather than drop out.

PostHog measures published-site visits and product events, linked to the account once a visitor signs in
and with no consent popup (SKATGO-152, the human: 「在不增加隐私弹窗的情况下，尽量最大化保存用户的使用信息（但是不要每次出牌都发事件）」);
Search Console measures Google search exposure. Neither alone proves that learners can play, and delayed search reports are not total traffic.

**What this product is not**

- It speaks German and English only. Public URLs determine page language, and learners can switch it
  themselves. The homepage `skatgo.com/` follows the visitor's language: a German browser, or a request
  that names no language, gets the German homepage; any other language goes to `/en`; a language the
  visitor picked in the header wins (SKATGO-113).
- It is the course, free play, the daily tournament, the League, private tables with friends, the Skat-Tricks, the
  bidding practice, the rules reference and the forum — nothing from
  Parrottoon, from which it was split on 2026-09-21: none of Parrottoon's English content, and no link
  back to it.

## Tools

## Guidance

## Redlines

1. **Editing this file** — not without the human's explicit approval. Product intent is the human's
   exclusively.
