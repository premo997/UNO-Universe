'use strict';

//  VARIANT DEFINITIONS
const VARIANTS = [
  {
    id: 'classic',
    name: 'UNO Classic',
    icon: '🎴',
    desc: 'The original 1971 Mattel card game. 108 cards, Skip, Reverse, Draw Two, Wild, Wild Draw Four.',
    badge: 'Original',
    grad: 'linear-gradient(135deg,#ff6b6b,#fdcb6e)',
    tags: ['108 cards', 'Challenge W+4'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: false, sevenZero: false,
      forcePlay: false, challengeWild4: true, blankCards: false, swapHands: false,
      noBluffing: false, progressiveDraw: false, flipMode: false, dosMode: false,
      noMercy: false, attackMode: false, extraWilds: false
    }
  },
  {
    id: 'wild',
    name: 'UNO Wild',
    icon: '🌪️',
    desc: 'Extra Wild cards and a Wild Hit-2 card. More wilds in the deck, more chaos every turn!',
    badge: 'Wild',
    grad: 'linear-gradient(135deg,#a29bfe,#fd79a8)',
    tags: ['Extra Wilds', 'Wild Hit-2'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: false, sevenZero: false,
      forcePlay: false, challengeWild4: true, blankCards: false, swapHands: false,
      noBluffing: false, progressiveDraw: false, flipMode: false, dosMode: false,
      noMercy: false, attackMode: false, extraWilds: true
    }
  },
  {
    id: 'flip',
    name: 'UNO FLIP!',
    icon: '🔄',
    desc: 'Two-sided deck! Light side is normal. Flip card switches to the devastating Dark Side.',
    badge: '2019',
    grad: 'linear-gradient(135deg,#55efc4,#00cec9)',
    tags: ['Light / Dark side', 'Flip card', 'Draw 5', 'Skip All'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: false, sevenZero: false,
      forcePlay: false, challengeWild4: true, blankCards: false, swapHands: false,
      noBluffing: false, progressiveDraw: false, flipMode: true, dosMode: false,
      noMercy: false, attackMode: false, extraWilds: false
    }
  },
  {
    id: 'dos',
    name: 'UNO DOS',
    icon: '✌️',
    desc: 'Two discard piles! Match one card to each pile or two cards to one pile for bonus points.',
    badge: '2018',
    grad: 'linear-gradient(135deg,#fdcb6e,#e17055)',
    tags: ['2 discard piles', 'Number match bonus'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: false, sevenZero: false,
      forcePlay: false, challengeWild4: false, blankCards: false, swapHands: false,
      noBluffing: false, progressiveDraw: false, flipMode: false, dosMode: true,
      noMercy: false, attackMode: false, extraWilds: false
    }
  },
  {
    id: 'no_mercy',
    name: 'UNO No Mercy',
    icon: '💀',
    desc: 'Savage 2023 edition. Stack Draw 2 + Draw 4 indefinitely. Skip Everyone. No mercy.',
    badge: '2023',
    grad: 'linear-gradient(135deg,#2d3436,#636e72)',
    tags: ['Stack Draw cards', 'Skip Everyone', 'Force play', 'Progressive'],
    rules: {
      stackDraw2: true, stackDraw4: true, jumpIn: false, sevenZero: false,
      forcePlay: true, challengeWild4: true, blankCards: false, swapHands: false,
      noBluffing: false, progressiveDraw: true, flipMode: false, dosMode: false,
      noMercy: true, attackMode: false, extraWilds: false
    }
  },
  {
    id: 'attack',
    name: 'UNO Attack!',
    icon: '💥',
    desc: 'An electronic launcher replaces the draw pile. Press it and it may shoot 0–8 cards at you!',
    badge: 'Fan',
    grad: 'linear-gradient(135deg,#e17055,#d63031)',
    tags: ['Random launcher', '0–8 cards'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: false, sevenZero: false,
      forcePlay: false, challengeWild4: true, blankCards: false, swapHands: false,
      noBluffing: false, progressiveDraw: false, flipMode: false, dosMode: false,
      noMercy: false, attackMode: true, extraWilds: false
    }
  },
  {
    id: 'sevenzero',
    name: 'UNO 7-0',
    icon: '🔢',
    desc: 'Play a 7 to swap your hand with any opponent. Play a 0 to rotate all hands clockwise!',
    badge: 'House',
    grad: 'linear-gradient(135deg,#0984e3,#6c5ce7)',
    tags: ['7 = swap hands', '0 = rotate all'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: false, sevenZero: true,
      forcePlay: false, challengeWild4: true, blankCards: false, swapHands: false,
      noBluffing: false, progressiveDraw: false, flipMode: false, dosMode: false,
      noMercy: false, attackMode: false, extraWilds: false
    }
  },
  {
    id: 'jumpin',
    name: 'UNO Jump-In',
    icon: '🦘',
    desc: 'If you have the exact same card (color + value) as the top of the discard pile, play it instantly — out of turn!',
    badge: 'House',
    grad: 'linear-gradient(135deg,#00b894,#55efc4)',
    tags: ['Out-of-turn play', 'Exact match'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: true, sevenZero: false,
      forcePlay: false, challengeWild4: true, blankCards: false, swapHands: false,
      noBluffing: false, progressiveDraw: false, flipMode: false, dosMode: false,
      noMercy: false, attackMode: false, extraWilds: false
    }
  },
  {
    id: 'progressive',
    name: 'Progressive UNO',
    icon: '⛓️',
    desc: 'Stack Draw 2s on Draw 2s, and Draw 4s on Draw 4s. The pile keeps growing until someone can\'t stack!',
    badge: 'House',
    grad: 'linear-gradient(135deg,#b2bec3,#636e72)',
    tags: ['Stack Draw 2', 'Stack Draw 4'],
    rules: {
      stackDraw2: true, stackDraw4: true, jumpIn: false, sevenZero: false,
      forcePlay: false, challengeWild4: true, blankCards: false, swapHands: false,
      noBluffing: false, progressiveDraw: true, flipMode: false, dosMode: false,
      noMercy: false, attackMode: false, extraWilds: false
    }
  },
  {
    id: 'blank',
    name: 'UNO Blank Cards',
    icon: '📝',
    desc: 'Blank cards let whoever plays them invent a custom rule on the spot. Expect chaos.',
    badge: 'Creative',
    grad: 'linear-gradient(135deg,#fdcb6e,#fab1a0)',
    tags: ['Custom rules', 'Blank cards'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: false, sevenZero: false,
      forcePlay: false, challengeWild4: true, blankCards: true, swapHands: false,
      noBluffing: false, progressiveDraw: false, flipMode: false, dosMode: false,
      noMercy: false, attackMode: false, extraWilds: false
    }
  },
  {
    id: 'swap',
    name: 'UNO Swap Hands',
    icon: '🔀',
    desc: 'Adds the Wild Swap Hands card — give your entire hand to any opponent and take theirs!',
    badge: 'Official',
    grad: 'linear-gradient(135deg,#6c5ce7,#a29bfe)',
    tags: ['Wild Swap Hands'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: false, sevenZero: false,
      forcePlay: false, challengeWild4: true, blankCards: false, swapHands: true,
      noBluffing: false, progressiveDraw: false, flipMode: false, dosMode: false,
      noMercy: false, attackMode: false, extraWilds: false
    }
  },
  {
    id: 'nobluff',
    name: 'UNO No Bluffing',
    icon: '🕵️',
    desc: 'Wild Draw 4 may ONLY be played when you have no other matching card. A successful challenge always wins!',
    badge: 'Strict',
    grad: 'linear-gradient(135deg,#d63031,#fdcb6e)',
    tags: ['Strict W+4', 'Auto challenge'],
    rules: {
      stackDraw2: false, stackDraw4: false, jumpIn: false, sevenZero: false,
      forcePlay: false, challengeWild4: true, blankCards: false, swapHands: false,
      noBluffing: true, progressiveDraw: false, flipMode: false, dosMode: false,
      noMercy: false, attackMode: false, extraWilds: false
    }
  }
];

//  CARD UTILITIES
const COLORS = ['red', 'blue', 'green', 'yellow'];
let _cardId = 0;

function mkCard(color, value, type, darkSide = false) {
  return { id: _cardId++, color, value, type, darkSide };
}

