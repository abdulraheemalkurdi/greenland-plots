// npm install && node build.mjs   ->  writes app.js
import {build} from 'esbuild';
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'esm',target:['es2020','safari15'],outfile:'app.js',legalComments:'none'});
