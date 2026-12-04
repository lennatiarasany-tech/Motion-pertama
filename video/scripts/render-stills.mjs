// Render 1 still frame per scene ke out/stills/
import {execSync} from 'node:child_process';
const STILLS = {
  '1-hook': 60, '2-masalah': 170, '3-transisi-wipe': 237, '3b-logo-laptop': 293,
  '4a-langkah1': 347, '4b-langkah2': 423, '4c-langkah3': 500, '4d-tabel': 547, '4e-rina': 593,
  '5-hasil': 655, '6-cta': 775,
};
for (const [name, frame] of Object.entries(STILLS)) {
  execSync(`npx remotion still DigikesOmzetSales out/stills/${name}.png --frame=${frame} --log=error`, {stdio: 'inherit'});
  console.log('✓', name, 'frame', frame);
}
