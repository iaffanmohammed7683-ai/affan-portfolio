import http from 'node:http'; import {readFile} from 'node:fs/promises'; import path from 'node:path';
const root=path.resolve('dist'),types={'.js':'text/javascript','.css':'text/css','.html':'text/html'};
http.createServer(async(q,r)=>{let f=path.join(root,path.normalize(q.url.split('?')[0]));
 if(!f.startsWith(root)||!path.extname(f))f=path.join(root,'index.html');
 try{const b=await readFile(f);r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end('Not found')}
}).listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
