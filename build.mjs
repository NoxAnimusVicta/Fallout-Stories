import { cp, mkdir } from 'node:fs/promises';
import {validateText} from './validate-text.mjs';
console.log(`Validated ${await validateText()} UTF-8 text assets`);
await mkdir('dist', {recursive:true});
await cp('docs','dist',{recursive:true});
console.log('Static app built in dist/');
