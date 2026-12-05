import os from 'node:os';
import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
// Laptop i5-1235U (12 thread): mulai dari 6, sesuaikan dengan `npm run benchmark`.
Config.setConcurrency(Math.max(1, Math.min(6, os.cpus().length)));
// GPU Intel di desktop Windows: 'angle'; di cloud Linux (Colab / GitHub Actions): 'swangle'.
Config.setChromiumOpenGlRenderer(process.platform === 'linux' ? 'swangle' : 'angle');
