// Builds the fares page into dist/: one static page, no framework.
import { mkdirSync, writeFileSync } from 'node:fs';
import { euros, fare } from './fares.js';

const rows = [1, 2, 3, 4]
  .map(
    (zones) =>
      `<tr><th>${zones}</th><td>${euros(fare(zones, 'adult'))}</td>` +
      `<td>${euros(fare(zones, 'child'))}</td><td>${euros(fare(zones, 'senior'))}</td></tr>`,
  )
  .join('\n');

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tidewater Transit fares</title>
</head>
<body>
<h1>Tidewater Transit fares</h1>
<table>
<tr><th>Zones</th><th>Adult</th><th>Child</th><th>Senior</th></tr>
${rows}
</table>
<p>Version: ${process.env.TIDEWATER_VERSION ?? 'local'}</p>
</body>
</html>
`;

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', page);
console.log('Built dist/index.html');
