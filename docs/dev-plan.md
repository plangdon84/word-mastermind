# Dev Plan

Triaged with the owner on 7 December 2026: items 19zx to 19zz. Before that, 24 November 2026: item 19zw, and six more reported words in 19zu. Before that, 18 November 2026: items 19zt to 19zv (19zr and 19zs added with the owner on 17 November 2026). Before that, 10 November 2026: items 19zj to 19zq (the full-codebase review's issues). Items 19zh and 19zi added with the owner on 10 November 2026. Last triaged with the owner: 9 November 2026, second pass (item 19zf, first in Next at the owner's word). Before that, 9 November 2026 (items 19zd and 19ze; 19y dropped), and 5 November 2026 (items 19z and 19za; release 2.4.0 planned the same day; 19zb and Issue 282 under 19k added after it shipped). Release 2.3.0 planned on 4 November 2026. Items 19o to 19q added with the owner on 3 November 2026.

## To build

Renumbered with the owner on 1 November 2026: the items left after 18zx
keep their order as 19a onwards (18zf → 19a, 18e → 19b, 17d → 19c, 17c →
19d, 18da → 19e, 18zk → 19f, 18zl → 19g, 18zm → 19h, 12a → 19i, and
Competitive Rush shared places → 19j). Done items keep their numbers.

New items take at most two suffix letters (owner, 7 December 2026): the
next item after 19zz is 20a, up to 20zz, then 21a.

**Next, in this order**

Release 2.7.2 (the stack of 19zj, 19zk, 19zl, 19zm, 19zo and 19zp, all
in Done below) shipped to `main` in PR #97, after 2.7.1 (19zn and 19zq)
in PR #96. Release 2.8.1 (19zt, 19zu and 19zw, in Done below) shipped
in PR #110, and 2.8.2 (19zv and 19k, in Done below) in PR #116.
Release 2.9.0 (19zx and 19zy, in Done below) shipped in PR #121.

- [ ] **19zz. Host-picked Rush with Friends** (issue
  plangdon84/word-mastermind-archive#319; worker and app, review gate; a
  feature release, its notes OK'd by the owner before the first commit)
  - A Rush with Friends lobby whose host doesn't play: they pick the 4
    words and a theme. Decided with the owner on 7 December 2026:
  - Words from the secret list only, with the usual secret word rules (no
    repeated letters); the server checks them, and never sends them to
    players until found, as today
  - The theme is a short line shown to players from the start, on the
    lobby and during play, like the Daily Set's; it passes the name filter
    (`isOffensive`)
  - The host watches each player's progress live (words found, guesses
    used, time), never their guesses, as players see of each other today
  - Only signed-in players can host one; computers can still fill seats,
    playing the host's words
  - Players' games count as any Rush with Friends: history, lobby wins and
    Rush levels. README "Rush with Friends" updated

**Later**

