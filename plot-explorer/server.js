// Run: node server.js   (no npm packages needed)
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const USER=process.env.ADMIN_USER||'admin',PASS=process.env.ADMIN_PASS||'admin',PORT=process.env.PORT||3000;
const DB=path.join(__dirname,'data.json'),sessions=new Set();
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg'};
const ids=a=>Array.isArray(a)&&a.every(n=>Number.isInteger(n)&&n>=1&&n<=187);
const num=v=>typeof v=='number'&&v>=0;
function clean(d){if(!(typeof d.project=='string'&&typeof d.location=='string'&&typeof d.phone=='string'&&(d.rate===null||num(d.rate))&&ids(d.booked)&&ids(d.sold)&&d.areas&&Object.values(d.areas).every(num)))throw 0;
 const{project,location,rate,phone,booked,sold,areas}=d;return{project,location,rate,phone,booked,sold,areas}}
http.createServer((req,res)=>{
 const url=req.url.split('?')[0],sid=(/sid=(\w+)/.exec(req.headers.cookie||'')||[])[1],auth=sessions.has(sid);
 const send=(code,body='',h={})=>{res.writeHead(code,{'Cache-Control':'no-store',...h});res.end(body)};
 if(req.method=='POST'){let b='';req.on('data',c=>{b+=c;if(b.length>1e5)req.destroy()});return req.on('end',()=>{try{
  if(url=='/api/login'){const{u,p}=JSON.parse(b);if(u!==USER||p!==PASS)return send(401);const t=crypto.randomBytes(24).toString('hex');sessions.add(t);return send(200,'',{'Set-Cookie':`sid=${t}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800`})}
  if(!auth)return send(401);
  if(url=='/api/logout'){sessions.delete(sid);return send(200)}
  if(url=='/api/save'){fs.writeFileSync(DB,JSON.stringify(clean(JSON.parse(b))));return send(200)}
  send(404)}catch{send(400)}})}
 if(url=='/config.js')return send(200,'window.CFG='+fs.readFileSync(DB,'utf8'),{'Content-Type':'text/javascript'});
 if(url.startsWith('/img/')){
  const image=url.slice(5);
  if(!['trees.png','trees-1.png','images.jpg','cars.jpg'].includes(image))return send(404,'Not found');
  return send(200,fs.readFileSync(path.join(__dirname,'public','img',image)),{'Content-Type':types[path.extname(image)]});
 }
 const name=url=='/'?'index.html':url.slice(1);
 if(!['index.html','login.html','admin.html','style.css'].includes(name))return send(404,'Not found');
 if(name=='admin.html'&&!auth)return send(302,'',{Location:'/login.html'});
 send(200,fs.readFileSync(path.join(__dirname,'public',name)),{'Content-Type':types[path.extname(name)]+'; charset=utf-8'})
}).listen(PORT,()=>console.log('Open http://localhost:'+PORT));
