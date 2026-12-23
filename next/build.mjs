// npm install && npm run build   ->  writes app.js and stamps the version in index.html
import {build} from 'esbuild';import fs from 'fs';import {createHash} from 'crypto';
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'esm',target:['es2020','safari15'],outfile:'app.js',legalComments:'none'});
const h=createHash('sha1');for(const f of ['app.js','style.css','model.json','model.bin','shade.webp','real/index.json','real/photos.json','real/flights.json'])h.update(fs.readFileSync(f));
const v=h.digest('hex').slice(0,8);fs.writeFileSync('index.html',fs.readFileSync('index.html','utf8').replace(/((?:app\.js|style\.css|model\.bin|real\/\w+\.json))(\?v=\w+)?"/g,`$1?v=${v}"`));console.log('version',v);
