import { rounds } from './quiz-data.js';

const $ = (id) => document.getElementById(id);
const setupScreen = $('setup-screen');
const teamList = $('team-list');
const addTeam = $('add-team');
const startQuiz = $('start-quiz');
const quizScreen = $('quiz-screen');
const finalScreen = $('final-screen');
const winnerLabel = $('winner-label');
const winnerList = $('winner-list');
const winnerPoints = $('winner-points');
const finalList = $('final-list');
const roundIntro = $('round-intro');
const beginRound = $('begin-round');
const introNumber = $('intro-number');
const introTitle = $('intro-title');
const introDescription = $('intro-description');
const questionScreen = $('question-screen');
const roundResults = $('round-results');
const scoreboardList = $('scoreboard-list');
const resultsTitle = $('results-title');
const scoreStatus = $('score-status');
const scoreEntry = $('score-entry');
const backToQuestions = $('back-to-questions');
const teamSelections = $('team-selections');
const selectionStatus = $('selection-status');
const revealScores = $('reveal-scores');
const nextRound = $('next-round');
const roundTitle = $('round-title');
const progress = $('progress');
const roundTrackFill = $('round-track-fill');
const prompt = $('prompt');
const choices = $('choices');
const choiceHint = $('choice-hint');
const promptReveal = $('prompt-reveal');
const revealHint = $('reveal-hint');
const questionVideo = $('question-video');
const note = $('note');
const answerArea = $('answer-area');
const answer = $('answer');
const answerMedia = $('answer-media');
const prevButton = $('prev-button');
const nextButton = $('next-button');

// These introductions are deliberately presenter-safe: the outdoor objective is
// explained in person, never copied from the question data onto the screen.
const presentations = {
  'kerst-wereldwijd': {
    intro: 'Een wereldreis langs bijzondere kersttradities. Kies het juiste antwoord; de bonusvraag onthul je met een klik.',
    cue: 'Kersttradities · Kies een antwoord',
  },
  'songs-en-memes': {
    intro: 'Speel de fragmenten af en laat de teams meezingen of het vervolg raden.',
    cue: 'Stop de banden · Speel het fragment af',
  },
  'outdoor-objective': {
    intro: 'Tijd voor een andere uitdaging! De presentator legt de opdracht en de puntentelling mondeling uit.',
    cue: 'Buitenronde · Luister naar de presentator',
  },
  'trump-of-cartoon': {
    intro: 'Wie zei het? Raad bij elk citaat of het van Trump of een tekenfilmfiguur komt.',
    cue: 'Wie zei het? · Ontmasker de spreker',
  },
  'boma-quotes': {
    intro: 'Maak de uitspraak af. Activeer de quote om het vervolg te onthullen.',
    cue: 'Boma · Vul de quote aan',
  },
};

const teams = [];
let roundIndex = 0;
let itemIndex = 0;
let phase = 'setup'; // setup, intro, question, results, final
let lastRevealedRound = -1;
// Correct selections are stored per round, per question, per team. They are
// editable until reveal; the outdoor round instead uses presenter-awarded points.
const selections = rounds.map((round) => round.items.map(() => new Set()));
const extraBonuses = new Set();
const outdoorPoints = new Map();

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function showPhase(nextPhase) {
  phase = nextPhase;
  setupScreen.hidden = phase !== 'setup';
  quizScreen.hidden = phase === 'setup' || phase === 'final';
  finalScreen.hidden = phase !== 'final';
  roundIntro.hidden = phase !== 'intro';
  questionScreen.hidden = phase !== 'question';
  roundResults.hidden = phase !== 'results';
  if (phase !== 'setup' && phase !== 'final') {
    const round = rounds[roundIndex];
    roundTitle.textContent = round.title;
    progress.textContent = `Ronde ${roundIndex + 1} van ${rounds.length}`;
    roundTrackFill.style.width = `${((roundIndex + 1) / rounds.length) * 100}%`;
    quizScreen.dataset.round = round.id;
    quizScreen.dataset.phase = phase;
  }
}

function renderScoreboard(animate = false) {
  const label = element('p', lastRevealedRound < 0
    ? 'Nog geen scores onthuld'
    : `Laatste ronde: ${rounds[lastRevealedRound].title}`);
  const list = document.createElement('div');
  for (const team of teams) {
    const row = document.createElement('div');
    row.className = 'score-row';
    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) row.classList.add('is-revealing');
    row.append(
      element('strong', team.name, 'score-row__name'),
      element('span', `Laatste ronde: ${lastRevealedRound < 0 ? '—' : team.points[lastRevealedRound]}`, 'score-row__points'),
      element('span', `Totaal: ${team.points.slice(0, lastRevealedRound + 1).reduce((sum, points) => sum + points, 0)}`, 'score-row__total'),
    );
    list.append(row);
  }
  scoreboardList.replaceChildren(label, list);
}