- [ ] **19zs. VS CPU badges for the human-like ladder computers** (from the
  owner, 17 November 2026, if 19zr's computers stay; game logic and app)
  - 19zr left badges alone: a ladder win reads the computer's ID as a
    recall, so its strengths don't line up with Casual, Skilled, Expert
    and Mastermind. Settle with the owner which ladder computers earn which
    badges, then build it

- [ ] **19zi. A maintenance pause** (from the owner, 10 November 2026;
  the third change where games in progress were a risk; worker and app,
  review gate; a feature release, its notes OK'd by the owner before the
  first commit)
  - A way to take the game down for a short, announced maintenance
    window, then bring it back, for changes like 19zh's re-rating. In
    steps: announce the window ahead in the app; at its start stop new
    games starting (rated first, everything if needed) while games in
    progress finish; once none are left, a maintenance screen and the
    worker refusing changes until the owner lifts it
  - Settled with the owner when it's built: how it's switched (a D1 row
    or a Worker variable, not a deploy), what each mode does with games in
    progress (correspondence clocks run for days, so whether they're
    paused or simply waited out), and how players are told (in the app,
    and whether a push notification)
- [ ] **19r. A stronger ladder computer** (from 19q, 3 November 2026;
  if a player regularly beats the 1.0 computer)
  - A stronger guesser than full recall, rated by `npm run calibrate`
    and added to the computer ratings table, as its own item
- [ ] **19b. Test personas on preview builds** (issue #56; testing only,
  never on the real site)
  - Persona backups made by a script from real game records (new player,
    everything unlocked, badge collector, a veteran with thousands of
    games), checked by a test, with a picker in preview builds' profiles,
    shown only when signed out
- [ ] **19f. Ways to earn from the game: a write-up** (issue
  plangdon84/word-mastermind-archive#221; docs only)
  - Decided with the owner on 14 October 2026: a short written comparison
    to discuss before anything is built: ads, a paid no-ads tier, a tip
    jar, a supporter badge or cosmetic extras, each with what players see,
    the work and the fees. No code
- [ ] **19g. Android app** (issue
  plangdon84/word-mastermind-archive#226; $25 once for Google Play; after
  the review clean-ups, as the owner noted)
  - The web app wrapped with CapacitorJS for Google Play
- [ ] **19h. iPhone app and its extras** (issues
  plangdon84/word-mastermind-archive#226 and
  plangdon84/word-mastermind-archive#227; the $99-a-year Apple Developer
  Program, shared with 19i; after 19g)
  - The same Capacitor app on the App Store, then Game Center, the
    home-screen badge count and finding friends from contacts. Contacts is
    a privacy question (what leaves the phone and how it's matched),
    settled with the owner when it's built
- [ ] **19i. Sign in with Apple** (needs the $99-a-year Apple Developer
  Program membership)
- [ ] **19j. Competitive Rush shared places** (issue
  plangdon84/word-mastermind-archive#187; when Competitive Rush is
  switched back on): decide with the owner whether players sharing a place
  leave each other's ratings alone, like a rated two player draw, and
  record it in README "Rating"

**Dropped**

- **19y. One header row fewer in two player games** (from the owner,
  4 November 2026): considered and dropped with the owner on 9 November
  2026, to keep the opponent's rating and the friend's profile link in
  view during play

## Done, latest first

**Stack 2.9.0, shipped in PR #121** (planned with the owner on 7 December 2026; run by
`/execute-stack`)

- Release PR: branch `claude/epic-babbage-vy5k3u` into `main`. Each item
  is its own PR into that branch, never into `main`
- Items, in merge order: 19zx, 19zy. The plan's order
- Threads: single (owner, 7 December 2026). Only two items, and both touch
  the Rush with Friends screen (19zx's banner, 19zy's lobby look), so 19zy
  starts once 19zx merges
- Release note (OK'd by the owner, 7 December 2026), added by the release
  PR, never an item PR: "Finding a word in a set now says so before the
  next word", "On a computer, right-click a letter to cycle its mark
  backwards on Medium", "Bug fixes and improvements" (19zy and SCHWA have
  no line of their own beyond the last one)
- Migrations: none; an item that finds it needs one asks the coordinator
  for the next number (`0037`)
- Review: none (app only). If an item ends up changing `worker/`, the
  review gate runs once on the release PR over the whole stack after the
  last item merges; item PRs skip it
- The release PR alone edits this plan and `src/app/releases.ts`: it
  ticks each item and moves it to **Done** as its PR merges
- Changed on the way (owner, 7 December 2026): 19zy started early from
  19zx's branch while #122 waited on an outside tester, and still merged
  after it; the tester's feedback added one fix to #122 (no browser menu
  anywhere in the guess box on Medium), which 19zy merged in
- Checked: no review (no item changed `worker/`); the two items tested
  together before merging (no conflicts, every unit test passes); the
  whole browser suite in Chromium and WebKit on the release branch (208
  passed, 4 skipped, none failed); the owner ran Issue 315's staging step

- [x] **19zy. Test and review follow-ups from 2.8.1 and 2.8.2** (2.9.0, PR #123; issues
  plangdon84/word-mastermind-archive#318,
  plangdon84/word-mastermind-archive#317,
  plangdon84/word-mastermind-archive#316 and
  plangdon84/word-mastermind-archive#315; tests and small app fixes, no
  rule changes; 2.9.0, stacked on 19zx)
  - Issue 318: in Rush with Friends, the look at the lobby after a failed
    action goes through the same check as the other looks (19k's), so it
    can't briefly show an older lobby
  - Issues 316 and 317: four browser tests that fail at random (the
    friends-list challenge's Add button on CI; WebKit's internal error on
    the setup step's reload; the Daily Word's second guess typed right
    after the first answer; the offline single player guess after
    reloading). Find each one's cause and fix it; never skip or loosen a
    test. For the Add button, keep the trace and worker log of a failing
    run, and consider retrying a failed invite check or friends-list load
    in the app rather than waiting for the page to be shown again
  - Issue 315: clear staging's friend profile index (`profile_games`)
    once, so it rebuilds without 19zw's first version's rows (production
    untouched); the solve-time stat skips blank words, so a hidden ladder
    game can never count its first guess as the solve

- [x] **19zx. A found word says so, right-click marks and SCHWA** (2.9.0, PR #122; issues
  plangdon84/word-mastermind-archive#321,
  plangdon84/word-mastermind-archive#323,
  plangdon84/word-mastermind-archive#322 and
  plangdon84/word-mastermind-archive#320; app only; 2.9.0, first in its
  stack, its note in the Stack block)
  - Issues 321 and 323: finding a word in a set clears the board for the
    next word with no sign it was found, so a player thought their guesses
    had vanished. Keep the board clearing, and show a short banner for
    about 3 seconds ("Found it", the word, and which word of 4 is next)
    while the board moves on, so no time is lost. The same in Solo Rush,
    the Daily Set and Rush with Friends (owner, 7 December 2026)
  - Issue 322: on a computer, a right-click on a letter at Medium cycles
    its mark backwards (unmarked → out → in → unmarked), the opposite of a
    left click, and the browser's right-click menu no longer opens over
    the letters. Phones unchanged, no long press (owner, 7 December 2026).
    Every screen with Medium marks, and the tutorial's sample game if it
    takes marks; README "User Interface" updated
  - Issue 320: SCHWA comes off the guess list (`wordlist/rules/ban.txt`;
    it was never on the secret list); old games that used it still replay.
    `npm run wordlist` and `npm run test:wordlist`

**Stack 2.8.2, shipped in PR #116** (planned with the owner on 25 November 2026;
run by `/execute-stack`)

- Release PR: branch `claude/affectionate-carson-k7tgog` into `main`.
  Each item is its own PR into that branch, never into `main`
- Items, in merge order: 19zv, 19k. The plan's order
- Threads: single (owner, 25 November 2026). Only two items, and both
  may touch the live game room (19zv's timed-out game, 19k's cancelled
  game and its test deadline), so 19k starts once 19zv merges
- Release note (OK'd by the owner, 25 November 2026), added by the
  release PR, never an item PR: "Bug fixes and improvements" (the
  owner's wording: one line for the whole release, so neither item has a
  line of its own; the sign-in fix stays generic, since the repo is
  public)
- Migrations: none; an item that finds it needs one asks the coordinator
  for the next number (`0037`)
- Review: worker and sign-in (19zv, and 19k's test-server deadline), so
  the review gate, run once on the release PR over the whole stack after
  the last item merges; item PRs skip it
- The release PR alone edits this plan and `src/app/releases.ts`: it
  ticks each item and moves it to **Done** as its PR merges
- Checked: one review round on #116 (no high; its medium is the owner
  setting `SIGN_IN_HASH_KEY`; two lows were owner decisions, both accepted
  on 25 November 2026; one low filed as
  plangdon84/word-mastermind-archive#318; the rest accepted), so no round
  2, since there were no fixes to check; the whole browser suite in
  Chromium and WebKit (205 passed, 4 skipped; the one failure, WebKit's
  internal error on a setup reload, plangdon84/word-mastermind-archive#317,
  passed 10 of 10 alone here and on `main`). Unexplained flaky test left
  as it is: plangdon84/word-mastermind-archive#316

- [x] **19k. Test and review follow-ups from 1.24.0** (2.8.2, PR #118; stacked on
  19zv; from the owner, 1 November 2026, after PR #53; tests and small app
  fixes, no rule changes)
  - Two browser tests pass and fail at random. The friends-list challenge
    test (issue 191's) once waited out its minute for the friend's **Add**
    button on CI, then passed on a re-run. The friend's profile test
    (item 18c's) fails when run alongside the other friend tests, on
    `main` too, and passes on its own. Added on 5 November 2026 (issue
    plangdon84/word-mastermind-archive#282): a join to the 5-player Rush
    with Friends lobby once didn't land within 10 seconds on CI, then
    passed on a re-run, and 10 of 10 locally. Find each one's cause and
    fix it; never skip or loosen a test
  - The cancelled live game test waits out the real 2 minutes (about 2.5
    minutes of CI a full run). Let the test server use a shorter
    first-guess deadline, 2 minutes everywhere else (owner, 25 November
    2026)
  - Lows accepted in 18zv's reviews: a cancelled game's folded result card
    reads "…'s word: Hidden" (say "Game cancelled" instead); a cancelled
    game still loads definitions it never shows; the cancelled game test
    accepts either player's sentence for both and checks only the result
    card for the words

- [x] **19zv. Review lows from 2.7.2** (2.8.2, PR #117; first in its stack; issues
  plangdon84/word-mastermind-archive#300 and
  plangdon84/word-mastermind-archive#301; worker and sign-in, review gate;
  low priority at the owner's word)
  - Issue 300: the sign-in email cap's hashed internet addresses also mix
    in a secret kept as a Worker secret (free; the owner sets it in the
    Cloudflare dashboard), falling back to today's hash while it isn't set
  - Issue 301: a Daily theme corrected during its own day reaches players
    who start after the fix (the day's object stops remembering it for the
    whole day, or the theme loader tells it to forget), and open pages hear
    a timed-out game's end even if the room's alarm then fails

**Stack 2.8.1, shipped in PR #110** (planned with the owner on 24 November 2026; run by
`/execute-stack`)

- Release PR: branch `claude/funny-sagan-ra6icf` into `main`. Each item
  is its own PR into that branch, never into `main`
- Items, in merge order: 19zt, 19zu, 19zw. The plan's order. 19zw merged ahead of 19zu (24 November 2026), since it doesn't
  need it
- Threads: waves (owner, 24 November 2026)
  - Wave 1: 19zt, 19zu, 19zw (none needs another, and they touch
    separate files: the daily reminder, the word-list rules, friends'
    profiles)
- Release note (OK'd by the owner, 24 November 2026), added by the
  release PR, never an item PR: "The 8pm daily reminder no longer comes
  after you've played both dailies on another device.", "Word list fixes:
  a few obscure guesses removed, and definitions added for HOSEL, BONZE
  and DAFFY.", "Your word in rated ladder games now stays hidden when
  friends look at your profile." Each item has its own line
- Migrations: none; an item that finds it needs one asks the coordinator
  for the next number (`0037`)
- Review: worker (19zt and 19zw), so the review gate, run once on the
  release PR over the whole stack after the last item merges; item PRs
  skip it
- The release PR alone edits this plan and `src/app/releases.ts`: it
  ticks each item and moves it to **Done** as its PR merges
- Checked: two review rounds on #110 (round 1's two medium findings were
  owner decisions, built in PR #114 with three of its lows; round 2 found
  no high or medium, its two lows filed as
  plangdon84/word-mastermind-archive#315); the whole browser suite in
  Chromium and WebKit (203 passed, 3 skipped; the two that failed, the
  5-player lobby join of Issue 282 and WebKit's offline single player,
  each passed 10 of 10 alone)

- [x] **19zu. Reported words** (2.8.1, PR #111; stacked on 19zt; issues
  plangdon84/word-mastermind-archive#304,
  plangdon84/word-mastermind-archive#305,
  plangdon84/word-mastermind-archive#306,
  plangdon84/word-mastermind-archive#307,
  plangdon84/word-mastermind-archive#308,
  plangdon84/word-mastermind-archive#309,
  plangdon84/word-mastermind-archive#310,
  plangdon84/word-mastermind-archive#311,
  plangdon84/word-mastermind-archive#312 and
  plangdon84/word-mastermind-archive#313; app only, word lists; its note
  is in the Stack block)
  - Issue 304: HOSEL stays on the guess list with a hand-written
    definition (`wordlist/rules/definitions.txt`), since WordNet has none
  - Issue 305: TSADI comes off the guess list (`wordlist/rules/ban.txt`);
    an old game that used it still replays (`replaying`)
  - Issues 306, 308, 309, 310, 312 and 313: GRIPY, FANAC, WAMES, EMBUS,
    GINKS and BUTEO come off the guess list too (owner, 24 November
    2026); old games that used them still replay
  - Issues 307 and 311: BONZE and DAFFY stay on the guess list with
    hand-written definitions, since WordNet has none for them
  - The human-like ladder computers keep testing letters with any word on
    the guess list, obscure ones included (owner, 24 November 2026): only
    the reported words come off
  - `npm run wordlist` and `npm run test:wordlist`. Other guess-only words
    without a definition (about 2,600) are fixed as players report them,
    not in one go (owner, 18 November 2026)
- [x] **19zw. A friend's word stays hidden in their rated ladder games**
  (2.8.1, PR #113; merged ahead of 19zu, which it doesn't need; issue
  plangdon84/word-mastermind-archive#314; worker, review gate on the
  release PR; its note is in the Stack block)
  - Issue 314: on a friend's profile you can open their rated ladder games
    and read the secret word they used, so you could look up a word they
    keep reusing before meeting them on the ladder. Their rated ladder
    games stay listed (result, guess count, difficulty), but the friend's
    own secret word is left out of every ladder entry the server sends
    for their profile (`GET /api/friends/profile` featured games and
    `/api/friends/profile/games` pages, `worker/src/friendProfiles.ts`),
    not just hidden by the app (owner, 24 November 2026)
  - Opening such a game shows their board without their word (a plain
    "hidden" in its place) and every other mode is unchanged, games
    between the two of you included. Replaying a review must not need
    the missing word; test that a friend's ladder entry never carries it
- [x] **19zt. The 8pm reminder after playing on another device** (2.8.1, PR #112;
  first in its stack; issues
  plangdon84/word-mastermind-archive#298 and
  plangdon84/word-mastermind-archive#302; worker, review gate on the
  release PR; its note is in the Stack block)
  - Issue 298: a player who played both dailies on a computer still got
    the 8pm reminder on their phone, saying the Daily Set was played but
    not the Daily Word. Issue 302: played on the phone the next day, no
    wrong reminder came. Find the cause first. The likely one: a daily
    start is recorded for the reminder in the background after answering
    (`noteDailyStarted` through `waitUntil`), and a failed write is
    ignored, so a lost write looks like a game not played
  - Record a daily start so a failed write is retried or fails the
    request (not dropped), and test the case: both dailies played on one
    device of an account, reminders on another of its devices, and no
    reminder comes
- [x] **19zr. Human-like ladder computers** (2.8.0; from a player's
  feedback and the owner's proposal, 17 November 2026; worker and game
  logic, review gate; a feature release, its note OK'd by the owner before
  the first commit; for players to try in staging first)
  - An experimental human-like computer (`src/game/humanLike.ts`): guesses
    from the guess list, keeps Medium's marks, has a hunch from common
    words, plays staging guesses that change a few letters, and goes for
    the word once it believes it knows the letters. `npm run
    benchmark-human` compares it with the recall computers on the same
    words (docs/human-like-benchmark.md)
  - Settings for strength (letters a staging guess changes, `insight`,
    `leeway`, an opener such as CRANE, SPLIT, DOUGH) and a grid that tuned
    seven of them onto the recall computers' ratings, within 17 points
  - The rated ladder offers them instead (`HUMAN_LADDER`,
    `humanLadder.ts`, `FEATURES.humanLikeLadder`): each guess worked out
    when it's due (a guess's work capped, `MAX_JUDGED`; 3 to 5 ms at the 99th percentile when measured), its final guess on the word itself, IDs where a
    recall was so older apps still read records, its own marks sent with
    each guess (shown as a player's shared marks), badges left alone (19zs),
    and the dashboard listing them. Two player vs. the computer keeps its
    strengths

**Stack 2.7.2, shipped in PR #97** (planned with the owner on 11 November
2026; run by `/execute-stack`; its items are just below)

- Release PR: #97, branch `claude/zealous-archimedes-t97pkm` into `main`. Each
  item is its own PR into that branch, never into `main`
- Items, in merge order: 19zj, 19zk, 19zl, 19zm, 19zo, 19zp. 19zo comes
  after 19zj and 19zl, since it uses 19zj's check and, like 19zl, touches
  the referees
- Threads: waves (owner, 11 November 2026)
  - Wave 1: 19zj, 19zk, 19zl, 19zm
  - Wave 2: 19zo, once 19zj and 19zl are merged into the release branch
  - Wave 3: 19zp, once every other item is merged
  - 19zm merged straight after 19zk, ahead of 19zl, since it needs
    nothing from it (owner, 11 November 2026)
- Release note (OK'd by the owner, 11 November 2026), added by the
  release PR, never an item PR: "If two of your rated games end at the
  same moment, both now count towards your rating.", "Finished games and
  Daily Rush are saved and served more reliably and quickly." and
  "Squashed some obscure bugs and tightened security behind the curtain."
  The repo is public, so no note describes a hole; 19zj's lobby invite
  cap and 19zk's email cap get no note of their own (the owner chose not
  to warn about the email cap), and 19zm and 19zp none either
- Migrations: 19zk takes `0036`; an item that finds it needs one asks the
  coordinator for the next number
- Review: worker, so the review gate, run once on the release PR over the
  whole stack after the last item merges; item PRs skip it
- The release PR alone edits this plan and `src/app/releases.ts`: it
  ticks each item and moves it to **Done** as its PR merges
- Shipped: reviewed as a whole in three rounds, load-tested on staging
  against `main`, and the full browser suite run in both browsers; the
  details are in PR #97

- [x] **19zp. Worker clean-ups** (2.7.2, stacked on 19zo; issues
  plangdon84/word-mastermind-archive#294 and
  plangdon84/word-mastermind-archive#288; worker, review
  gate)
  - Issue 294, part 1: one shared name check and one word check for the
    friend game, lobby and daily routes; a refused name answers
    `offensive-name` everywhere (a design default for the owner to change),
    with the friend-game screen's message checked
  - Issue 294, part 2: a table of path prefixes with `identify` done once
    for the routes that need it, keeping the routes that deliberately skip
    it and the launch-switch check
  - Issue 288, items 3 to 5: put `wranglerArgs`' comment back, prefer a
    stored `score` in `ratedGames`, and refuse a rule time that doesn't
    exist (`2026-02-30`, `T24:00`)
  - Issue 294, part 3 happens in the archive repo, not here: replace its
    stale CLAUDE.md with a few lines pointing at this repo's (no review
    gate)
  - Built in PR #105, merged into the 2.7.2 release PR (#97); part 3 in
    plangdon84/word-mastermind-archive#299
- [x] **19zo. One way to save a finished game, and two worker savings**
  (2.7.2, stacked on 19zm; issues plangdon84/word-mastermind-archive#293 and
  plangdon84/word-mastermind-archive#297; worker, review gate;
  after 19zj)
  - Issue 293: one shared "mark finished, save, clear the mark, retry
    later" helper for the room, daily and lobby referees, so a lobby also
    survives a failed D1 save; its notifications and ratings still happen
    once after a retried save
  - Issue 297, part 1: identify a signed-in player with one query joining
    sessions to guests, keeping the daily session refresh and 19zj's check
  - Issue 297, part 2: the ladder queue skips its write when a check-in
    changes nothing, still saving `seenAt` so no seeker goes stale
  - Built in PR #104, merged into the 2.7.2 release PR (#97)
- [x] **19zl. Game rooms and the daily referee: no overlapping requests**
  (2.7.2, stacked on 19zk; issue plangdon84/word-mastermind-archive#292; worker,
  review gate)
  - The owner's decision, 10 November 2026: fix. Wrap `GameRoom`'s and
    `DailyRush`'s request and alarm handlers in `blockConcurrencyWhile`,
    as `RushLobby` does, and correct the comments that say requests can't
    overlap
  - Make a rating's write conditional on the rating it was worked out from,
    and work it out again if it changed, so two games ending together for
    one player both count
  - Run `npm run load-test` after, since the day's object serves every
    daily player
  - Built in PR #102, merged into the 2.7.2 release PR (#97)
- [x] **19zm. Daily past places: stop working them out on every request**
  (2.7.2, stacked on 19zl; issue plangdon84/word-mastermind-archive#295; worker,
  review gate)
  - Actions (guess, Suggest, Pause, Resume, give up) stop sending past
    places; a request can say the latest day the app already holds and gets
    only later days. A request without that gets the full list, so older
    apps keep their top 10 badges. Storing each final place is left for
    later
  - Built in PR #101, merged into the 2.7.2 release PR (#97)
- [x] **19zk. A daily cap on sign-in emails per internet address** (2.7.2, stacked on 19zj; issue
  plangdon84/word-mastermind-archive#290; worker, sign-in,
  review gate)
  - Decided with the owner on 10 November 2026: each internet address may
    ask for 10 sign-in emails a day (to any emails), counted in D1 with the
    address kept hashed and forgotten after a day; the per-email limit
    stays. The privacy page gets one line saying so, and the route is added
    to `limitOf` if it needs it. No warning in the app or the release
    notes (owner, 11 November 2026)
  - Built in PR #100, merged into the 2.7.2 release PR (#97)
- [x] **19zj. Two small security fixes from the full review** (2.7.2, first in its stack; issues
  plangdon84/word-mastermind-archive#289 and
  plangdon84/word-mastermind-archive#291; worker, sign-in,
  review gate)
  - Issue 289: a signed-in request whose device ID is linked to a
    different account is refused with `sign-in-needed` (the app already
    switches to a new device ID on that), so no one can register turn
    alerts under another account's device ID; with a test like the review's
    probe
  - Issue 291: a player's friends list reads only their newest 10 open
    lobby invites and deletes the rest (owner's decision, 10 November
    2026); no friend is refused
  - Built in PR #99, merged into the 2.7.2 release PR (#97)
- [x] **19zq. A lighter start-up script** (2.7.1; issue
  plangdon84/word-mastermind-archive#297, part 3; app only; stacked on 19zn;
  a release line OK'd by the owner before the first commit)
  - `achievements.ts`, `stats.ts`, `Badge.tsx`, the report form, the sample
    game, `MovedNotice.tsx` and the friend-summary and share-summary code
    now load after the page has, as `preloadScreens` does for screens:
    the start-up script went from 107.1 KB to 97.6 KB gzipped (9.5 KB less).
    `src/game/index.ts` no longer exports their values (import them from
    `game/achievements` and `game/stats`); `summaryOf` and `StatsGame`
    moved to `statsGame.ts` and Suggest's few-guesses check to `suggest.ts`,
    which start-up code needs. The toast, the profile dot and Report an
    issue work as before; the script budget stays 150 KB, and `check:size` flags anything
    over 105 KB for the owner to agree.
  - Release 2.7.1 gains "The app now starts a little faster."

- [x] **19zn. Definitions load by first letter** (2.7.1; issue
  plangdon84/word-mastermind-archive#296; app only; a
  release, its note OK'd by the owner before the first commit)
  - Split the definitions into 26 files at build time (a small plugin in
    `vite.config.ts`, leaving `wordlist/lists/` alone), load only the
    letter tapped and show a brief loading state in the ⓘ popover; keep
    `definitions` in the file names so `npm run check:size` still checks
    they aren't loaded up front
  - Built: `virtual:definitions-<letter>` modules from a plugin in
    `vite.config.ts` (chunks named `_virtual_definitions-<letter>`, 0.3 to
    29 kB gzipped, against 212 kB at once); `useDefinition(word)` in
    `definitions.ts` loads a letter once and `DefinitionBox` uses it, so the
    screens no longer pass a definitions state around. The tutorial loads
    CRANE's letter from the step before it shows a definition. Release 2.7.1
    (its generic start-up line comes with 19zq)
- [x] **19zg. A Win % in a friend's "You vs." box** (issue
  plangdon84/word-mastermind-archive#287; from the owner, 9 November 2026,
  in Next after 19ze at their word;
  app only; a feature release, its notes OK'd by the owner before the
  first commit)
  - Issue 287: a friend's headline Win % is their own against everyone,
    which reads as your record against them. The "You vs. …" box at the
    top of their profile (`YouVersus` in `FriendProfileScreen.tsx`) gets
    your Win % against that player alone, a draw counting half (19zd's
    rule), beside the won–drawn–lost it already shows. Worked out in the
    app from the counts the server already sends (`versus`), so no worker
    change. Settled with the owner on 10 November 2026: a Win % per row (Two
    player, Word Sets with friends), not one for the box. Updates README "Friends' profiles"

- [x] **19zh. Rated draws follow plain Glicko-2, and every rated game
  re-rated** (from the owner, 10 November 2026; reverses item 18t's draw
  rule; worker and a one-off script, review gate; a fix release, its
  notes OK'd by the owner before the first commit)
  - A draw moves ratings as Glicko-2 has it, with no changes: a 1200
    drawing a 1600 gains and the 1600 loses. `rateGame` and
    `rateVsComputer` (`src/game/rating.ts`) drop their draw override, so
    a ladder draw against the computer moves half as much, like its wins
    and losses. Competitive Rush's shared places (`rateGroup`) already
    count as draws; 19j's question then compares with this rule. Updates
    README "Rating" and the rating tests
  - Checked with the owner on 10 November 2026 from production: 26 rated
    draws between people and 12 against the computer had been rated as no
    change. At settled ratings (RD about 60) a plain draw is worth about
    1.4 points per 50 points of gap, so the bigger figures seen came from
    unsettled ratings (higher RD), not the rule
  - A one-off script re-rates every rated game: it replays them all in
    the order they were rated (`rated_games.rated_at`), from a new rating,
    with idle-week widening and each game's result from its record, then
    rewrites `ratings` and every `rated_games` row in one batch. It first
    replays under the old rule and must reproduce today's ratings exactly
    before it writes anything; run on staging, then production
  - Done by hand while rated play is paused: the owner asks players to
    hold off, and the script runs once no rated game is in progress. A
    built-in maintenance pause is 19zi; if 19zi lands first, this uses it
  - Follow-up, 10 November 2026 (production's dry run): production's
    first 4 draws (4 to 6 October) were rated plainly, before 18t's rule,
    and its October ratings differ from today's arithmetic in the last
    binary digits. `--old-rule-from` and a match to one part in a billion
    (`MATCH_TOLERANCE`) let the check pass; time options are full ISO 8601
    with their zone
- [x] **19ze. Friend history index: drop the unused start time** (issue
  plangdon84/word-mastermind-archive#285; worker, review gate; no release
  note, nothing players see)
  - Issue 285: a new migration drops `profile_games.started_at`, and
    `indexRow` / `insertRows` in `worker/src/friendProfiles.ts` stop
    writing it. Migration 0033's `profile_games_ended` trigger falls back
    to `NEW.started_at`, so the same migration rewrites or drops that
    trigger, once no worker from before 2.4.1 can still be running.
    Built as migration 0034: it drops the trigger (every worker since 2.4.1
    writes the end itself), then the column
- [x] **19zd. Stats: draws count half, and trend arrows on the Rated
  ladder** (2.6.0; issues plangdon84/word-mastermind-archive#283 and
  plangdon84/word-mastermind-archive#284; app only; a feature release,
  2.6.0, after 19zf's 2.5.0, its notes OK'd by the owner before the first commit)
  - Issue 283: decided with the owner on 9 November 2026: every Win % counts
    a draw as half a win, (wins + ½ × draws) ÷ games × 100, rounded as
    today. That's every one: each mode card, the headline Win %, the
    by-strength and People / Computers tables, the Win % trend arrows and a
    friend's Stats (worked out on their device, so a friend on an older
    version shows the old figure until they update). The label stays
    "Win %". Updates README "Stats" (and How to play if it mentions win %)
  - Issue 284: decided with the owner on 9 November 2026: the Rated ladder
    card gets two arrows. Beside Win %, the same trend as "vs. a friend"
    (the last 30 days against the 30 before, in points, hidden with fewer
    than 5 games in either). Beside Rating, how far your rating moved over
    the last 30 days: your rating now minus your rating before your first
    rated game in those 30 days (from each rated game's before and after
    in your history), hidden with fewer than 5 rated games in them.
    Updates README "Stats"
  - Issue 284, a friend's Stats: their ladder card shows the Win % arrow
    (sent in their shared summary, so friends on an older version show
    none until they update), but never the Rating arrow: friends still
    see only a friend's current rating, never how far it moved (the 2.3.0
    choice, kept by the owner)
- [x] **19zf. Report this word** (2.5.0; issue
  plangdon84/word-mastermind-archive#286; app only; a feature release,
  2.5.0, ahead of 19zd, its notes OK'd by the owner before the first
  commit)
  - Issue 286: decided with the owner on 9 November 2026: a **Report this
    word** button inside the ⓘ definition box (`DefinitionBox` in
    `src/app/components.tsx`), whether or not the word has a definition,
    so the guess grid gets no new control. It shows under every guess in
    every mode, on both tabs (your guesses and the opponent's), and under
    the secret word's definition on the result screen
  - Issue 286: on the secret word step (two player vs. the computer and a
    friend, `TwoPlayerScreen.tsx` and `friendParts.tsx`), a word chosen by
    **Pick for me** gets an ⓘ beside it, opening its definition and Report
    this word. A word the player typed gets neither. As elsewhere, the
    definitions load only on the first tap
  - Issue 286: decided with the owner: tapping it opens the existing Report
    an issue form (`openReport`) set to the Words kind, with the word filled
    in at the start of the description, so the player can add why and taps
    Send. It's filed in the archive like any Words report (word-list
    label). Nothing else happens to the word: it stays playable for
    everyone until the owner reviews it and bans it in a later word-list
    update (`wordlist/rules/`). The sent screen says it will be reviewed.
    Updates README "Definitions" and "Reporting an issue", and the
    tutorial only if it shows the definition box
  - `ReportRequest` (`src/app/reportIssue.ts`) gains an optional starting
    kind and description; each screen passes the same screen name and game
    record as its ☰ Report an issue, so the form offers to include the game
    as it does today. A unit test checks the form opens set to Words with
    the word, and the browser tests' screen list covers the new ⓘ
- [x] **19zc. Game history by when each game ended** (2.4.1; from the
  owner, 9 November 2026; app and worker, review gate)
  - The owner: the history listed games newest first by when they started
    but showed the date they ended, so a rated game's rating didn't follow
    on from the one below it. Both your history and a friend's now list
    games newest first by when each ended (its last move), the date the
    row shows; Export CSV follows the list
  - This browser's history (IndexedDB version 2): each stored game carries
    its end for a new index, filled in once for the games saved before;
    stats still read by start
  - A friend's history: `profile_games.ended_at` (migration 0033, filled in
    from each indexed game's entry), set as each game is indexed, and the
    page's order and `after` by it
- [x] **19zb. Review follow-ups from 2.4.0** (issue
  plangdon84/word-mastermind-archive#281; worker, review gate; no
  release note, nothing players see)
  - Decided with the owner on 5 November 2026: its own PR to `main` once
    2.4.0 had shipped, rather than a third PR in the stack
  - Issue 281, items 1 to 6: becoming friends and forgetting the declines
    between the two are one database write again, the delete running only
    when the friendship is there; the queue logs a failed cancel of a
    ladder computer game; a test of the room refusing that cancel for a
    reason other than an unknown game; the reload after "turned down
    lately" shares the page's normal reload; `cancelPvp`'s comment says
    a cancel past the 2 minutes is timed at the deadline; an accept
    changes only the rows that still run the right way (your "received"
    and their "sent"), so a request withdrawn and sent again from another
    tab at that moment isn't turned into a friendship
  - Item 7 is accepted as is (the owner): the computer finding the word
    with its very first guess as the player cancels gives no winner,
    rating or history
  - Built: the accept is one batch, updating your "received" and their
    "sent" rows only while both are there, and forgetting the declines
    only once they're friends
- [x] **19za. Friend request and ladder clean-ups** (2.4.0, stacked on
  19z; issues
  plangdon84/word-mastermind-archive#280,
  plangdon84/word-mastermind-archive#279,
  plangdon84/word-mastermind-archive#276 and
  plangdon84/word-mastermind-archive#278; worker, review gate)
  - Issue 280: decided with the owner on 5 November 2026: a request can
    still be withdrawn and sent again, but the other player gets a
    "friend request" alert only for the first request from that player in
    a week; resends within the week are silent. Becoming friends clears
    any earlier decline between the two players (`friend_declines`), so
    after an unfriend both can use Add friend again at once. After the
    "turned down lately" refusal, the game page reloads the game so Add
    friend goes away. The repeated friendship reads on one Add friend tap
    are merged where it's simple
  - Issue 279: when two players add each other at the same moment, the
    alert follows what the server actually wrote: a request that became a
    friendship sends the "accepted" alert, never a "friend request" to the
    player who just added the other
  - Issue 276: when a player cancels while their ladder computer game is
    being set up and nobody takes it, the queue tells the game's room to
    cancel at once (no winner, history or rating), so it never shows
    under Games in progress or can be played; the 2-minute first-guess
    timeout stays as the backup if that step fails
  - Issue 278: a friend's shared summary with a Rated ladder win
    percentage outside 0 to 100 is refused like any other bad value
    (`parseSharedSummary`), and that function's misindented comment is
    fixed
  - Built: a friend request (by code, name or from a game) alerts its
    player only if it's the first from that sender in a week (D1
    `friend_request_alerts`, migration 0032, cleared with the declines); a
    request by email always alerts and never counts, so it can't tell its
    sender whose email it was. Becoming friends (accepting, an invite
    link, adding each other) forgets the declines between the two. An add
    that writes nothing because the other's request just landed accepts
    it, with the "accepted" alert. One Add friend tap reads the account,
    the friendship and the decline in one query. The queue's `abandon`
    has the room cancel a computer game made after its player left
    (`cancelPvp`, which a record replays before the 2 minutes are up)
- [x] **19z. A guess lost switching Solo Rush tabs** (2.4.0, base of the
  stack; issue plangdon84/word-mastermind-archive#275; app only)
  - Issue 275: the two-tabs Solo Rush browser test loses a guess about 1
    run in 20. First confirm the cause (likely the hidden tab's automatic
    pause save reaching the shown tab after it has already taken over and
    resumed, so the shown tab takes the paused copy back and drops a
    guess typed in between), then fix it in the app so a late pause save
    never overwrites newer moves. It's a real bug for a player switching
    tabs quickly. The test is never skipped or loosened: it passes 20
    repeats (`--repeat-each=20`) in Chromium and WebKit
  - Built: the cause was a little different. While typing, each key
    scheduled a save of that moment's copy of the run, from before the
    guess; Enter saved the guess at once, then the scheduled save wrote
    the older copy back, and the other tab followed it. Solo Rush now saves
    only what the page holds now, and never writes the same thing twice.
    A second, rarer race (a tab shown again resumes its own copy before
    the other tab's last saves reach it) is closed by merging the two
    copies' moves in time order (`mergeRuns` in `src/game/run.ts`), so
    neither tab's guesses are lost. The test passed 60 repeats in Chromium
    and 100 in WebKit, unchanged
- [x] **19w. Who's on the ladder** (2.3.0, stacked on 19t; issue
  plangdon84/word-mastermind-archive#270; worker, review gate)
  - Decided with the owner on 4 November 2026: opening the Rated ladder
    shows how busy it is, numbers only and never names, e.g. "2 waiting ·
    6 in ladder games now" (0 too, so players expect a computer after 30
    seconds). Read from the queue and the games in play, kept cheap within
    the Workers Free plan. README "Random opponent" updated
  - Built: the queue counts the people in each ladder game it started (2,
    or 1 against a computer) until the game's room says it's over; the
    word step reads it (`POST /api/queue/busy`) on opening and every 15
    seconds, and each check-in while waiting carries it

- [x] **19e. Friending your ladder opponent** (2.3.0, stacked on 19t;
  issue #78; split from 18d on 9 October 2026; worker, review gate)
  - Decided with the owner on 4 November 2026: once a rated ladder game
    against a person is over (never during it), an **Add friend** button
    sends them a friend request they accept or decline, as Find a friend
    does; nothing changes until they accept. Not offered against a
    computer or someone already a friend. README "Friends" updated
  - Built: the result of a finished ladder game against a person offers
    **Add friend**, **Friend request sent** or **Accept friend request**,
    by where you stand (the server says, `ladderFriend`, and tells the
    other open page when it changes); a request sent by email stays out of
    sight, as in a search

- [x] **19t. The rated ladder in history and stats** (2.3.0, base of the
  stack; issues
  plangdon84/word-mastermind-archive#273,
  plangdon84/word-mastermind-archive#274 and
  plangdon84/word-mastermind-archive#277; worker, review gate)
  - Decided with the owner on 4 November 2026: rated ladder games count
    only as the ladder, never as "vs. a friend"
  - Issue 273: the game history gets a **Rated ladder** filter (games
    against people and computers); those games leave the "vs. a friend"
    filter
  - Issue 274: Stats gets a Rated ladder section (games, wins, losses,
    draws, with a people / computers split and the ladder rating), and
    ladder games against people leave the friend stats as computer ones
    already do. Friends' head-to-head records are unchanged. README
    "Profile" updated
  - Issue 277: the rating boards' column headings line up with their
    columns (after 19s's header row): Games and the computer-games
    heading right-aligned over their numbers, Rating centred over the
    ratings. Checked at the browser tests' 11 sizes
  - Added with the owner on 4 November 2026, on the PR: a friend's
    history offers the Rated ladder filter too (the server marks each
    indexed game, migration 0030), and a friend's Stats headline and
    ladder card show their rating once they have one, provisional or not
  - Built: ladder games (people and computers) left the friend stats and
    the "vs. a friend" filter; the ladder card comes just after vs. a
    friend and shows the two player rating, which the ladder shares. The
    boards' columns were sized in em, so the smaller header text made them
    narrower than the rows'; now in rem
- [x] **19x. Rated ladder review clean-ups** (stacked on 19s; issues
  plangdon84/word-mastermind-archive#266 and
  plangdon84/word-mastermind-archive#267; worker, review gate; no change
  for players)
  - Issue 266: Cancel during a computer game's setup that then fails
    no longer puts the player back in the queue, and leaving and rejoining
    during setup doesn't send them to the first game; `ratingPool` takes no
    clock; one shared type for the ladder's queue choice
  - Issue 267: the board's computer-games count kept on the rating row
    instead of counted per row; the usage dashboard's ladder table limited
    to a period; a screen test with a listed player who has computer games;
    the tidy-ups it lists (`App.tsx`'s repeated "open the ladder", the
    leftover `rated` name, the dashboard reusing `rating.ts`)
  - Done: a computer game made or failed after its player left is
    dropped (an unplayed game cancels itself, item 18zv); the count is
    `ratings.computer_games` (migration 0029, filled in from the games
    already rated); the dashboard's ladder table covers the last 90 days
    through a partial index; the screen test stands in for the server's
    board, since a real listed row would list someone on the empty
    board's tests
- [x] **19v. Refused names in friend games and lobbies** (2.2.0, stacked on 19s; issue
  plangdon84/word-mastermind-archive#264; worker, review gate)
  - Decided with the owner on 4 November 2026: a name the profanity
    filter now refuses shows as "A player" everywhere, as on the
    leaderboards since 19n
  - Friend games: the name stored when the game started is checked too
    (`checkedName` / `shownName`) before it's shown
  - Rush with Friends and Competitive Rush lobbies: names are checked
    wherever a lobby's names are sent out (screens, results, history
    entries), so old results show "A player" for those players too
- [x] **19u. More room for guesses in a two player game** (2.2.0, stacked on 19s; issue
  plangdon84/word-mastermind-archive#269; app only)
  - Issue 269: a live game's ticking clocks move into the You / opponent
    tabs (each clock in its player's tab, red when short), and the row that
    held them goes, so more guesses fit above the keyboard; the same on the
    two player screen vs. the computer where it has rows to spare. Checked
    at the browser tests' 11 sizes; the tutorial's steps kept in line
  - Built: each clock sits under its player's name in the tab; the clock
    row stays for wide screens (no tabs) and screen readers. The screen
    vs. the computer has no clock row, so it's unchanged. About one guess
    row more on phones; on the smallest the keyboard no longer scrolls
- [x] **19s. Small fixes after 2.1.0** (2.2.0; issues
  plangdon84/word-mastermind-archive#263,
  plangdon84/word-mastermind-archive#272,
  plangdon84/word-mastermind-archive#271,
  plangdon84/word-mastermind-archive#268 and
  plangdon84/word-mastermind-archive#265; app only)
  - Issue 263: starting a new game, the difficulty choice can still look
    like two are picked (a thin ring and a thick one), after 18zu's fix for
    the Daily Word. Find where the keyboard focus ring still shows after a
    tap (a dialog that moves focus itself, or a screen opened before any
    tap) and show it only for keyboard use everywhere; add a browser check
  - Issue 272: decided with the owner on 4 November 2026: the horseshoe
    word from the report is never a secret word again but stays a valid
    guess (`wordlist/rules/secret-exclude.txt`); old games holding it still
    replay. The PR also lists other obscure secret words it finds, for the
    owner to tick before any is moved to guess-only
  - Done: the owner moved four more from that list to guess-only; the
    rest stay. 263 was the phone's sticky hover, not the focus ring: every
    hover style now needs a device that hovers
  - Issue 271: the reported word's definition (named in the archive
    issue) leads with its everyday sense, a short note, voucher or token,
    through `wordlist/rules/definitions.txt`, dropping the dismissive
    sense WordNet gives alone
  - Issue 268: the rating boards get a header row (Player, Rating, Games)
    instead of the explaining text below the rows, which a long board hides.
    The rating lines up with the game count; the computer-games count goes
    to the right of the games where the screen is wide enough (below it on
    a phone, as now); a long name is cut short with …
  - Issue 265: when the server refuses a guest's rename for good (a 400),
    the device drops it instead of resending it on every visit; network and
    server errors are still retried
- [x] **19q. Switch on the Live 10 ladder** (after 19p)
  - `FEATURES`: Random opponent on, shown as **Rated ladder** (Live 10
    at Medium; "Live, 10 minutes each, at Medium. Matched with a player
    near your rating, or a computer at your level after 30 seconds.
    Signed in."),
    and the Correspondence board renamed for the shared two player
    rating. A board row shows how many of the player's rated games were
    against computers
  - The usage dashboard adds, per computer recall, players' actual score
    against it beside the score their ratings expected (totals only), so
    a computer whose rating is wrong can be retuned in 19o's table
- [x] **19p. Computers in the Live 10 queue** (after 19o; worker, review
  gate; Random opponent stays switched off until 19q)
  - The queue (`worker/src/queue.ts`) is Live 10 at Medium alone, and
    offers a computer after 30 seconds with no person to match. A provisional player's computer comes from
    their average guesses per word: the last 20 words found in single
    player and the Daily Word (games played to the end), without Suggest,
    Easy included, sent with the device's shared summary; with fewer than
    5 words found, Expert. A settled player's comes from their rating.
    Never below Expert's 0.38
  - The game room runs the computer's seat: its secret word is random
    from the secret list, and its guesses are worked out when the game
    starts (they depend only on its own scores against your word, as in
    a lobby's `computerMoves`), each played on its turn after a short
    pause, so records replay as they are
  - Rating: the computer's rating never moves. A game against it moves
    the player's rating by half as much as against a person, both ways,
    and by the full amount while their rating is still provisional (the
    owner, 3 November 2026). No cap for now
  - History and badges: a game against a ladder computer is its own kind
    in the history. It earns the VS CPU badges of the strongest of the
    four named strengths it's at least as strong as, the win streak,
    Clutch and every solve badge, never the friend badges. Ladder games
    against a person stop earning **Win a game against a friend** and
    the HARDER badges, which they earn today because a matched game is
    kept as a friend game (the owner, 3 November 2026)
  - Rating pools: Live 10 rates into the same pool as correspondence (one
    two player rating, `ratingPool`); Live 15 and 5 keep their own,
    unused while off
  - README "Random opponent", "Rating" and "Achievements" record all of
    the above
- [x] **19o. Computer ratings table** (the owner, 3 November 2026; first
  of three items for a rated ladder that never leaves you waiting; game
  logic only)
  - Agreed with the owner, 3 November 2026: one rated ladder, Live 10
    minutes. A player in its queue who isn't matched with a person within
    30 seconds plays a computer, labelled openly as one (a 🤖 and a
    generic computer name, and "No one was free, so you're playing a
    computer at about your level" at the start). People are always
    matched first. The computer's strength is any recall from Expert's
    0.38 (the floor) to 1.0 in steps of 0.1, each with a fixed rating
    that never changes
  - Also agreed, 3 November 2026: the ladder is Medium only (one queue;
    nearly every player plays Medium), with queues per difficulty switched
    on once there are enough players. Live 10 and correspondence share one
    two player rating and one board (a production audit found half of
    rated correspondence games end within an hour, with a median guess of
    25 seconds, so they play much like live games); every rated game keeps
    its record, so separate ratings could be rebuilt later. On the title
    screen it's Two player's third opponent, renamed from Random opponent
    to **Rated ladder**, so it isn't mistaken for a rated challenge to a
    friend (which keeps its Rated switch and counts toward the same
    rating)
  - A script (`npm run calibrate`, by hand, not in `npm test`) plays
    20,000 solves at each recall from 0.38 and 0.40 to 1.00 in steps of
    0.05, and turns them into ratings with Expert pinned at 1500. Between
    two computers the fewer guesses win and the same count draws, whoever
    went first (the final-guess rule), so head-to-head results come from
    each recall's spread of guess counts. A trial run on 3 November gave
    1500 at 0.38 up to about 1885 at 1.0, Mastermind beating Expert about
    90% of the time; steps of 0.05 were only 25 to 45 points apart, finer
    than a rating can tell, so the table keeps steps of 0.1
  - The table goes in `src/game/` as fixed data (recall, average guesses,
    rating), with pure functions: the computer for a rating (the nearest,
    never below the floor) and for an average guesses per word (the
    nearest). A test checks a few rows still hold with a small seeded run
  - A production audit (read-only, 3 November; totals only) found the
    computers play the same against players' own words as against random
    ones, and players at Medium average about 11.5 to 12.7 guesses on
    words they play to the end, about Expert. Averages from friend games
    and vs. Computer look about 3 guesses better than they are, since a
    game often ends before you find the word
- [x] **19n. Leaderboard names and review clean-ups** (issues
  plangdon84/word-mastermind-archive#259,
  plangdon84/word-mastermind-archive#260,
  plangdon84/word-mastermind-archive#261 and
  plangdon84/word-mastermind-archive#262; worker, review gate)
  - Issue 261: a name the profanity filter now refuses shows as "A player"
    on every board, the Daily boards too (the owner, 2 November 2026: one
    rule for all, which still works if guests later leave the boards),
    instead of the name from the day. One shared helper re-checks a
    stored name, used everywhere it's written out today; fix the
    leaderboards comment to match; tests for a player with no profile row;
    README "Leaderboards" says what a refused name shows
  - Issues 260 and 261: a rating board ranks and caps its top 100 in the
    database query, finds your own place with a separate count and checks
    names only for the rows it sends. Keep how tied ratings share a rank
  - Issue 259: the server keeps a guest's new name only once they've
    started a daily game (the owner, 2 November 2026). The device keeps a
    rename still to send until the server takes it, so an offline rename
    and two quick renames come right on the next visit; signing out never
    sends the account's name for the new guest; a test of how the app
    spots a rename
  - Issue 262: the worker's scheduled job deletes declined email requests
    once their week is over, so the privacy page's "deleted soon after"
    stays true (the owner, 2 November 2026)
- [x] **19m. Deep code review before 1.25.0** (the owner's request, 2
  November 2026; merges with #56; worker, review gate)
  - The script budget goes to 150 KB, the top of the usual "good" range
    for a first load (the owner's call, 2 November 2026)
  - A deep review of the whole code base for smaller downloads, speed,
    refactors and bugs. For this run only, findings are fixed in the PR
    at every severity rather than filed as issues; one that's
    impractical to fix goes to the owner to accept
  - Done: start-up scripts from 141 KB to 102 KB gzipped (screens most
    players don't open first load when needed and are fetched once the page
    has loaded; the guess list ships each word once; a lighter logo); a
    finished game whose save to D1 fails is no longer lost; the worker makes
    fewer round trips (friends' names in one query, reads side by side,
    batched writes); history loads replay each game once; requests time out
    after 30 seconds; one storage helper and one copy of small helpers

- [x] **19d. Two player and Solo Rush in two tabs** (from item 17)
  - With the same game open in two tabs, a move in one is lost when the
    other saves (item 17 fixed it for single player). Harder here: the
    computer's moves and the Rush clock's pauses run in each tab, so one
    tab has to lead
  - Built: each tab follows the other's saves (as single player does) and
    never saves back a state it took, which could replace a newer one
    (single player gets this too). The tab you're looking at leads, holding
    a Web Lock, and only it plays the computer's turn. A Solo Rush save
    says whether its pause was automatic (the page hidden), so the tab
    shown catches up and resumes it rather than resuming its own copy

- [x] **19c. Faster first load of a long history** (from item 17)
  - With 5,000 games, opening the app takes about 2 seconds on a slow phone
    to replay every game (each profile page is then under 1); keep each
    game's summary with it instead, so the history isn't replayed in full
  - Built differently, by measurement: keeping summaries in the browser's
    database cost as much to read back as replaying (about 55 ms for 5,000
    games), and the profile needs every game replayed for its badges
    anyway. Instead the history is read in one request, not a step per
    game; scoring a guess uses a letter mask, not sets; and badges, stats
    and unlocks reuse the summary each game already has. Opening the app
    then the profile with 5,000 games at 4× CPU slowdown: 3.0–3.4 s before,
    1.5–1.8 s after. The script budget goes to 144 KB (the owner's OK, 2
    November 2026)

- [x] **19a. Email friend requests after a decline** (issue
  plangdon84/word-mastermind-archive#217; worker, privacy, review gate;
  updates README "Friends" and the privacy page)
  - Decided with the owner on 9 October 2026: once a player declines a
    request that came by email, the server remembers that sender and
    player for a week and silently ignores the sender's repeat email
    requests to them: no request, no notification, and the sender sees the
    usual answer. The ignored repeat still counts towards the sender's 20
    email requests a day, so nothing reveals the decline. Adds by friend
    code or name work as today
  - The check runs after answering, with the lookup (`deliverEmailRequest`),
    costing one read and no write; the pair is kept in D1 (in `WIPE_TABLES`
    or `KEEP_TABLES`), ignored after 7 days (and deleted the next time
    anyone declines one) and deleted with either account

- [x] **19l. The Correspondence rating board** (the owner's request, 1
  November 2026; worker, review gate; updates README "Leaderboards" and
  "Launch switches")
  - The owner's call: correspondence is the most played two player mode
    (the usage dashboard) and several players already have established
    correspondence ratings, so its rating board goes on. The live clocks'
    boards and Competitive Rush's stay off, as do Random opponent,
    Competitive Rush and the top 10% badge. `ratingBoards` becomes the list
    of boards that are on, so another goes on with one word

- [x] **18zx. Pause in the Daily Word** (issue
  plangdon84/word-mastermind-archive#257; worker, review gate; updates
  README "Daily Word")
  - The owner's request: the Daily Word gets the Daily Set's Pause, with
    the same 2 pauses a day, recorded as moves and refereed by the day's
    Durable Object. A Daily Word started before this release keeps no
    pauses (`pausable`), as Daily Rush did with item 18y
- [x] **18zv. Live clocks start after your first guess** (issue
  plangdon84/word-mastermind-archive#258; worker, review gate; updates
  README "Two player vs. a friend")
  - Decided with the owner on 1 November 2026: in a live game (15, 10 or
    5 minutes each) each player's first guess is untimed, as in online
    chess: your clock starts once you've made it. A player who hasn't
    made their first guess within 2 minutes of their turn starting
    cancels the game: no winner, not rated, and no history entry; both
    players are told it was cancelled. Correspondence games are unchanged
  - The rule is in `src/game/pvp.ts` (`pvpClocks`, `pvpDeadline`), so
    old records replay as they were played (a record keeps whether it
    started under the new rule); the room's alarm handles the 2 minute
    cancel
- [x] **18zu. Small fixes** (issues
  plangdon84/word-mastermind-archive#246,
  plangdon84/word-mastermind-archive#249,
  plangdon84/word-mastermind-archive#251 and
  plangdon84/word-mastermind-archive#248; app only)
  - Issue 246: setting up a game against a friend lists the time choices
    shortest first: 5, 10 and 15 minutes, then 1 and 3 days (the title
    screen's choices too)
  - Issue 249: on the Daily Word's difficulty choice, Hard sometimes shows
    a thin white border until anything is tapped. It's the keyboard focus
    ring showing after a tap on an iPhone; show it only for keyboard use
  - Issue 251: decided with the owner on 1 November 2026: of the two
    reported guess words, the poetic short form is banned as a guess and
    the real dictionary adjective stays. Through `wordlist/rules/`, never
    the lists; old games holding it still replay
  - Issue 248: when the title screen's one request for both daily games
    is refused for too many requests or a bad sign-in, it no longer asks
    for each game on its own (those would fail too); and with the two
    loaded separately, the countdown's clock correction comes from the
    Daily Set
- [x] **18zt. Title screen shows where your games really are** (issues
  plangdon84/word-mastermind-archive#250 and
  plangdon84/word-mastermind-archive#252; app, and the worker if the
  missing notification is a server fault, then review gate)
  - Issue 250: after finishing a game against a friend and sending a
    rematch, the title screen showed both finished daily games as not
    played, and the Daily Set's category was blank. Find why the title
    screen's one request for both daily games came back empty or was
    ignored on returning from another screen, fix it, and add a browser
    test for that route back to the title screen
  - Issue 252: in a Crush with friends, a player who had finished got no
    notification when the last player finished and the results became
    final. Find why `lobbyOverNotice` wasn't sent (or arrived and was
    lost) and fix it, with a test. Found: a lobby alarm that woke a
    moment early never set another, so the end waited for someone to
    open the lobby; it now always sets the next one. Issue 250's cause was
    the title screen starting from nothing each visit, showing an unknown
    daily game as not played; it now keeps the last answer
  - Issue 252: the title screen's Games in progress still offered
    **Continue** for a lobby game the player had finished. Once you've
    finished, it reads **Waiting for others** (opening the results so
    far); once everyone has, it reads **See results**
- [x] **18zz. Your Google name on first sign-in** (from the owner, 1
  November 2026; sign-in, review gate; updates README "Accounts" and
  "Synced profile" and the privacy page)
  - On a new account's first sign-in with Google, the worker also asks
    Google for the name (the `profile` scope beside `openid email` in
    `worker/src/google.ts`) and the app asks "Use <name> as your name?"
    with **Use it** or **Choose another** (a name of their own, for anyone
    who'd rather stay anonymous), passing `validateName` either way
  - Decided with the owner on 1 November 2026: it asks only while the
    player's name is still a Guest one, so a name already chosen as a
    guest is kept. The server never stores Google's name: it's passed to
    the app once, and only the chosen name is kept, in the synced profile
  - The choice is remembered with the account (the synced name), so a
    later sign-in on any device never asks again; the name can still be
    changed at any time from the profile, as today
- [x] **18zw. Your current name on every leaderboard** (issues
  plangdon84/word-mastermind-archive#254 and
  plangdon84/word-mastermind-archive#255; worker, review gate; updates
  README "Leaderboards" and "Daily Rush")
  - Issues 254 and 255: decided with the owner on 1 November 2026: the
    Daily boards show each player's current name on every day, past days
    included, so setting a name (or changing an old one) shows
    everywhere. Signed in, the name comes from the account's synced
    profile; a guest's rows, today's and past days', switch to their new
    name as soon as they save it (the owner, 1 November 2026: so 18zy's
    "Saved. You'll be … on the leaderboards." is true at once). Names
    still pass the profanity filter (the guests' prompt for a name, Issue
    253, moved to 18zy on 1 November 2026)
  - Released with 18zy as one version, 1.22.0 (the owner, 1 November
    2026): 18zy adds no release, and this PR adds 1.22.0 with both notes,
    "Finished a Daily Set or Daily Word as a guest? You can choose your
    leaderboard name right on the result." and "Changing your name
    updates current and historical leaderboards to match your current
    name." Its branch starts from 18zy's, and 18zy is merged only just
    before it. It also drops README's "until item 18zw" sentence
- [x] **18zy. Ask guests to name themselves for the leaderboard** (issue
  plangdon84/word-mastermind-archive#253, moved here from 18zw, and the
  owner, 1 November 2026; app; updates README "Leaderboards" and
  "Profile")
  - Fewer Guest names on the boards: when a game that goes on a
    leaderboard ends (Daily Set, Daily Word) and the player's name is
    still the default one (made by `guestName` in `src/game/profile.ts`),
    the result says "You're on the leaderboard as Guest-1234" and offers
    a name field right there, with a way to skip it. The name passes the
    usual rule and profanity filter (`validateName`)
  - Decided with the owner on 1 November 2026: it asks after every such
    game while the name is still a Guest one (a skip isn't remembered);
    the new name replaces the Guest name on the boards, past days too,
    which 18zw builds (until then it shows from the next game)
  - First step only: if guests still crowd the boards, a later item may
    leave guests off them altogether, and this prompt's wording changes
    to match
- [x] **18ze. Friends' profiles follow-ups** (issues
  plangdon84/word-mastermind-archive#199,
  plangdon84/word-mastermind-archive#200,
  plangdon84/word-mastermind-archive#206,
  plangdon84/word-mastermind-archive#210 and
  plangdon84/word-mastermind-archive#211; worker, review gate)
  - Issue 199: your game history reads your Daily places once, and again
    only when a new place arrives, not on every redraw
  - Issue 200: a kept friend's profile is shown only while they're still on
    your friends list; otherwise it's dropped and you go back to the list
  - Issue 206: a friend's history pages by "older than the last game shown"
    (the game's ID breaks ties), so a game they finish while you scroll
    doesn't show twice
  - Issue 210: indexing keeps a bookmark per guest ID, so a newly linked
    device's games start from the beginning on their own (already built in
    round 2 of PR #16, with its test; closed by this item)
  - Issue 211: indexing gets its own rate limit, apart from opening a
    friend's profile, and loads only as many synced games as the size cap
    keeps
- [x] **18zd. Fewer server reads for daily and online games** (issues
  plangdon84/word-mastermind-archive#209,
  plangdon84/word-mastermind-archive#213,
  plangdon84/word-mastermind-archive#225,
  plangdon84/word-mastermind-archive#214 and
  plangdon84/word-mastermind-archive#212; worker, review gate)
  - Issue 209: fetching your finished online games reads each of your IDs'
    games in order from where the device got to, a page at a time, instead
    of every game you've played (as indexing for friends already does):
    each `game_players` row keeps its game's rowid (`game_seq`, migration
    0025)
  - Issue 213: the title screen asks once for both daily games, through a
    new combined route (`GET /api/daily/games`; the old ones stay for older
    apps, and the app falls back to them on an older server's 404)
  - Issue 225: decided with the owner on 14 October 2026, the combined
    route also gives today's place so far, and each played row on the
    Daily card shows it ("12th of 340 so far ›") on your difficulty's
    board, the Daily Set's by fewest guesses like the Daily Word's; it's
    final after midnight New York time. Needs a release note
  - Issue 214: the Daily Word's first day moves to the day it went live
    (9 October 2026, already its first day, so it stays); a
    past day with no Daily Word skips the late-finish check; a stray code
    comment moves to the item it describes
  - Issue 212: the Daily screen's start panel and result tally are shared by
    the Daily Set and the Daily Word (re-run the Daily screens' browser
    tests)
- [x] **18n. Switching accounts by an emailed link** (issue #109; sign-in,
  review gate)
  - Signed in and opening another account's link, **Sign in** on "Sign in
    as …?" uses the link first, as a new guest, and signs the old account
    out only once that works; if the link fails (expired or offline), you
    stay signed in to the old account and see why
- [x] **18zs. A rematch at your current difficulty, and "You lost"** (issues
  plangdon84/word-mastermind-archive#240 and
  plangdon84/word-mastermind-archive#230; worker, review gate; updates
  README "Rematch")
  - Issue 240: decided with the owner on 22 October 2026, each player plays
    a rematch at their **Start games on** difficulty at the moment they ask
    for or accept it, not the one they ended the last game on; in a rated
    rematch, an Easy setting plays at Medium, since Easy can't be rated
  - Issue 230: the notification when your opponent finds your word ends
    "You lost." instead of "You lose." (wording choice: the same past tense
    the other texts use)
- [x] **18zr. See the words you've found in a Word Set** (issue
  plangdon84/word-mastermind-archive#244; app only)
  - Decided with the owner on 22 October 2026: in every Word Set (Solo,
    the Daily Set, With friends and Competitive), a **Found so far** tap
    shows the words you've found in this run, during play and in a review.
    It shows only your own words, never anyone else's. Needs a release
    note; updates README "Rush modes"
- [x] **18zq. Word list fixes and the ESDB notice** (issues
  plangdon84/word-mastermind-archive#241,
  plangdon84/word-mastermind-archive#242,
  plangdon84/word-mastermind-archive#243,
  plangdon84/word-mastermind-archive#245,
  plangdon84/word-mastermind-archive#237,
  plangdon84/word-mastermind-archive#232 and
  plangdon84/word-mastermind-archive#229; app only). Release note
  (1.19.2): "Five words that don't belong are no longer accepted as
  guesses" and '"Hyper" can now be a secret word'
  - Issues 241, 242, 243 and 245: decided with the owner on 22 October
    2026, the four reported guess words (none with a definition) are
    banned, so they can't be guessed anywhere; old games holding them still
    replay. Later reports like these are handled the same way, one by one,
    not by banning every word without a definition
  - Issue 237: the reported offensive word is banned from both lists
  - Issue 232: the reported common word is added to the secret list, with a
    definition if Open English WordNet has none for it
  - Issue 229: the ESDB copyright notice ships in the app's and the worker's
    bundles as a kept legal comment beside the word lists (nothing players
    see; check `npm run check:size`, which now also fails if the notice is
    missing)
- [x] **18zp. Title screen locks, Daily badges and a friend's stats row**
  (issues plangdon84/word-mastermind-archive#239,
  plangdon84/word-mastermind-archive#231 and
  plangdon84/word-mastermind-archive#236; app only). Release note
  (1.19.1): "Modes you've opened no longer show as locked when you come
  back to the app", "Finishing the Daily Set or Daily Word shows any badge
  you earned, as other modes do", "Your record against a friend fits on a
  phone screen"
  - Issue 239: coming back to the title screen, the Daily Set (and other
    modes) can show as locked for a player who has opened them, until the
    app is restarted. Likely cause: when reading the saved games fails
    (as Safari's storage can after the app has been in the background), the
    title screen treats it as no games at all. A failed read retries once
    with a fresh connection, and if it still fails nothing shows as locked
  - Issue 231: finishing a Daily Word or Daily Set that earns a badge shows
    the same badge toast, with its icons, as Practice, two player and Solo
    Rush do, on the result screen: the finished game is fetched into the
    history when the run ends, not only back on the title screen
  - Issue 236: on a phone, a friend's profile stats row with Word Sets with
    friends no longer wraps the win–draw–loss figures onto two lines
    (design choice: the row's columns shrink to fit before anything wraps;
    built as "won–drawn–lost" heading the figures once, beside "You vs.")
- [x] **18zo. Enhanced tutorial** (from the owner on 17 October 2026; app
  only; updates README "Tutorial"). Release note (1.1.0): "Enhanced
  tutorial"
  - A sample game played out step by step after the current steps (whose
    text stays): each guess comes in with its score, and the tutorial
    talks through what that score tells you and which letters it rules in
    or out, asking you to tap those letters to mark them (unmarked → in →
    out) and saying why, until the word is found. Built from the real
    board components with made-up sample guesses, like the tutorial's
    mock-ups; nothing is saved or counted
  - Skippable at any step, reachable again from How to play, and usable
    with the keyboard alone and at every screen size (add it to
    `e2e/screens.ts`)

- [x] **18zn. Tuning locks for new players** (from the owner on 17 October
  2026; app only; updates README "Unlocking modes" and "Achievements" and the
  tutorial). Release note (1.1.0): "Adjusted
  requirements to unlock new modes of play"
  - Decided with the owner on 17 October 2026: a new player starts with
    Practice, the Daily Word and Two player vs. the computer open. Finding
    the word in any one of them (a Practice win, a Daily Word found, not
    given up, or a win vs. the computer; a draw doesn't count) opens
    everything else in one step: Two player vs. a friend, all of Word Sets
    (Solo, With friends, and Competitive when it's switched on) and the
    Daily Set. Still a pure rule over saved games (`src/game/unlocks.ts`),
    so anyone with such a game already has it all open; a friend's invite
    link or join code still always works
  - The three `unlock-*` badges become one: anyone who earned any of the
    old ones has the new one as earned (it dates from their first such
    win), and the old three are no longer shown or offered. Nobody loses
    an Achievement Hunter level over it: a level reached counting the old
    badges stays reached (as `HUNTED_BEFORE` does for badges added later)
  - The title screen's locked cards, the Daily card and their "… to
    unlock" texts, and the tutorial's "Unlock as you play" step
    follow the new rule (re-run the title screen's and
    tutorial's browser tests)
- [x] **18m. Usage dashboard** (issue #103; worker, review gate)
  - A page at a hidden address (`wordmastermind.app/admin`, not linked in
    the game), kept out of 18j's sitemap and footers and sent with
    `X-Robots-Tag: noindex` (`public/_headers`), never named in
    `robots.txt`, which anyone can read; if it needs a Pages Function, it
    goes in 18j's `public/_routes.json`. Behind Cloudflare Access:
    Cloudflare asks for an allowed email and sends a one-time code before
    the page loads (free for up to 50 people). The worker's figures route checks Access's signed
    token itself too, so it can't be reached around Access. The PR lists
    the owner's setup steps in the Cloudflare dashboard
  - It counts only what the server already has, collecting nothing new:
    players (guests and accounts), new and active players per day, week
    and month, games per mode (online games and signed-in players' synced
    games), Daily Rush entries per day and difficulty, and players by the
    country they chose in their profile. Guests' offline games aren't
    counted, and the page says so
  - Totals only: never a player's ID, name or email. Charts drawn by the
    page itself (no third-party scripts). The layout is settled in the
    PR's **Decisions needed before review**
- [x] **18zj. Reminders: time running out, the dailies and coming back**
  (issue plangdon84/word-mastermind-archive#224; worker, review gate;
  updates README "Two player vs. a friend" (Turn alerts) and "Daily Rush")
  - Decided with the owner on 14 October 2026. Reminders reach only players
    who turned on notifications, and each kind has its own switch in the
    profile, on by default, synced with the account (`SyncedSettings`)
  - Time running out: in a correspondence game (1 or 3 days a guess), one
    notification a turn when 5% of your time is left (about 72 minutes or
    3.6 hours before you'd lose), from the game room's alarm. Live clocks
    get none
  - The dailies: at 8pm New York time, one notification if you haven't
    played the Daily Set or the Daily Word today, naming what's left;
    nothing once you've played both. A Cron Trigger (free) sends them in
    batches within the Free plan's limits
  - Coming back: one notification after 7 days with no game the server
    knows of (online games and signed-in players' synced games), then none
    until you play again
  - Texts in `worker/src/notices.ts`; tapping one opens the game, the Daily
    screen or the title screen
- [x] **18zi. Challenge a friend from Two player, and small fixes**
  (issues plangdon84/word-mastermind-archive#218,
  plangdon84/word-mastermind-archive#219,
  plangdon84/word-mastermind-archive#222 and
  plangdon84/word-mastermind-archive#223; app only, no review gate;
  updates README "Title screen", "Two player vs. a friend" and "Game
  history")
  - Issue 218: after **A friend** in Two player, the invite link stays at
    the top and, signed in, your friends list is under it; picking a friend
    sends the same challenge as Profile → Friends → Challenge (only that
    friend can accept). Signed out, a line under the link says to sign in
    to challenge friends
  - Issue 219: decided with the owner on 14 October 2026, game history's
    search finds **names only** (opponents in games against friends,
    players in Word Sets with friends), matching the start of a name and
    ignoring case; searching by word goes away. The box reads "Search names"
  - Issue 222: tapping the Daily card's heading on the title screen
    collapses or opens it, remembered on this device; collapsed, it's one
    line saying what's left ("2 to play", "1 to play" or "Played")
  - Issue 223: a word reported missing goes on the guess list (not the
    secret list) through `wordlist/rules/guess-include.txt`
- [x] **18zc. A Rush score reads as a time a word** (issues
  plangdon84/word-mastermind-archive#197 and
  plangdon84/word-mastermind-archive#207; app only, no review gate)
  - Decided with the owner on 9 October 2026: wherever a Rush (by time)
    score shows (the result, the history row, Analytics, the share text and
    a lobby's results), it says "a word" after the time ("4:25 a word"),
    so it can't be read as a number of guesses, and it rounds **up** to the
    whole second, so the shown time always matches the level (120.6 s shows
    as 2:01, Expert). Scoring and levels don't change.
    (Choices made in the PR: a lobby's Rush time is a total, so it rounds
    up but doesn't say "a word"; the history row's round tag stays the time
    alone, with "a word" on the line under the name)
- [x] **18zh. Copyright notice and licence** (issue
  plangdon84/word-mastermind-archive#220; docs and two comments, review
  gate by the letter since a comment touches `worker/`)
  - Decided with the owner on 14 October 2026: the README gets a
    **Copyright and licensing** section with the owner's "All rights
    reserved" text (proprietary; no licence to copy, modify, distribute or
    sell it beyond viewing and forking as GitHub's terms allow; the name and
    branding aren't offered for reuse; ask the owner for permission), and a
    `LICENSE` file carries the same terms
  - The section says which parts keep their own licences and credits (the
    word list sources, Open English WordNet's CC BY 4.0 credit, the bundled
    fonts and libraries), so those obligations still hold
  - The short header (the year, the owner's name, "All rights reserved",
    and a pointer to the README's terms)
    goes in the two entry files only, `src/main.tsx` and
    `worker/src/index.ts`. The repo stays public, so CI stays free. Not
    legal advice: the PR says a lawyer can confirm the wording. No release
    note: players see nothing new
- [x] **18zg. Saved games survive a word leaving the lists** (found on 10
  October 2026 restoring a player's history by hand; game logic and worker,
  review gate)
  - The cause: every engine rebuilds a saved game by replaying its record,
    and replay checks each word against today's lists. A word banned after
    it was played (`wordlist/rules/ban.txt`) makes the record fail
    (`not-in-word-list`). Two friend games from 2 and 4 October 2026 hold
    a guess banned since: their rooms now answer every request with an
    error, and the 3 players in them stopped getting their online games
    (below). A scan of every server and synced game on 10 October 2026
    found no others; a guest's local history can lose a game the same way
  - Replaying a record accepts its words as recorded (as `replaying`
    already does for difficulty changes) in every engine (two player,
    friend, single player, Solo and Daily Rush, lobbies); the lists check
    only new moves, so old records still replay. A test replays a record
    holding a word that's off the lists, in each engine. The two stuck
    rooms then answer again and their games reach all 3 players with
    nothing for them to do
  - Fetching your finished online games (`playedPage` in
    `worker/src/played.ts`) stops before a game whose room doesn't answer
    (`TryAgain`), for the app to ask again, so one room that keeps failing
    holds up every later game for good, on every device. The fetch carries
    on past it and keeps it to try again (as indexing for friends already
    does with `shared_profiles.retry`), giving up after a few failures in a
    row. Builds alongside 18zd's change to the same fetch (issue 209);
    whichever ships second keeps both
  - The PR's **Decisions needed before review**: an old game keeps showing
    a since-banned word to the two players in it (recommended, as the
    record can't change), or the screens hide it
- [x] **18zb. Small screen fixes** (issues
  plangdon84/word-mastermind-archive#196,
  plangdon84/word-mastermind-archive#204,
  plangdon84/word-mastermind-archive#215 and
  plangdon84/word-mastermind-archive#216; app only, no review gate)
  - Issue 196: centre the text of ☰ Highlights' Check for mistakes button
    (and check its neighbours)
  - Issue 204: the opponent's name link in the "You vs." row is centred on
    its text, with the underline under the name only, on both two player
    screens
  - Issue 215: a result tile whose value is a link button (a place, "1st ›")
    lines up with its plain neighbours, label with label and number with
    number: the Daily Word's Guesses and Place, and the Daily Set's places
  - Issue 216: the Daily Word's share text puts its square, guesses and
    place on one line; the Daily Set's text stays as it is
- [x] **18p. A shorter title screen footer** (agreed with the owner on 2
  October 2026; app only, no review gate)
  - The links under Leaderboards become one wrapped row of small print,
    two lines on a phone: Full rules · Strategy · Jotto and Wordle ·
    (Tutorial) · Privacy · Terms · Report an issue · Version. The How to
    play popup leaves the title screen in favour of Full rules (agreed
    with the owner on 9 October 2026); it stays in ☰ and the profile's
    Help
  - Every static page keeps a link from the title screen (18j's SEO), and
    Privacy stays there, since Google's sign-in approval checks the
    homepage links to the privacy policy
  - Each link stays a full tap target; the version still opens What's new
    (18g). A change players see, so it bumps the version (1.0.1) with its
    release note

- [x] **18d. Finding friends** (issue #79, and #78 but its last part, now 19e; server and privacy,
  review gate)
  - Type a friend's email to send them a request, without ever saying
    whether they have an account ("If they play, they'll get your
    request")
  - Search players by name (name and country shown, so you can pick the
    right one) and send a request
  - A **Share** button for your invite link (Messages, WhatsApp and so
    on): already built in item 18, so nothing new. A phone's contacts and
    social accounts are left out (a web app can't read an iPhone's
    contacts)
  - A request by email goes only to an existing account, says the same
    whether or not there is one, and stays off the sender's list until
    accepted; nothing is emailed or kept for an email with no account
    (decided with the owner on 9 October 2026). Search finds every
    signed-in player who set a name, unless they turn off **Let players
    find me by name**
- [x] **7b. Daily Word** (issue #159; worker, review gate; changes README
  "Daily Rush" and "Leaderboards", and adds a "Daily Word" section)
  - One word a day, the same for everyone, picked from the secret list
    (not themed), played once, at a difficulty you choose once, changing
    at the same time as Daily Rush (18y)
  - Its own board per difficulty, by fewest guesses, time breaking ties,
    on the Leaderboards page beside Daily Set, with place and "better
    than X%" (as 18x); Leaderboards then lists the two boards
  - Its row on 18za's Daily card (greyed once played, "Your place ›"
    opening its result), a streak badge and a Share button like Daily
    Set's; unlocked with Daily Set
  - A minor release with its notes
  - Agreed with the owner on 9 October 2026: no Pause (one word is short,
    and time only breaks ties); streak badges of 7, 30 and 100 days, and
    the word counts as a solve for the other badges (no difficulty, top 10
    or level badges); the server picks the word at random the first time
    it's started, never one from the past year or that day's Daily Set

- [x] **18cb. Faster friends' profiles** (round 1 review of 18c, finding 4;
  server and privacy, review gate). Built in PR #14 and reverted (PR #15):
  the server worked out stats and badges itself, far past the Workers Free
  plan's 10 ms and 50 calls a request, so profiles failed to open. Agreed
  with the owner on 9 October 2026: each device works out its own instead
  - Each signed-in device works out its stats and badges (as its own
    profile does, without a Daily Set that isn't over yet) and uploads
    them for friends; the server keeps them as sent (spoofing a badge is
    accepted; the boards and server games can't be faked). It also asks
    the server to index its games for friends, a few at a time within the
    Free plan's limits, server games always built by the server
  - A friend's profile reads their uploaded stats and badges and your
    record against them in one small request, and their game history loads
    a page at a time as you scroll. A friend not yet on this version shows
    "fills in the next time they open Word Mastermind"
  - Add the profile route to the rate limits (`limitOf`)
- [x] **18ca. Friends' profiles from games and boards** (Issue 64; split
  from 18c, which opens them from the friends list; server and privacy,
  review gate)
  - A friend's name in a game against them, a lobby's places and the
    Friends view of a board opens their profile too. The server marks
    which names are your friends' (by friend code, never an ID), since
    names alone can be shared or changed
- [x] **18c. Friends' profiles** (issues 64 and 155; server and privacy,
  review gate; adds README "Friends' profiles"). Opening one from games and
  boards moved to 18ca, to keep this PR small
  - Tap a friend's name on your friends list to see their name, country,
    achievements, stats and their whole game history as they see it,
    opponents' names and reviews included; nothing else of their profile
    (settings, email, friends list). Signed-in players only, and only your
    friends (`GET /api/friends/profile`). A Daily Set is left out until
    the day after it is over
  - Issue 155: their stats page also shows your record against them (wins,
    draws and losses, by mode), built from your own games
    (`headToHead` in `src/game/headToHead.ts`)
- [x] **18z. Rush and Crush** (Issue 167; worker, review gate; changes
  README "Rush modes", "Scoring", "Daily Rush", "Leaderboards" and
  "Achievements"; after 18za, whose title screen it builds on)
  - Players read "Rush" as a race, so: **Rush** ranks by fastest total time
    (fewer guesses break ties), and **Crush** is today's scoring, fewest
    guesses with time breaking ties. A word given up still adds its
    penalty to both time and guesses (README "Scoring")
  - Word Sets (18za): Solo picks Rush or Crush with a **Ranked by: Rush ·
    fastest / Crush · fewest** switch above the difficulty, remembering
    the last pick; in a lobby the host sets it with the lobby's settings.
    The games are named **Solo Rush**, **Solo Crush**, **Rush with
    Friends** and **Crush with Friends** in the header, history and
    badges. Past games stay as they were scored (Crush)
  - Daily Set: still played once a day, and each run goes on one board
    per difficulty with a **Rush · fastest / Crush · fewest** switch,
    opening on Crush the first time, then on your last pick, and keeping
    the day, difficulty and Everyone / Friends as you flip. The result
    shows both places, each opening the board at its side. Playing twice
    would give away the day's words
  - Badges and their labels follow the two names (a Rush level by time, a
    Crush level by guesses); badges already earned stay earned
  - Competitive (switched off at 1.0) gets the same choice when it's
    switched on. If the PR grows past a reviewable size, split it: Solo
    and lobbies first, then Daily
  - A minor release with its notes
  - Agreed with the owner on 8 October 2026: a Rush's word given up adds 2
    minutes (Crush's time, only a tiebreak, stays as it was); a Rush level
    by average time a word is under 2:00 Mastermind, under 3:00 Expert, up
    to 5:00 Skilled; the difficulty factor applies to a Rush's time too;
    built as one PR
- [x] **18za. A new title screen** (agreed with the owner on 8 October 2026
  from a clickable mock-up; UI only; changes README "Title screen",
  "Unlocking modes", "Tutorial" and "Achievements" wording)
  - Top to bottom: a **Daily** card, **Games in progress**, then
    **Practice**, **Two player** and **Word Sets**, then **Leaderboards**,
    How to play and Report an issue. The tagline goes, to save height
  - **Daily card:** one row per daily game, each with its own marker (4
    words, 1 word) and **Play**: Daily Set (today's Daily Rush, renamed;
    its theme on the row) and, once 7b ships, Daily Word. A played row
    is greyed but still a button, with a line that isn't greyed ("Your
    places ›") opening that game's result, which links to its board. A
    new player sees both rows locked, saying how to unlock them. Daily
    leaves the Rush menu
  - **Games in progress:** one collapsible list for Continue, friend games
    (your turn first), Rush invites and lobbies. Open when something waits
    on you, closed otherwise; your own open or close holds until something
    new arrives. Its header counts the games and what's your turn, even
    closed. A Daily game in progress stays on the Daily card
  - **Practice** is Single player renamed (one word, no opponent), and
    only the name changes: it counts toward stats, badges and the first
    unlock as before ("Win a Practice game"), and saved data keeps its
    mode, so old games and backups load. **Two player** is one-word games
    against the computer, a friend or (once switched on) a random
    opponent. **Word Sets** is Rush renamed: Solo and With friends
    (Competitive once switched on), not Daily
  - The tutorial's steps, the static How to play page and the browser
    tests' screens follow; a minor release with its notes
- [x] **18o. New badges: beating a friend at a harder level, and
  Clairvoyant** (issues #104 and #141; app only: a friend game's record
  holds both players' levels; changes README "Achievements")
  - **Two badges**: win a game against a friend (by link or challenge,
    rated or not; not the computer, and a draw doesn't count) while you
    played at a harder level than them, and while you played two or more
    levels harder (Easy < Medium < Hard < Extreme; e.g. Extreme against
    Medium, or Hard against Easy)
  - Each player's level is the easiest they used at any point in the game,
    as scoring does, so switching levels mid-game can't earn it
  - #141: **Clairvoyant**: find a word with your first guess, in any mode
    (single player, vs. the computer or a friend, or any one word of a
    Rush). An opponent giving up before then doesn't count, and neither
    does a first guess picked by Suggest (as for the few-guesses badges)
  - Achievement Hunter counts the new badges, but a Hunter badge already
    reached stays earned: the new badges count only toward Hunter levels
    not yet reached (as 13c did for Easy's)
  - A minor release with its notes
- [x] **18y. Daily Rush: New York's midnight, late finishes and a pause**
  (issues #166, #160, #161 and #170; worker, review gate; changes README
  "Daily Rush")
  - #166: the day changes at midnight New York time (it follows daylight
    saving: 4:00 or 5:00 UTC), for Daily Rush and its calendar, boards,
    streaks and badges. On the switch-over day, that day's puzzle runs a
    few hours longer. Past days keep their results (owner, 8 October 2026:
    the 8th runs to New York's midnight, so Friday 9 October's set starts
    then)
  - #160: a run still going when the day changes can be finished, but it
    isn't counted for the board or the streak, and the end says "You
    finished after the day changed, so this one isn't on the board"
  - #161: with 5 minutes or less of the day left, the Daily Rush screen
    warns "5 minutes left to finish for today's board", and the start
    screen warns too before you begin
  - #170: a **Pause** button stops your time and covers the board until
    you come back. The server records each pause and resume as moves, so
    the record still replays
  - A minor release with its notes
- [x] **18ud. Small screen fixes** (issues
  plangdon84/word-mastermind-archive#194,
  plangdon84/word-mastermind-archive#191 and
  plangdon84/word-mastermind-archive#182; app only, no review gate)
  - Issue 194: at Extreme, the latest guessed word and its score are
    pinned at the top of the guess area, and only the score list below it
    scrolls, so the word never scrolls out of view. The header and tabs
    are unchanged, and newest-first order stays a profile setting
  - Issue 191: on a challenge from the friends list, the difficulty and
    rating choices push the keyboard below the bottom of an iPhone screen.
    The whole keyboard fits at every phone size, with the settings more
    compact or scrolling above it; a browser test checks it
  - Issue 182: the stats headline's Rating stays inside its box at every
    phone size. 1-day and 3-day games share one Correspondence rating, so
    the tile's label reads **Corresp.** and the "Ratings:" line below keeps
    the full name
  - A patch release with its notes
- [x] **18uc. Reports only through the server** (agreed with the owner on
  8 October 2026, once issues were turned off in this repo; app only, no
  review gate)
  - A report the server can't take, or one from a build without a server,
    says to try again later and keeps what was typed; GitHub's own
    new-issue form (`newIssueUrl`) is gone
  - The form says reports go privately to the game's developer, and the
    thank-you no longer links to the issue, which players can't open; the
    privacy page says the same
  - This also settles the archive's Issue 195 (the **Include this game**
    box that did nothing on GitHub's form)

- [x] **18ua. Going public: the Daily Rush answers off GitHub** (agreed
  with the owner on 8 October 2026: the repo goes public so CI's minutes are
  free; worker, review gate)
  - The plan: this item
  - The worker reads each day's theme and words from D1 (`daily_themes`,
    kept by the wipe), never from files in the repo; tests, the browser
    tests and the load test use made-up test sets
  - `npm run daily-themes` loads the themes into a database from files kept
    outside this repo; the themes, calendar and their generator move to a
    private repo
  - The docs stop naming themes, their days or their words
  - The switch, with the owner: the themes go into staging's and
    production's databases before this merges (or Daily Rush has no theme),
    then the public repo starts from a clean copy (one commit, no history),
    and this one stays private as the archive, where reports are filed

- [x] **18x. Profile, stats and friends list fixes** (issues #162, #157,
  #174 and #147; app only, no review gate)
  - #162: **Best win** counts only games you won by finding their word, not
    ones won because they gave up, ran out of time or left
  - #157: Suggest already rules out the few-guesses badges (README
    "Achievements"), which is why that game's win in 10 didn't earn one.
    The game-over card says so when it happens ("Suggest used: no
    few-guesses badge"), and the badge's description says it too
  - #174: Daily Rush's "better than X%" leaves you out: (players − your
    place) ÷ (players − 1), so first place is 100%; alone on the board it
    shows no percentage, as now. Tied players share a place
  - #147: the friends list sits below the controls for adding friends, so
    they're reachable without scrolling past a long list
  - #152 (the app icon) was taken out: neither a green nor a grey icon
    worked for the owner, so the icon is unchanged and the issue stays open
  - A patch release with its notes
- [x] **18t. Rated draws, current names and rematch follow-ups** (issues
  #131, #153, #156, #133 and #119; worker, review gate; changes README
  "Rating" and "Two player vs. a friend")
  - #131 and #153: a draw in a rated game changes neither player's rating.
    It still counts as a game played (toward being listed on the boards,
    and it makes the rating more certain)
  - #156: a rating went down after a win. A win can't lower a Glicko-2
    rating, so find why: most likely other rated games (correspondence
    runs several at once) finished between this game's start and end, so
    the header's number at the start isn't the one this game began from;
    or a bug in which seat won. Fix a bug if there is one, and the
    game-over card shows this game's own change ("Rating 1512 → 1527,
    +15")
  - #133: friend games show each player's current name, in progress and
    finished, so a guest who signs in, or a player who changes their
    profile name, shows by their new name on the next look. Names still
    pass the profanity filter
  - #119: the last game's **Rematch sent →** notices a decline or expiry
    while you're on the screen, doesn't flash before **Rematch** while it
    loads, and the rare race where both players ask at once gives the
    second a rematch instead of "invite closed"
  - A minor release with its notes
- [x] **18ub. Browser tests in fewer CI minutes** (the owner's review of
  the browser-test strategy, 7 October 2026; CI only, nothing players see,
  no review gate). A run took about 28 minutes, twice a PR: 9 to 13 to
  install the browsers' system libraries from a slow Ubuntu mirror (1 on
  1 to 3 October), and 17 of tests, two thirds of it WebKit and four
  fifths the screens at every size. The owner chose options 1 and 2
  - Cache the system libraries' .deb files (about 126 MB, kept a month)
    beside the browsers, saved by `main` and read by PRs, so a run
    installs in about a minute
  - A PR marked ready runs the browser tests in Chromium only (all of
    them, the screens at every size included); `main`, and a run started
    by hand (Run workflow), add WebKit. A WebKit failure on `main` is
    fixed in a follow-up PR
  - CLAUDE.md and the test plan say so
- [x] **18w. Game screen fixes** (issues #172, #171, #154, #164, #175
  and #143; app only, no review gate)
  - #172: in light mode an unmarked letter is black on the guess list but
    white on the keyboard. The keyboard's unmarked keys match the bubbles
    (white on black, README "User Interface") in both themes
  - #171: How to play and the tutorial show the three marks as real
    bubbles (unmarked, **in** green, **out** grey) beside their words,
    instead of a sentence a new player read the wrong way round
  - #154: once you've found their word and they have their final guess,
    the keyboard and the five input circles are hidden; a line says
    "Waiting for their final guess"
  - #164: tapping ⓘ on the last guess scrolls the guess list so the
    definition shows
  - #175: on a wide screen, where both boards sit side by side, the two
    guess lists line up row for row (the extra line above one board is
    matched or moved)
  - #143: practice after a loss keeps the official count (the game's
    guesses), and when practice finds the word the closing message says
    both, e.g. "Found it after 4 practice guesses. The game counted 12
    guesses."
  - A patch release with its notes
- [x] **18s. Reported words** (issues #118, #126, #130, #173, #144, #145,
  #142 and #158; word list only, no review gate)
  - Real but uncommon words stay valid guesses (the guess list is meant to
    be broad); secret words must be common
  - Take emirs and uteri off the secret list (`secret-exclude.txt`); they
    stay valid guesses; the two Daily Rush themes that used them each take
    a new word
  - Ban "babby" (internet slang, #145 and #142) and "bints" (a slang
    insult) in `wordlist/rules/ban.txt`
  - Hand-written definitions (`wordlist/rules/definitions.txt`) for knurl,
    flams ("a drumbeat of a quiet grace note followed at once by a louder
    stroke") and any other reported guess word without one. Bunts (the
    baseball hit) and swale ("a low, marshy area") already have
    definitions and stay; swale's ⓘ most likely opened out of sight below
    a full guess list (#164, item 18w). Doled had none either and gets one
  - A patch release with its notes
  - (#134, Check for mistakes, moved to 18v on 7 October 2026)
- [x] **18v. Fair play: difficulty, checks and the computer** (issues
  #151, #149, #150, #134 and #165; app and the shared rules in
  `src/game/`, no worker code, no review gate; changes README "Difficulty
  Levels", "User Interface" and "Two player vs. computer")
  - #151: before your first guess you can pick any level; after it you can
    only step down to an easier one (e.g. Hard → Medium), never back up, so
    the level you and your opponent see is always the one the game counts
    at (scoring and badges already count the easiest used). In every mode;
    the engines refuse a harder level after the first guess, and old
    records still replay. Rated games stay fixed as now
  - #149 and #150: the difficulty bubble in the header is coloured like
    that level's badges, and tapping it opens the difficulty choices
    (harder levels shown greyed out once you've guessed). The ☰ menu keeps
    its difficulty row, so the tutorial's menu step stays right
  - #134: ☰ Highlights → **Check for mistakes** works once a game (once a
    word in a Rush), in every mode and at every level it's offered at,
    rated games included. The menu says "1 check left" until it's used,
    then greys it out. Counted by the app with the game in progress (it
    uses only what the player can see, so the server doesn't need to
    enforce it)
  - #165: every computer strength remembers any guess that scored 5 (an
    anagram of your word) and from then on guesses only anagrams of it.
    Then retune each strength's memory so they still average about 28 /
    18 / 12 / 7 guesses (`computer.test.ts`)
  - A feature players see: release 1.6.0 with its notes
- [x] **18r. Challenge settings and screen fixes** (issues #137, #127,
  #124, #135 and #128; app only, no review gate)
  - #137 and #127: challenging a friend from the friends list shows the
    difficulty and clock pickers (live 15 / 10 / 5 minutes or
    correspondence 1 or 3 days) on the challenge screen, starting from your
    defaults. They set this game only and don't change your defaults.
    Ticking **Rated game** while on Easy moves the difficulty to Medium,
    with a note, instead of refusing
  - #124: the opponent's rating in the header (e.g. "Ann (1512?)") is no
    longer cut off on a phone; it keeps the word "rating" (a number that
    goes up and down; "ranking" would read as a place like 3rd)
  - #135: a long finished game against a friend scrolls to its last line
    without the history being clipped
  - #128: the "Word Mastermind" home link in the header gets the app's icon
    beside it
  - A feature players see: release 1.5.0 with its notes
- [x] **18q. Getting the new version, and notification taps** (issues #136,
  #132, #169, #129 and #163; app only, no review gate; high: every fix
  waits on players getting it)
  - #136: each build writes its version to a small file the app checks when
    it comes back to the front (and on opening). If a newer version is out:
    on the title screen the app quietly reloads into it; mid-game a bar
    says **A new version is ready – Update** (the game is saved either
    way). Also find why the title screen's version line sometimes doesn't
    show on a home-screen app, and fix it
  - #132 and #169: tapping a turn alert on an iPhone home-screen app opens
    the app but not the game, including when the app is already open on
    another game or the profile. Reproduce it on a real iPhone (the service
    worker already sends the game's link, and the open app is asked to show
    it; iOS may not answer or not support the fallback) and make the tap
    open that game, lobby or friends list
  - #129: the opponent's Medium marks didn't show because their guesses
    carried none (most likely their app was older than 1.3.0, which #136
    fixes; or they turned off **Share my Medium marks**). The opponent's
    tab says so instead of showing a plain board: "Ann isn't sharing marks"
  - #163: a guest's single player screen flashed for several seconds after
    a guess, then showed an old finished game. Look for a reload loop
    (an update or service worker reloading the page over and over) or a
    sync replacing the game in progress, fix what's found, and add a
    browser test for it; if it can't be reproduced, the PR says what was
    ruled out
  - A fix players see: a patch release (e.g. 1.4.2) with its notes
- [x] **18u. CI within GitHub's free plan** (issues #168 and #148; CI and
  browser tests only, nothing players see, no review gate; high: CI is out
  of minutes and storage, which stops every other PR)
  - #168: the repo is private, so the free plan gives 2,000 minutes a
    month and 500 MB of storage, and the screenshot gallery (about 140 MB
    a run, kept 14 days) filled it. Keep the gallery, the Playwright report
    and the Lighthouse report only when a run fails, for 3 days
  - Run the browser tests in Playwright's ready-made container image, so
    the ~10-minute browser install is skipped; cache what's left to
    install. The browser tests and Lighthouse still run once a PR is marked
    ready and on `main`, never on drafts or docs-only changes. Built: the
    image ran WebKit about 3 times slower (7 more minutes a run), so the
    browsers are cached between runs instead
  - #148: fix the WebKit tests that fail at random (a different one each
    run), so runs aren't repeated: the keyboard tests wait for the title
    screen and poll the focus ring (`expect.poll`) instead of one read; the
    friend-game and screen tests wait on the real signal, found from each
    failure's trace, rather than longer timeouts. Never skip or quarantine
    a test
  - The PR says how many minutes a run takes before and after, and how
    many runs a month fit
- [x] **18b. Play on after a loss** (issue #61; app only, no review gate;
  README "Play on after a loss")
  - After losing a two player game (vs. the computer or a friend, rated
    or not), **Keep guessing** sits beside showing their word: you carry
    on on the same board with your guesses so far until you find it or
    give up
  - The extra guesses are practice, kept on this device only: they never
    change the game's record, result, history, rating or badges
- [x] **18i. The opponent's board by their difficulty** (issue #95; worker,
  review gate; changes README "Two player")
  - The opponent's tab shows the difficulty they play at, and marks to
    match: on Easy, the full marks the app deduces from their scores; on
    Medium, the marks they have made themselves (sent with each of their
    guesses, not live); on Hard and Extreme, no marks at all (today every
    difficulty shows their guesses' letters that are in your word, which
    tells you little)
  - Letters of your secret word the opponent has worked out (Easy) or
    marked in (Medium) turn green in your word at the top
  - Against the computer, its tab shows Easy's marks
  - A profile setting, **Share my Medium marks**, on by default, and a
    line in How to play and the friend game screen saying your opponent
    sees your Medium marks
- [x] **18l. Game-over card, unlock badge and reporter's name** (issues
  #101, #110 and #112; app only, no review gate: the worker uses the shared
  report format unchanged)
  - #101: the card with their word and its definition, shown when a two
    player game ends (vs. the computer or a friend, and in reviews), gets
    a × that folds it to one line (their word; tap to open it again). Their
    word has a red ring round its letters, so it reads as not your guess.
    A review's "past game" banner shrinks to a small **Past game** tag in
    the header row, leaving more room for the history
  - #110: the unlock badges (title-screen steps) put the padlock beside or
    above the text, never over it, in the badge toast, the profile and the
    title screen, following #94's fix in 18f
  - #112: a report's **Where** list in the GitHub issue gains "From:" with
    the reporter's display name and whether they're signed in or a guest
    (e.g. "From: Paul (signed in)"); the report form says the name is sent.
    Never their guest ID, email or friend code (README "Reporting an
    issue")
- [x] **18h. Rematch** (issues #96 and #78's rematch; worker, review gate)
  - After a game against a friend or a link opponent, **Rematch** replaces
    **New invite** as the main button: a challenge to that player only
    (signed in or a guest), with the same clock and difficulty. They
    accept or decline, both pick new words, and who goes first is random.
    **New invite** (a link anyone can use) moves to ☰
  - The challenged player sees it with their games waiting (and by turn
    alert); a declined or expired rematch says so to the sender
- [x] **18g. Version number and release notes** (issue #91; app only)
  - The version (starting 1.0.0) at the bottom of the title screen. A PR
    that changes what players see bumps it (1.1.0 for a feature, 1.0.1
    for a fix) and adds its notes; other PRs leave it alone
  - The first time a device opens the title screen on a new version, a
    popup shows only that version's changes (it may show pictures, such as
    the How to play button) and, once closed, doesn't show again
  - Tapping the version opens **What's new**: every version's notes as
    one-line bullets, newest first, with **← Back**
  - The PR template gains a **Release note** section, so the owner reviews
    each version's words in the PR
- [x] **18k. Share your result** (agreed with the owner on 2 October 2026;
  app only)
  - After Daily Rush, a **Share** button (the system share sheet, or Copy
    where there isn't one, as the invite link does) with a short,
    spoiler-free result: the day's number, difficulty, total guesses, your
    place (`placeText`) once known, a row of emoji for guesses per word,
    and `wordmastermind.app`. Never a word, a guess or the theme's answers
  - The same after a two player win (strength, difficulty and guesses) and
    a Solo Rush (its score and strength level)
  - The exact share texts and emoji are an owner decision, settled in the
    PR's **Decisions needed before review**
- [x] **18j. SEO basics** (agreed with the owner on 2 October 2026; app
  and static pages only, no review gate; before 18f's redirect on 1
  November 2026, so search engines learn the new address)
  - Link previews: Open Graph and Twitter card tags in `index.html` (title,
    description, `https://wordmastermind.app/`) and a 1200×630 preview
    image in `public/`, so a shared link shows a picture in Messages,
    WhatsApp and Discord
  - `public/robots.txt`, `public/sitemap.xml` and a canonical link to
    `wordmastermind.app`; preview builds and `word-mastermind.pages.dev`
    send `X-Robots-Tag: noindex`, so only the real address is listed
  - The old address's redirect becomes a permanent (301) one on the
    server (a Pages Function or a Cloudflare Bulk Redirect, keeping the
    rest of the link as 18f does), so its search ranking moves to the new
    address; 18f's popup and date stay as they are
  - Structured data (`WebApplication` / `VideoGame` JSON-LD) in
    `index.html`
  - Static pages search engines can read, built like `privacy.html` and
    linked from the title screen's footer: **How to play** (the README's
    rules and the `beach` / `bunny` example), **Strategy** (deducing
    letters from the scores) and **Jotto and Wordle** (how Word Mastermind
    relates to the classic Jotto and differs from Wordle), each in the
    sitemap and the browser tests' screens
  - The owner registers the site in Google Search Console and Bing
    Webmaster Tools (DNS verification, no script) and submits the sitemap;
    the PR lists the steps. Visits are counted with Cloudflare's own
    analytics, which the app doesn't load a script for
- [x] **12b. Sign-in by email in production** (built in item 6; worker
  and sign-in, review gate; high priority, moved up from **Later** on 2
  October 2026; after 18f, since it uses 18f's domain)
  - The game's domain, `wordmastermind.app`, verified in Resend (the domain
    is about $10 a year)
  - `EMAIL_FROM` in `wrangler.toml` and the `RESEND_API_KEY` worker secret
    (see `worker/README.md`)
  - Before it's on: an emailed link asks "Sign in as ann@example.com?"
    before signing in, so a link someone made for their own account and
    sent you can't sign your device in to it unnoticed (a Google sign-in is
    already tied to the device that started it; security review, item 15).
    The server's `POST /api/auth/link` says whose a link is without using
    it; **Not me** leaves the device as it was
- [x] **18f. The move to wordmastermind.app, and small fixes** (issues #92,
  #93, #94 and #90; app and word list only, no review gate)
  - #92 (high): on `word-mastermind.pages.dev` itself (never a preview), a
    popup on the title screen says the game has moved, links to
    `wordmastermind.app` and lists the steps: sign in here first so your
    games come with you (or, as a guest, export a backup here and import it
    there), open the new address, add it to your home screen, sign in and
    turn on turn alerts. It shows on each visit until **Done**. After a
    date the owner sets in the PR, the old address sends you straight to
    the new one
  - #93 (low): DARNS out of the secret list, plus a sweep of the secret
    list's other plurals and "-s" verbs for awkward ones, the candidates
    listed in the PR for the owner to approve (`secret-exclude.txt`; every
    one stays a valid guess)
  - #94 (low): locked title-screen tiles grey their lock and move it off
    the text, so the text reads first; new, unseen achievements stand out
    (green, bold name and a **New** tag until seen)
  - #90 (low): a quick test of a dark home-screen icon on an iPhone (a
    dark icon in the manifest and a transparent one); if iOS ignores both,
    the issue is closed as not possible for a web app yet. Tested on the
    preview with a test page offering a dark icon: on a Dark home screen, the
    App Store apps' icons turned dark and the web app's stayed light, so the
    issue was closed and the test pages removed before merging
- [x] **16b. Shared Rush screen parts** (no visible change; from item 16's
  review)
  - Solo Rush, Daily Rush and the lobby screens repeat the same game board
    (slots, history, keyboard, ☰ Highlights) and results list (a word per
    row, opening its guesses): share them as components
  - Split the largest modules along the way (`LobbyScreen.tsx`,
    `FriendScreen.tsx` and `components.tsx`, 670 to 920 lines each)
  - Preact 11 (a major version, out at the review) considered then, with
    the tutorial and every screen checked by eye: taken, every screen and
    tutorial step the same as on Preact 10, pixel for pixel
- [x] **17b. Tap targets of 44 px** (design; from item 17's test plan)
  - Bring the buttons the browser tests' gallery lists between 24 and
    44 px up to 44 (the difficulty switch, the history's letter bubbles,
    Back and Close, the smaller secondary buttons), with the owner's eye on
    the look, then raise the test's minimum to 44

- [x] **18. 1.0 launch**
  - Combine and close as many open GitHub issues as we can, those after
    launch moved to Phase D below:
    - Keyboard: Enter lights up once a word is typed (#74), a setting puts
      Enter on the right (#60), and a Shuffle key on Easy and Medium
      (rated games too) reorders the typed letters (#76)
    - Getting around: the "Word Mastermind" name top left goes home from
      any screen (#82), and a turn notification opens its game even when
      the app is already open (#87)
    - Guess lists number each guess before its ⓘ (#85), and a single
      player or vs. computer game you haven't guessed in yet (even if the
      computer has) can be cancelled without saving it (#67)
    - New players: the tutorial's new opening words (#83), the profile dot
      explained where it leads (#86), and sign-in and turn alerts offered
      up front (#81)
    - Friends: a private invite link (you can reset it) adds the friend in
      one tap; typing the public code still sends a request (#84)
    - The game's domain, `wordmastermind.app` (Cloudflare Registrar, the
      one item 12b uses): the app on it and the server on
      `api.wordmastermind.app`, so Google sign-in names the game instead of
      the developer's address (#77)
    - The home screen's tiles losing their left edge on iPhone (#80): the
      title screen scrolls, and its scroll area ends exactly at the tiles'
      borders, so Safari clips the left one; give it a few pixels of room
    - SLOPE stays out of the secret list (an ethnic slur too) and stays a
      valid guess; the issue is closed with that reason (#72)
  - Run item 17's manual checklist (`docs/manual-checklist.md`) on the
    staging preview, the load test against staging included, and fix or
    plan what it finds: done on iPhone, iPad and computers, with 17
    findings fixed (`docs/manual-checklist-findings.md`); Android and turn
    notifications (once staging has its own keys) still to run
  - The Daily Rush calendar starts on launch day (`holidays.json` and
    `npm run calendar`), and the launch switches are set as item 13b left
    them
- [x] **17. 1.0 build test plan** (beyond unit tests)
  - A written test plan for the 1.0 build, discussed and agreed first
    ([`docs/test-plan.md`](test-plan.md)), covering:
    - Boundary tests: word and name lengths, clock and timer edges (a move
      at the deadline, a day flipping at midnight UTC), the largest lobby,
      the longest game, empty and full histories
    - Edge cases: going offline and back, two tabs or devices at once,
      signing in or out mid-game, a returning page after a long sleep,
      old saved records and backups still replaying
    - Performance: bundle size and first load on a slow phone, a long
      history (thousands of games) in the profile and stats, the worker
      and Durable Objects under many players
    - Responsive layouts: every screen at a set of phone, tablet and
      desktop sizes, portrait and landscape, with large text and the
      on-screen keyboard open
    - Accessibility: keyboard use, screen reader labels, contrast
  - Decide what tools, code or skills the automated part needs (for
    example Playwright end-to-end tests against `npm run dev` and
    `wrangler dev`, screenshot comparisons per screen size, Lighthouse, a
    load test for the worker) and add them, running in CI where they can
  - A manual checklist for what can't be automated (real devices, push
    notifications, sign-in with Google, no double-tap zoom on the board on
    iOS Safari, issue #39)
- [x] **16. Whole-codebase review** (no visible change)
  - Built in chunks, so look across them: inconsistent names, patterns and
    error handling, duplicated code to share, dead code and deprecated APIs
    or dependencies, and modules that grew too large
  - Code comments: accurate, explaining why rather than what, none left
    stale
  - Documentation: README, `CLAUDE.md`, `worker/README.md` and
    `wordlist/README.md` checked against the code, trimmed and made
    consistent (planned wording updated to built where it's done)
  - An account with more than about 100 device IDs (a sign-in on each new
    browser, over years) would pass D1's 100-parameter limit in the
    queries that list its games (`listGames`, `/api/played`, Daily Rush
    places): look them up by account instead (security review, item 15)
  - Keep a running total of each account's synced history size, instead
    of adding up all its games on every upload (which also lets two
    uploads at once pass `MAX_ACCOUNT_CHARS` by a batch; item 15's review)
- [x] **15. Security review** (low risk, but checked)
  - Threat model: what an attacker could want (a leaderboard or rating they
    didn't earn, another player's words, account or guest takeover, the
    server's secrets, spam through reports, push or email) and how they
    would try, from the browser, the API and the WebSockets
  - Check every worker route and Durable Object for authorization (the
    right player, seat and account), input validation and size limits,
    rate limits, and replayed or forged moves; words and scores never
    trusted from the client
  - Tokens and credentials (session and sign-in tokens, guest IDs, friend
    game IDs, join codes, VAPID and GitHub keys): stored hashed, never
    logged, never in URLs or issue reports longer than needed; OAuth state
    and PKCE, CORS, cookies and redirects
  - The app: XSS through names, reports and definitions, a Content Security
    Policy and security headers on Pages, and `npm audit` for known
    vulnerabilities in dependencies
  - Git history scanned for committed secrets, and the Google OAuth
    client secret replaced on 28 September confirmed revoked
  - Fix what's found, with a test for each, and write up what was checked
    (`docs/security-review.md`)
- [x] **14. Streamline review** (design)
  - Walk every screen, the ☰ menu and the profile at phone and desktop
    widths through a design-principles lens (hierarchy, consistency, fewer
    taps and words, one way to do each thing, clear empty and error states)
    and list what could be streamlined, merged or cleaned up without losing
    a feature
  - Agree the list, then make the changes; the tutorial's steps and How to
    play follow
- [x] **13d. Achievement rules review** (before the 1.0 reviews)
  - Audit every badge's trigger in every mode, including the modes built
    after the badges (friend games, Daily Rush, lobbies): issue #65, the
    few-guesses badges not being earned in some modes, and any like it
  - Agree with the owner what each badge should take, including how Easy
    and Suggest count (for example, a game where Suggest was used not
    earning the few-guesses badges or Beat the Mastermind computer)
  - Tweak the rules in `src/game/achievements.ts`, with tests for each
    mode, and update README "Achievements"; badges are recomputed from
    saved games, so say in the PR which earned badges could change
- [x] **13c. Easy mode** (see [Easy](../README.md#easy))
  - `src/game/deduce.ts`: complete letter logic from the guesses and scores
    alone (a letter is in when every set of 5 different letters that fits
    every score contains it, out when none does; never the word list),
    sharing its search with `marksFitScores`, with tests
  - Easy as a difficulty: first in `DIFFICULTIES`, factor ×1.2, so it's the
    easiest for "scored at the easiest used"; Medium's screen with the app's
    marks after each guess, no tapping and no ☰ Highlights; its own guess
    order setting, Easy badges, and the title screen, profile, ☰ and
    tutorial offering it (no more "Coming later")
  - Easy in every mode but rated play: single player, vs. computer, Solo
    Rush, Daily Rush (its own board), Rush with Friends and unrated friend
    games; the worker accepts `easy` and a rated game refuses it (the queue
    and Competitive Rush leave it out for when they're switched back on)
  - Suggest behind a launch switch: fills the input with a word that fits,
    each a recorded move; both methods (fits every score and letters only)
    behind a flag for the owner's A/B test on the staging preview
  - After the A/B test: the losing method removed, the limit and the
    switch set as decided, and README updated, before the PR merges

- [x] **13b. 1.0 cleanup and launch scope** (from the retrospective of 29
  September; numbers no longer shift, so a new item takes a letter)
  - CI: a GitHub Actions workflow running `npm test`, `npm run typecheck`,
    `npm run build` and `npm run test:wordlist` on every PR; the failing
    Workers preview build fixed, or non-production builds turned off, so a
    red check always means something
  - Loose ends: #40 (the share text, as written there) done; #39
    (double-tap zoom on the board, back since PR #5) fixed and added to
    item 17's manual checklist. (PR #35's ideas and issues #28 and #29 went
    into item 13.)
  - README against the code: Open Questions answered by what shipped
    recorded as decided (rated challenges from the friends list; one rating
    pool per live clock) and removed; `compositeScore` gone from
    Development; Easy described as deferred everywhere; stale item numbers
    fixed
  - Launch switches: one feature-flag list read by the app and the worker.
    Off at 1.0: **Random opponent**, the **rating boards** (the Daily Rush
    board stays) and **Competitive Rush**. A mode that's off is left off
    the title screen and Leaderboards page, and the worker refuses its
    routes. Rated challenges between friends stay on
  - The matchmaking queue offers the live clocks only; correspondence
    stays a friend game until the queue works without an open page
  - Staging: preview deploys use the staging worker and D1, so testing
    never touches production data
- [x] **13. Profile overhaul, unlocking modes and shuffled Rush words** (see
  [Profile](../README.md#profile), [Unlocking modes](../README.md#unlocking-modes) and [Rush
  modes](../README.md#rush-modes))
  - The profile as a hub of section rows, each opening a subpage with
    **← Back to profile**, and every link into the profile opening the
    right subpage (see [Profile](../README.md#profile) "Layout"); the tutorial's steps
    follow
  - Games against a friend, Daily Rush and Rush with Friends join the
    profile's history (new history modes, synced like the rest), with their
    rows, filters and review screens
  - Their stats cards (see [Analytics](../README.md#analytics)) and achievements (see
    [Achievements](../README.md#achievements)): first win against a friend, a Rush with
    Friends win, Daily Rush at each difficulty and the Daily Rush streak
    (issue #29)
  - Achievement Hunter: 25%, 50%, 75% and 100% of all other badges (issue
    #29)
  - `src/game/unlocks.ts`: which modes are open, from the saved records
    (friend wins count, now that they're in the history), with tests
  - The title screen greys out and locks what isn't open, with how to unlock
    it; the tutorial, How to play and Leaderboards stay open
  - The three unlock badges, with a toast naming what was unlocked
  - Each player gets the shared Rush words in their own random order, picked
    by the server and kept in the run's record (Daily Rush, Rush with
    Friends and Competitive Rush)
  - The tutorial refreshed for everything added since it was written: Rush
    with Friends, playing a friend, the locked modes and how to unlock them
    (issue #28)
- [x] **11. Competitive Rush** (replaces tournaments)
  - Rush with Friends' lobby, with each player setting a word and solving
    the other 4; computers fill every empty seat with a random word
  - Rated with item 10's Glicko-2
  - The Competitive Rush rating board on the Leaderboards page
- [x] **9b. Leaderboards screen** (see [Leaderboards](../README.md#leaderboards))
  - **Leaderboards** on the title screen at all times, opening the
    Leaderboards page (← Back to the title screen) with a tile per board;
    Daily Rush and the four rating boards (item 10), Competitive Rush's
    tagged coming later
  - The Daily Rush board opens from there, and from **Leaderboard** on the
    Daily Rush screen before you've played; every board gets **← Back** to
    where it was opened from (replacing the Daily Rush board's Close)
  - The rating boards, one per [rating pool](../README.md#rating) (Live 15, 10 and 5
    minutes, and Correspondence) from item 10's D1 `ratings`: top 100, your
    place, provisional players hidden, ← Back
  - Everyone / Friends on every board, signed in
- [x] **10. Live PvP and rating**
  - Chess clocks (15, 10 or 5 minutes) over WebSockets
  - Glicko-2 as a pure function in `src/game/rating.ts`, applied to
    server-recorded results, with one rating per live clock and one for
    correspondence; a challenge between friends can be rated
  - Matchmaking queue, one per time control and difficulty, matching by
    rating
- [x] **9a. Synced profile and friends** (see [Synced profile](../README.md#synced-profile)
  and [Friends](../README.md#friends))
  - Local history moves to the server on sign-in
  - Friends list, and challenging a friend from it, or adding them to a
    Rush with Friends lobby
- [x] **8. Rush with Friends**
  - One Durable Object per lobby: join code, up to 5 players, one
    difficulty, and a duration defaulting by difficulty; the same 4
    server-picked words for everyone on one clock that never pauses
  - Computer players in empty seats, at the host's chosen strength, with
    the pace model in [Rush modes](../README.md#rush-modes)
  - Standings with the group penalty, provisional until everyone finishes
    or time is up, and Web Push when a player finishes and at the end
- [x] **7. Daily Rush** (reuses PR 2's run engine)
  - Rush becomes a choice of kind on the title screen; today's Rush is
    renamed **Solo Rush**
  - The theme calendar (each theme in `wordlist/themes/` linked to a date)
    and one Durable Object per day that serves the words and referees every
    guess; the themes never ship in the app
  - The Daily Rush screen: today's theme, difficulty chosen once, no pause,
    the countdown to the next set, once a day
  - Leaderboard per day and difficulty (total guesses, time breaks ties),
    with your position and percentile, past days, and the top 10 and top
    10% badges
- [x] **6. Accounts**
  - Email magic link and Google login
  - Upgrading a guest to an account
- [x] **5. Correspondence PvP with a friend** (no login needed)
  - One Durable Object per game as referee, and invite links
  - 1- and 3-day turn timers with automatic concede
  - Turn notifications (Web Push)
- [x] **4. Backend foundation** (nothing visible yet)
  - `worker/` folder beside `src/` (importing `src/game/`), Cloudflare config
    (wrangler) and D1 tables
  - Guest identity (an ID created on the device), and checking words on the
    server with the bundled word lists
  - An app-side game source with local and remote versions; today's modes use
    the local one
  - An admin script, outside the game, that wipes game history and
    leaderboards from D1 (it asks you to type the environment's name first).
    Each later PR that adds tables adds them to it

- [x] **3b. Stats and achievements**
  - `src/game/stats.ts`, timed at 1,000 and 10,000 games, and the analytics
    section
  - `src/game/achievements.ts`, the badge SVGs, the toast and the profile-icon
    dot
  - Feedback from 3a: text fields are 16px, since iOS zoomed the page in on a
    smaller one and stayed zoomed, making keyboard typos likelier; the name
    field hides its guest-name placeholder while you type
  - Feedback on 3b: time played against an opponent counts only your turns;
    top guesses stop at 10; history rows keep both players on one line and
    show one guess count; rows name only the opponent, the difficulty chip
    takes its badge's metal, and the right column is centred
- [x] **3a. Profile and game history** (see [Profile](../README.md#profile))
  - Game records gain difficulty and computer strength; finished games are
    saved to IndexedDB with an ID, mode, version and marks
  - Profile screen: the icon left of ☰, name, country, initials bubble,
    member since, settings moved from ☰, JSON backup and reset
  - Game history: rows, filters, word search, and the review screen with
    **← Back to history**
  - CSV export
- [x] **2. Rush**
  - `src/game/run.ts`: the multi-word run engine (words, timer, per-word
    results)
  - `src/game/scoring.ts`: the guess and composite formulas and the per-word
    penalty, with the [scoring](../README.md#scoring) example as tests
  - Rush screen and a title-screen entry
- [x] **1. Game-state refactor** (no visible change). The server will reuse
  `src/game/` unchanged.
  - Single player: game state can be saved and rebuilt by replaying its moves
  - The same for two player vs. computer
  - Time passed in as an argument, never read inside game logic, and a
    per-player view that hides the opponent's secret