function buildDeck(rules) {
  _cardId = 0;
  const deck = [];

  COLORS.forEach(color => {
    // Numbers 0–9 (one 0, two of 1–9)
    deck.push(mkCard(color, '0', 'number'));
    for (let n = 1; n <= 9; n++) {
      deck.push(mkCard(color, String(n), 'number'));
      deck.push(mkCard(color, String(n), 'number'));
    }
    // Action cards (two each)
    ['Skip', 'Reverse', 'Draw2'].forEach(a => {
      deck.push(mkCard(color, a, 'action'));
      deck.push(mkCard(color, a, 'action'));
    });
  });

  // Wild cards (four each)
  for (let i = 0; i < 4; i++) {
    deck.push(mkCard('wild', 'Wild', 'wild'));
    deck.push(mkCard('wild', 'Wild Draw4', 'wild'));
  }

  // Variant-specific cards
  if (rules.extraWilds) {
    for (let i = 0; i < 3; i++) deck.push(mkCard('wild', 'Wild', 'wild'));
    for (let i = 0; i < 3; i++) deck.push(mkCard('wild', 'Wild Hit2', 'wild'));
  }
  if (rules.swapHands) {
    for (let i = 0; i < 4; i++) deck.push(mkCard('wild', 'Wild Swap', 'wild'));
  }
  if (rules.blankCards) {
    for (let i = 0; i < 4; i++) deck.push(mkCard('wild', 'Blank', 'blank'));
  }
  if (rules.noMercy) {
    for (let i = 0; i < 3; i++) deck.push(mkCard('wild', 'Skip All', 'wild'));
  }

  // FLIP light side additions
  if (rules.flipMode) {
    COLORS.forEach(color => {
      deck.push(mkCard(color, 'Flip', 'action', false));
      deck.push(mkCard(color, 'Flip', 'action', false));
    });
    // Dark side cards
    for (let i = 0; i < 4; i++) {
      deck.push(mkCard('wild', 'Wild Draw Color', 'wild', true));
      deck.push(mkCard('wild', 'Wild Flip', 'wild', true));
    }
    COLORS.forEach(color => {
      deck.push(mkCard(color, 'Draw5', 'action', true));
      deck.push(mkCard(color, 'Draw5', 'action', true));
      deck.push(mkCard(color, 'Skip All', 'action', true));
      deck.push(mkCard(color, 'Skip All', 'action', true));
    });
  }

  return shuffle(deck);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function cardDisplaySymbol(card) {
  const symbols = {
    'Skip': '⊘', 'Reverse': '↺', 'Draw2': '+2',
    'Wild Draw4': '+4', 'Wild': '★', 'Flip': '⟳',
    'Draw5': '+5', 'Skip All': '⊗', 'Wild Draw Color': '🎨',
    'Wild Flip': '↺★', 'Wild Hit2': '★+2', 'Wild Swap': '⇌', 'Blank': '?'
  };
  return symbols[card.value] || card.value;
}

function cardPointValue(card) {
  if (card.type === 'number') return parseInt(card.value) || 0;
  if (card.type === 'action') return 20;
  if (card.type === 'wild' || card.type === 'blank') return 50;
  return 0;
}

 //  GAME STATE
let G = null; // active game state

//  GAME INITIALIZATION
function initGame(variantId, players) {
  const variant = VARIANTS.find(v => v.id === variantId);
  const rules = { ...variant.rules };

  // DOS mode has special init
  if (variantId === 'dos') {
    initDoSGame(variant, players);
    return;
  }

  const deck = buildDeck(rules);

  // Deal 7 cards per player
  const hands = players.map(() => []);
  for (let i = 0; i < 7; i++) {
    players.forEach((_, pi) => hands[pi].push(deck.pop()));
  }

  // First discard card: cannot be Wild or Draw card
  let topCard;
  do { topCard = deck.pop(); }
  while (topCard.type === 'wild' || topCard.value === 'Draw2' || topCard.value === 'Draw5');

  G = {
    variant, variantId, rules, players,
    deck,
    discard: [topCard],
    hands,
    currentPlayer: 0,
    direction: 1,          // 1 = clockwise, -1 = counter-clockwise
    currentColor: topCard.color,
    drawStack: 0,          // accumulated draw penalty (progressive/no-mercy)
    turnCount: 1,
    calledUno: new Array(players.length).fill(false),
    unoChallengeWindow: false,
    unoCalledBy: -1,
    darkSide: false,       // FLIP mode: are we on dark side?
    blankRules: [],
    scores: new Array(players.length).fill(0),
    waitingForColor: false,
    waitingForSwap: false,
    waitingForHandSwap: false,
    gameOver: false,
    skipStack: 0,          // Skip All counter
    lastPlayedCard: null,
    round: 1,
    dosMode: false,
    dosDiscard2: null,     // second discard pile for DOS
    humanIdx: players.findIndex(p => p.type === 'human'),
    totalScores: new Array(players.length).fill(0) // cumulative across rounds
  };

  showScreen('game');
  renderGame();
  addLog(`🎴 ${variant.name} started! ${players[0].name} goes first.`, 'important');

  // Apply first card effect without advancing turn
  applyFirstCardEffect(topCard);
  renderGame();

  if (!isHumanTurn()) setTimeout(aiTurn, 1200);
}

function initDoSGame(variant, players) {
  const deck = buildDeck({});
  const hands = players.map(() => []);
  for (let i = 0; i < 7; i++) players.forEach((_, pi) => hands[pi].push(deck.pop()));

  const discard1 = [deck.pop()];
  const discard2 = [deck.pop()];

  G = {
    variant, variantId: 'dos', rules: variant.rules, players,
    deck,
    discard: discard1,
    dosDiscard2: discard2,
    hands, currentPlayer: 0, direction: 1,
    currentColor: discard1[discard1.length - 1].color,
    drawStack: 0, turnCount: 1,
    calledUno: new Array(players.length).fill(false),
    unoChallengeWindow: false, unoCalledBy: -1,
    darkSide: false, blankRules: [], scores: new Array(players.length).fill(0),
    waitingForColor: false, waitingForSwap: false,
    gameOver: false, skipStack: 0, lastPlayedCard: null,
    round: 1, dosMode: true,
    humanIdx: players.findIndex(p => p.type === 'human'),
    totalScores: new Array(players.length).fill(0)
  };

  showScreen('game');
  renderGame();
  addLog('✌️ UNO DOS! Two discard piles — match cards to both or double up on one!', 'important');
  if (!isHumanTurn()) setTimeout(aiTurn, 1200);
}

/* Apply the starting card's effect once without advancing turn */
function applyFirstCardEffect(card) {
  switch (card.value) {
    case 'Skip':    G.currentPlayer = 1; break;
    case 'Reverse': G.direction = -1;    break;
    default:        break;
  }
}

 //  CARD LEGALITY CHECK
function canPlay(card, hand = null, ignoreDark = false) {
  if (G.gameOver) return false;
  const top = G.discard[G.discard.length - 1];
  const { rules, currentColor, drawStack, darkSide } = G;

  // Only show light/dark-appropriate cards
  if (rules.flipMode && !ignoreDark) {
    if (darkSide && !card.darkSide && card.type !== 'wild') return false;
    if (!darkSide && card.darkSide) return false;
  }

  // Progressive / No Mercy: if draw stack > 0, must stack
  if (drawStack > 0) {
    if (rules.progressiveDraw || rules.noMercy) {
      if (top.value === 'Draw2')      return card.value === 'Draw2';
      if (top.value === 'Wild Draw4') return card.value === 'Wild Draw4';
      if (rules.noMercy) {
        if (top.value === 'Draw2') return card.value === 'Draw2' || card.value === 'Wild Draw4';
      }
    }
    return false;
  }

  if (card.type === 'wild' || card.type === 'blank') return true;
  if (card.color === currentColor) return true;
  if (card.value === top.value)    return true;
  return false;
}

function getPlayable(playerIdx) {
  return G.hands[playerIdx].filter(c => canPlay(c));
}

/* No-Bluffing check: Wild Draw4 only legal if no other playable card */
function isWild4Legal(playerIdx) {
  const hand = G.hands[playerIdx];
  const hasOther = hand.some(c => c.value !== 'Wild Draw4' && canPlay(c));
  return !hasOther;
}

 //  PLAYING A CARD
function playCard(playerIdx, cardIdx, chosenColor = null) {
  if (G.gameOver) return;

  const hand  = G.hands[playerIdx];
  const card  = hand[cardIdx];
  const player = G.players[playerIdx];

  if (!canPlay(card)) {
    if (playerIdx === G.humanIdx) showToast('That card cannot be played right now.', 'red');
    return;
  }

  // No Bluffing: reject illegal Wild Draw4
  if (card.value === 'Wild Draw4' && G.rules.noBluffing) {
    if (!isWild4Legal(playerIdx)) {
      if (playerIdx === G.humanIdx) showToast('No Bluffing! You have another playable card.', 'red');
      return;
    }
  }

  // Remove card from hand
  hand.splice(cardIdx, 1);
  G.discard.push(card);
  G.lastPlayedCard = card;
  G.unoChallengeWindow = false;

  // UNO penalty: forgot to call UNO before playing second-to-last
  if (hand.length === 1 && !G.calledUno[playerIdx]) {
    if (player.type === 'human') {
      showToast('Forgot UNO! +2 penalty cards.', 'red');
      addLog(`${player.name} forgot to call UNO — draws 2 penalty cards!`, 'error');
      drawCards(playerIdx, 2);
    }
    // AI always calls UNO (handled in chooseAndPlayAiCard)
  }

  // Win condition
  if (hand.length === 0) {
    addLog(`🏆 ${player.name} played their last card!`, 'important');
    endRound(playerIdx);
    return;
  }

  G.calledUno[playerIdx] = false;

  const colorStr = card.color !== 'wild' ? card.color + ' ' : '';
  addLog(`${player.name} played <b>${colorStr}${card.value}</b>`);

  applyCardEffect(card, true, playerIdx, chosenColor);
}

//  CARD EFFECTS
function applyCardEffect(card, advanceTurn, playerIdx, chosenColor) {
  const { rules } = G;
  let skipNext = false;

  // Set active color
  if (card.color !== 'wild') G.currentColor = card.color;

  switch (card.value) {
    /* ── Number cards ── */
    case '7':
      if (rules.sevenZero) {
        if (G.players[playerIdx].type === 'human') {
          showHandSwapPicker(playerIdx);
          return;
        } else {
          aiHandSwap(playerIdx);
        }
      }
      break;

    case '0':
      if (rules.sevenZero) {
        rotateAllHands();
        addLog('0 played — all hands rotate!', 'important');
      }
      break;

    /* ── Action cards ── */
    case 'Skip':
      skipNext = true;
      break;

    case 'Skip All':
      G.skipStack = G.players.length - 2; // skip everyone else
      skipNext = true;
      addLog('Skip All! Everyone else is skipped!', 'important');
      break;

    case 'Reverse':
      G.direction *= -1;
      addLog(`Direction reversed! Now going ${G.direction === 1 ? '→' : '←'}`, 'important');
      if (G.players.length === 2) skipNext = true; // 2-player: reverse = skip
      break;

    case 'Draw2':
      if (rules.progressiveDraw || rules.noMercy) {
        G.drawStack += 2;
        addLog(`Draw stack: ${G.drawStack}!`, 'error');
      } else {
        const nxt = nextPlayerIdx();
        drawCards(nxt, 2);
        addLog(`${G.players[nxt].name} draws 2!`, 'error');
        skipNext = true;
      }
      break;

    case 'Draw5': // FLIP dark side
      {
        const nxt = nextPlayerIdx();
        drawCards(nxt, 5);
        addLog(`${G.players[nxt].name} draws 5! (Dark side)`, 'error');
        skipNext = true;
      }
      break;

    case 'Flip':
      G.darkSide = !G.darkSide;
      addLog(`FLIP! Now on ${G.darkSide ? '🌑 DARK' : '☀️ LIGHT'} side!`, 'important');
      break;

    /* ── Wild cards ── */
    case 'Wild':
    case 'Wild Hit2':
      if (chosenColor) {
        G.currentColor = chosenColor;
      } else if (G.players[playerIdx].type === 'ai') {
        G.currentColor = aiChooseColor(playerIdx);
      } else {
        showColorPicker(false, playerIdx, advanceTurn, skipNext);
        return;
      }
      if (card.value === 'Wild Hit2') {
        const nxt = nextPlayerIdx();
        drawCards(nxt, 2);
        addLog(`${G.players[nxt].name} draws 2! (Wild Hit-2)`, 'error');
        skipNext = true;
      }
      addLog(`Color changed to ${G.currentColor}!`, 'important');
      break;

    case 'Wild Draw4':
      if (chosenColor) {
        G.currentColor = chosenColor;
      } else if (G.players[playerIdx].type === 'ai') {
        G.currentColor = aiChooseColor(playerIdx);
      } else {
        showColorPicker(true, playerIdx, advanceTurn, skipNext);
        return;
      }
      if (rules.progressiveDraw || rules.noMercy) {
        G.drawStack += 4;
        addLog(`Draw stack: ${G.drawStack}! (Wild Draw 4)`, 'error');
      } else {
        const nxt = nextPlayerIdx();
        drawCards(nxt, 4);
        addLog(`${G.players[nxt].name} draws 4!`, 'error');
        skipNext = true;
      }
      addLog(`Color changed to ${G.currentColor}!`, 'important');
      break;

    case 'Wild Swap':
      if (G.players[playerIdx].type === 'human') {
        showSwapPicker(playerIdx, advanceTurn);
        return;
      } else {
        aiWildSwap(playerIdx);
      }
      break;

    case 'Wild Flip':
      if (chosenColor) {
        G.currentColor = chosenColor;
      } else if (G.players[playerIdx].type === 'ai') {
        G.currentColor = aiChooseColor(playerIdx);
      } else {
        showColorPicker(false, playerIdx, advanceTurn, skipNext, true);
        return;
      }
      G.darkSide = !G.darkSide;
      addLog(`Wild Flip! Color: ${G.currentColor}, side: ${G.darkSide ? 'DARK' : 'LIGHT'}!`, 'important');
      break;

    case 'Wild Draw Color':
      // Next player draws until they get a card of the current color
      if (chosenColor) {
        G.currentColor = chosenColor;
      } else if (G.players[playerIdx].type === 'ai') {
        G.currentColor = aiChooseColor(playerIdx);
      } else {
        showColorPicker(false, playerIdx, advanceTurn, skipNext, false, true);
        return;
      }
      {
        const nxt = nextPlayerIdx();
        let drawn = 0;
        while (drawn < 25) {
          if (G.deck.length === 0) reshuffleDeck();
          const drawnCard = G.deck.pop();
          G.hands[nxt].push(drawnCard);
          drawn++;
          if (drawnCard.color === G.currentColor) break;
        }
        addLog(`${G.players[nxt].name} draws ${drawn} until a ${G.currentColor} card!`, 'error');
        skipNext = true;
      }
      break;

    case 'Blank':
      if (G.players[playerIdx].type === 'human') {
        const rule = prompt('You played a BLANK card! Invent a rule:', 'Everyone with red cards draws 1');
        if (rule) {
          G.blankRules.push(rule);
          addLog(`Custom rule: "${rule}"`, 'important');
        }
      } else {
        const aiRules = ['Draw 1 extra card per turn', 'Say the card value before playing', 'No skips for 2 turns'];
        const rule = aiRules[Math.floor(Math.random() * aiRules.length)];
        G.blankRules.push(rule);
        addLog(`${G.players[playerIdx].name} invents rule: "${rule}"`, 'important');
      }
      break;
  }

  // Resolve draw stack if next player cannot stack
  if (G.drawStack > 0 && advanceTurn) {
    resolveDrawStack(skipNext, advanceTurn);
    return;
  }

  if (advanceTurn) advanceTurnLogic(skipNext);
}

function resolveDrawStack(skipNext, advanceTurn) {
  const nxt = nextPlayerIdx(G.currentPlayer, skipNext ? 2 : 1);
  const canStack = G.hands[nxt].some(c => canPlay(c));
  if (!canStack) {
    addLog(`${G.players[nxt].name} cannot stack — draws ${G.drawStack} cards!`, 'error');
    drawCards(nxt, G.drawStack);
    G.drawStack = 0;
    // Skip the player who just drew
    advanceTurnLogic(true, skipNext);
  } else {
    // Next player may stack — their turn
    advanceTurnLogic(skipNext);
  }
}

//  TURN MANAGEMENT
function nextPlayerIdx(from = G.currentPlayer, steps = 1) {
  return ((from + G.direction * steps) % G.players.length + G.players.length) % G.players.length;
}

function advanceTurnLogic(skipCurrent = false, extraSkip = false) {
  let steps = 1;
  if (skipCurrent) steps = 2;

  // Handle Skip Stack (Skip All)
  if (G.skipStack > 0) {
    steps += G.skipStack;
    G.skipStack = 0;
  }

  G.currentPlayer = nextPlayerIdx(G.currentPlayer, steps - 1);
  G.turnCount++;

  // Expire stale UNO calls
  G.calledUno.forEach((v, i) => {
    if (v && G.hands[i].length !== 1) G.calledUno[i] = false;
  });

  renderGame();
  updateScoreOverlay();

  // Jump-In window for non-current human players
  if (G.rules.jumpIn) setTimeout(checkJumpIn, 300);

  if (!isHumanTurn() && !G.gameOver) {
    const delay = 900 + Math.random() * 700;
    setTimeout(aiTurn, delay);
  }
}

function isHumanTurn() {
  return G && G.players[G.currentPlayer].type === 'human';
}

  //  DRAW CARDS
function drawCards(playerIdx, count) {
  for (let i = 0; i < count; i++) {
    if (G.deck.length === 0) reshuffleDeck();
    if (G.deck.length === 0) break;
    G.hands[playerIdx].push(G.deck.pop());
  }
}

function reshuffleDeck() {
  if (G.discard.length <= 1) return;
  const top = G.discard.pop();
  G.deck = shuffle(G.discard.map(c => c));
  G.discard = [top];
  addLog('Deck reshuffled from discard pile.', 'important');
}

//  HUMAN ACTIONS
function humanPlayCard(cardIdx) {
  if (!G || G.gameOver) return;
  if (!isHumanTurn()) { showToast("It's not your turn!", 'red'); return; }
  if (G.waitingForColor || G.waitingForSwap || G.waitingForHandSwap) return;

  const card = G.hands[G.humanIdx][cardIdx];
  if (!canPlay(card)) { showToast('That card cannot be played!', 'red'); return; }

  playCard(G.currentPlayer, cardIdx, null);
}

function humanDrawCard() {
  if (!G || G.gameOver) return;
  if (!isHumanTurn()) { showToast("It's not your turn!", 'red'); return; }
  if (G.waitingForColor || G.waitingForSwap) return;

  // If draw stack is active, draw the stack
  if (G.drawStack > 0 && (G.rules.progressiveDraw || G.rules.noMercy)) {
    addLog(`You draw ${G.drawStack} cards!`, 'error');
    drawCards(G.humanIdx, G.drawStack);
    G.drawStack = 0;
    advanceTurnLogic(false);
    return;
  }

  // Attack mode: press launcher
  if (G.rules.attackMode) {
    humanAttackLaunch();
    return;
  }

  // Normal draw
  const hand = G.hands[G.humanIdx];
  const beforeLen = hand.length;
  drawCards(G.humanIdx, 1);
  addLog('You drew a card.');

  const newCard = hand[hand.length - 1];

  // In classic UNO: after drawing, if the new card is playable you MAY play it
  if (canPlay(newCard)) {
    showToast('Drew a playable card! Click it to play or click elsewhere to pass.', 'green');
    renderGame();
    // Player decides — we don't auto-advance; their next click or pass button will
    // We add a temporary "Pass" option
    showPassOption();
  } else {
    // Not playable — end turn
    advanceTurnLogic(false);
  }
}

function showPassOption() {
  const existing = document.getElementById('passBtn');
  if (existing) existing.remove();
  const btn = document.createElement('button');
  btn.id = 'passBtn';
  btn.className = 'action-btn';
  btn.textContent = 'Pass Turn';
  btn.style.cssText = 'background:rgba(255,255,255,0.06);color:var(--text2);border-color:var(--border2);';
  btn.onclick = () => { btn.remove(); advanceTurnLogic(false); };
  document.getElementById('actionBar').appendChild(btn);
}

function humanAttackLaunch() {
  const count = Math.floor(Math.random() * 9); // 0–8
  if (count === 0) {
    addLog('💥 LAUNCH! ...click... Nothing ejected!', 'important');
    showToast('Lucky! Launcher misfired — 0 cards!', 'green');
  } else {
    drawCards(G.humanIdx, count);
    addLog(`💥 LAUNCH! ${count} card${count !== 1 ? 's' : ''} shot at you!`, 'error');
    showToast(`💥 ${count} cards launched!`, 'red');
  }
  advanceTurnLogic(false);
}

function callUno() {
  if (!G || G.gameOver) return;
  const hand = G.hands[G.humanIdx];
  if (hand.length <= 2) {
    G.calledUno[G.humanIdx] = true;
    G.unoChallengeWindow = true;
    G.unoCalledBy = G.humanIdx;
    showToast('UNO! 🎉', 'gold');
    addLog(`${G.players[G.humanIdx].name} calls UNO!`, 'important');
    renderGame();
  } else {
    showToast(`You have ${hand.length} cards — wait until you have 1 or 2!`, 'red');
  }
}

function challengeUno() {
  if (!G || !G.unoChallengeWindow || G.unoCalledBy === -1) {
    showToast('No valid UNO to challenge!', 'red');
    return;
  }
  const target = G.unoCalledBy;
  if (G.hands[target].length === 1) {
    // Challenge failed: challenger draws 2
    showToast('Challenge failed! UNO was valid.', 'red');
    addLog(`UNO challenge failed — ${G.players[G.humanIdx].name} draws 2!`, 'error');
    drawCards(G.humanIdx, 2);
  } else {
    // Challenge success: target draws 4
    showToast('Challenge success!', 'green');
    addLog(`${G.players[target].name} must draw 4!`, 'important');
    drawCards(target, 4);
    G.calledUno[target] = false;
  }
  G.unoChallengeWindow = false;
  G.unoCalledBy = -1;
  renderGame();
}

function sortHand() {
  if (!G) return;
  G.hands[G.humanIdx].sort((a, b) => {
    const co = ['red', 'blue', 'green', 'yellow', 'wild'];
    const ci = co.indexOf(a.color) - co.indexOf(b.color);
    if (ci !== 0) return ci;
    const av = isNaN(a.value) ? 100 : parseInt(a.value);
    const bv = isNaN(b.value) ? 100 : parseInt(b.value);
    return av - bv;
  });
  renderGame();
}

//  JUMP-IN RULE
function checkJumpIn() {
  if (!G || G.gameOver || !G.rules.jumpIn) return;
  const top = G.discard[G.discard.length - 1];

  // Check all human players who are NOT the current player
  G.players.forEach((p, i) => {
    if (i === G.currentPlayer || p.type !== 'human') return;
    const exact = G.hands[i].filter(c => c.value === top.value && c.color === top.color);
    if (exact.length > 0) {
      showJumpInPrompt(i, exact[0]);
    }
  });
}

function showJumpInPrompt(playerIdx, card) {
  const existing = document.getElementById('jumpInPrompt');
  if (existing) existing.remove();

  const el = document.createElement('div');
  el.id = 'jumpInPrompt';
  el.className = 'special-prompt-overlay';
  el.innerHTML = `
    <div class="sp-title">🦘 Jump In!</div>
    <div class="sp-desc">${G.players[playerIdx].name}: You have an exact match!</div>
    <div class="sp-btns">
      <button class="sp-btn sp-confirm" onclick="doJumpIn(${playerIdx})">Jump In!</button>
      <button class="sp-btn" onclick="document.getElementById('jumpInPrompt').remove()">Pass</button>
    </div>`;
  document.body.appendChild(el);
  setTimeout(() => el?.remove(), 6000);
}

function doJumpIn(playerIdx) {
  document.getElementById('jumpInPrompt')?.remove();
  const top = G.discard[G.discard.length - 1];
  const hand = G.hands[playerIdx];
  const idx = hand.findIndex(c => c.value === top.value && c.color === top.color);
  if (idx === -1) return;

  G.currentPlayer = playerIdx;
  addLog(`${G.players[playerIdx].name} JUMPS IN!`, 'important');
  playCard(playerIdx, idx, null);
}

//  HAND SWAP MECHANICS
function showHandSwapPicker(playerIdx) {
  G.waitingForHandSwap = true;
  const el = document.createElement('div');
  el.id = 'handSwapPrompt';
  el.className = 'special-prompt-overlay';

  const btnHtml = G.players
    .map((p, i) => {
      if (i === playerIdx) return '';
      return `<button class="sp-btn sp-confirm" onclick="doHandSwap(${playerIdx},${i})">${p.name} (${G.hands[i].length})</button>`;
    })
    .join('');

  el.innerHTML = `<div class="sp-title">7 — Swap Hands</div><div class="sp-desc">Choose a player to swap with:</div><div class="sp-btns">${btnHtml}</div>`;
  document.body.appendChild(el);
}

function doHandSwap(playerIdx, targetIdx) {
  document.getElementById('handSwapPrompt')?.remove();
  G.waitingForHandSwap = false;
  const tmp = G.hands[playerIdx];
  G.hands[playerIdx] = G.hands[targetIdx];
  G.hands[targetIdx] = tmp;
  addLog(`${G.players[playerIdx].name} swapped hands with ${G.players[targetIdx].name}!`, 'important');
  advanceTurnLogic(false);
}

function aiHandSwap(playerIdx) {
  // AI: swap with player who has fewest cards
  let target = -1, minCards = Infinity;
  G.players.forEach((_, i) => {
    if (i !== playerIdx && G.hands[i].length < minCards) {
      minCards = G.hands[i].length;
      target = i;
    }
  });
  if (target === -1) return;
  const tmp = G.hands[playerIdx];
  G.hands[playerIdx] = G.hands[target];
  G.hands[target] = tmp;
  addLog(`${G.players[playerIdx].name} (AI) swapped hands with ${G.players[target].name}!`, 'important');
}

function showSwapPicker(playerIdx, advanceTurn) {
  G.waitingForSwap = true;
  const el = document.createElement('div');
  el.id = 'swapPrompt';
  el.className = 'special-prompt-overlay';

  const btnHtml = G.players
    .map((p, i) => {
      if (i === playerIdx) return '';
      return `<button class="sp-btn sp-confirm" onclick="doWildSwap(${playerIdx},${i},${advanceTurn})">${p.name} (${G.hands[i].length})</button>`;
    })
    .join('');

  el.innerHTML = `<div class="sp-title">🔀 Wild Swap</div><div class="sp-desc">Swap your hand with:</div><div class="sp-btns">${btnHtml}</div>`;
  document.body.appendChild(el);
}

function doWildSwap(playerIdx, targetIdx, advanceTurn) {
  document.getElementById('swapPrompt')?.remove();
  G.waitingForSwap = false;
  const tmp = G.hands[playerIdx];
  G.hands[playerIdx] = G.hands[targetIdx];
  G.hands[targetIdx] = tmp;
  addLog(`${G.players[playerIdx].name} swapped hands with ${G.players[targetIdx].name}! (Wild Swap)`, 'important');
  if (advanceTurn) advanceTurnLogic(false);
}

function aiWildSwap(playerIdx) {
  let target = -1, minCards = Infinity;
  G.players.forEach((_, i) => {
    if (i !== playerIdx && G.hands[i].length < minCards) {
      minCards = G.hands[i].length;
      target = i;
    }
  });
  if (target === -1) return;
  const tmp = G.hands[playerIdx];
  G.hands[playerIdx] = G.hands[target];
  G.hands[target] = tmp;
  addLog(`${G.players[playerIdx].name} (AI) Wild Swapped with ${G.players[target].name}!`, 'important');
}

function rotateAllHands() {
  if (G.direction === 1) {
    const first = G.hands.shift();
    G.hands.push(first);
  } else {
    const last = G.hands.pop();
    G.hands.unshift(last);
  }
}

//  COLOR PICKER
function showColorPicker(isWild4, playerIdx, advanceTurn, skipNext, isWildFlip = false, isDrawColor = false) {
  G.waitingForColor = true;
  const existing = document.getElementById('colorPickerOverlay');
  if (existing) existing.remove();

  const el = document.createElement('div');
  el.id = 'colorPickerOverlay';
  el.className = 'color-picker-overlay';
  el.innerHTML = `
    <div class="color-picker-box">
      <div class="color-picker-title">Choose a Color</div>
      <div class="color-btns">
        ${['red','blue','green','yellow'].map(c => `
          <button class="color-pick-btn cpb-${c}" onclick="colorChosen('${c}',${isWild4},${playerIdx},${advanceTurn},${skipNext},${isWildFlip},${isDrawColor})">
            <span class="color-pick-label">${c.charAt(0).toUpperCase() + c.slice(1)}</span>
          </button>`).join('')}
      </div>
    </div>`;
  document.body.appendChild(el);
}

function colorChosen(color, isWild4, playerIdx, advanceTurn, skipNext, isWildFlip, isDrawColor) {
  document.getElementById('colorPickerOverlay')?.remove();
  G.waitingForColor = false;
  G.currentColor = color;
  addLog(`Color chosen: ${color}!`, 'important');

  if (isWildFlip) {
    G.darkSide = !G.darkSide;
    addLog(`Wild Flip! Now on ${G.darkSide ? 'DARK' : 'LIGHT'} side!`, 'important');
  }

  if (isDrawColor) {
    const nxt = nextPlayerIdx();
    let drawn = 0;
    while (drawn < 25) {
      if (G.deck.length === 0) reshuffleDeck();
      const drawnCard = G.deck.pop();
      G.hands[nxt].push(drawnCard);
      drawn++;
      if (drawnCard.color === color) break;
    }
    addLog(`${G.players[nxt].name} draws ${drawn} until a ${color} card!`, 'error');
    skipNext = true;
  } else if (isWild4) {
    if (G.rules.progressiveDraw || G.rules.noMercy) {
      G.drawStack += 4;
      addLog(`Draw stack: ${G.drawStack}!`, 'error');
    } else {
      const nxt = nextPlayerIdx();
      drawCards(nxt, 4);
      addLog(`${G.players[nxt].name} draws 4!`, 'error');
      skipNext = true;
    }
  }

  if (advanceTurn) {
    if (G.drawStack > 0 && (G.rules.progressiveDraw || G.rules.noMercy)) {
      resolveDrawStack(skipNext, advanceTurn);
    } else {
      advanceTurnLogic(skipNext);
    }
  }

  renderGame();
}

//  AI LOGIC
function aiTurn() {
  if (!G || G.gameOver || isHumanTurn()) return;

  const playerIdx = G.currentPlayer;
  const player    = G.players[playerIdx];
  const hand      = G.hands[playerIdx];

  renderGame(true); // show "thinking" state

  setTimeout(() => {
    if (!G || G.gameOver) return;

    // Attack mode
    if (G.rules.attackMode) {
      const playable = getPlayable(playerIdx);
      if (playable.length === 0) {
        aiAttackLaunch(playerIdx);
        return;
      }
      chooseAndPlayAiCard(playerIdx, playable);
      return;
    }

    // Draw stack with no ability to stack → must draw
    if (G.drawStack > 0 && (G.rules.progressiveDraw || G.rules.noMercy)) {
      const stackCards = getPlayable(playerIdx);
      if (stackCards.length > 0) {
        // AI stacks
        const card = stackCards[0];
        const idx = hand.indexOf(card);
        if (hand.length === 2) {
          G.calledUno[playerIdx] = true;
          G.unoChallengeWindow = true;
          G.unoCalledBy = playerIdx;
          addLog(`${player.name}: UNO!`, 'important');
        }
        playCard(playerIdx, idx, card.type === 'wild' ? aiChooseColor(playerIdx) : null);
      } else {
        drawCards(playerIdx, G.drawStack);
        addLog(`${player.name} draws ${G.drawStack} cards!`, 'error');
        G.drawStack = 0;
        advanceTurnLogic(false);
      }
      return;
    }

    const playable = getPlayable(playerIdx);

    if (playable.length === 0) {
      // Draw 1 card
      const beforeLen = hand.length;
      drawCards(playerIdx, 1);
      addLog(`${player.name} draws a card.`);
      const newCard = hand[hand.length - 1];
      if (canPlay(newCard)) {
        // AI plays newly drawn card
        setTimeout(() => {
          if (!G || G.gameOver) return;
          if (hand.length === 2) {
            G.calledUno[playerIdx] = true;
            G.unoChallengeWindow = true;
            G.unoCalledBy = playerIdx;
            addLog(`${player.name}: UNO!`, 'important');
          }
          playCard(playerIdx, hand.length - 1, newCard.type === 'wild' ? aiChooseColor(playerIdx) : null);
        }, 600);
      } else {
        advanceTurnLogic(false);
      }
      return;
    }

    chooseAndPlayAiCard(playerIdx, playable);
  }, 700 + Math.random() * 400);
}

function chooseAndPlayAiCard(playerIdx, playable) {
  const player = G.players[playerIdx];
  const hand   = G.hands[playerIdx];

  // Strategy: prefer action cards, wilds last; avoid Wild Draw4 if alternatives exist
  const actions  = playable.filter(c => c.type === 'action' && c.value !== 'Skip All');
  const skipAll  = playable.filter(c => c.value === 'Skip All');
  const wilds    = playable.filter(c => c.type === 'wild' && c.value !== 'Wild Draw4');
  const draw4s   = playable.filter(c => c.value === 'Wild Draw4');
  const numbers  = playable.filter(c => c.type === 'number');

  let best;

  // If AI has 2 cards (playing → 1 card = win), pick anything
  const willWin = hand.length === 2;

  if (willWin) {
    // Pick highest-value card to maximize points opponent can't score
    best = [...playable].sort((a, b) => cardPointValue(b) - cardPointValue(a))[0];
  } else if (actions.length)  best = actions[Math.floor(Math.random() * actions.length)];
  else if (wilds.length)      best = wilds[0];
  else if (numbers.length)    best = numbers[Math.floor(Math.random() * numbers.length)];
  else if (draw4s.length)     best = draw4s[0];
  else if (skipAll.length)    best = skipAll[0];
  else                        best = playable[0];

  const cardIdx = hand.indexOf(best);

  // UNO call before playing second-to-last card
  if (hand.length === 2) {
    G.calledUno[playerIdx] = true;
    G.unoChallengeWindow = true;
    G.unoCalledBy = playerIdx;
    addLog(`${player.name}: UNO!`, 'important');
  }

  playCard(playerIdx, cardIdx, best.type === 'wild' ? aiChooseColor(playerIdx) : null);
}

function aiChooseColor(playerIdx) {
  const hand = G.hands[playerIdx];
  const counts = { red: 0, blue: 0, green: 0, yellow: 0 };
  hand.forEach(c => { if (counts[c.color] !== undefined) counts[c.color]++; });
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] || 'red';
}