// The team form is owned by this module; no team names are ever interpreted as HTML.
const teamForm = document.createElement('form');
teamForm.className = 'team-row';
const nameLabel = element('label', 'Teamnaam');
const nameInput = document.createElement('input');
nameInput.name = 'team-name';
nameInput.required = true;
nameInput.maxLength = 100;
nameLabel.append(nameInput);
const participantsLabel = element('label', 'Deelnemers (één per regel of gescheiden door komma’s)');
const participantsInput = document.createElement('textarea');
participantsInput.name = 'participants';
participantsInput.required = true;
participantsLabel.append(participantsInput);
const teamError = element('p', '');
teamError.setAttribute('role', 'alert');
teamForm.append(nameLabel, participantsLabel, teamError);
setupScreen.prepend(teamForm);
addTeam.type = 'button';

function addTeamFromForm() {
  if (phase !== 'setup') return;
  const name = nameInput.value.trim();
  const participants = participantsInput.value.split(/[,\n]/).map((part) => part.trim()).filter(Boolean);
  if (!name || participants.length === 0) {
    teamError.textContent = 'Vul een teamnaam en minstens één deelnemer in.';
    return;
  }
  if (teams.some((team) => team.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
    teamError.textContent = 'Deze teamnaam bestaat al. Kies een andere naam.';
    return;
  }
  teamError.textContent = '';
  teams.push({ name, participants, points: [] });
  const row = document.createElement('div');
  row.className = 'team-row';
  row.append(element('strong', name), element('span', participants.join(', ')));
  teamList.append(row);
  nameInput.value = '';
  participantsInput.value = '';
  startQuiz.disabled = false;
  nameInput.focus();
}
teamForm.addEventListener('submit', (event) => {
  event.preventDefault();
  addTeamFromForm();
});
addTeam.addEventListener('click', addTeamFromForm);
startQuiz.disabled = true;
startQuiz.addEventListener('click', () => {
  if (phase !== 'setup' || !teams.length || !rounds.length) return;
  renderScoreboard();
  renderIntro();
});

function renderIntro() {
  showPhase('intro');
  const round = rounds[roundIndex];
  introNumber.textContent = `Ronde ${roundIndex + 1} van ${rounds.length}`;
  introTitle.textContent = round.title;
  introDescription.textContent = presentations[round.id]?.intro ?? 'De volgende ronde begint zo.';
  beginRound.disabled = false;
}

beginRound.addEventListener('click', () => {
  if (phase !== 'intro') return;
  itemIndex = 0;
  renderQuestion();
});

function renderQuestion() {
  showPhase('question');
  const round = rounds[roundIndex];
  const item = round.items[itemIndex];
  progress.textContent = `Ronde ${roundIndex + 1} van ${rounds.length} · Vraag ${itemIndex + 1} van ${round.items.length}`;
  const cue = questionScreen.querySelector('.question-block .section-label');
  if (cue) cue.textContent = presentations[round.id]?.cue ?? 'De vraag';
  // The outdoor objective is presenter-only, even if its data changes later.
  const outdoor = round.id === 'outdoor-objective';
  const visiblePrompt = outdoor ? 'De presentator legt deze ronde mondeling uit.' : item.prompt;
  const hasAnswer = !outdoor && Boolean(item.answer);
  const hasChoices = !outdoor && Boolean(item.choices?.length);
  const canRevealPrompt = hasAnswer && !hasChoices;
  prompt.textContent = visiblePrompt;
  prompt.hidden = canRevealPrompt;
  promptReveal.textContent = visiblePrompt;
  promptReveal.hidden = !canRevealPrompt;
  promptReveal.setAttribute('aria-expanded', 'false');
  promptReveal.setAttribute('aria-disabled', 'false');
  answer.textContent = hasAnswer ? item.answer : '';
  answerMedia.replaceChildren();
  answerArea.hidden = true;
  choices.replaceChildren();
  for (const choice of hasChoices ? item.choices : []) {
    const option = document.createElement('li');
    const button = element('button', choice, 'choice');
    button.type = 'button';
    button.addEventListener('click', () => {
      if (!answerArea.hidden) return;
      for (const other of choices.querySelectorAll('button')) {
        other.disabled = true;
        if (other.textContent === item.answer) other.classList.add('choice--correct');
      }
      button.classList.add(choice === item.answer ? 'choice--selected-correct' : 'choice--wrong');
      answerArea.hidden = false;
    });
    option.append(button);
    choices.append(option);
  }
  choices.hidden = !hasChoices;
  choiceHint.hidden = !hasChoices;
  revealHint.hidden = !canRevealPrompt;
  renderQuestionVideo(outdoor ? null : item);
  note.textContent = outdoor ? 'De opdracht verschijnt niet op het scherm.' : (item.note ?? '');
  note.hidden = !note.textContent;
  renderTeamSelections();
  prevButton.disabled = itemIndex === 0;
  nextButton.textContent = itemIndex === round.items.length - 1 ? 'Naar de resultaten →' : 'Volgende vraag →';
  nextButton.disabled = false;
}

function renderQuestionVideo(item) {
  questionVideo.replaceChildren();
  questionVideo.hidden = !item?.youtubeUrl;
  if (!item?.youtubeUrl) return;

  const video = new URL(item.youtubeUrl);
  const link = element('a', 'Open op YouTube');
  link.href = video.href;
  link.target = '_blank';
  link.rel = 'noopener';

  if (location.protocol === 'https:' || location.protocol === 'http:') {
    const videoId = video.searchParams.get('v') ?? video.pathname.split('/').at(-1);
    const embed = new URL(`https://www.youtube.com/embed/${videoId}`);
    const start = Number.parseInt(video.searchParams.get('t'), 10);
    if (start > 0) embed.searchParams.set('start', start);
    const player = document.createElement('iframe');
    player.src = embed.href;
    player.title = `YouTube: ${item.prompt}`;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allowFullscreen = true;
    questionVideo.append(player);
  }
  questionVideo.append(link);
}

promptReveal.addEventListener('click', () => {
  if (phase !== 'question' || promptReveal.hidden || !answerArea.hidden) return;
  const { answerGif } = rounds[roundIndex].items[itemIndex];
  if (answerGif) {
    const image = document.createElement('img');
    image.className = 'answer-gif';
    image.alt = '';
    image.addEventListener('error', () => image.remove(), { once: true });
    image.src = answerGif;
    answerMedia.append(image);
  }
  answerArea.hidden = false;
  promptReveal.setAttribute('aria-expanded', 'true');
  promptReveal.setAttribute('aria-disabled', 'true');
});
prevButton.addEventListener('click', () => {
  if (phase !== 'question' || itemIndex === 0) return;
  itemIndex--;
  renderQuestion();
});
nextButton.addEventListener('click', () => {
  if (phase !== 'question' || !validateOutdoorPoints()) return;
  if (itemIndex < rounds[roundIndex].items.length - 1) {
    itemIndex++;
    renderQuestion();
  } else {
    renderResults();
  }
});

function renderTeamSelections() {
  const outdoor = rounds[roundIndex].id === 'outdoor-objective';
  const bonus = rounds[roundIndex].id === 'songs-en-memes' && itemIndex === 12;
  const fieldset = document.createElement('fieldset');
  fieldset.className = 'team-selections__group';
  fieldset.append(element('legend', outdoor ? 'Punten volgens de presentator' : 'Welke ploegen hadden het juist?'));
  for (const [index, team] of teams.entries()) {
    if (outdoor) {
      const label = element('label', `${team.name} · punten`);
      const input = document.createElement('input');
      input.type = 'number';
      input.min = '0';
      input.step = '1';
      input.required = true;
      input.value = outdoorPoints.get(index) ?? '0';
      input.addEventListener('input', () => {
        outdoorPoints.set(index, input.value);
        selectionStatus.textContent = '';
      });
      label.append(input);
      fieldset.append(label);
    } else {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = selections[roundIndex][itemIndex].has(index);
      input.addEventListener('change', () => {
        if (input.checked) selections[roundIndex][itemIndex].add(index);
        else selections[roundIndex][itemIndex].delete(index);
      });
      label.append(input, document.createTextNode(team.name));
      fieldset.append(label);
      if (bonus) {
        const extra = document.createElement('label');
        const bonusInput = document.createElement('input');
        bonusInput.type = 'checkbox';
        bonusInput.checked = extraBonuses.has(index);
        bonusInput.addEventListener('change', () => {
          if (bonusInput.checked) extraBonuses.add(index);
          else extraBonuses.delete(index);
        });
        extra.append(bonusInput, document.createTextNode(`${team.name} · extra adje-bonuspunt`));
        fieldset.append(extra);
      }
    }
  }
  teamSelections.replaceChildren(fieldset);
  selectionStatus.textContent = '';
}

function validateOutdoorPoints() {
  if (rounds[roundIndex].id !== 'outdoor-objective') return true;
  for (const input of teamSelections.querySelectorAll('input')) {
    const value = input.value;
    if (!input.validity.valid || !/^(0|[1-9]\d*)$/.test(value) || !Number.isSafeInteger(Number(value))) {
      selectionStatus.textContent = 'Vul voor elke ploeg een geheel, niet-negatief aantal punten in.';
      input.reportValidity();
      return false;
    }
  }
  return true;
}

function roundPoints(teamIndex) {
  if (rounds[roundIndex].id === 'outdoor-objective') return Number(outdoorPoints.get(teamIndex) ?? 0);
  return selections[roundIndex].reduce((sum, selected) => sum + Number(selected.has(teamIndex)), 0)
    + Number(rounds[roundIndex].id === 'songs-en-memes' && extraBonuses.has(teamIndex));
}

function renderResults() {
  showPhase('results');
  resultsTitle.textContent = `Punten voor ronde ${roundIndex + 1}`;
  scoreStatus.textContent = '';
  scoreEntry.replaceChildren();
  backToQuestions.disabled = false;
  revealScores.disabled = false;
  nextRound.disabled = true;
  nextRound.textContent = roundIndex === rounds.length - 1 ? 'Bekijk de eindstand →' : 'Volgende ronde →';
}

backToQuestions.addEventListener('click', () => {
  if (phase !== 'results' || lastRevealedRound >= roundIndex) return;
  itemIndex = rounds[roundIndex].items.length - 1;
  renderQuestion();
});

revealScores.addEventListener('click', () => {
  if (phase !== 'results' || lastRevealedRound >= roundIndex) return;
  const points = teams.map((team, index) => roundPoints(index));
  if (points.some((value, index) => !Number.isSafeInteger(value)
    || !Number.isSafeInteger(teams[index].points.reduce((sum, previous) => sum + previous, value)))) {
    scoreStatus.textContent = 'De puntentelling is te hoog. Controleer de invoer bij de vragen.';
    return;
  }
  for (const [index, team] of teams.entries()) {
    team.points[roundIndex] = points[index];
    scoreEntry.append(element('p', `${team.name} — ${points[index]} punten`, 'round-result-row'));
  }
  lastRevealedRound = roundIndex;
  revealScores.disabled = true;
  backToQuestions.disabled = true;
  renderScoreboard(true);
  scoreStatus.textContent = 'Punten onthuld! De tussenstand is bijgewerkt.';
  nextRound.disabled = false;
});

function renderFinal() {
  // All totals come from revealed rounds only; tied teams share their rank.
  const standings = teams.map((team) => ({
    name: team.name,
    total: team.points.slice(0, lastRevealedRound + 1).reduce((sum, points) => sum + points, 0),
  })).sort((a, b) => b.total - a.total);
  const leaders = standings.filter((team) => team.total === standings[0].total);
  winnerLabel.textContent = leaders.length === 1 ? 'De winnaar ✦' : 'Gedeelde eerste plaats ✦';
  winnerList.replaceChildren(...leaders.map((team) => element('h3', team.name, 'winner-name')));
  winnerPoints.textContent = `${standings[0].total} ${standings[0].total === 1 ? 'punt' : 'punten'} per winnend team`;

  finalList.replaceChildren();
  let rank = 0;
  for (const [index, team] of standings.entries()) {
    if (index === 0 || team.total !== standings[index - 1].total) rank = index + 1;
    const row = document.createElement('li');
    if (rank === 1) row.classList.add('final-list__winner');
    row.append(
      element('span', `${rank}e plaats`, 'final-list__rank'),
      element('strong', team.name, 'final-list__name'),
      element('span', `${team.total} ${team.total === 1 ? 'punt' : 'punten'}`, 'final-list__points'),
    );
    finalList.append(row);
  }
  showPhase('final');
}

nextRound.addEventListener('click', () => {
  if (phase !== 'results' || lastRevealedRound !== roundIndex) return;
  if (roundIndex === rounds.length - 1) {
    renderFinal();
  } else {
    roundIndex++;
    renderIntro();
  }
});
