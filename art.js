'use strict';
// Pixel art, directory icons and the canvas skyline. No external assets.

const $=id=>document.getElementById(id);
function city(){
 const canvas=$('sky'),d=canvas.getContext('2d'),px=Math.max(2,Math.floor(innerWidth/630+.35)),w=canvas.width=Math.ceil(innerWidth/px),h=canvas.height=Math.ceil(innerHeight/px);
 let seed=4277;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296),n=(a,b)=>a+Math.floor(rand()*(b-a+1)),box=(x,y,u,v,c)=>{d.fillStyle=c;d.fillRect(Math.floor(x),Math.floor(y),u,v)};
 let sky=d.createLinearGradient(0,0,0,h);
 [[0,'#201c57'],[.24,'#554299'],[.47,'#9660c3'],[.62,'#e088b2'],[.74,'#ffb486'],[.87,'#995781'],[1,'#392962']].forEach(([y,c])=>sky.addColorStop(y,c));box(0,0,w,h,sky);
 for(let i=0;i<w*h/1150;i++){
  const x=n(0,w),y=n(0,h*.53),col=['#bda6e8','#fff9dc','#9588d9','#d4bbef'][n(0,3)];
  box(x,y,1,1,col);
  if(rand()<.08){box(x-1,y,3,1,'#d0b4eb');box(x,y-1,1,3,'#d0b4eb');box(x,y,1,1,'#fffff1')}
 }
 const moonX=Math.round(w*.92),moonY=Math.round(h*.165),r=Math.round(Math.min(w*.046,h*.036,17));
 if(innerWidth>1050){
 const glow=d.createRadialGradient(moonX,moonY,0,moonX,moonY,r*2.4);glow.addColorStop(0,'#ffcda570');glow.addColorStop(1,'#ffbbdd00'); box(moonX-3*r,moonY-3*r,6*r,6*r,glow);
 for(let i=-r;i<=r;i++){const span=Math.round(Math.sqrt(r*r-i*i)),cut=Math.sqrt(Math.max(0,(r*.93)**2-(i+r*.31)**2)),visible=cut?Math.min(span+1,Math.round(r*.48-cut)):span+1;if(visible+span>0)box(moonX-span,moonY+i,visible+span,1,'#fff1bf')}
 }
 for(let i=0;i<50;i++){
 const x=n(-40,w+20),y=n(h*.27,h*.71),width=n(16,125),height=n(2,11);
 let clr=y>h*.51?'#a459a044':'#6754a652';
 box(x,y,width,2,clr);
 for(let k=0;k<width;k+=3){
 let z=Math.floor(Math.abs(Math.sin(k/width*Math.PI))*(height+Math.sin(k*.17)*2+Math.sin(k*.3)*2));
 if(z>0){box(x+k,y-z,3,z,clr);if(y>h*.43)box(x+k,y,3,1,'#ffbba945')}
 }
 box(x+n(0,25),y+4,Math.floor(width*.7),1,'#fb9baf55')
 }
 function skyline(level,base,shade,roof,lit,lights) {
 let x=-6;
 while(x<w){
 let bw=n(7+level*4,16+level*8),bh=n(Math.floor(h*.045),Math.round(h*(level===0?.24:level===1?.30:.25))),y=Math.round(h*base)-bh;
 if(rand()<.16)y-=n(6,24);
 if(level===1&&x<8)y=Math.round(h*.46);
 const edge=Math.max(3,Math.floor(bw*.24));
 if(rand()<.55){
 const k=n(2,6);box(x+3,y-k,bw-6,k,shade);box(x+3,y-k,bw-6,1,roof);
 if(rand()<.6){box(x+5,y-k-n(5,13),1,14,shade);box(x+8,y-k-4,1,4,shade)}
 }
 if(rand()<.26&&level>0){
 const my=y-n(15,44),cx=x+Math.floor(bw*.55);
 box(cx,my,1,y-my,shade);box(cx-1,my+6,3,2,shade);box(cx-2,my+11,5,1,shade);box(cx-1,y-7,3,7,shade);box(cx,my-1,1,2,'#ff8496')
 }
 box(x,y,bw,h-y,shade);box(x,y,bw,1,roof);box(x,y+1,edge,h-y,lit);
 let ww=n(1,level+1),wh=n(1,2),stride=ww+n(1,3),rowStep=wh+n(2,4),bands=rand();
 for(let yy=y+4;yy<h;yy+=rowStep){
  for(let xx=x+2;xx<x+bw-2;xx+=stride){
   if(xx===x+edge)continue;
   if(rand()<.39)box(xx,yy,ww,wh,lights[n(0,lights.length-1)]);
   else if(bands<.65)box(xx,yy,ww,wh,roof+'52')
  }
 }
 if(level>0&&rand()<.21)box(x+bw-3,y+4,1,n(9,30),rand()>.5?'#cf7bce':'#867de3')
 x+=bw+n(0,3)
 }
 }
 skyline(0,.82,'#9156a4','#bb6da0','#a363aa',['#d87faf','#f898a8','#b877af']);
 skyline(1,.94,'#493778','#9063ae','#64448e',['#ffbc99','#d284cb','#795da4','#ffce90','#9672ca']);
 skyline(2,1.06,'#211e4c','#533d80','#352864',['#916ec6','#644d9e','#ff937d','#f8c293','#777cd7']);
 for(const k of [0,1]){
  const x=Math.round(w*(k?.963:.048)),y=Math.round(h*(k?.79:.68));
  box(x,y,3,h-y,'#201d46');box(x-6,y+2,15,2,'#201d46');box(x-4,y,1,4,'#201d46');box(x+6,y,1,4,'#201d46');
  for(let j=0;j<2;j++)for(let t=-90;t<=128;t++){let ty=y+2+j*4+Math.abs(t)*(.63+j*.05)-t*t*.0044;box(x+t,ty,1,1,'#211d49')}
 }
}
let pending;window.addEventListener('resize',()=>{cancelAnimationFrame(pending);pending=requestAnimationFrame(city)});
const palette={x:'#251b45',d:'#524275',e:'#8877b1',g:'#c2bada',l:'#e8e5f8',w:'#fffef5',b:'#4e6cd2',c:'#88dffa',t:'#28bda6',m:'#6df8c6',s:'#208884',a:'#ffa849',y:'#ffe676',o:'#d77036',r:'#e45466',p:'#ff9e9f',v:'#8a5aeb',f:'#b79bf5',z:'#6242bb',q:'#fff4be'};
const sprites={
 pc:[
 '...xxxxxxxxxxxxxxxx...',
 '..xwwwwwwwwwwwwwwwwx..',
 '..xwllllllggggggggex..',
 '..xwlxxxxxxxxxxxxgex..',
 '..xwlxddddddddddxgex..',
 '..xwlxdccccccccsxgex..',
 '..xwlxdmmmmmmmmsxgex..',
 '..xwlxdmmxmmxmmsxgex..',
 '..xwlxdmmmmmmmmsxgex..',
 '..xwlxdmmxxxxmmsxgex..',
 '..xwlxdttttttttsxgex..',
 '..xwlxxxxxxxxxxxxgex..',
 '..xwllgggggggggttgex..',
 '..xeeeeeeeeeeeeeeeex..',
 '...xxxxxxxxxxxxxxxx...',
 '.xxwwwwwwwwwwwwwwwxxx.',
 'xwllgggggggggggggggexx',
 'xwlgxxxxxxgggxxgmxgexx',
 'xeeeeeeeeeeeeeeeeeeex.',
 '.xxxxxxxxxxxxxxxxxxx..'],
 folder:['................','.xxxxx..........','xwqqqqx.........','xqyyaaaxxxxxxxx.','xqyyyyyyyyyyyax.','xqaaaaaaaaaaaax.','xqaxxxxxxxxxxxxx','xqaxwqqqqqqqqqyx','xaxwyyyyyyyyyyax','xaxqyyyyyyyyyyax','xxqyyyyyyyyyyax.','xxqyyyyyyyyyyax.','xqaaaaaaaaaaax..','.xxxxxxxxxxxx...','................'],
 star:['.......xx.......','......xqqx......','......xqyx......','.....xqqyyx.....','.....xqyyyx.....','xxxxxqyyyyaxxxxx','xqqqqyyyyyyyyyax','.xqyyyyyyyyyyax.','..xqyyyyyyyyax..','...xyyyyyyyax...','...xyyyyyyyax...','..xqyyyaayyya x..'.replace(' ',''),'..xyaaxxxaayax..','..xaxx...xxaax..','.xxx........xxx.'],
 ticket:['................','..........xx....','...xxxxxxxqqx...','..xwqqqqqqqyx...','.xqxxxxxxqyyx...','.xqyyyyyyyyax...','xxxxxxxxxxxxxxxx','xwxwwwwwwwwwxwlx','xwlxxwwwwwxxwlgx','xwllgxxwxxglllgx','xwlgwwwgwwwwglgx','xwgwwwwwwwwwwggx','xwllllllllllllgx','xgggggggggggggex','xxxxxxxxxxxxxxxx'],
 dir:['.xxxxxxxxxx.....','.xwwwwwwllx.....','.xwbblggllx.....','.xwbblwwllx.....','.xwlllllllx.....','.xwggxgxxxxxxx..','.xxxxyxxxxxwwlx.','...xyyyxxwlllgx.','..xyyyyyxxbbwgx.','.xyyyyaayxbbwgx.','.xaaaaaaaxwllgx.','..xxxaxxxllllgx.','....xax.xggggex.','..xxxaxxxxxxxxx.','..xyyyx....xax..','..xxxxx....xxx..'],
 lock:['....xxxxx....','...xwwwwgx...','..xwgxxxegx..','..xgx...xex..','..xgx...xex..','.xxxxxxxxxxx.','xwqqqqqqqqqax','xqyyyyyyyyyax','xqyyyxxxyyyax','xqyyyxxxyyyax','xqyyyyxyyyyax','xqyyyyyyyyyax','xaaaaaaaaaaox','.xxxxxxxxxxx.'],
 bulb:['.....xxxx.....','...xxwqqqxx...','..xwqyyyyyax..','..xqyyyyyyax..','.xwqyyyyyyyax.','.xqyyayayyyax.','.xyyyayayyyax.','..xyyaaayaax..','...xyyayaax...','...xyaayaax...','....xxxxxx....','....xwggex....','....xxxxxx....','....xllgex....','.....xxxx.....'],
 group:['...xxxx..xxxx...','..xwqqqxxwpppx..','..xqyyaxxppprx..','..xyaaaxxppprx..','...xyaax.xppx...','..xxxxxx.xxxx...','.xwcccccxwmmmx..','xwbbbbbbxtttttx.','xcbbbbbbbstttttx','xbbbbbbbbbstttsx','xxxxxxxxxxxxxxxx'],
 book:['.xxxxxxxxxxxxx..','xwlllllllllggex.','xxxxxxxxxxxxxxx.','xwvvvvvvvvvvvzx.','xwvvwwwwwwwvvzx.','xwvvlllllllvvzx.','xwvvvvvvvvvvvzx.','xwvwwwwwwwwvvzx.','xwvvvvvvvvvvvzx.','xwvvvvvvvvvvvzx.','xwvvvvvvvvvvvzx.','xwvvvvvvvvvvvzx.','xwvvvvvvvvvvvzx.','xzzzzzzzzzzzzzx.','.xxxxxxxxxxxxx..'],
 server:['..xxxxxxxxxxxx..','..xwllllllllgx..','..xwxxggggmgex..','..xgllllllllgx..','..xxxxxxxxxxxx..','..xwllllllllgx..','..xwxxggggmgex..','..xgllllllllgx..','..xxxxxxxxxxxx..','..xwllllllllgx..','..xwxxggggmgex..','..xgeeeeeeeegx..','..xxxxxxxxxxxx..','.......xx.......','...xxxxxxxxxx...'],
 shield:['......xx......','....xxmmxx....','..xxmwwmmmx x..'.replace(' ',''),'xxwmwmmmmmmmxx','xmwmmmmmmsmmtx','xwmmmmmmssmmtx','xwmmmsmssmmmtx','xwmmmsssmmmmtx','.xmmtmsmmmmtx.','.xtmmmmmmmmsx.','..xtmmmmmmsx..','...xttmmmssx..','....xxstsxx...','......xxx.....'],
 note:['.xxxxxxxxxxxx..','.xwllllllwwgx..','.xwbbbbbblwgx..','.xwwwwwwwwlgx..','.xwggggggwwgx..','.xwwwwwwwwlgx..','.xwgggglllwgx..','.xwwwwwwwwlgx..','.xwgggggewwgx..','.xwwwwwwwwlgx..','.xwllllllgggx..','.xgggggggggex..','.xxxxxxxxxxxx..'],
 cat:['............................','.......xxxxxxxxxxxx.........','......xddddddddddddxx.......','....xxxegggggggggggexx......','...xx.xxxddddddddxxxx.x.....','...x.xooxxxxxxxxxxaax.dx....','..xexayyoaaaaaaaayyyaxex....','..xexayqyayyyyyyyqqyaxex....','..xdxyqpyyyoyoyyyypqyxex....','..xxyyyyyyoyoyoyyyyyyaxx....','.xdyyaayyyyyyyyyyyyaayydx...','xxgxyaayyyyyyyyyyyyaayxgxx..','xwgxyyyxxayyyyyyyxxyyyxgwx..','xggxyyyxxayyyyyyyxxyyyxggx..','xegxoyyxxayyyyyyyxxyyoxgex..','xvexayyyyyyyqqyyyyyyyaxevx..','xvexoyppyyqqxxqqyyppyoxevx..','xvexoqwqqqqqqqqqqqwqqoxevx..','.xxxoqqwqqqxxxxqqwqqqoxxx...','...xxoqwwqqqqqqqqwwqoxdx....','.....xxoqqwwwwqqxxqxxdx.....','......xxxxxxxxxxddxxdx......','......xvfmgggxxxddxxx.......','.....xvxfvvvvvvxxxx.........','....xvvxfxxmmxxvvxx.........','....xxxxxxxxxxxxxxxx........']
};
function sprite(rows,size,colors=palette){
 let paths={};rows.forEach((row,y)=>{for(let x=0;x<row.length;){const c=row[x],a=x;while(row[x]===c)x++;if(colors[c])paths[c]=(paths[c]||'')+'M'+a+' '+y+'h'+(x-a)+'v1h-'+(x-a)+'z'}});
 const width=Math.max(...rows.map(r=>r.length));
 return `<svg aria-hidden="true" class="pixel" width="${size}" height="${size}" viewBox="0 0 ${width} ${rows.length}" shape-rendering="crispEdges">${Object.entries(paths).map(([k,p])=>`<path fill="${colors[k]}" d="${p}"/>`).join('')}</svg>`
}
const outline={plus:'M12 5v14M5 12h14',minus:'M5 12h14',close:'M6 6L18 18M6 18L18 6',max:'M4 4h16v16H4zM4 7h16',min:'M5 18h14',restore:'M5 8h11v11H5zM8 8V4h12v12h-4',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',check:'M3 12l6 6L21 5',list:'M3 5h2M9 5h12M3 12h2M9 12h12M3 19h2M9 19h12',user:'M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-3c0-6 16-6 16 0v3',addUser:'M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20v-2c0-6 14-6 14 0v2M19 7v7M15.5 10.5h7',down:'M6 9l6 6 6-6',sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3zM17 9l5 6m-5 0 5-6',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',dots:'M5 11v2M12 11v2M19 11v2',props:'M5 3h14v18H5zM8.5 8h7m-7 4h7m-7 4h4',flag:'M5 21V3m0 1h14l-3 4 3 4H5'};
function icon(t,size=20){
 return sprites[t]?sprite(sprites[t],size):`<svg class="icon" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${['check','close','down'].includes(t)?2.8:2}" stroke-linejoin="round" stroke-linecap="round"><path d="${outline[t]}"/></svg>`
}
function logo(){
 let chars={D:[30,27,27,27,27,27,30],E:[31,24,24,30,24,24,31],S:[15,24,24,14,3,3,30],K:[27,27,30,28,30,27,27],H:[27,27,27,31,27,27,27],I:[15,6,6,6,6,6,15],F:[31,24,24,30,24,24,24],T:[31,31,14,14,14,14,14]};
 let rows=Array(7).fill('');
 for(const letter of 'DESK SHIFT'){
 if(letter===' '){rows=rows.map(r=>r+'..');continue}
 rows=rows.map((r,i)=>r+chars[letter][i].toString(2).padStart(5,'0').replace(/0/g,'.').replace(/1/g,r.length>23?'y':'w')+'.')
 }
 return sprite(rows,219,{y:'#ffd574',w:'#fff9f6'})
}

const looks=[
 ['#312346','#554064','#ffd0ab','#ec977e','#8260dc','#c4aaff','#ffbda3',1],
 ['#352436','#563849','#b37155','#87463e','#3274ba','#72dbf6','#93dbef',2],
 ['#662d43','#9a4752','#f6b48c','#db826d','#d95a55','#ffae6e','#e1b8fe',3],
 ['#2d2643','#514361','#e39c67','#c37052','#269483','#6de6b6','#a6e0d1',0],
 ['#5c393d','#995d49','#ffceaa','#ed957b','#5761ba','#7da8fc','#a0caf5',2],
 ['#ba6434','#ffb654','#ffdcba','#ed9a7c','#8852c9','#e89beb','#f9d085',0],
 ['#2b233c','#453952','#ae684e','#804343','#2e9296','#8bdfdc','#f6b6b9',3],
 ['#514259','#88748a','#ffd4af','#ee9d8b','#5b52ad','#9c8eec','#c3b7dc',1],
 ['#2c2136','#554064','#bc7850','#965039','#286b9b','#addefc','#77cebc',1],
 ['#2f2945','#493a62','#f2b593','#ce7767','#e45366','#ffa28d','#c6bdfa',2]
];
function portrait(idx,size=54,frame=true){
 const [h,H,s,S,u,U,B,v]=looks[idx]||looks[0];
 let grid=Array.from({length:24},()=>Array(24).fill('.'));
 const paint=(x,y,w,z,c)=>{for(let a=y;a<y+z;a++)for(let b=x;b<x+w;b++)grid[a][b]=c};
 const shape=(x,y,w,z,c)=>{paint(x+2,y,w-4,z,c);paint(x+1,y+1,w-2,z-2,c);paint(x,y+2,w,z-4,c)};
 if(v===1||v===3){shape(4,5,16,17,'x');shape(5,6,14,15,'h')}
 shape(2,20,20,8-4,'x');paint(2,22,20,2,'x');paint(5,19,14,2,'x');paint(6,20,12,4,'u');paint(4,21,16,3,'u');paint(3,22,18,2,'u');paint(5,21,4,1,'U');paint(4,22,2,1,'U');paint(8,20,8,2,'w');paint(9,22,6,1,'w');paint(10,23,4,1,'w');
 paint(9,16,6,5,'x');paint(10,17,4,4,'S');paint(11,21,2,1,'s');
 shape(5,3,14,16,'x');paint(8,18,8,1,'x');shape(6,5,12,13,'S');paint(4,11,16,4,'x');paint(5,12,14,2,'S');shape(7,6,10,12,'s');paint(6,9,2,5,'s');paint(15,9,3,5,'s');
 if(v===0||v===2){shape(4,2,16,8,'x');shape(5,3,14,6,'h');paint(5,7,2,4,'h');paint(17,7,2,4,'h');paint(9,8,7,2,'s');paint(7,9,8,1,'s');paint(7,8,2,1,'h');paint(9,7,4,1,'h');paint(6,5,5,1,'H');paint(8,4,6,1,'H');
 if(v===2){shape(4,1,10,7,'x');shape(5,2,8,5,'h');paint(12,2,4,2,'x');paint(12,3,4,2,'h');paint(6,4,2,1,'H');paint(10,3,2,1,'H');paint(14,5,2,1,'H');paint(6,7,3,1,'h')}}
 else{shape(4,2,16,10,'x');shape(5,3,14,8,'h');paint(5,7,2,11,'h');paint(17,7,2,11,'h');paint(7,9,10,3,'s');paint(9,8,6,2,'s');paint(10,7,3,1,'s');paint(7,5,4,1,'H');paint(8,4,7,1,'H');paint(15,5,2,1,'H');paint(5,9,1,6,'H');if(v===1){paint(8,7,8,2,'h');paint(7,8,2,2,'h');paint(14,8,2,2,'h');paint(10,8,1,1,'s');paint(6,6,3,1,'H')}else{paint(14,7,3,2,'h');paint(6,15,1,1,'y');paint(17,15,1,1,'y')}}
 for(const x of [8,14]){paint(x,11,2,2,'x');paint(x-1,13,2,1,'S')}
 paint(11,15,2,1,'x');if(idx===3||idx===5||idx===7){paint(7,10,10,1,'x');paint(7,13,4,1,'x');paint(13,13,4,1,'x');for(let x of [7,10,13,16])paint(x,11,1,2,'x')}
 const face=sprite(grid.map(r=>r.join('')),size,{...palette,h,H,s,S,u,U});
 return frame?`<span class="avatar" style="background:${B}">${face}</span>`:face
}
city();document.head.insertAdjacentHTML('beforeend','<link rel="icon" href="data:image/svg+xml,'+encodeURIComponent(icon('pc',44))+'">');

function hero(){
 let img=Array.from({length:63},()=>Array(120).fill('.'));
 const rect=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)img[j][i]=c};
 const slab=(x,y,w,h,c)=>{rect(x+1,y,w-2,h,c);rect(x,y+1,w,h-2,c)};
 const tile=(x,y,w,h,color,hi,lo)=>{slab(x,y,w,h,'x');slab(x+1,y+1,w-2,h-2,color);rect(x+2,y+1,w-4,1,hi);rect(x+1,y+2,1,h-4,hi);rect(x+2,y+h-2,w-4,1,lo);rect(x+w-2,y+2,1,h-4,lo)};
 const stamp=(x,y,p)=>p.forEach((row,j)=>[...row].forEach((c,i)=>{if(c!=='.')rect(x+i,y+j,1,1,c)}));
 // Silhouette and desk edge
 slab(4,55,111,5,'x');rect(7,55,105,1,'H');rect(10,58,98,1,'d');
 // Coiled cable
 for(let i=0;i<22;i++)rect(72+i,50+Math.floor(Math.sin(i*.3)*3),2,2,'x');
 // CRT housing and controls
 tile(31,4,51,39,'e','l','d');tile(28,3,51,40,'g','w','d');
 rect(31,5,44,2,'l');rect(30,7,2,32,'l');rect(75,6,2,34,'e');rect(30,40,46,1,'e');
 tile(33,7,41,30,'e','d','w');slab(35,9,37,26,'x');slab(36,10,35,24,'k');slab(37,11,33,22,'j');
 rect(38,11,30,1,'n');rect(37,12,1,12,'n');
 for(let i=0;i<5;i++){rect(40+i,16-i,2,1,'n');rect(43+i,17-i,1,1,'n')}
 for(let x of [46,58]){slab(x,17,4,7,'t');rect(x+1,17,2,6,'m');rect(x,18,4,4,'m');rect(x+1,17,2,2,'w');rect(x-3,24,4,1,'n')}
 rect(49,26,2,2,'m');rect(51,28,6,1,'m');rect(57,26,2,2,'m');
 rect(41,25,4,1,'t');rect(63,25,4,1,'t');rect(68,38,4,2,'d');rect(69,38,2,1,'m');
 for(let x=35;x<48;x+=3)rect(x,38,2,1,'d');
 tile(26,43,57,12,'g','w','d');rect(29,46,11,5,'e');rect(30,47,9,3,'d');rect(31,47,2,2,'p');rect(35,47,3,2,'t');
 rect(49,46,24,5,'e');rect(50,47,22,2,'x');rect(54,50,6,1,'l');rect(70,50,2,1,'y');
 // Keyboard
 for(let i=0;i<4;i++){rect(34-i,54+i*2,39+2*i,3,'x');rect(35-i,55+i*2,37+2*i,1,'l')}
 rect(32,61,43,1,'e');rect(33,60,41,1,'g');rect(35,59,37,1,'l');
 for(let j=0;j<3;j++)for(let i=0;i<12;i++)rect(36+i*3,55+j*2,2,1,i===11?'v':'e');
 rect(44,59,19,1,'w');rect(32,60,6,1,'p');tile(80,55,10,6,'g','w','d');rect(84,55,1,2,'e');
 // Ceramic coffee mug
 slab(19,46,8,8,'x');rect(20,47,6,6,'q');rect(21,48,4,4,'x');tile(9,44,14,13,'a','q','o');rect(11,45,10,1,'x');rect(13,46,6,1,'o');rect(12,49,3,2,'w');rect(16,49,3,2,'w');rect(13,51,5,1,'w');rect(14,52,3,1,'w');rect(15,53,1,1,'w');
 // Cat and headset
 stamp(86,31,sprites.cat);rect(93,56,11,1,'x');slab(88,54,8,4,'x');rect(89,55,6,2,'q');slab(102,54,8,4,'x');rect(103,55,6,2,'q');
 return sprite(img.map(r=>r.join('')),420,{...palette,k:'#163452',j:'#185468',n:'#247687',H:'#a183e2'})
}
const gitmark='<svg viewBox="0 0 24 24" aria-hidden="true" width="21" height="21" fill="currentColor"><path d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.57.1.78-.25.78-.56v-2.17c-3.2.7-3.88-1.35-3.88-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.76 1.18 1.76 1.18 1.03 1.76 2.68 1.25 3.34.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.12-3.04 0 0 .96-.31 3.17 1.18a11 11 0 0 1 5.75 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.13v3.19c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .8Z"/></svg>';
function github(){return `<a class="git" href="https://github.com/NotRob-gif" target="_blank" rel="noopener noreferrer">${gitmark}github.com/NotRob-gif</a>`}
