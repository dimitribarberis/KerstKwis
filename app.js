import { rounds } from './quiz-data.js';

const roundTitle = document.querySelector('#round-title');
const progress = document.querySelector('#progress');
const roundTrackFill = document.querySelector('#round-track-fill');
const prompt = document.querySelector('#prompt');
const choices = document.querySelector('#choices');
const note = document.querySelector('#note');
const objectivePanel = document.querySelector('#objective-panel');
const objectiveForm = document.querySelector('#objective-form');
const objectiveInput = document.querySelector('#objective-input');
const objectiveDisplay = document.querySelector('#objective-display');
const answerArea = document.querySelector('#answer-area');
const answer = document.querySelector('#answer');
const prevButton = document.querySelector('#prev-button');
const revealButton = document.querySelector('#reveal-button');
const nextButton = document.querySelector('#next-button');

const positions = rounds.flatMap((round, roundIndex) =>
  round.items.map((_, itemIndex) => ({ roundIndex, itemIndex })),
);
let position = 0;
let objective = '';

function render() {
  const { roundIndex, itemIndex } = positions[position];
  const round = rounds[roundIndex];
  const item = round.items[itemIndex];

  roundTitle.textContent = round.title;
  progress.textContent = `Ronde ${roundIndex + 1} van ${rounds.length} · Vraag ${itemIndex + 1} van ${round.items.length}`;
  roundTrackFill.style.width = `${((roundIndex + 1) / rounds.length) * 100}%`;
  prompt.textContent = item.prompt;

  choices.replaceChildren();
  for (const choice of item.choices ?? []) {
    const option = document.createElement('li');
    option.textContent = choice;
    choices.append(option);
  }
  choices.hidden = !item.choices?.length;

  note.textContent = item.note ?? '';
  note.hidden = !item.note;

  objectivePanel.hidden = round.id !== 'outdoor-objective';
  // Leave the input untouched so an unfinished edit survives navigation.
  objectiveDisplay.textContent = objective;
  objectiveDisplay.hidden = !objective;

  answer.textContent = item.answer;
  answerArea.hidden = true;
  revealButton.hidden = !item.answer;
  revealButton.setAttribute('aria-expanded', 'false');
  revealButton.textContent = 'Toon antwoord';
  prevButton.disabled = position === 0;
  nextButton.disabled = position === positions.length - 1;
}

prevButton.addEventListener('click', () => {
  if (position > 0) {
    position -= 1;
    render();
  }
});

nextButton.addEventListener('click', () => {
  if (position < positions.length - 1) {
    position += 1;
    render();
  }
});

revealButton.addEventListener('click', () => {
  const revealed = answerArea.hidden;
  answerArea.hidden = !revealed;
  revealButton.setAttribute('aria-expanded', String(revealed));
  revealButton.textContent = revealed ? 'Verberg antwoord' : 'Toon antwoord';
});

objectiveForm.addEventListener('submit', (event) => {
  event.preventDefault();
  objective = objectiveInput.value.trim();
  objectiveInput.value = objective;
  objectiveDisplay.textContent = objective;
  objectiveDisplay.hidden = !objective;
});

if (positions.length) {
  render();
} else {
  roundTitle.textContent = 'Nog geen vragen';
  progress.textContent = 'De quiz is leeg.';
  prompt.textContent = 'Voeg vragen toe om te beginnen.';
  revealButton.hidden = true;
  nextButton.disabled = true;
}
