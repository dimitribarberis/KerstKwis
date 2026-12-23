import { rounds } from './quiz-data.js';

const roundTitle = document.querySelector('#round-title');
const progress = document.querySelector('#progress');
const roundTrackFill = document.querySelector('#round-track-fill');
const prompt = document.querySelector('#prompt');
const choices = document.querySelector('#choices');
const choiceHint = document.querySelector('#choice-hint');
const promptReveal = document.querySelector('#prompt-reveal');
const revealHint = document.querySelector('#reveal-hint');
const note = document.querySelector('#note');
const answerArea = document.querySelector('#answer-area');
const answer = document.querySelector('#answer');
const prevButton = document.querySelector('#prev-button');
const nextButton = document.querySelector('#next-button');

const positions = rounds.flatMap((round, roundIndex) =>
  round.items.map((_, itemIndex) => ({ roundIndex, itemIndex })),
);
let position = 0;

function render() {
  const { roundIndex, itemIndex } = positions[position];
  const round = rounds[roundIndex];
  const item = round.items[itemIndex];

  roundTitle.textContent = round.title;
  progress.textContent = `Ronde ${roundIndex + 1} van ${rounds.length} · Vraag ${itemIndex + 1} van ${round.items.length}`;
  roundTrackFill.style.width = `${((roundIndex + 1) / rounds.length) * 100}%`;
  // The outdoor objective is explained verbally; never project its data prompt.
  const visiblePrompt = round.id === 'outdoor-objective'
    ? 'De presentator legt deze ronde mondeling uit.'
    : item.prompt;
  const hasAnswer = round.id !== 'outdoor-objective' && Boolean(item.answer);
  const hasChoices = round.id !== 'outdoor-objective' && Boolean(item.choices?.length);
  const canRevealPrompt = hasAnswer && !hasChoices;
  prompt.textContent = visiblePrompt;
  prompt.hidden = canRevealPrompt;
  promptReveal.textContent = visiblePrompt;
  promptReveal.hidden = !canRevealPrompt;
  promptReveal.setAttribute('aria-disabled', 'false');
  promptReveal.setAttribute('aria-expanded', 'false');
  revealHint.hidden = !canRevealPrompt;
  answer.textContent = hasAnswer ? item.answer : '';
  answerArea.hidden = true;
  choices.replaceChildren();
  if (hasChoices) {
    for (const choice of item.choices) {
      const option = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      button.textContent = choice;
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
  }
  choices.hidden = !hasChoices;
  choiceHint.hidden = !hasChoices;
  note.textContent = round.id === 'outdoor-objective' ? '' : item.note ?? '';
  note.hidden = !note.textContent;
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

promptReveal.addEventListener('click', () => {
  if (!answerArea.hidden) return;
  answerArea.hidden = false;
  promptReveal.setAttribute('aria-expanded', 'true');
  promptReveal.setAttribute('aria-disabled', 'true');
});

if (positions.length) {
  render();
} else {
  roundTitle.textContent = 'Nog geen vragen';
  progress.textContent = 'De quiz is leeg.';
  prompt.textContent = 'Voeg vragen toe om te beginnen.';
  promptReveal.hidden = true;
  revealHint.hidden = true;
  nextButton.disabled = true;
}
