import { mkdirSync, writeFileSync } from 'node:fs';
import { bulletin } from './tp01-bulletin/bulletin.mjs';

mkdirSync('dist', { recursive: true });
writeFileSync('dist/bulletin.txt', bulletin(), 'utf8');
console.log('Fiche product : dist/bulletin.txt');