function aiAttackLaunch(playerIdx) {
  const count = Math.floor(Math.random() * 9);
  if (count === 0) {
    addLog(`${G.players[playerIdx].name} launches — misfire! 0 cards.`, 'important');
  } else {
    drawCards(playerIdx, count);
    addLog(`${G.players[playerIdx].name} draws ${count} cards from launcher!`, 'error');
  }
  advanceTurnLogic(false);
}

//  DOS GAME — SPECIAL LOGIC
function dosCanPlayToPile(card, pile) {
  const top = pile[pile.length - 1];
  if (card.color === top.color) return true;
  if (card.value === top.value && card.type === 'number') return true;
  if (card.type === 'wild') return true;
  return false;
}

//  END OF ROUND / SCORING
function endRound(winnerIdx) {
  G.gameOver = true;

  // Calculate points: winner gets sum of all other players' hand values
  let roundPts = 0;
  G.hands.forEach((hand, i) => {
    if (i === winnerIdx) return;
    hand.forEach(c => { roundPts += cardPointValue(c); });
  });

  G.scores[winnerIdx] = (G.scores[winnerIdx] || 0) + roundPts;
  G.totalScores[winnerIdx] = (G.totalScores[winnerIdx] || 0) + roundPts;

  showWinScreen(winnerIdx, roundPts);
}

