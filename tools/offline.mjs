// Run from the repository root with esbuild 0.28.0 on PATH.
import {spawnSync} from 'node:child_process';
import {readFileSync,existsSync} from 'node:fs';
const levels={};
for(let i=1;existsSync('level/'+i+'.json');i++){
  const name=i+'.json';
  levels[name]=JSON.stringify(JSON.parse(readFileSync('level/'+name,'utf8')));
}
const src='globalThis.gooseBundledLevels='+JSON.stringify(levels)+';require("./js/main.js");require("./js/music-player.js");';
const run=spawnSync(process.env.ESBUILD_BINARY_PATH||'esbuild',[
  '--alias:three=./vendor/three.module.min.js','--bundle','--format=iife',
  '--minify','--legal-comments=eof','--outfile=vendor/goose-offline.js'
],{input:src,stdio:['pipe','inherit','inherit']});
if(run.error) throw run.error;
process.exitCode=run.status;
