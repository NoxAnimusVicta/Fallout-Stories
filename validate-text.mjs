import {readFile,readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

export function assertCleanText(text,label='text') {
  // Decode escaped JSON/JS characters too; escaped mojibake is still broken UI text.
  const decoded=text.replace(/\\u([0-9a-f]{4})/gi,(_,hex)=>String.fromCharCode(parseInt(hex,16)));
  if (/[\uFFFD\u0080-\u009F]|\u00C2[\u0080-\u00BF]|\u00C3[\u0080-\u00BF]|\u00E2[\u0080-\u00BF\u20AC]|\u00F0\u0178/.test(decoded)) {
    throw new Error(`Invalid or misdecoded Unicode in ${label}`);
  }
}

export async function validateText(root=new URL('./docs/',import.meta.url)) {
  let count=0;
  async function walk(dir) {
    for (const entry of await readdir(dir,{withFileTypes:true})) {
      const p=path.join(dir,entry.name);
      if(entry.isDirectory()) await walk(p);
      else if(/\.(?:html|js|json|css|md|svg|webmanifest)$/.test(p)) {
        const bytes=await readFile(p);
        assertCleanText(new TextDecoder('utf-8',{fatal:true}).decode(bytes),p);
        count++;
      }
    }
  }
  await walk(root instanceof URL?fileURLToPath(root):root);
  return count;
}
