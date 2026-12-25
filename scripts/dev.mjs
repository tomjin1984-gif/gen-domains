import {createServer} from 'node:http';
import {mkdir} from 'node:fs/promises';
import {handle} from '../dist/server/index.js';
import {database} from './sqlite.mjs';
await mkdir('.local',{recursive:true});
const env={DB:database('.local/gen-domains.sqlite'),OPENAI_API_KEY:process.env.OPENAI_API_KEY,OPENAI_MODEL:process.env.OPENAI_MODEL};
const port=Number(process.env.PORT||4173);
const server=createServer(async(req,res)=>{try{
 const origin=`http://127.0.0.1:${port}`;
 const chunks=[];for await(const chunk of req){chunks.push(chunk);if(chunks.reduce((n,c)=>n+c.length,0)>65536){res.writeHead(413);res.end('Request too large');return;}}
 const headers=new Headers(req.headers);headers.delete('oai-authenticated-user-id');headers.delete('oai-authenticated-user-email');
 // A fixed development identity exists only on this loopback-only preview server.
 headers.set('oai-authenticated-user-id','local-development');headers.set('oai-authenticated-user-email','preview@localhost');
 const request=new Request(new URL(req.url,origin),{method:req.method,headers,body:['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(chunks)});
 const response=await handle(request,env);res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
 }catch{res.writeHead(500);res.end('Local preview error');}});
server.listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port} (development identity only)`));
for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>server.close(()=>{env.DB.close();process.exit(0);}));
