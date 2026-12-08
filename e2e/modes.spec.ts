import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { dailyDay } from '../src/game/dailyDays';
import { TEST_DAILY_WORD, testThemeFor } from '../worker/src/testThemes';
import { TEST_FIRST_GUESS_SECONDS } from './firstGuess';
import { layoutProblems, SIZES } from './layout';
import { getStorage, guess, historyCount, listening, modeButton, newPlayer, savedGame, startSolo, trackSockets, unlockAll } from './helpers';

/*
 * Every mode played to the end in the real app (docs/test-plan.md): the
 * server modes against the local game server, the friend game and the
 * largest lobby with a browser per player.
 */

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' });

/** axe on a screen only reachable with other players (screens.spec.ts has the rest). */
async function expectAccessible(page: Page) {
  // Contrast is judged on what's drawn, so let anything fading in (a badge toast) finish first: a slow WebKit
  // run can catch it part-way. Endless animations (spinners) aren't waited on.
  await page.evaluate(() => Promise.all(document.getAnimations()
    .filter((a) => a.effect?.getComputedTiming().endTime !== Infinity)
    .map((a) => a.finished.catch(() => {}))));
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(' ')} ${n.failureSummary ?? ''}`).join('; ')}`)).toEqual([]);
}

/**
 * Waits for the app to take in the server's answer to a guess: the input is
 * empty again, as a player sees it. The response alone comes a moment before
 * the app clears the input, and letters typed in that moment are dropped
 * (Dev Plan item 19zy).
 */
const answered = (page: Page) => expect(page.getByRole('img', { name: 'Current guess: empty' })).toBeVisible();

test('Practice: refuses bad words, then a win is saved to the history', async ({ page }) => {
  await unlockAll(page);
  const secret = await startSolo(page);
  const before = await historyCount(page);

  // Too short, not a word, then a repeat: none of them is played.
  await guess(page, 'abc');
  await expect(page.getByText('No guesses yet', { exact: false })).toBeVisible();
  for (let i = 0; i < 5; i++) await page.keyboard.press('Backspace');
  await guess(page, 'qqqqq');
  await expect(page.getByText("QQQQQ isn't in the word list.")).toBeVisible();
  for (let i = 0; i < 5; i++) await page.keyboard.press('Backspace');
  const miss = secret === 'crane' ? 'storm' : 'crane';
  await guess(page, miss);
  // The guess is saved. (Its score line clears itself after 2.6 seconds, which a slow WebKit run can miss.)
  const guessed = async () => ((await savedGame(page, 'solo')).moves as { kind: string; word?: string }[])
    .filter((m) => m.kind === 'guess').map((m) => m.word);
  await expect.poll(guessed).toEqual([miss]);
  await guess(page, miss);
  await expect(page.getByText(/already guessed/i)).toBeVisible();
  for (let i = 0; i < 5; i++) await page.keyboard.press('Backspace');

  await guess(page, secret);
  await expect(page.getByRole('heading', { name: 'You found it in 2 guesses.' })).toBeVisible();
  await expect.poll(() => historyCount(page)).toBe(before + 1);
});

test('Medium: a right-click cycles a mark backwards, with no browser menu (item 19zx)', async ({ page }) => {
  await unlockAll(page);
  const secret = await startSolo(page);
  const miss = secret === 'crane' ? 'storm' : 'crane';
  await guess(page, miss);
  const letter = miss[0].toUpperCase();
  const bubble = page.locator('.history').getByRole('button', { name: new RegExp(`^Letter ${letter},`) });
  await expect(bubble).toHaveAttribute('aria-label', /unmarked/);
  const menuOpened = () => page.evaluate(() => (window as unknown as { menus: boolean[] }).menus);
  await page.evaluate(() => {
    const w = window as unknown as { menus: boolean[] };
    w.menus = [];
    document.addEventListener('contextmenu', (e) => w.menus.push(!e.defaultPrevented));
  });
  await bubble.click({ button: 'right' });
  await expect(bubble).toHaveAttribute('aria-label', /marked out/);
  await bubble.click({ button: 'right' });
  await expect(bubble).toHaveAttribute('aria-label', /marked in/);
  await bubble.click({ button: 'right' });
  await expect(bubble).toHaveAttribute('aria-label', /unmarked/);
  // A right-click that misses a letter, in the guess list's box, does nothing either (tester's feedback).
  await page.locator('.history-wrap').click({ button: 'right', position: { x: 10, y: 100 } });
  await expect(bubble).toHaveAttribute('aria-label', /unmarked/);
  expect(await menuOpened()).toEqual([false, false, false, false]);
  // A left click still goes forwards.
  await bubble.click();
  await expect(bubble).toHaveAttribute('aria-label', /marked in/);
});