function showWinScreen(winnerIdx, roundPts) {
  const winner = G.players[winnerIdx];
  const el = document.getElementById('win-screen');

  document.getElementById('winTitle').textContent = `${winner.name} Wins!`;
  document.getElementById('winSubtitle').textContent =
    `Scored ${roundPts} points this round`;

  // Build score table
  const fsc = document.getElementById('finalScoreCard');
  fsc.innerHTML = '<div class="fsc-title">Round Summary</div>' +
    G.players.map((p, i) => {
      const isWinner = i === winnerIdx;
      return `<div class="fsc-row ${isWinner ? 'fsc-winner-row' : ''}">
        <span class="fsc-name" style="${isWinner ? 'color:var(--gold);font-weight:900;' : ''}">${isWinner ? '🏆 ' : ''}${p.name}${p.type === 'ai' ? ' 🤖' : ''}</span>
        <span class="fsc-pts">+${isWinner ? roundPts : 0}</span>
      </div>`;
    }).join('') +
    `<div class="fsc-row" style="margin-top:0.5rem;border-top:1px solid var(--border-gold);padding-top:0.5rem;">
      <span style="color:var(--text2);font-size:0.82rem;">Total points scored</span>
      <span class="fsc-pts">${roundPts}</span>
    </div>`;

  el.classList.add('active');
  spawnConfetti();
}

