// Generate a self-contained, offline private test page (no server or dependencies).
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const code=['src/model.js','src/i18n.js','src/storage.js','src/table.js','src/app.js'].map(path=>
 read(path).replace(/^import[^\n]+\n/gm,'').replace(/^export\s+/gm,'')
).join('\n');
const script='(()=>{\n"use strict";\n'+code.replace("const databaseKey='aidost-opencrm-v1'","const databaseKey='aidost-opencrm-portable-v1'").replace("languageKey='aidost-opencrm-language'","languageKey='aidost-opencrm-portable-language'")+'\n})();';
const css=read('style.css');
if(/<\/script/i.test(script)||/<\/style/i.test(css))throw Error('Unsafe closing sequence in bundle');
const hash=x=>createHash('sha256').update(x).digest('base64');
const csp="default-src 'none'; script-src 'sha256-"+hash(script)+"'; style-src 'sha256-"+hash(css)+"'; img-src data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
const html=read('index.html').replace(/content="default-src[^"]+"/,'content="'+csp+'"').replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace('<script type="module" src="src/app.js"></script>','<script>'+script+'</script>');
const output=resolve(process.argv[2]||'OpenCRM-Private-Preview.html');
writeFileSync(output,html);
console.log(output);