test('two player vs. the computer: finding its word ends the game', async ({ page }) => {
  await unlockAll(page);
  await modeButton(page, 'Two player').click();
  await modeButton(page, 'Computer').click();
  await button(page, /^Casual/).click();
  await button(page, /^Medium/).click();
  await button(page, 'Start game').click();
  await guess(page, 'storm');
  // The game is saved once a move lands: the computer may be first, and still thinking.
  await expect.poll(() => getStorage(page, 'two-player'), { timeout: 20_000 }).not.toBeNull();
  const saved = await getStorage(page, 'two-player');
  const target = (saved!.record as { computerSecret: string }).computerSecret;
  // Wait for your turn (the computer may have the first guess), then find its word.
  await expect(page.getByText('Your turn')).toBeVisible({ timeout: 20_000 });
  await guess(page, target);
  await expect(page.locator('.panel.result')).toBeVisible({ timeout: 20_000 });
});

test('Solo Crush: four words in a row, then the result', async ({ page }) => {
  await unlockAll(page);
  await modeButton(page, 'Word Sets').click();
  await modeButton(page, 'Solo').click();
  await button(page, /^Medium/).click();
  await button(page, 'Start game').click();
  await expect(page.getByText(/No guesses yet/)).toBeVisible();
  const words = (await savedGame(page, 'rush')).words as string[];
  // Found so far shows only the words found, in place of the board, until Back (Dev Plan item 18zr).
  await expect(button(page, 'Found so far')).toHaveCount(0);
  await guess(page, words[0]);
  // The board moves on at once, under a banner saying so for about 3 seconds (Dev Plan item 19zx).
  const banner = page.locator('.found-banner');
  await expect(banner).toContainText('Found it!');
  await expect(banner.locator('.found-word')).toHaveText(words[0].toUpperCase());
  await expect(banner.locator('.found-next')).toHaveText('Word 2 of 4 next');
  await expect(page.getByText(/Word 2: no guesses yet/)).toBeVisible();
  await expect(banner).toHaveCount(0, { timeout: 6000 });
  // A no-break space: the button's flex layout drops a plain one at the start of the span ("Foundso far").
  await expect(button(page, 'Found so far').locator('.found-rest')).toHaveJSProperty('textContent', '\u00a0so far');
  await button(page, 'Found so far').click();
  const found = page.locator('.panel', { has: page.getByRole('heading', { name: 'Found so far' }) });
  await expect(found.locator('.rush-words li')).toHaveCount(1);
  await expect(found.getByRole('button', { name: `Definition of ${words[0]}` })).toBeVisible();
  await expect(page.getByText(/Word 2: no guesses yet/)).toBeHidden();
  await expectAccessible(page);
  await button(page, 'Back to your word').click();
  await expect(page.getByText(/Word 2: no guesses yet/)).toBeVisible();
  for (const word of words.slice(1)) await guess(page, word);
  await expect(page.locator('.rush-result')).toBeVisible();
  // Every word found: the result lists them all, so there's no Found so far.
  await expect(button(page, 'Found so far')).toHaveCount(0);
});