function spawnConfetti() {
  const colors = ['#ff6b6b','#74b9ff','#55efc4','#fdcb6e','#a29bfe','#fd79a8','#ffeaa7','#00cec9'];
  const shapes = ['2px','50%','0'];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'confetti';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size  = 6 + Math.random() * 10;
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      top: -80px;
      width: ${size}px;
      height: ${size * (0.6 + Math.random())}px;
      background: ${color};
      border-radius: ${shapes[Math.floor(Math.random() * shapes.length)]};
      animation-duration: ${2.5 + Math.random() * 3.5}s;
      animation-delay: ${Math.random() * 2}s;
      z-index: 750;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6500);
  }
}

//  RENDERING
function renderGame(aiThinking = false) {
  if (!G) return;

  // Header
  document.getElementById('gameTitleBar').textContent = G.variant.name;
  document.getElementById('turnNum').textContent = `Turn ${G.turnCount}`;
  document.getElementById('deckCountNum').textContent = G.deck.length;

  const dirEl = document.getElementById('directionArrow');
  if (dirEl) {
    dirEl.textContent = '→';
    dirEl.classList.toggle('ccw', G.direction === -1);
  }

  // Color dot
  const colorDot = document.getElementById('activeColorDot');
  const colorMap = {
    red: '#E53935', blue: '#1E88E5', green: '#43A047',
    yellow: '#FDD835', wild: '#6c5ce7'
  };
  if (colorDot) {
    const c = colorMap[G.currentColor] || '#6c5ce7';
    colorDot.style.background = c;
    colorDot.style.boxShadow  = `0 0 15px ${c}80`;
  }

  // Players strip
  renderPlayersStrip(aiThinking);

  // Opponent hands (face-down cards above table)
  renderOpponentHands();

  // Discard pile
  const discardEl = document.getElementById('discardPileWrap');
  if (discardEl) {
    const top = G.discard[G.discard.length - 1];
    discardEl.innerHTML = top ? buildCardHTML(top, false, false, false) : '<div class="uno-card face-down" style="opacity:0.3;"><div class="face-down-pattern"></div></div>';
  }

  // DOS second pile
  if (G.dosMode && G.dosDiscard2) {
    const dp2 = document.getElementById('discardPile2Wrap');
    if (dp2) {
      const top2 = G.dosDiscard2[G.dosDiscard2.length - 1];
      dp2.innerHTML = top2 ? buildCardHTML(top2, false, false, false) : '';
    }
  }

  // Draw stack banner
  const dsb = document.getElementById('drawStackBanner');
  if (dsb) {
    if (G.drawStack > 0) {
      dsb.textContent = `⛓ DRAW STACK: ${G.drawStack} cards!`;
      dsb.classList.add('visible');
    } else {
      dsb.classList.remove('visible');
    }
  }

  // Dark side banner (FLIP)
  const darkBanner = document.getElementById('darkSideBanner');
  if (darkBanner) {
    if (G.rules.flipMode) {
      darkBanner.textContent = G.darkSide ? '🌑 DARK SIDE ACTIVE' : '☀️ LIGHT SIDE';
      darkBanner.classList.toggle('visible', true);
    } else {
      darkBanner.classList.remove('visible');
    }
  }

  // Action buttons
  const isHuman  = isHumanTurn();
  const humanHand = G.hands[G.humanIdx] || [];

  const drawBtn = document.getElementById('drawBtn');
  const unoBtn  = document.getElementById('unoBtn');
  const challBtn = document.getElementById('challengeBtn');

  if (drawBtn) {
    drawBtn.disabled = !isHuman || G.gameOver;
    if (G.drawStack > 0) drawBtn.textContent = `Draw ${G.drawStack} 😱`;
    else if (G.rules.attackMode) drawBtn.textContent = '💥 Launch!';
    else drawBtn.textContent = 'Draw Card';
  }
  if (unoBtn)   unoBtn.disabled   = !isHuman || G.gameOver || humanHand.length > 2 || G.calledUno[G.humanIdx];
  if (challBtn) challBtn.disabled = !G.unoChallengeWindow || G.unoCalledBy === G.humanIdx || G.unoCalledBy === -1;

  // Player hand
  renderPlayerHand(isHuman, humanHand);
}

