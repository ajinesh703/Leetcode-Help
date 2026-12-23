import { createRequire } from 'module';
import fs from 'fs';

const ts = createRequire(import.meta.url)('typescript');

const file = 'src/data/patterns.ts';

if (!fs.existsSync(file)) {
  console.error('File not found:', file);
  process.exit(1);
}

const text = fs.readFileSync(file, 'utf8');

const { diagnostics } = ts.transpileModule(text, {
  reportDiagnostics: true,
  fileName: file
});

if (!diagnostics || diagnostics.length === 0) {
  console.log('No syntax errors found.');
  process.exit(0);
}

const d = diagnostics[0];

const { line } = d.file.getLineAndCharacterOfPosition(d.start);

console.log('Total syntax errors:', diagnostics.length);

console.log(
  'FIRST error:',
  ts.flattenDiagnosticMessageText(d.messageText, '\n'),
  '-> line',
  line + 1
);

console.log('------------------------------------------------');

const lines = text.split(/\r?\n/);

for (
  let i = Math.max(0, line - 12);
  i <= Math.min(lines.length - 1, line + 4);
  i++
) {
  console.log(
    String(i + 1).padStart(6) +
    (i === line ? ' >> ' : '    ') +
    lines[i].slice(0, 110)
  );
}