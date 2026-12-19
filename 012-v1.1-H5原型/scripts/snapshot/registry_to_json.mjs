import {build} from '/home/claude/p17/node_modules/esbuild/lib/main.js'
await build({entryPoints:['/home/claude/p17/src/proto/registry.ts'],bundle:true,format:'esm',outfile:'/tmp/reg.mjs',alias:{'@':'/home/claude/p17/src'},logLevel:'error'})
const m=await import('/tmp/reg.mjs');const R=Object.values(m).find(v=>Array.isArray(v)&&v[0]&&v[0].states)||Object.values(m).find(Array.isArray)
import fs from 'fs';fs.writeFileSync('/tmp/reg.json',JSON.stringify(R));console.log(Object.keys(m),Object.keys(R[0]))