function renderPlayersStrip(aiThinking = false) {
  const strip = document.getElementById('playersStrip');
  if (!strip) return;

  const avatarColors = ['#ff6b6b','#74b9ff','#55efc4','#fdcb6e','#a29bfe','#fd79a8','#b2bec3','#ffeaa7'];

  strip.innerHTML = G.players.map((p, i) => {
    const isActive = i === G.currentPlayer && !G.gameOver;
    const isUno    = G.hands[i].length === 1;
    const called   = G.calledUno[i];
    const ac       = avatarColors[i % avatarColors.length];
    const thinking = aiThinking && isActive && p.type === 'ai';

    return `<div class="player-chip ${isActive ? 'active-player' : ''} ${isUno && !called ? 'uno-alert' : ''}">
      <div class="chip-avatar" style="background:${ac};color:#000;">${p.name[0].toUpperCase()}</div>
      <div class="chip-name">${p.name}</div>
      <div class="chip-count">${G.hands[i].length}</div>
      ${p.type === 'ai' ? '<span class="chip-badge ai-badge">AI</span>' : ''}
      ${isUno && !called ? '<span class="chip-badge uno-badge">UNO!</span>' : ''}
      ${called ? '<span class="chip-badge called-badge">Called!</span>' : ''}
      ${thinking ? '<span style="font-size:0.62rem;color:var(--text3);">thinking...</span>' : ''}
    </div>`;
  }).join('');
}

function renderOpponentHands() {
  const container = document.getElementById('opponentHandsRow');
  if (!container) return;

  container.innerHTML = G.players.map((p, i) => {
    if (i === G.humanIdx) return '';
    const isActive = i === G.currentPlayer;
    const cardCount = G.hands[i].length;
    const maxShow = Math.min(cardCount, 12);
    const extra = cardCount > 12 ? cardCount - 12 : 0;

    const cardsHtml = Array(maxShow).fill(0)
      .map(() => '<div class="opp-mini-card"></div>').join('') +
      (extra > 0 ? `<span class="opp-extra-count">+${extra}</span>` : '');

    return `<div class="opp-hand">
      <div class="opp-hand-label ${isActive ? 'active' : ''}">${p.name}${isActive ? ' ▶' : ''}</div>
      <div class="opp-cards-row">${cardsHtml}</div>
    </div>`;
  }).join('');
}

function renderPlayerHand(isHuman, humanHand) {
  const handWrap = document.getElementById('handCardsWrap');
  if (!handWrap) return;

  handWrap.innerHTML = humanHand.map((card, i) => {
    const playable = isHuman && canPlay(card);
    return buildCardHTML(card, true, playable, true, i);
  }).join('');

  const countEl = document.getElementById('handCount');
  if (countEl) countEl.textContent = `${humanHand.length} card${humanHand.length !== 1 ? 's' : ''}`;
}

//  CARD HTML BUILDER
function buildCardHTML(card, inHand = false, playable = false, showClick = false, cardIdx = -1) {
  const sym    = cardDisplaySymbol(card);
  const isDark = card.darkSide && G && G.darkSide;

  let colorClass;
  if (isDark) {
    colorClass = { red:'dark-card-red', blue:'dark-card-blue', green:'dark-card-green', yellow:'dark-card-yellow', wild:'dark-card-wild' }[card.color] || 'card-wild';
  } else {
    colorClass = { red:'card-red', blue:'card-blue', green:'card-green', yellow:'card-yellow', wild:'card-wild' }[card.color] || 'card-wild';
  }

  const classes = [
    'uno-card',
    colorClass,
    inHand ? 'in-hand' : '',
    playable && !G.gameOver ? 'playable' : '',
    !playable && inHand ? 'not-playable' : ''
  ].filter(Boolean).join(' ');

  const clickAttr = showClick && playable && !G.gameOver && cardIdx >= 0
    ? `onclick="humanPlayCard(${cardIdx})" role="button" tabindex="0" onkeydown="if(event.key==='Enter')humanPlayCard(${cardIdx})"`
    : '';

  return `<div class="${classes}" ${clickAttr} title="${card.color} ${card.value}">
    <div class="card-oval"></div>
    <div class="card-inner-frame"></div>
    <div class="card-corner corner-tl">${sym}</div>
    <div class="card-symbol">${sym}</div>
    <div class="card-corner corner-br">${sym}</div>
  </div>`;
}

