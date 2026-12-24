import http from 'node:http';import {readFile} from 'node:fs/promises';import {extname,join} from 'node:path';import generate from './api/generate.js';
try{process.loadEnvFile('.env')}catch{}
const files=new Set(['index.html','style.css','canvas-client.js','model.js']);
http.createServer(async(req,res)=>{
 if(req.url.split('?')[0]==='/api/generate'){
 let body='';for await(const part of req){body+=part;if(body.length>10000){res.writeHead(413);res.end();return}}
 try{req.body=JSON.parse(body||'{}')}catch{res.writeHead(400);res.end();return}
 res.status=n=>{res.statusCode=n;return res};res.json=o=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(o))};
 try{await generate(req,res)}catch(e){res.statusCode=400;res.json({error:e.message})}return;
 }
 let name=req.url.split('?')[0].slice(1)||'index.html';if(!files.has(name)){res.writeHead(404);res.end();return}
 try{res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'})[extname(name)]);res.end(await readFile(join(process.cwd(),name)))}catch{res.writeHead(500);res.end()}
}).listen(process.env.PORT||3000,()=>console.log('Niyet Tuvali http://localhost:'+(process.env.PORT||3000)));
