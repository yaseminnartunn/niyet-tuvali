import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('public',{recursive:true});
for (const file of ['index.html','style.css','canvas-client.js','model.js']) await copyFile(file,'public/'+file);
console.log('Static files prepared in public/');