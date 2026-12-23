import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const directory = dirname(fileURLToPath(import.meta.url));
const [html, css, quizData, app] = await Promise.all([
  readFile(join(directory, 'index.html'), 'utf8'),
  readFile(join(directory, 'styles.css'), 'utf8'),
  readFile(join(directory, 'quiz-data.js'), 'utf8'),
  readFile(join(directory, 'app.js'), 'utf8'),
]);

const inlineQuizData = replaceOnce(
  quizData,
  /^export const rounds =/gm,
  'const rounds =',
  'rounds export',
);
const inlineApp = replaceOnce(
  app,
  /^import \{ rounds \} from '\.\/quiz-data\.js';\r?\n/m,
  '',
  'quiz data import',
);

function replaceOnce(source, pattern, replacement, description) {
  const matches = source.match(pattern);
  if (!matches || matches.length !== 1) {
    throw new Error(`Expected exactly one ${description} in index.html`);
  }
  return source.replace(pattern, replacement);
}

let standalone = replaceOnce(
  html,
  /    <link rel="stylesheet" href="styles\.css" \/>/g,
  `    <style>\n${css}\n    </style>`,
  'stylesheet reference',
);
standalone = replaceOnce(
  standalone,
  /    <script type="module" src="app\.js"><\/script>/g,
  `    <script type="module">\n${inlineQuizData}\n${inlineApp}\n    </script>`, 
  'app module reference',
);

await writeFile(join(directory, 'standalone.html'), standalone);
console.log('Generated standalone.html');