//  SCORE OVERLAY
function updateScoreOverlay() {
  const el = document.getElementById('scoreOverlay');
  if (!el || !G) return;
  el.innerHTML = '<div class="score-overlay-title">Scores</div>' +
    G.players.map((p, i) =>
      `<div class="score-row"><span class="score-player">${p.name}</span><span class="score-pts">${G.scores[i]}</span></div>`
    ).join('');
}

//  LOG
function addLog(msg, type = '') {
  const log = document.getElementById('gameLog');
  if (!log) return;
  const el = document.createElement('div');
  el.className = `log-line ${type ? 'log-' + type : ''}`;
  el.innerHTML = msg;
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
  if (log.children.length > 60) log.removeChild(log.firstChild);
}

//  TOAST
function showToast(msg, type = '') {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

//  SCREEN MANAGEMENT
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function exitGame() {
  G = null;
  // Cleanup
  document.querySelectorAll('.special-prompt-overlay, #colorPickerOverlay, #passBtn, .confetti').forEach(e => e.remove());
  document.getElementById('win-screen').classList.remove('active');
  showScreen('lobby');
  renderScoreOverlay_clear();
}

function renderScoreOverlay_clear() {
  const el = document.getElementById('scoreOverlay');
  if (el) el.innerHTML = '';
}

function playAgain() {
  document.getElementById('win-screen').classList.remove('active');
  document.querySelectorAll('.confetti').forEach(e => e.remove());
  if (G) {
    const players   = [...G.players];
    const variantId = G.variantId;
    const scores    = [...G.scores];
    G = null;
    document.getElementById('gameLog').innerHTML = '';
    initGame(variantId, players);
    // Restore cumulative scores
    if (G) G.scores = scores;
  } else {
    exitGame();
  }
}

//  LOBBY — VARIANT CARD RENDERING
function buildLobby() {
  const grid = document.getElementById('variantsGrid');
  if (!grid) return;

  grid.innerHTML = VARIANTS.map(v => `
    <div class="variant-card" style="--vc-grad:${v.grad}" onclick="openSetupModal('${v.id}')" role="button" tabindex="0"
      onkeydown="if(event.key==='Enter')openSetupModal('${v.id}')">
      <div class="vc-badge">${v.badge}</div>
      <span class="vc-icon">${v.icon}</span>
      <span class="vc-name">${v.name}</span>
      <span class="vc-desc">${v.desc}</span>
      <div class="vc-rules-tags">${v.tags.map(t => `<span class="vc-tag">${t}</span>`).join('')}</div>
    </div>`
  ).join('');
}

//  SETUP MODAL
let _currentVariantId = '';

function openSetupModal(variantId) {
  _currentVariantId = variantId;
  const v = VARIANTS.find(x => x.id === variantId);

  const existing = document.getElementById('setupModal');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'setupModal';

  const rulesHtml = buildRulesHtml(v.rules);

  overlay.innerHTML = `
    <div class="modal">
      <div class="modal-title">${v.icon} ${v.name}</div>
      <div class="modal-subtitle">${v.desc}</div>

      <div class="form-group">
        <label class="form-label">Number of Players</label>
        <select id="playerCountSelect" onchange="refreshPlayerRows()">
          ${[2,3,4,5,6,7,8].map(n => `<option value="${n}"${n === 4 ? ' selected' : ''}>${n} Players</option>`).join('')}
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Players</label>
        <div class="player-rows-container" id="playerRowsContainer"></div>
      </div>

      <div class="rules-info-panel">${rulesHtml}</div>

      <div class="btn-row">
        <button class="btn btn-outline" onclick="document.getElementById('setupModal').remove()">Cancel</button>
        <button class="btn btn-outline" onclick="showRulesModal('${variantId}')">📋 Rules</button>
        <button class="btn btn-gold" onclick="startGame()">▶ Play!</button>
      </div>
    </div>`;

  document.body.appendChild(overlay);
  refreshPlayerRows();
}

function buildRulesHtml(rules) {
  const active = [];
  if (rules.stackDraw2)     active.push('<strong>Stack Draw 2:</strong> Draw 2s can be stacked.');
  if (rules.stackDraw4)     active.push('<strong>Stack Draw 4:</strong> Wild Draw 4s can be stacked.');
  if (rules.jumpIn)         active.push('<strong>Jump-In:</strong> Exact matches can be played out of turn.');
  if (rules.sevenZero)      active.push('<strong>7-0:</strong> 7 = swap hands, 0 = rotate all hands.');
  if (rules.forcePlay)      active.push('<strong>Force Play:</strong> Must play if you can after drawing.');
  if (rules.challengeWild4) active.push('<strong>Challenge W+4:</strong> Next player can challenge Wild Draw 4.');
  if (rules.noBluffing)     active.push('<strong>No Bluffing:</strong> Wild Draw 4 only legal if no other play exists.');
  if (rules.blankCards)     active.push('<strong>Blank Cards:</strong> Invent custom rules on the spot.');
  if (rules.swapHands)      active.push('<strong>Swap Hands:</strong> Wild Swap Hands card included.');
  if (rules.flipMode)       active.push('<strong>FLIP Mode:</strong> Two-sided deck with light and dark sides.');
  if (rules.dosMode)        active.push('<strong>DOS Mode:</strong> Two discard piles simultaneously.');
  if (rules.noMercy)        active.push('<strong>No Mercy:</strong> Progressive draws, Skip All, brutal penalties.');
  if (rules.attackMode)     active.push('<strong>Attack Mode:</strong> Launcher fires 0–8 cards randomly.');
  if (rules.extraWilds)     active.push('<strong>Extra Wilds:</strong> More Wild cards and Wild Hit-2 cards.');
  if (rules.progressiveDraw && !rules.noMercy) active.push('<strong>Progressive:</strong> Draw cards stack until someone can\'t match.');
  return active.length ? active.join('<br>') : 'Standard UNO rules.';
}

function refreshPlayerRows() {
  const count = parseInt(document.getElementById('playerCountSelect').value);
  const container = document.getElementById('playerRowsContainer');
  const avatarColors = ['#ff6b6b','#74b9ff','#55efc4','#fdcb6e','#a29bfe','#fd79a8','#b2bec3','#ffeaa7'];

  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const row = document.createElement('div');
    row.className = 'player-row';

    const defaultType = i === 0 ? 'human' : 'ai';
    const defaultName = i === 0 ? 'You' : `AI ${i}`;

    row.innerHTML = `
      <div class="player-num-badge" style="background:${avatarColors[i % avatarColors.length]}">${i + 1}</div>
      <input type="text" placeholder="Player ${i + 1} name" value="${defaultName}" maxlength="14">
      <div class="type-toggle">
        <button class="type-toggle-btn ${defaultType === 'human' ? 'active-human' : ''}" data-type="human" onclick="setPlayerType(this,'human')">👤 Human</button>
        <button class="type-toggle-btn ${defaultType === 'ai' ? 'active-ai' : ''}" data-type="ai" onclick="setPlayerType(this,'ai')">🤖 AI</button>
      </div>`;
    container.appendChild(row);
  }
}

function setPlayerType(btn, type) {
  const toggle = btn.closest('.type-toggle');
  toggle.querySelectorAll('.type-toggle-btn').forEach(b => {
    b.classList.remove('active-human', 'active-ai');
  });
  btn.classList.add(type === 'human' ? 'active-human' : 'active-ai');

  const input = toggle.closest('.player-row').querySelector('input');
  if (type === 'human' && (input.value.startsWith('AI') || input.value === '')) {
    input.value = 'You';
  } else if (type === 'ai' && input.value === 'You') {
    const rows = document.querySelectorAll('.player-row');
    const idx  = Array.from(rows).indexOf(toggle.closest('.player-row'));
    input.value = `AI ${idx}`;
  }
}

function startGame() {
  const rows = document.querySelectorAll('#playerRowsContainer .player-row');
  const players = Array.from(rows).map(row => {
    const name = row.querySelector('input').value.trim() || 'Player';
    const activeBtn = row.querySelector('.type-toggle-btn.active-human, .type-toggle-btn.active-ai');
    const type = activeBtn && activeBtn.dataset.type === 'human' ? 'human' : 'ai';
    return { name, type };
  });

  const humanCount = players.filter(p => p.type === 'human').length;
  if (humanCount === 0) {
    showToast('At least one human player is required!', 'red');
    return;
  }
  if (players.length < 2) {
    showToast('Need at least 2 players!', 'red');
    return;
  }

  document.getElementById('setupModal').remove();
  initGame(_currentVariantId, players);
}

