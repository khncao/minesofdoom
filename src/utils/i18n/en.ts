/**
 * English translation table — the source of truth for every UI string.
 * `TranslationKey` is derived from HERE, so any other locale (es.ts, ...)
 * is type-checked against this key set: a missing or extra key is a
 * compile error, and `__test__`-free parity of the `{placeholder}` sets
 * is additionally pinned in i18n.test.ts.
 *
 * Conventions:
 *  - Keys are flat and grouped by prefix ("purchase.*", "toast.*", ...).
 *  - Interpolation placeholders are {camelCase} names, substituted by
 *    `format` (i18n.ts) — e.g. "UPGRADE POWER (-{cost} 🪨) ({power})".
 *  - Display strings keep the game's ALL-CAPS button style in English;
 *    each locale follows the same casing convention.
 *  - Emoji glyphs are inlined in the table (same glyphs in every locale)
 *    so a translation never depends on the component.
 *
 * Data-driven names (depth-tier names, goal/achievement/record labels,
 * cosmetic names, IAP product labels, legal doc titles & section headings)
 * are NOT here — they live in their data modules (game.ts, goals.ts,
 * cosmetics.ts, achievements.ts, records.ts, iaps.ts, legal.ts), which are
 * the English source of truth, and get their per-locale shape from
 * content.ts / content-es.ts (same dir). Legal document section BODIES
 * are still English-only (docs/todo.md).
 */
