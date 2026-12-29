import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from './worker/index.js';
const db = new DatabaseSync('chitchat.sqlite');
db.exec(readFileSync(new URL('./drizzle/0000_chat.sql',import.meta.url),'utf8'));
const DB = {prepare(sql){return {bind(...args){const st=db.prepare(sql);return {first:async()=>st.get(...args),all:async()=>({results:st.all(...args)}),run:async()=>st.run(...args)}}}}};
const port=Number(process.env.PORT||3000);
http.createServer(async(req,res)=>{
  try {
    const chunks=[]; let size=0;
    for await(const chunk of req){size+=chunk.length;if(size>24000){res.writeHead(413);res.end('Request too large');return;}chunks.push(chunk)}
    const body=Buffer.concat(chunks);
    const request=new Request('http://localhost:'+port+req.url,{method:req.method,headers:req.headers,...(req.method==='GET'||req.method==='HEAD'?{}:{body})});
    const response=await worker.fetch(request,{DB});
    res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
  } catch {res.writeHead(500);res.end('Server error')}
}).listen(port,'127.0.0.1',()=>console.log('ChitChat running at http://localhost:'+port));