test("Daily Set: today's words, once a day", async ({ page }) => {
  // e2e/worker.ts loads the made-up test sets.
  const words: string[] = [...testThemeFor(dailyDay(Date.now())).words];

  await unlockAll(page);
  await modeButton(page, 'Daily Set').click();
  await button(page, /^Medium/).click();
  await button(page, 'Start Daily Set').click();
  await expect(page.getByText(/Type a 5-letter word/)).toBeVisible();
  // Pause covers the board until Resume.
  await button(page, 'Pause').click();
  await expect(page.getByRole('heading', { name: 'Paused' })).toBeVisible();
  await expect(page.getByText(/Type a 5-letter word/)).toBeHidden();
  await expectAccessible(page);
  await page.locator('section.panel').getByRole('button', { name: 'Resume' }).click();
  await expect(page.getByText(/Type a 5-letter word/)).toBeVisible();
  // Each player gets the words in their own order: try the ones not yet found in turn, each guess
  // after the server's answer to the last, so none is typed while one is on its way.
  const result = page.locator('.rush-result');
  const remaining = [...words];
  for (let tries = 0; remaining.length > 0 && tries < words.length * words.length; tries++) {
    const word = remaining[tries % remaining.length];
    const reply = page.waitForResponse((r) => new URL(r.url()).pathname === '/api/daily/guess');
    await guess(page, word);
    const { run } = await (await reply).json() as { run: { words: { guesses: { guess: string; isWin: boolean }[] }[] } };
    if (run.words.some((w) => w.guesses.some((g) => g.isWin && g.guess === word))) remaining.splice(remaining.indexOf(word), 1);
    if (remaining.length > 0) await answered(page);
  }
  await expect(result).toBeVisible();
  // Its badges (Daily Set on Medium, at least) show here, as other modes' do (issue 231).
  await expect(result.locator('.badge-toast')).toContainText(/badges? earned/);
  // Your place: other browsers' runs share the local server's board, so not always 1st.
  await expect(page.getByText(/\b\d+(st|nd|rd|th)\b/).first()).toBeVisible();
  // Still a guest: it offers a name for the board (item 18zy), and Skip hides it.
  const ask = result.locator('form.guest-name');
  await expect(ask).toContainText(/You're on the leaderboard as Guest-\d+/);
  await expectAccessible(page);
  await ask.getByRole('button', { name: 'Skip' }).click();
  await expect(ask).toHaveCount(0);

  // Once a day: the title screen's Daily card greys today's row, which opens your result, not a new run.
  await page.goto('/');
  const daily = page.getByRole('region', { name: 'Daily' });
  await expect(daily.getByText('Played')).toBeVisible();
  await daily.getByRole('button', { name: /\d+(st|nd|rd|th) of \d+ so far ›/ }).click();
  await expect(result).toBeVisible();
});

test('Daily Word: one word for everyone, once a day, on its own board', async ({ page }) => {
  await unlockAll(page);
  await modeButton(page, 'Daily Word').click();
  await button(page, /^Medium/).click();
  await button(page, 'Start Daily Word').click();
  await expect(page.getByText(/word: type a 5-letter word/)).toBeVisible();
  // One word, with the Daily Set's Pause (item 18zx): it covers the board until Resume.
  await button(page, 'Pause').click();
  await expect(page.getByRole('heading', { name: 'Paused' })).toBeVisible();
  await page.locator('section.panel').getByRole('button', { name: 'Resume' }).click();
  await expect(page.getByText(/word: type a 5-letter word/)).toBeVisible();
  // Each guess after the server's answer to the last, so none is typed while one is on its way.
  const reply = page.waitForResponse((r) => new URL(r.url()).pathname === '/api/daily/word/guess');
  await guess(page, 'storm');
  await reply;
  await answered(page);
  // e2e/worker.ts sets the test Daily Word.
  await guess(page, TEST_DAILY_WORD);
  const result = page.locator('.rush-result');
  await expect(result.getByRole('heading', { name: /^Found in 2 guesses/ })).toBeVisible();
  await expect(result.getByRole('button', { name: 'Your place: open the board' })).toHaveText(/\d+(st|nd|rd|th) ›/);
  await expectAccessible(page);
  // Still a guest: choosing a name here passes the usual rule, then saves it to the profile (item 18zy).
  const ask = result.locator('form.guest-name');
  await expect(ask).toContainText(/You're on the leaderboard as Guest-\d+/);
  await ask.getByLabel('Your name').fill('ab');
  await ask.getByRole('button', { name: 'Save name' }).click();
  await expect(ask.getByRole('alert')).toHaveText('Use at least 3 characters.');
  await ask.getByLabel('Your name').fill('Wordy Wren');
  await ask.getByRole('button', { name: 'Save name' }).click();
  await expect(result.getByRole('status').filter({ hasText: 'Saved.' })).toContainText('Wordy Wren');
  // The app writes the profile just after showing Saved, so wait for it rather than reading at once.
  await expect.poll(async () => (await getStorage(page, 'profile'))?.name).toBe('Wordy Wren');
  await result.getByRole('button', { name: 'Your place: open the board' }).click();
  await expect(page.getByRole('region', { name: 'Daily Word leaderboard' })).toBeVisible();
  // Today's board shows the new name at once, not the Guest one the game started with (item 18zw).
  await expect(page.getByRole('region', { name: 'Daily Word leaderboard' })).toContainText('Wordy Wren');
  await expect(page.getByRole('group', { name: 'Ranked by' })).toHaveCount(0);

  // Once a day, apart from the Daily Set, whose row still plays.
  await page.goto('/');
  const daily = page.getByRole('region', { name: 'Daily' });
  await expect(daily.getByRole('button', { name: /^Daily Word.*Played/ })).toBeVisible();
  await expect(daily.getByRole('button', { name: /^Daily Set/ })).toContainText('Play');
  await daily.getByRole('button', { name: /^Daily Word/ }).click();
  await expect(result).toBeVisible();
  // Named now, so it doesn't ask again.
  await expect(result.locator('form.guest-name')).toHaveCount(0);
});

test('two player vs. a friend: an invite link, live moves both ways, and the result on both screens', async ({ page, browser }) => {
  await trackSockets(page.context());
  await unlockAll(page);
  await modeButton(page, 'Two player').click();
  await modeButton(page, 'A friend').click();
  await modeButton(page, 'Send an invite link').click();
  await button(page, /1 day a guess/).click();
  await button(page, /^Medium/).click();
  await button(page, 'Next: your word').click();
  await guess(page, 'storm');
  const link = await page.locator('#invite-link').inputValue();
  await listening(page);

  const friend = await newPlayer(browser, page);
  await friend.goto(link);
  await expect(friend.getByText(/challenges you/)).toBeVisible();
  await guess(friend, 'beach');
  await expect(friend.getByText(/Your turn|Their turn/)).toBeVisible();
  await expect(page.getByText(/Your turn|Their turn/)).toBeVisible();
  await listening(friend);
  await expectAccessible(friend);

  // Whoever goes first finds the word; the other's final guess misses.
  const hostFirst = await page.getByText('Your turn').isVisible();
  const [first, second] = hostFirst ? [page, friend] : [friend, page];
  await guess(first, hostFirst ? 'beach' : 'storm');
  await expect(second.getByText(/final guess|last guess/i)).toBeVisible();
  await guess(second, 'crane');
  await expect(first.getByRole('heading', { name: 'You win!' })).toBeVisible();
  await expect(second.getByRole('heading', { name: /wins\.$/ })).toBeVisible();

  // The loser plays on for practice: their word stays hidden until found, and the result stands.
  await button(second, 'Keep guessing').click();
  await guess(second, 'plant');
  await guess(second, hostFirst ? 'storm' : 'beach');
  await expect(second.getByText(/^Found it after 2 practice guesses\. The game counted/)).toBeVisible();
  await expect(second.getByRole('heading', { name: /wins\.$/ })).toBeVisible();

  // Rematch: the loser asks with a new word, the winner sees it on their result at once and accepts.
  await button(second, 'Rematch').click();
  await guess(second, 'crane');
  await expect(second.getByRole('heading', { name: /Rematch sent to/ })).toBeVisible();
  await first.getByRole('button', { name: /wants a rematch/ }).click();
  await expect(first.getByRole('heading', { name: /wants a rematch/ })).toBeVisible();
  await guess(first, 'plant');
  await expect(first.getByText(/Your turn|Their turn/)).toBeVisible();
  await expect(second.getByText(/Your turn|Their turn/)).toBeVisible();
});

test('a live game against a friend: each first guess is untimed, due within 2 minutes (item 18zv)', async ({ page, browser }) => {
  // The test server gives a first guess TEST_FIRST_GUESS_SECONDS (Dev Plan item 19k); the app still says 2 minutes.
  await trackSockets(page.context());
  await unlockAll(page);
  await modeButton(page, 'Two player').click();
  await modeButton(page, 'A friend').click();
  await modeButton(page, 'Send an invite link').click();
  await button(page, /^5 min/).click();
  await button(page, /^Medium/).click();
  await button(page, 'Next: your word').click();
  await guess(page, 'storm');
  const link = await page.locator('#invite-link').inputValue();
  await listening(page);
  const friend = await newPlayer(browser, page);
  await friend.goto(link);
  await expect(friend.getByText(/first guess is untimed but due within 2 minutes/)).toBeVisible();
  await guess(friend, 'beach');
  await expect(page.getByText(/Your turn|Their turn/)).toBeVisible();
  await listening(friend);
  const hostFirst = await page.getByText('Your turn').isVisible();
  const [first, second] = hostFirst ? [page, friend] : [friend, page];
  // The player to move sees their time; their clock stands at 5:00 and isn't running.
  await expect(first.getByRole('timer', { name: /^Make your first guess within 0:[0-3]\d, or the game is cancelled$/ })).toBeVisible();
  await expect(second.getByRole('timer', { name: /has 0:[0-3]\d to make their first guess$/ })).toBeVisible();
  await expect(first.locator('.tab-clock.running')).toHaveCount(0);
  await expect(first.getByRole('timer', { name: /^Your clock 5:00,/ })).toBeVisible();
  // On a phone each clock is in its player's tab, and no row above the keyboard holds them (item 19u).
  await expect(first.getByRole('tab', { name: /^You \(0\)/ }).locator('.tab-clock')).toHaveText('5:00');
  await expect(first.locator('.tabs .tab-clock')).toHaveCount(2);
  expect((await first.locator('.clocks').boundingBox())?.height).toBeLessThanOrEqual(1);
  // A wide screen shows both boards and no tabs, so the clocks row comes back.
  const phone = first.viewportSize()!;
  await first.setViewportSize({ width: 1024, height: 800 });
  await expect(first.locator('.clocks .clock')).toHaveCount(2);
  await expect(first.locator('.clocks .clock').first()).toBeVisible();
  await first.setViewportSize(phone);
  await expectAccessible(first);
  // After it, the other player's time starts, and the first player's clock is still full.
  await guess(first, 'crane');
  await expect(second.getByRole('timer', { name: /^Make your first guess within/ })).toBeVisible();
  await expect(first.getByRole('timer', { name: /^Your clock 5:00,/ })).toBeVisible();
  // Once both have guessed, the clocks run as before.
  await guess(second, 'plant');
  await expect(first.locator('.tab-clock.running')).toHaveCount(1);
  await expect(first.locator('.first-guess')).toHaveCount(0);
  // The clocks in the tabs fit at every size (item 19u).
  for (const size of SIZES) {
    await first.setViewportSize({ width: size.width, height: size.height });
    expect(await layoutProblems(first), `live game at ${size.name}`).toEqual([]);
  }
});

test('a live game cancelled for a missing first guess: no winner, no words, and Rematch (item 18zv)', async ({ page, browser }) => {
  // The server keeps the time: TEST_FIRST_GUESS_SECONDS on the test server (Dev Plan item 19k), 2 minutes for real.
  test.setTimeout(60_000 + TEST_FIRST_GUESS_SECONDS * 1000);
  await trackSockets(page.context());
  await unlockAll(page);
  await modeButton(page, 'Two player').click();
  await modeButton(page, 'A friend').click();
  await modeButton(page, 'Send an invite link').click();
  await button(page, /^5 min/).click();
  await button(page, /^Medium/).click();
  await button(page, 'Next: your word').click();
  await guess(page, 'storm');
  const link = await page.locator('#invite-link').inputValue();
  await listening(page);
  const friend = await newPlayer(browser, page);
  await friend.goto(link);
  await expect(friend.getByText(/challenges you/)).toBeVisible();
  await guess(friend, 'beach');
  await expect(page.getByText(/Your turn|Their turn/)).toBeVisible();
  await listening(friend);
  const hostFirst = await page.getByText('Your turn').isVisible();
  // A cancelled game shows no definitions, so it loads none (Dev Plan item 19k).
  const definitions: string[] = [];
  for (const player of [page, friend]) {
    player.on('request', (request) => {
      if (/definitions-[a-z]/.test(request.url())) definitions.push(request.url());
    });
  }
  // Nobody guesses. The player to move is told it was them, the other that it was their opponent.
  const players = [
    { player: page, theirWord: /beach/i, sentence: hostFirst ? /^You didn't make your first guess/ : /^.+ didn't make their first guess/ },
    { player: friend, theirWord: /storm/i, sentence: hostFirst ? /^.+ didn't make their first guess/ : /^You didn't make your first guess/ },
  ];
  for (const { player, theirWord, sentence } of players) {
    const result = player.locator('.result');
    await expect(result.getByRole('heading', { name: 'Game cancelled.' })).toBeVisible({ timeout: (TEST_FIRST_GUESS_SECONDS + 20) * 1000 });
    await expect(result.locator('p').first()).toHaveText(sentence);
    await expect(result).toContainText(/first guess within 2 minutes, so there's no winner/);
    // Neither word nor a tally on the card, and their word nowhere on the screen.
    await expect(result).not.toContainText(/STORM|BEACH|word was|You: /i);
    await expect(player.locator('body')).not.toContainText(theirWord);
    await expect(button(player, 'Rematch')).toBeVisible();
  }
  await expectAccessible(page);
  // Folded, the card says the game was cancelled, not that a word is hidden.
  await button(page, 'Fold the result').click();
  const folded = page.getByRole('button', { name: 'Game cancelled. Show the result' });
  await expect(folded).toHaveText(/^Game cancelled$/);
  await folded.click();
  await expect(page.locator('.result').getByRole('heading', { name: 'Game cancelled.' })).toBeVisible();
  expect(definitions).toEqual([]);
});

test("back from a rematch, the title screen still knows today's daily games (issue 250)", async ({ page, browser }) => {
  await trackSockets(page.context());
  await unlockAll(page);
  // Play today's Daily Word first.
  await modeButton(page, 'Daily Word').click();
  await button(page, /^Medium/).click();
  await button(page, 'Start Daily Word').click();
  await expect(page.getByText(/word: type a 5-letter word/)).toBeVisible();
  await guess(page, TEST_DAILY_WORD);
  await expect(page.locator('.rush-result').getByRole('heading', { name: /^Found in 1 guess/ })).toBeVisible();
  // Straight back to the title screen, which heard "not played" before, with the server out of reach: it's played.
  const dailyRequests = /\/api\/daily(\/word)?(\/games)?$/;
  await page.route(dailyRequests, (route) => route.abort());
  await button(page, 'Word Mastermind: main menu').click();
  const daily = page.getByRole('region', { name: 'Daily' });
  await expect(daily.getByRole('button', { name: /^Daily Word.*Played/ })).toBeVisible();
  await page.unroute(dailyRequests);

  // A game against a friend, to the end, then a rematch, all without leaving the page.
  await modeButton(page, 'Two player').click();
  await modeButton(page, 'A friend').click();
  await modeButton(page, 'Send an invite link').click();
  await button(page, /1 day a guess/).click();
  await button(page, /^Medium/).click();
  await button(page, 'Next: your word').click();
  await guess(page, 'storm');
  const link = await page.locator('#invite-link').inputValue();
  await listening(page);
  const friend = await newPlayer(browser, page);
  await friend.goto(link);
  await expect(friend.getByText(/challenges you/)).toBeVisible();
  await guess(friend, 'beach');
  await expect(friend.getByText(/Your turn|Their turn/)).toBeVisible();
  await expect(page.getByText(/Your turn|Their turn/)).toBeVisible();
  await listening(friend);
  const hostFirst = await page.getByText('Your turn').isVisible();
  const [first, second] = hostFirst ? [page, friend] : [friend, page];
  await guess(first, hostFirst ? 'beach' : 'storm');
  await expect(second.getByText(/final guess|last guess/i)).toBeVisible();
  await guess(second, 'crane');
  await expect(page.getByRole('heading', { name: /You win!|wins\.$/ })).toBeVisible();
  await button(page, 'Rematch').click();
  await guess(page, 'crane');
  await expect(page.getByRole('heading', { name: /Rematch sent to/ })).toBeVisible();

  // Back to the title screen while the server can't be reached for the daily games: what it knew stays,
  // and nothing it doesn't know is offered as not played.
  await page.route(dailyRequests, (route) => route.abort());
  await button(page, 'Word Mastermind: main menu').click();
  await expect(daily.getByRole('button', { name: /^Daily Word.*Played/ })).toBeVisible();
  await expect(daily.getByRole('button', { name: /^Daily Set/ })).toContainText('4 themed words · Today:');
  await expect(daily.getByRole('button', { name: /^Daily Set/ })).toContainText('Play');
  await page.unroute(dailyRequests);
});

test('Rush with Friends: finished first, Games in progress waits for the others, then shows the results (issue 252)', async ({ page, browser }) => {
  await unlockAll(page);
  await modeButton(page, 'Word Sets').click();
  await modeButton(page, 'With friends').click();
  await button(page, 'Open a lobby').click();
  await button(page, /^Medium/).click();
  await button(page, 'Open lobby').click();
  const code = (await page.locator('.lobby-code').textContent())!.trim();
  const other = await newPlayer(browser, page);
  await other.goto(`/?lobby=${code}`);
  await button(other, 'Join').click();
  await expect(button(other, 'Join')).toHaveCount(0);
  await expect(page.locator('.lobby-seats li:not(.empty)')).toHaveCount(2);
  await button(page, /^Start the/).click();
  for (const player of [page, other]) await expect(player.getByRole('list', { name: 'Your guesses at word 1' })).toBeVisible();

  const giveUp = async (player: Page) => {
    await button(player, 'Menu').click();
    await button(player, /^Give up the rest of this/).click();
    await button(player, 'Give up the rest').click();
    await expect(player.locator('.rush-result')).toBeVisible();
  };
  // You finish first: no Continue, just waiting on the other player.
  await giveUp(page);
  await button(page, 'Word Mastermind: main menu').click();
  const games = page.getByRole('region', { name: 'Games in progress' });
  if (await games.getByRole('button', { name: 'Games in progress' }).getAttribute('aria-expanded') === 'false') {
    await games.getByRole('button', { name: 'Games in progress' }).click();
  }
  await expect(games.getByRole('button', { name: 'Waiting for others: Word Set with friends' })).toBeVisible();
  await expect(games.getByRole('button', { name: /^Continue/ })).toHaveCount(0);

  // Once they've finished too, coming back to the page offers the results.
  await giveUp(other);
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(games.getByRole('button', { name: 'See results: Word Set with friends' })).toBeVisible();
  await games.getByRole('button', { name: 'See results: Word Set with friends' }).click();
  await expect(page.locator('.rush-result')).toBeVisible();
  // Seen, so it's gone, and a reload stays on the title screen.
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Daily' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Word Set with friends/ })).toHaveCount(0);
});

test('Rush with Friends: the largest lobby, 5 players, ranked by time, plays to the end', async ({ page, browser }) => {
  test.setTimeout(120_000);
  await unlockAll(page);
  await modeButton(page, 'Word Sets').click();
  await modeButton(page, 'With friends').click();
  await button(page, 'Open a lobby').click();
  // Ranked by time: the lobby opens on the host's pick.
  await button(page, 'Rush · fastest').click();
  await button(page, /^Medium/).click();
  await button(page, 'Open lobby').click();
  await expect(page.getByRole('button', { name: 'Rush · fastest' })).toHaveAttribute('aria-pressed', 'true');
  const code = (await page.locator('.lobby-code').textContent())!.trim();
  const link = `/?lobby=${code}`;

  const players = [page];
  for (let i = 0; i < 4; i++) {
    const player = await newPlayer(browser, page);
    await player.goto(link);
    await button(player, 'Join').click();
    // Each join has landed (the Join button is gone) before the next player opens the link.
    await expect(button(player, 'Join')).toHaveCount(0);
    players.push(player);
  }
  await expect(page.locator('.lobby-seats li:not(.empty)')).toHaveCount(5);
  await expect(page.locator('.lobby-seats li.empty')).toHaveCount(0);
  await button(page, 'Start the Rush').click();
  for (const player of players) await expect(player.getByRole('list', { name: 'Your guesses at word 1' })).toBeVisible();
  await expectAccessible(players[1]);

  // Everyone gives up the rest, which ends it.
  for (const player of players) {
    await button(player, 'Menu').click();
    await button(player, 'Give up the rest of this Rush').click();
    await button(player, 'Give up the rest').click();
  }
  for (const player of players) await expect(player.locator('.rush-result')).toBeVisible();
});
