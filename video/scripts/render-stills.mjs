// Render 1 still frame per scene ke out/stills/
import {execSync} from 'node:child_process';
const STILLS = {
  '1-hook': 60, '2-masalah': 200, '3-transisi-wipe': 262, '3b-logo-laptop': 318,
  '4a-langkah1': 372, '4b-langkah2': 448, '4c-langkah3': 525, '4d-tabel': 572, '4e-rina': 618,
  '5-hasil': 680, '6-cta': 800,
};
for (const [name, frame] of Object.entries(STILLS)) {
  execSync(`npx remotion still DigikesOmzetSales out/stills/${name}.png --frame=${frame} --log=error`, {stdio: 'inherit'});
  console.log('✓', name, 'frame', frame);
}