export const en = {
  // --- Loading & errors -------------------------------------------------
  "loading.mine": "loading the mine…",
  "error.title": "⛏️ Something went wrong",
  "error.body":
    "The game hit an unexpected error and stopped rendering. Your save " +
    "is safe — it is written to local storage automatically and will be " +
    "there when the game runs again.",
  "error.contextHeading": "what was happening:",
  "error.tryAgain": "Try again",
  "error.reloadPage": "Reload page",
  "error.hint":
    "Long-press the error text above to copy it. Recent crashes also " +
    "stay in menu → Settings → “Recent errors (debug)” after a restart.",

  // --- Main screen ------------------------------------------------------
  "main.upgrades": "UPGRADES",
  "main.a11yShowUpgrades": "Show upgrades",
  "main.a11yHideUpgrades": "Hide upgrades",
  "main.a11yCloseUpgrades": "Close upgrades",
  "main.a11yAffordablePurchase": "An upgrade you can afford is available",
  "main.a11yMenu": "Menu",
  "main.a11yLeaderboard": "Leaderboard — the top diggers",

  // --- Toasts / messages --------------------------------------------------
  "toast.depth": "Depth {depth}m — deeper into the cave!",
  "toast.enteredTier": "Entered {tier}! Click power ×{bonus}",
  "toast.tierComplete": "🏆 {tier} complete! +{bonus} 🪨 — unlocks: {unlock}",
  "toast.achievement": "🏅 {label}! +{bonus} 🪨",
  "toast.vein": "You struck a vein! +1 💎",
  "toast.skinImageSaved": "Custom skin image saved",
  "toast.skinImageInvalid":
    "That image couldn't be used — try a plain, simpler PNG image",
  "toast.skinAudioSaved": "Custom swing sound saved",
  "toast.skinAudioInvalid":
    "That sound file couldn't be used — use a plain .wav sound under 3 seconds",
  "toast.skinSampleEquipped": "Sample equipped — give it a swing!",
  "toast.skinUnsupported": "Uploads are not available on this platform",
  "toast.skinCleared": "Custom skin uploads cleared",
  "toast.comboUp": "Combo x{mult}!",
  "toast.comboDropped": "Combo dropped to {combo}!",
  "toast.comboLost": "Combo lost!",
  "toast.idleReminder":
    "The mine keeps collecting while you're away, and your progress autosaves — " +
    "come back to check the haul!",
  "toast.gemPocket":
    "A mineral pocket formed in the cave — tap it for a bonus!",
  "toast.gemPocketCollected": "Mineral pocket: +{bonus} minerals",
  "toast.saved": "Game saved",
  "toast.settingsSaved": "Saved",
  "toast.invalidSaveCode": "Invalid save code.",
  "toast.saveImported": "Save imported!",
  "toast.cloudRestored": "Save recovered from the cloud backup",
  "toast.cloudNoBackup": "No cloud backup found yet",
  "toast.cloudRestoreFailed": "The cloud backup couldn't be read",
  "toast.dataDeleted": "Your data has been deleted from the server",
  "toast.dataDeleteFailed": "Couldn't reach the server — nothing was deleted",
  "toast.welcomeBack":
    "Welcome back! Your miners collected {count} 🪨 while you were away.",
  "toast.saveFailed": "Warning: failed to save your game.",
  "toast.dailyBonus": "Daily bonus: +{bonus} minerals",
  "toast.dailyBonusStreak":
    "Daily bonus: +{bonus} minerals (day {streak} streak!)",
  "toast.dailyBonusGrace":
    "Daily bonus: +{bonus} minerals — a missed day was covered (day {streak} streak!)",
  "toast.dailyBonusFreeze":
    "Daily bonus: +{bonus} minerals — a streak freeze covered the missed day (day {streak} streak!)",
  "toast.dailyBonusRepair":
    "Streak repair: +{bonus} minerals (day {streak} streak restored!)",
  "toast.dailyEquation": "Equation of the Day solved: +{bonus} minerals!",
  "toast.dailyEquationStart":
    "Equation of the Day: solve it for +{bonus} minerals — wrong answers are free",
  "toast.weeklyContract":
    "Weekly contract complete: +{bonus} minerals and +{gems} gems",
  "toast.questClaimed": "Quest complete: +{gems} 💎",
  "toast.iapPackUnlocked": "Unlocked {name} — find it in Cosmetics!",
  "toast.adFinishedGems": "Ad finished: +{count} 💎",
  "toast.adFinishedDouble": "Ad finished: offline haul doubled (+{count} 🪨)",
  "toast.adFinishedTopUp": "Ad finished: +2h offline top-up (+{count} 🪨)",
  "toast.adFinishedCombo": "Ad finished: combo restored to {combo}",
  "toast.adClosedEarly": "Ad closed early — no reward this time.",

  // --- Combo indicator ----------------------------------------------------
  "combo.active": "🔥 {combo}x combo",
  "combo.untilNext": "{count} more → ×{mult}",
  // The main-screen combo-save pill (todo: "Allow saving combo with
  // rewarded-ad"): shown right after a multiplier-worthy combo is lost,
  // with the offer window's seconds left; the tap is the "watch" tap.
  "combo.saveOffer": "🔥 Combo {combo} lost — save it ({time}s)",
  "combo.saveOfferClaiming": "🔥 Saving combo {combo}…",

  // --- Equation area ------------------------------------------------------
  "equation.hint": "×{mult}{suffix}",
  "equation.tagHard": "hard",
  // --- Contextual hint for the CURRENT question --------------------------
  // Techniques only. Never the current equation's numbers: showing the
  // operands would hand over the arithmetic (and for several shapes the
  // answer), turning a hint into a solve button.
  "hint.open": "Hint for this question",
  // The modal chrome (todo: "Equation hint/tips should show up as a modal").
  "hint.modalTitle": "HOW TO WORK IT OUT",
  "hint.modalClose": "GOT IT",
  "hint.multiply": "Break it apart: 7 × 8 is 7 × 5 + 7 × 3, and round numbers are quicker than exact ones.",
  "hint.add": "Round one side to a ten and correct afterwards: 47 + 28 is 47 + 30 − 2.",
  "hint.subtract": "Take from the round number, then add back: 52 − 18 is 52 − 20 + 2.",
  "hint.division": "Read it as the other way round: what multiplied by the divisor gives the dividend?",
  "hint.percent": "The two numbers swap freely — 8% of 50 is 50% of 8. 50% is halve, 25% is quarter.",
  "hint.square": "For a number ending in 5: multiply its first digits by one more and append 25.",
  "hint.missing": "Work backwards. In a + b = ? subtract; in a × b = ? divide.",
  "hint.missingDivisor": "The ? is under the ÷, so divide no more — ask what multiplied by the result gives the total.",
  "hint.balance": "Both sides must total the same: add the busier side first, then take away what is already there.",
  "hint.sequence": "Look at the GAPS between the terms, not the terms. Rising gaps are +; gaps that grow are ×.",
  "hint.tip": "10% is move the point one left. 20% is double that, 5% is half, and 15% is the two added.",
  "hint.discount": "Take the percentage off in the same pieces: 15% is 10% + 5%, so subtract both from the price.",
  "hint.change": "Count up to the note, or subtract the price from the note — usually subtracting is quicker.",
  "hint.time": "Counting to the next hour and then past it is quicker than counting across the hour.",
  "hint.splitBill": "Aim for a round share and pass the remainder around a second time.",
  "hint.unitPrice":
    "Price × count for the total. For the price of one, divide the total by the count — and it can land on cents.",
  "hint.hardMode": "Three terms, strictly left to right. Solve the first two, then use that result.",

  // --- Purchase buttons ---------------------------------------------------
  "purchase.groupMinerals": "SPEND 🪨 MINERALS",
  "purchase.groupGems": "SPEND 💎 GEMS",
  "purchase.groupPrestige": "PRESTIGE",
  // Buy-all buttons in the group headers (todo: buy-all buttons): the
  // greedy plan's total levels and total cost in the group's currency.
  "purchase.buyAllMinerals": "⚡ ALL +{count} (-{cost} 🪨)",
  "purchase.buyAllGems": "⚡ ALL +{count} (-{cost} 💎)",
  "purchase.a11yBuyAllMinerals": "Buy all mineral upgrades: +{count} levels",
  "purchase.a11yBuyAllGems": "Buy all gem upgrades: +{count} levels",
  "purchase.nextCost": ", next {cost}",
  "purchase.upgradePower": "UPGRADE POWER (-{cost} 🪨) ({power})",
  "purchase.upgradeMiners": "UPGRADE MINERS (-{cost} 🪨) ({power})",
  "purchase.upgradeMinersLocked": "🔒 UPGRADE MINERS (Prospector's License)",
  "purchase.buyGem": "BUY A GEM (-{cost} 🪨)",
  "purchase.buyMiner": "BUY A MINER (-{cost} 💎) ({count}{next})",
  "purchase.buyFastMiner":
    "HIRE {char}, THE {aura} CREW (-{cost} 💎) ({count}, {output}/s each{next})",
  "purchase.buyFastMinerLocked": "🔒 BUY FAST MINER (Deep Shaft)",
  "purchase.buyLegendaryMiner":
    "HIRE {char}, THE {aura} CREW (-{cost} 💎) ({count}, {output}/s each{next})",
  "purchase.buyLegendaryMinerLocked": "🔒 BUY LEGENDARY MINER (Motherlode)",
  "purchase.gemChanceLocked": "🔒 GEM CHANCE +1% (Deep Shaft)",
  "purchase.gemChanceMaxed": "GEM CHANCE {pct}% (MAX)",
  "purchase.gemChance": "GEM CHANCE +1% (-{cost} 💎) (now {pct}%)",
  "purchase.clickBoostLocked": "🔒 CLICK ×2 (Magma Frontier)",
  "purchase.clickBoostMaxed": "CLICK POWER ×{mult} (MAX)",
  "purchase.clickBoost": "CLICK ×2 (-{cost} 💎) (now ×{mult})",
  "purchase.comboResistLocked": "🔒 COMBO RESISTANCE (Magma Frontier)",
  "purchase.comboResistMaxed": "COMBO RESISTANCE (keep {pct}%) (MAX)",
  "purchase.comboResist": "COMBO RESISTANCE (-{cost} 💎) (keep {pct}%)",
  "purchase.sinkNewShaftLocked": "🔒 SINK NEW SHAFT (Magma Frontier)",
  "purchase.sinkNewShaftCanBank": "⛏️ SINK NEW SHAFT → ×{next} (now ×{banked})",
  "purchase.sinkNewShaftNeed":
    "⛏️ SINK NEW SHAFT ×{banked} — need {at} 🪨 total for ×{next}",
  "purchase.sinkNewShaftMax": "⛏️ SINK NEW SHAFT ×{banked} (MAX)",

  // --- Daily bonus --------------------------------------------------------
  "a11y.dailyClaimable": "Claim daily bonus: +{bonus} minerals",
  "a11y.dailyClaimableStreak":
    "Claim daily bonus: +{bonus} minerals, starts day {day} streak",
  "a11y.dailyClaimed":
    "Daily bonus claimed today. Come back tomorrow for the next bonus.",
  "a11y.streakFreezes": "Streak freezes: {count}",
  "a11y.dailyEquationPending":
    "Equation of the Day: unsolved (+{bonus} minerals)",
  "a11y.dailyEquationSolved": "Equation of the Day: solved today",
  "a11y.weeklyClaimable":
    "Open quests — claim +{bonus} minerals and +{gems} gems",
  "a11y.weeklyProgress":
    "Open quests — {done} of {total} weekly goals complete",
  "a11y.weeklyClaimed": "Open quests — weekly contract claimed for this week",
  "weekly.title": "WEEKLY CONTRACT",
  "weekly.statusInProgress": "{done} of {total} tasks done this week",
  "weekly.statusClaimable": "All tasks complete — claim your bonus",
  "weekly.statusClaimed": "Claimed this week — the new contract opens Monday",
  "weekly.resetNote": "Tasks and the bonus reset every Monday",
  // The reward is stated UP FRONT, not only on the claim button: a single
  // contract pays out once for all three tasks, so three rows each quoting a
  // payout would read as three times the reward. One section-level note is
  // the honest place for it (todo: "Add notes showing rewards for
  // daily/weekly tasks").
  "weekly.rewardNote":
    "Finish all {total} tasks to claim +{bonus} minerals +{gems} 💎",
  "weekly.claim": "CLAIM +{bonus} MINERALS +{gems} 💎",
  // Weekly goal rows (weeklyChallenge.ts holds the ids/targets).
  "weekly.answer75": "Answer 75 equations correctly",
  "weekly.mine500k": "Mine 500k minerals",
  "weekly.own2Miners": "Own 2 more miners",

  // --- Quest log (daily quests + the weekly contract above) ---------------
  // The 📜 button is the quest log: a day's three quests on top, the
  // weekly contract below. Both reward gems (todo: "daily quests and
  // weekly quests should reward gems — 1 gem for daily quests, 10 for
  // weekly"), which is why the daily half needs no navbar slot of its own
  // — the row was already at its 360px budget (BottomModal.NAV_ICON_SIZE).
  "quest.logTitle": "QUEST LOG",
  "quest.dailyTitle": "TODAY'S QUESTS",
  "quest.dailyStatus": "{done} of {total} done — {claimable} to claim",
  "quest.dailyDone": "All done for today — new quests at midnight",
  "quest.dailyResetNote": "Quests reset at midnight",
  // Each daily quest is claimed (and paid) on its own, so the payout
  // belongs on the row — quoted from the first second, not revealed as a
  // surprise on the claim button (todo: "Add notes showing rewards for
  // daily/weekly tasks").
  "quest.rewardNote": "Pays +{gems} 💎",
  "quest.claim": "CLAIM +{gems} 💎",
  "quest.claimed": "CLAIMED",
  "quest.answerTen": "Answer 10 equations correctly",
  "quest.answerTwentyFive": "Answer 25 equations correctly",
  "quest.mineSmall": "Mine 2,000 minerals",
  "quest.mineMid": "Mine 25,000 minerals",
  "quest.mineBig": "Mine 150,000 minerals",
  "quest.hireMiner": "Hire a miner",
  "a11y.questClaim": "Claim the gem for: {label}",

  // --- Save button ---------------------------------------------------------
  "a11y.save": "Save game",
  "a11y.saveDirty": "Save game (unsaved changes)",

  // --- Onboarding ---------------------------------------------------------
  "onboarding.1.title": "Mine the math",
  "onboarding.1.body":
    "Answer the equation at the top to earn minerals. Holding the cave " +
    "(press and hold) works too, but it's a slower way to dig.",
  "onboarding.2.title": "Keep the combo alive",
  "onboarding.2.body":
    "Every correct answer builds your combo — every 10 in a row " +
    "multiplies your gains by +1. Wrong answers and cave holds break it, " +
    "so answer fast and don't touch the cave while typing.",
  "onboarding.3.title": "Hire miners",
  "onboarding.3.body":
    "Spend minerals on upgrades and miners below. Miners dig for you " +
    "automatically — even while the game is closed. Check the 🎯 goals " +
    "for what's coming next.",
  // First-time setup step (todo: "allow first time setup of operators and
  // other key settings"): the last onboarding step, before "Start".
  // Operator names, the symbol-display label, and the keypad label are
  // the SAME keys the settings panel uses (settings.opName.* /
  // settings.multiplySymbol / settings.onScreenKeypad), so a player who
  // set things up here recognizes them later in the menu.
  "onboarding.4.title": "Set up your math",
  "onboarding.4.body":
    "Pick the equation types you want to mine — and how you'll type the " +
    "answers. You can change any of this later in Settings.",
  "onboarding.setup.operators": "Equation types",
  "onboarding.skip": "Skip",
  "onboarding.next": "Next",
  "onboarding.start": "Start mining! ⛏️",
  "onboarding.a11ySkip": "Skip tutorial",
  "onboarding.a11yNext": "Next step",
  "onboarding.a11yStart": "Start mining",

  // --- Menu ----------------------------------------------------------------
  "menu.settings": "⚙️ Settings",
  "menu.save": "💾 Save",
  "menu.account": "👤 Account",
  "menu.goals": "🎯 Goals",
  "menu.records": "📊 Records",
  "menu.collection": "🧰 Collection",
  "menu.about": "ℹ️ About",

  // --- Settings ------------------------------------------------------------
  "settings.language": "🌐 Language:",
  "lang.auto": "Auto",
  "settings.autosave": "Autosave interval (seconds): ",
  "settings.maxNumber": "Max constant value in equations (3–99): ",
  "settings.operatorHelp": "Long-press an operator to see how it pays",
  "settings.operatorEquations": "{name} equations",
  "settings.tooltipHard": "Hard mode equations",
  "settings.tooltipEmojiArt": "Emoji art (low-end mode)",
  "settings.tooltipHaptics": "Haptic feedback",
  "settings.tooltipReduceEffects": "Reduce effects",
  "settings.tooltipTextSize": "Text size",
  "settings.textSize": "Text size",
  "settings.textSizeHelp":
    "Scales the text across the whole game UI (85–130%). Applies immediately " +
    "and is saved on your device.",
  "settings.tooltipShowAll": "Always show all upgrade buttons",
  "settings.gainFormula":
    "Minerals mined per correct answer = answer × click power × combo " +
    "multiplier, plus any operator bonus. Hard-mode equations pay ×2 on " +
    "top.",
  "settings.op.multiply": "No operator bonus (×1).",
  "settings.op.add": "No operator bonus (×1).",
  "settings.op.subtract":
    "Operator bonus ×2. Answers are always whole & non-negative.",
  "settings.op.division": "Operator bonus ×10. Division is always exact.",
  "settings.op.percent": "Operator bonus ×3. Only 10/25/50% — always exact.",
  "settings.op.square": "Operator bonus ×4. The answer is a².",
  "settings.op.missing":
    'Operator bonus ×3. Find the number that goes in the "?".',
  "settings.op.missingDivisor":
    "Operator bonus ×5. The ? is the divisor — “24 ÷ ? = 6” means “6 × what = 24?”.",
  "settings.op.balance":
    "Operator bonus ×4. Make both sides of the equation match.",
  "settings.op.sequence":
    "Operator bonus ×4. Find the next number in the pattern.",
  "settings.op.tip":
    "Operator bonus ×3. The answer is the bill plus the tip, in dollars " +
    "and cents.",
  "settings.op.discount":
    "Operator bonus ×3. The answer is what you actually pay once the " +
    "percentage is off.",
  "settings.op.change":
    "Operator bonus ×2. Change from a note is always note minus cost.",
  "settings.op.time":
    "Operator bonus ×4. The answer is the whole minutes between the two " +
    "times.",
  "settings.op.splitBill":
    "Operator bonus ×4. The bill always divides evenly between the people.",
  "settings.op.unitPrice":
    "Operator bonus ×4. Both directions: price × count, and total ÷ count " +
    "for the price of one.",
  "settings.opName.multiply": "multiplication",
  "settings.opName.add": "addition",
  "settings.opName.subtract": "subtraction",
  "settings.opName.division": "division",
  "settings.opName.percent": "percent",
  "settings.opName.square": "square",
  "settings.opName.missing": "missing number",
  "settings.opName.missingDivisor": "missing divisor",
  "settings.opName.balance": "balance the equation",
  "settings.opName.sequence": "sequence",
  "settings.opName.tip": "tip",
  "settings.opName.discount": "discount",
  "settings.opName.change": "change",
  "settings.opName.time": "elapsed time",
  "settings.opName.splitBill": "split the bill",
  "settings.opName.unitPrice": "unit price",
  "settings.multiplySymbol": "Symbol display: ",
  "settings.drills": "Drills (off by default, soft mode only):",
  "settings.realWorld":
    "Real-world math (off by default, soft mode only):",
  "settings.moneyNote":
    "Tip, discount and splitting a bill all use whole numbers, but the " +
    "answer can end in cents — use the . key on the on-screen keypad, or " +
    "the decimal pad on the system one.",
  "settings.hardMode": "Hard mode (3-term ×2): ",
  "settings.hardModeLocked": "🔒 Hard mode (Motherlode): ",
  "settings.hardModeHelp":
    "3-term equations (a ○ b ○ c, left to right) that pay ×2 the normal " +
    "amount. The extra premium comes from the third term — more " +
    "arithmetic, bigger answers.",
  // --- Mental math tips (todo: "Add a tips section") ----------------------
  "settings.tips": "Mental math tips",
  "settings.tip.next": "Next tip",
  "settings.tip.add.title": "Add in chunks",
  "settings.tip.add.body":
    "Break the number up to make a round one: 47 + 28 = 47 + 30 − 2 = 75. " +
    "Rounding up and then subtracting the leftover is usually faster than " +
    "adding the last digit.",
  "settings.tip.five.title": "Multiplying by 5",
  "settings.tip.five.body":
    "×5 is ×10 then halve: 24 × 5 = 240 ÷ 2 = 120. It also works backwards " +
    "— halve first, then ×10.",
  "settings.tip.nine.title": "Multiplying by 9",
  "settings.tip.nine.body":
    "×9 is ×10 then subtract the number: 9 × 7 = 70 − 7 = 63.",
  "settings.tip.dblhalve.title": "Double and halve",
  "settings.tip.dblhalve.body":
    "×4 is double twice; ×8 is double three times. Halving is the other " +
    "half of the same trick: 36 ÷ 4 = 18 ÷ 2 = 9.",
  "settings.tip.percent.title": "Percent is just × then ÷100",
  "settings.tip.percent.body":
    "The two numbers swap freely: 8% of 50 = 50% of 8 = 25. Quick ones: " +
    "50% is halve, 25% is divide by 4, 10% is move the point one left.",
  "settings.tip.square.title": "Squares ending in 5",
  "settings.tip.square.body":
    "For a5: multiply a by a+1 and stick 25 on the end. 35² → 3 × 4 = 12, " +
    "so 1225. 65² → 6 × 7 = 42, so 4225.",
  "settings.tip.missing.title": "Missing number: work backwards",
  "settings.tip.missing.body":
    "The missing number undoes the other operation: in a + b = ? subtract, " +
    "in a × b = ? divide. Ask which operation the ? is hiding, then run it " +
    "in reverse.",
  "settings.tip.division.title": "Division is multiplication in reverse",
  "settings.tip.division.body":
    "Read a ÷ b as “b × what = a?”: 48 ÷ 6 → 6 × 8 = 48, so 8. If it " +
    "doesn't ring a bell, walk the multiples of b up from 1.",
  "settings.tip.missingDivisor.title": "Missing divisor: multiply instead",
  "settings.tip.missingDivisor.body":
    "When the ? is under the ÷ sign, division stops being the answer. " +
    "24 ÷ ? = 6 becomes “6 × what = 24?”, which is the same fact you " +
    "already drill forwards — just read the row from the bottom up.",
  "settings.tip.balance.title": "Balance: equal totals, not equal numbers",
  "settings.tip.balance.body":
    "6 + ? = 4 + 9 wants a match of TOTALS, so add the right side first " +
    "(4 + 9 = 13), then subtract what's already on the left (13 − 6 = 7). " +
    "You can check by working the other way: 6 + 7 = 13.",
  "settings.tip.sequence.title": "Sequences: hunt the gap, not the numbers",
  "settings.tip.sequence.body":
    "Look at the gaps between terms, not the terms themselves: 3, 6, 9, " +
    "12 is +3 each time. If the gaps change, the pattern is ×: 2, 4, 8. " +
    "Squares (1, 4, 9, 16) and add-the-last-two (1, 1, 2, 3, 5) are the " +
    "other two worth recognising on sight.",
  "settings.tip.realTip.title": "Tipping: think in fives and tens",
  "settings.tip.realTip.body":
    "10% is move the point one left, so 10% of 45 is 4.50. From there the " +
    "rest follows: 20% is double it, 5% is half, and 15% is 10% + 5%. To " +
    "reach the total, add the tip to the price; to reach what you pay on a " +
    "sale, take the same parts off.",
  "settings.tip.change.title": "Change: subtract from the note, not the price",
  "settings.tip.change.body":
    "Counting up to the note is the slow way. Take the round number and " +
    "take the price OFF it: 20 − 13 = 7. For an awkward price like 17, " +
    "round it down first — 20 − 17 is 3 (20 − 20 = 0, plus the 3 back).",
  "settings.tip.time.title": "Elapsed time: borrow from the hour",
  "settings.tip.time.body":
    "9:40 → 10:25 does not fit in one minute-count, so split it: 20 " +
    "minutes to 10:00, then 25 more. Any span crossing an hour works the " +
    "same way — take the minutes to the next hour first, then add what is " +
    "left over.",
  "settings.tip.discount.title": "Discounts: take a fifth, not a hundredth",
  "settings.tip.discount.body":
    "15% is 10% plus 5%, and 5% is half of 10% — so build it up instead of " +
    "counting hundredths. 45 at 15% off is 45 − (4.50 + 2.25) = 38.25. The " +
    "same parts work for a tip: add them to the price instead of " +
    "subtracting.",
  "settings.tip.splitBill.title": "Splitting a bill: the round trick",
  "settings.tip.splitBill.body":
    "Dividing in your head is hard, so aim for an even split and hand the " +
    "remainder around: 90 / 4 is 20 each, which leaves 10 — that is 2.50 " +
    "each on top, so 22.50 apiece. Split the awkward part second, never " +
    "first.",
  "settings.tip.unitPrice.title": "Unit price: the same two questions, both ways",
  "settings.tip.unitPrice.body":
    "Working out the total is just multiplying: 4 each × 12 is 48. Working " +
    "out what ONE costs means dividing the total back by the count: 30 for " +
    "12 is 2.50 each. When you divide, go to a round share first and pass " +
    "the remainder round a second time — never round the answer itself.",
  "settings.tooltipIdleReminder": "Idle reminder",
  "settings.idleReminder": "Idle reminder: ",
  "settings.idleReminderHelp":
    "On (default): after a minute without a cave tap or an answer, a one-time " +
    "message reminds you that the mine keeps collecting while you're away and " +
    "your progress autosaves. It shows at most once per session and pays " +
    "nothing — information, not a timer. Off: it stays quiet.",
  "settings.tooltipAnalyticsShare": "Share anonymous usage stats",
  "settings.analyticsShare": "Share anonymous usage stats: ",
  "settings.analyticsShareHelp":
    "Off (default): nothing ever leaves your device. On: once a day we send a " +
    "small, anonymous record of this device's play pattern (which days, which " +
    "features, rough totals — no save data, no names, no purchase details) so " +
    "the free game can be improved before scaling up. You can turn this off " +
    "any time, and the “Delete my data” action below erases the stored copy " +
    "along with everything else.",
  "settings.tooltipAutoDailyEquation": "Auto equation of the day",
  "settings.autoDailyEquation": "Auto equation of the day: ",
  "settings.autoDailyEquationHelp":
    "On (default): while today's equation is still unsolved it pops into the " +
    "main display on its own — wrong answers there are penalty-free and a " +
    "solve pays the flat daily bonus. Off: the 📅 button returns to the top " +
    "row and you start it when you like.",
  "settings.tooltipAutoDailyBonus": "Auto daily bonus",
  "settings.autoDailyBonus": "Auto daily bonus: ",
  "settings.autoDailyBonusHelp":
    "On (default): the login-streak bonus claims itself the moment it's " +
    "available — the usual claim toast still shows. Off: the 🎁 button " +
    "returns to the top row and you claim it yourself.",
  "settings.haptics": "Haptic feedback: ",
  "settings.hapticsHelp":
    "On (default): the device vibrates on the events that carry the game's " +
    "feedback — a short tick on each mine (bigger gains buzz a touch " +
    "longer), a beat on correct answers, a thud on wrong ones, and a " +
    "double-tap on achievements and purchases. Off: no vibration, sound " +
    "is unaffected. On devices without haptics hardware this does nothing " +
    "either way.",
  "settings.reduceEffects": "Reduce effects: ",
  "settings.reduceEffectsHelp":
    "On: turns off the decorative effects — the debris bursts, the combo " +
    "flash, the gem-pocket pulse, the miners' bobbing, and the save-pill " +
    "pulse. It is the manual switch for players on Android/iOS, where the " +
    "OS reduce-motion setting can't reach the game; on the web the " +
    "system's reduce-motion preference still works on its own. Off " +
    "(default): the effects are on, and the system preference decides " +
    "where it is available.",
  "settings.tooltipMusic": "Cave ambience",
  "settings.music": "Cave ambience: ",
  "settings.musicHelp":
    "A soft, looping cave drone under the sound effects (on by default). " +
    "Its level has its own Music volume setting, and the menu's mute " +
    "toggle still wins — while muted, nothing plays. Off: silence under " +
    "the SFX.",
  "settings.tooltipSoundVolume": "Sound volume",
  "settings.soundVolume": "Sound volume: ",
  "settings.soundVolumeHelp":
    "The level of all in-game sound effects (0–100%, default 100%). − and + " +
    "step in 10% increments and apply immediately. The menu's mute toggle " +
    "still wins — while muted, the volume sets nothing.",
  "a11y.decreaseSoundVolume": "Decrease sound volume",
  "a11y.increaseSoundVolume": "Increase sound volume",
  "settings.tooltipMusicVolume": "Music volume",
  "settings.musicVolume": "Music volume: ",
  "settings.musicVolumeHelp":
    "The level of the cave-ambience music (0–100%, default 50%). − and + " +
    "step in 10% increments and apply immediately. It is independent of " +
    "the sound-effects volume — the music can be heard with the SFX quiet " +
    "and vice versa. The menu's mute toggle still wins — while muted, " +
    "nothing plays.",
  "a11y.decreaseMusicVolume": "Decrease music volume",
  "a11y.increaseMusicVolume": "Increase music volume",
  "settings.tooltipNotation": "Number notation",
  "settings.notation": "Number notation: ",
  "settings.notationHelp":
    "How big numbers are written everywhere in the game. Compact (default): " +
    "short suffixes like 1.2M — the genre's standard. Plain: full numbers " +
    "with thousand separators, 1,234,567. Tap the sample to switch; it " +
    "applies immediately to counters, costs, records and share badges. " +
    "Purely cosmetic — the numbers themselves never change.",
  "a11y.cycleNumberNotation":
    "Switch number notation between compact and plain",
  "settings.emojiArt": "Emoji art (low-end mode): ",
  "settings.emojiArtHelp":
    "Off (default): miners, currency icons, debris and the cave backdrop " +
    "are procedural pixel sprites. On: plain emoji instead — lighter on " +
    "low-end devices where PNG decode/render is the bottleneck. Purely " +
    "visual; gameplay is unchanged.",
  "settings.showAllPurchases": "Always show all upgrade buttons: ",
  "settings.showAllPurchasesHelp":
    "Off (default): each upgrade button appears only once you've ever " +
    "had enough minerals or gems to buy its first level — the screen stays " +
    "uncluttered as the shop grows. The three core buttons (upgrade " +
    "power, buy a miner, buy a gem) are always visible. On: every upgrade " +
    "button is shown at all times, locked or not.",
  "settings.secondKeypad": "Second keypad: ",
  "settings.secondKeypadHelp":
    "Off (default): one numpad. On: a second numpad floats over the cave so " +
    "both thumbs can answer without re-gripping — in portrait or in " +
    "landscape. Both keypads can be dragged anywhere on screen and " +
    "remember where you left them. Needs the on-screen keypad above to be " +
    "on.",
  "settings.onScreenKeypad": "On-screen keypad: ",
  "settings.onScreenKeypadHelp":
    "On: the answer box never opens the OS keyboard — a numpad-style " +
    "keypad appears as a tab next to the upgrades list below the cave, and " +
    "answers are typed there. Off: the answer is typed with the OS " +
    "keyboard. First-launch default: on in the app, off on the web; this " +
    "switch wins afterwards. Takes effect immediately, no Save tap needed.",
  "settings.saveCode": "Save code (backup / share)",
  "settings.export": "Export code",
  "settings.import": "Import code",
  "settings.importPlaceholder": "Paste a save code to import it",
  "settings.saveCodeHelp":
    "Export gives you a code to copy and share; importing a code " +
    "replaces your current save with the one in the code.",
  "settings.replayTutorial": "Replay the tutorial",
  "settings.cloudSave": "Cloud backup",
  "settings.cloudSim": " (simulated)",
  "settings.cloudSaveHelp":
    "Backs up your save to a private, device-only cloud slot every few " +
    "minutes and after each prestige. The backup never appears in save " +
    "codes and only ever replaces your save when you restore it.",
  "settings.cloudRestore": "Restore from cloud",
  "settings.cloudRestoreDescription":
    "Replace your current save with the cloud backup? This can't be " +
    "undone.",
  "settings.cloudLastSyncOk": "Last sync: {when}",
  "settings.cloudLastSyncFailed": "Last sync failed — will retry automatically",
  "settings.cloudNeverSynced": "Not synced yet",
  "settings.deleteData": "Delete my data",
  "settings.deleteDataDescription":
    "Removes your cloud backup and leaderboard row from the server. " +
    "Purchases on this device are kept, so a restore still works. " +
    "This can't be undone.",
  // --- Optional account (docs/todo.md "Optional login") ------------
  "settings.account": "Account",
  "settings.accountDefault":
    "Continue without an account — your progress is saved on this " +
    "device only. An account is optional: it lets you move your save, " +
    "purchases and leaderboard row to a new device.",
  "settings.accountEmail": "Email",
  "settings.accountPassword": "Password (8–72 characters)",
  "settings.accountConfirmPassword":
    "Confirm the new password (only for a new account)",
  "settings.accountSignIn": "Sign in",
  "settings.accountRegister": "Create account",
  "settings.accountGoogle": "Continue with Google",
  "settings.accountLinkGoogle": "Link Google",
  "settings.accountLinkApple": "Link Apple",
  "settings.accountNewPassword": "New password",
  "settings.accountSetPassword": "Set a password for this account",
  "settings.accountApple": "Continue with Apple",
  "settings.accountEmailTaken":
    "That email already has an account — sign in instead.",
  "settings.accountBadCredentials":
    "That email and password don't match. Check both, or create a new " +
    "account.",
  "settings.accountError":
    "Couldn't reach the account service — check your connection and " +
    "try again.",
  "settings.accountProviderError": "Sign-in failed — try again.",
  "settings.accountLinked":
    "This device is linked to your account — save, purchases and " +
    "leaderboard follow it to a new device.",
  "settings.accountSignOut": "Sign out",
  "settings.accountDelete": "Delete account",
  "settings.accountDeleteYes": "Yes, delete my account",
  "settings.accountDeleteKeep": "Keep my account",
  "settings.accountDeleteError":
    "The account could not be deleted — it is still active. Try again.",
  "settings.deleteDataAccountDescription":
    "Removes your account and ALL data linked to it on every device — " +
    "saves, purchases and leaderboard — from the server. You'll be " +
    "signed out everywhere. This can't be undone.",
  "leaderboard.submitToggle": "Submit my scores to the leaderboard",
  "leaderboard.submitToggleHelp": "OFF by default. Turning this on sends your display name and a random device id to the developer's server so you can appear on the board. Nothing is sent until you turn this on, and you can turn it off again at any time.",
  "leaderboard.title": "🏆 Top {limit} — deepest shaft",
  "leaderboard.name": "Display name (shown on the leaderboard)",
  "leaderboard.refresh": "Refresh",
  "leaderboard.loading": "Loading the board…",
  "leaderboard.unavailable": "Unavailable right now — try again in a minute.",
  "leaderboard.youRow": "You — rank #{rank} · {depth}m",
  "leaderboard.notRanked": "Not in the top {limit} yet — keep digging!",
  "settings.saveButton": "Save",
  "settings.resetButton": "Reset",
  "settings.resetDescription":
    "Will delete current save data and reset to initial state.",
  "settings.eraseAllData": "Erase all data",
  "settings.eraseAllDataDescription":
    "Deletes EVERYTHING this app stores on this device: save data, " +
    "settings, local stats, error log, ad opt-in, and the account " +
    "sign-in. Cannot be undone. Your cloud save (if any) is kept and can " +
    "be restored from the cloud after erasing.",
  "settings.eraseAllDataFailed": "Erasing failed — some data may remain.",
  "settings.eraseAllDataDone": "All data erased.",
  "settings.a11ySaveCode": "Your save code — select to copy",
  "settings.analytics": "Local stats (debug)",
  "settings.clear": "Clear",
  "settings.analyticsNote":
    "Stored on this device only — no network, no PII. Clear deletes " +
    "it; a fresh record starts on the next open.",
  "settings.crash": "Recent errors (debug)",

  // --- Cosmetics (the unified shop — see the iap.* block) --------------
  "cosmetics.reroll": "🎲 Reroll look",
  "cosmetics.rerollCost": "🎲 Reroll look (-{cost} 💎)",
  "cosmetics.themesLocked": "🔒 Cave themes (Crystal Kingdom)",
  "cosmetics.themesUnlockedAt": "Unlocks at Crystal Kingdom",

  // --- Goals ----------------------------------------------------------------
  "goals.unlocks": "Unlocks: {unlock} · Bonus: {bonus} 🪨",
  "goals.achievements": "🏅 Achievements",
  "goals.achievementsNote": "One-off bonuses — no unlocks, just confetti.",

  // --- Records ---------------------------------------------------------------
  "records.header":
    "Personal bests, kept on your save — they survive spending and " +
    "prestiges.",
  "records.session": "This session — since the app was last opened.",
  "records.sessionMinerals": "Minerals mined",
  "records.sessionAnswers": "Equations answered",
  "records.sessionTime": "Time in the mine",

  // --- Collection (compendium) --------------------------------------------------
  "collection.header":
    "Everything collectible in the mine — {owned} of {total} found. " +
    "All of it is earnable in gems; nothing here costs real money.",
  "collection.groupPickaxes": "Pickaxes ({owned}/{total})",
  "collection.groupOutfits": "Outfits ({owned}/{total})",
  "collection.groupThemes": "Cave themes ({owned}/{total})",
  "collection.groupSkins": "Skins ({owned}/{total})",
  "collection.groupBadges": "Achievement badges ({owned}/{total})",
  "collection.equipped": "✓ equipped",
  "collection.earned": "✓ earned",

  // --- Legal section -----------------------------------------------------------
  "legal.heading": "Legal & privacy",
  "legal.meta": "Version {version} · Effective {date}",

  // --- Rewarded ads panel -------------------------------------------------------
  "ads.a11y": "Rewarded ads",
  "ads.title":
    "🎬 Rewarded ads — watch a video, get a bonus. Optional, and closing " +
    "early just means no bonus.",
  "ads.devSim":
    "⚠️ Development build: ads are simulated and nothing is actually " +
    "played.",
  "ads.gemRolls": "💎 Gem rolls — +{count} 💎 per watch",
  "ads.leftToday": "{left} of {total} left today",
  "ads.backTomorrow": "Back tomorrow.",
  "ads.comboSave": "🔥 Save a lost combo",
  "ads.comboSaveDetail": "Restore a combo of {combo} — expires in {time}",
  "ads.comboSaveNone": "Available right after you lose a combo.",
  "ads.double": "🪨 Double offline earnings",
  "ads.doubleDetail": "Doubles your last haul: +{count} 🪨",
  "ads.doubleNone": "No offline haul to double yet.",
  "ads.topUp": "⏱️ Offline top-up (+{hours}h)",
  "ads.topUpDetail":
    "The 8h cap withheld your last haul — watch to earn the next {hours}h: " +
    "+{count} 🪨",
  "ads.topUpNone": "Available when an offline haul hits the 8h cap.",
  "ads.cap": "Up to {count} rewards a day, all of them.",
  "ads.watching": "Playing…",
  "ads.watch": "Watch",

  // --- IAP panel (the unified shop: gem buys + one-time purchases) --------------
  "iap.a11y": "Shop",
  "iap.title":
    "🛍️ Shop — buy cosmetics with gems, or unlock them for good with a " +
    "one-time purchase. All optional: the game stays fully free and " +
    "completable without any of it.",
  "iap.devSim":
    "⚠️ Development build: purchases are simulated and no money is " +
    "involved.",
  "iap.devRealStoreActive":
    "⚠️ Development build with REAL store billing active: purchases hit " +
    "the real store on this device.",
  "iap.realStoreToggle":
    "Real store billing (debug APK: install the Play license key on this " +
    "device first — see docs/store-integration.md §2.4)",
  "iap.alsoEarnable":
    "Also earnable in-game for {count} 💎 — buying is convenience, not " +
    "access.",
  "iap.oneTime": "One-time purchase: {price}",
  "iap.groupPickaxes": "Pickaxes",
  "iap.groupOutfits": "Outfits",
  "iap.groupThemes": "Cave themes",
  "iap.equip": "Equip",
  "iap.equipped": "✓ Equipped",
  "iap.groupSkin": "Skins",
  "iap.skinTakeOff": "Take off skin",
  "iap.groupSkinDetail":
    "Your own pixels: upload a body image and a swing sound (one-time unlock).",
  // Per-crew customization (todo: "allow visual customization (iap
  // cosmetic) of hired miners individually"): owned outfits are free to
  // move — the wearer selector picks who an outfit card acts on.
  "iap.outfitsDetail":
    "Owned outfits are free to assign — give each hired miner their own look in the shaft.",
  "iap.wearerYou": "👤 You",
  "iap.wear": "Wear",
  "iap.worn": "✓ Worn",
  "iap.revert": "Revert",
  "iap.skinUploadImage": "Upload image",
  "iap.skinUploadAudio": "Upload sound",
  "iap.skinPickaxe": "Pickaxe",
  "iap.skinUploadPickaxe": "Upload pickaxe",
  "iap.skinClearPickaxe": "Clear pickaxe",
  "iap.skinSprites": "Sprite art",
  "iap.skinSpriteDefault": "Default look",
  "iap.skinSoundSamples": "Sample sounds",
  "iap.skinPickaxeSamples": "Sample pickaxes",
  "iap.skinClear": "Clear uploads",
  "iap.skinUploadsUnavailable": "Uploads are not available on this platform",

  // --- Shared UI ---------------------------------------------------------------
  "ui.close": "Close",
  "ui.areYouSure": "Are you sure?",
  "ui.confirm": "Confirm",
  "ui.cancel": "Cancel",
  "a11y.backspace": "Backspace",
  "a11y.clearAnswer": "Clear the whole answer",
  "a11y.submitAnswer": "Submit answer",
  "a11y.holdToMine": "Hold to mine",
  "a11y.gemPocket": "Mineral pocket: tap to collect +{bonus} minerals",
  "a11y.digit": "Digit {d}",
  "a11y.decimalPoint": "Decimal point",
  "a11y.decimalPointHint":
    "Only one decimal point, for money answers like 22.40",
  "a11y.holdToClear": "Hold to clear the whole answer",
  "a11y.closeSettings": "Close settings",
  "a11y.closeHint": "Close the hint",
  "a11y.settings": "Settings",

  // --- Footer misc -------------------------------------------------------------------
  "inquiries.subject": "Mines of Idle Doomath — feedback from a player",
  "a11y.inquiries": "Inquiries — opens your email app to contact the developer",
  "about.playStore": "📲 Play Store",
  "a11y.playStore":
    "Play Store — opens the Android store listing for this game",
  "share.achievement": "I earned '{name}' in Mines of Idle Doomath!",
  "a11y.shareAchievement": "Share achievement {name}",
  "a11y.mute": "Mute sound",
  "a11y.unmute": "Unmute sound",
} as const;

/** Every UI string key — derived from the English table (source of truth). */
export type TranslationKey = keyof typeof en;

/** Interpolation variables for `format`/`translate` ({name} placeholders). */
export type Vars = Record<string, string | number>;