//  RULES REFERENCE MODAL
function showRulesModal(variantId) {
  const v = VARIANTS.find(x => x.id === variantId);
  const existing = document.getElementById('rulesModal');
  if (existing) existing.remove();

  const rulesContent = buildDetailedRules(v);

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'rulesModal';
  overlay.innerHTML = `
    <div class="modal">
      <div class="modal-title">${v.icon} ${v.name} Rules</div>
      <div class="rules-modal-body">${rulesContent}</div>
      <div class="btn-row">
        <button class="btn btn-outline" onclick="document.getElementById('rulesModal').remove()">Close</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
}

function buildDetailedRules(v) {
  const common = `
    <div class="rules-section-title">Basic Rules (All Variants)</div>
    <ul class="rules-list">
      <li>Each player starts with <strong>7 cards</strong>.</li>
      <li>On your turn, play a card matching the <strong>color or value</strong> of the top discard card.</li>
      <li>If you cannot play, <strong>draw 1 card</strong>. You may then play it if it matches.</li>
      <li>Wild cards can be played anytime and let you choose the new color.</li>
      <li>When you have <strong>2 cards left</strong>, press <strong>UNO!</strong> before playing your card.</li>
      <li>Forgetting to call UNO before someone catches you = <strong>draw 2 penalty</strong>.</li>
      <li>First player to empty their hand <strong>wins the round</strong>.</li>
      <li>Winner scores points equal to the <strong>sum of all opponents' remaining cards</strong>:<br>
          Number cards = face value | Action cards = 20 pts | Wild cards = 50 pts.</li>
      <li>Official game target: <strong>500 points</strong> total wins the game.</li>
    </ul>`;

  const variantSpecific = {
    classic: `<div class="rules-section-title">Classic Specific</div>
      <ul class="rules-list">
        <li><strong>Wild Draw Four:</strong> Next player draws 4 and loses their turn. Can be challenged.</li>
        <li><strong>Challenge:</strong> If challenged and the Wild Draw Four was illegal (player had a matching card), the player who played it draws 4. Otherwise the challenger draws 6.</li>
        <li>The first discard card cannot be a Wild or Draw card.</li>
      </ul>`,
    flip: `<div class="rules-section-title">FLIP Specific</div>
      <ul class="rules-list">
        <li><strong>Flip card:</strong> Reverses the deck to the other side. All cards change!</li>
        <li><strong>Light Side:</strong> Normal UNO cards. Draw Two, Skip, Reverse, Wild, Wild Draw Four.</li>
        <li><strong>Dark Side:</strong> Draw Five (next player draws 5), Skip Everyone (everyone skipped until your next turn), Wild Draw Color (next player draws until they get the chosen color), Wild Flip (choose color + flip deck).</li>
        <li>Dark side cards can only be played when on the dark side.</li>
      </ul>`,
    dos: `<div class="rules-section-title">DOS Specific</div>
      <ul class="rules-list">
        <li><strong>Two Discard Piles.</strong> On your turn you must play at least 1 card.</li>
        <li>Play 1 card to either pile if it matches color or number.</li>
        <li>Play 2 cards to one pile if their combined value equals the top card's value — then everyone else draws 1!</li>
        <li>Wild (#) cards can match any number but not color.</li>
        <li>If you match color on both piles in one turn, everyone else draws 1.</li>
        <li>Cannot play: draw 2 cards.</li>
        <li>Call DOS when you have 2 cards. Forget = draw 2 penalty.</li>
      </ul>`,
    no_mercy: `<div class="rules-section-title">No Mercy Specific</div>
      <ul class="rules-list">
        <li><strong>Stack Draw 2:</strong> Counter a Draw 2 with another Draw 2. The stack grows!</li>
        <li><strong>Stack Draw 4:</strong> Counter a Wild Draw 4 with another Wild Draw 4.</li>
        <li><strong>Mixed Stacking:</strong> Draw 2 can also be countered with a Wild Draw 4.</li>
        <li><strong>Skip Everyone:</strong> Wild card that skips ALL other players for one full round.</li>
        <li><strong>Force Play:</strong> You MUST play a card if you can — no strategic drawing.</li>
        <li>When a player cannot stack, they take the ENTIRE accumulated draw pile.</li>
      </ul>`,
    sevenzero: `<div class="rules-section-title">7-0 Specific</div>
      <ul class="rules-list">
        <li><strong>Play a 7:</strong> Swap your entire hand with any one player of your choice.</li>
        <li><strong>Play a 0:</strong> All players pass their hands clockwise (direction of play). Nobody gets to choose.</li>
        <li>These rules trigger immediately when the card is played.</li>
        <li>All other Classic rules apply.</li>
      </ul>`,
    jumpin: `<div class="rules-section-title">Jump-In Specific</div>
      <ul class="rules-list">
        <li>If you hold a card that is an <strong>exact match</strong> (same color AND same value) as the top of the discard pile, you may play it immediately — even out of turn!</li>
        <li>After jumping in, play continues from you in the normal direction.</li>
        <li>The player whose turn you interrupted loses their turn.</li>
        <li>You can only jump in with an exact match — same color AND same value.</li>
      </ul>`,
    progressive: `<div class="rules-section-title">Progressive Specific</div>
      <ul class="rules-list">
        <li>When a Draw 2 is played, the next player can play another Draw 2 instead of drawing.</li>
        <li>Draw 4s can similarly be stacked onto Draw 4s.</li>
        <li>The stack accumulates until a player cannot match. That player draws ALL accumulated cards.</li>
        <li>Draw 2s and Draw 4s cannot be stacked on each other — they must match type.</li>
      </ul>`,
    blank: `<div class="rules-section-title">Blank Cards Specific</div>
      <ul class="rules-list">
        <li>4 Blank Wild cards are included in the deck.</li>
        <li>When played, the player who played it <strong>invents a rule</strong> on the spot.</li>
        <li>Rules should be reasonable and enforceable. Examples: "Everyone with red cards draws 1", "No saying the word UNO for 3 turns", "Reverse all Draw cards".</li>
        <li>Rules persist for the rest of the game unless another Blank card overrides them.</li>
      </ul>`,
    swap: `<div class="rules-section-title">Swap Hands Specific</div>
      <ul class="rules-list">
        <li>Four <strong>Wild Swap Hands</strong> cards are added to the deck.</li>
        <li>When played, you choose a color AND select any one opponent to swap hands with.</li>
        <li>Beware: if you play Wild Swap Hands with 1 card in your hand, you might gain a massive hand!</li>
        <li>After swapping, play continues as normal with the chosen color.</li>
      </ul>`,
    nobluff: `<div class="rules-section-title">No Bluffing Specific</div>
      <ul class="rules-list">
        <li>Wild Draw Four may ONLY be played when you have NO other card that matches the current color or value.</li>
        <li>If you play it illegally and are challenged successfully, you draw 4 instead of your challenger.</li>
        <li>In this variant, a successful challenge is guaranteed if you had another playable card.</li>
        <li>The AI enforces this strictly — the game checks legality before allowing the play.</li>
      </ul>`,
    attack: `<div class="rules-section-title">Attack! Specific</div>
      <ul class="rules-list">
        <li>There is no normal draw pile. Instead, a <strong>card launcher</strong> (simulated here) replaces it.</li>
        <li>When you must draw, press the Launch button. It fires between <strong>0 and 8 cards</strong> randomly.</li>
        <li>0 cards = lucky misfire! You drew nothing. Turn passes.</li>
        <li>Hit and Trade: Special card makes you press the launcher AND trade hands with another player.</li>
        <li>All standard action cards (Skip, Reverse, Draw 2) still apply normally.</li>
      </ul>`,
    wild: `<div class="rules-section-title">Wild Specific</div>
      <ul class="rules-list">
        <li>Extra Wild cards are shuffled into the deck for more frequent wild plays.</li>
        <li><strong>Wild Hit-2:</strong> Choose a color AND the next player draws 2 and loses their turn.</li>
        <li>All other Classic rules apply.</li>
      </ul>`
  };

  return common + (variantSpecific[v.id] || '');
}

//  KEYBOARD SHORTCUTS
document.addEventListener('keydown', e => {
  if (!G || G.gameOver) return;
  const k = e.key.toLowerCase();
  if (k === 'u') callUno();
  if (k === 'd') humanDrawCard();
  if (k === 's') sortHand();
  if (k === 'escape') {
    document.querySelectorAll('#colorPickerOverlay, #jumpInPrompt, #handSwapPrompt, #swapPrompt').forEach(el => el.remove());
    G.waitingForColor = G.waitingForSwap = G.waitingForHandSwap = false;
  }
});

/* Block default right-click in game */
document.addEventListener('contextmenu', e => {
  if (document.getElementById('game').classList.contains('active')) e.preventDefault();
});

//  INIT
document.addEventListener('DOMContentLoaded', () => {
  buildLobby();
});