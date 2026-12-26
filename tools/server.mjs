#!/usr/bin/env node
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';

const entry=process.argv[2]==='studio.html'?'studio.html':'index.html';
const port=Number(process.env.PORT||8318);
const base=pathToFileURL(resolve(process.cwd())+sep);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.gif':'image/gif'};
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://127.0.0.1');
    const file=url.pathname==='/'?entry:url.pathname.slice(1);
    const type=mime[extname(file)];
    if(!['GET','HEAD'].includes(req.method) || !type ||
       !/^(?:index\.html|studio\.html|(?:css|js|studio|gfx|level|vendor)\/[a-zA-Z0-9._-]+)$/.test(file)) throw Error();
    const bytes=await readFile(new URL(file,base));
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:bytes);
  }catch{res.writeHead(404);res.end('Not found');}
});
server.listen(port,'127.0.0.1',()=>{
  console.log('GOOSE    http://127.0.0.1:'+port+'/'+entry);
  console.log('Studio   http://127.0.0.1:'+port+'/studio.html');
});
