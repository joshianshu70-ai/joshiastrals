const TEMPLATE_SETS={
 avatar:[
  {id:'avatar-orbit',name:'Orbit Halo'},
  {id:'avatar-royal',name:'Royal Medallion'},
  {id:'avatar-night',name:'Midnight Sigil'}
 ],
 wallpaper:[
  {id:'wallpaper-journal',name:'Nebula Portal'},
  {id:'wallpaper-garden',name:'Moon Garden'},
  {id:'wallpaper-map',name:'Orbiting Worlds'}
 ],
 banner:[
  {id:'banner-orbit',name:'Orbit Portrait'},
  {id:'banner-royal',name:'Royal Horizon'},
  {id:'banner-garden',name:'Astral Garden'}
 ]
};

export function templatesForFormat(format){return TEMPLATE_SETS[format]||TEMPLATE_SETS.avatar;}

export function renderHolderArt({art,edition,format,palette,template,rank,nickname=''}){
 const palettes={lavender:['#ebe3f4','#cec0e1','#392a4c','#967441'],cream:['#fbf2df','#e4d2ae','#423323','#97713d'],night:['#151421','#37304c','#f6f0ff','#dcc390']};
 const [bg,shade,ink,gold]=palettes[palette]||palettes.lavender,[w,h]=({avatar:[1024,1024],wallpaper:[1080,1920],banner:[1800,600]})[format]||[1024,1024];
 const chosen=templatesForFormat(format).some(t=>t.id===template)?template:templatesForFormat(format)[0].id;
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const c=canvas.getContext('2d');
 const gradient=c.createLinearGradient(0,0,w,h);gradient.addColorStop(0,bg);gradient.addColorStop(1,shade);c.fillStyle=gradient;c.fillRect(0,0,w,h);
 const title=nickname.trim().slice(0,24)||edition.identity.title;
 function text(value,x,y,size,color,max=w*.85,align='center'){
  c.fillStyle=color;c.textAlign=align;c.font=`${size}px Georgia,serif`;while(c.measureText(value).width>max&&size>12)c.font=`${--size}px Georgia,serif`;c.fillText(value,x,y);
 }
 function stars(count=70,alpha=.23){
  c.save();c.globalAlpha=alpha;c.fillStyle=gold;
  for(let i=0;i<count;i++){const x=((i*137.508)%1000)/1000*w,y=((i*223.607)%1000)/1000*h;c.beginPath();c.arc(x,y,i%7===0?2.5:1.2,0,Math.PI*2);c.fill();}c.restore();
 }
 function orbits(cx,cy,rx,ry,count=5,alpha=.3){
  c.save();c.strokeStyle=gold;c.lineWidth=1.5;c.globalAlpha=alpha;
  for(let i=0;i<count;i++){c.beginPath();c.ellipse(cx,cy,rx+i*22,ry+i*14,-.18+i*.07,0,Math.PI*2);c.stroke();}c.restore();
 }
 function corners(inset=28){
  c.save();c.strokeStyle=gold;c.lineWidth=3;c.globalAlpha=.78;
  const len=90,x=inset,y=inset,r=w-inset,b=h-inset;
  for(const [sx,sy,dx,dy] of [[x,y,1,1],[r,y,-1,1],[x,b,1,-1],[r,b,-1,-1]]){
   c.beginPath();c.moveTo(sx,sy+dy*len);c.lineTo(sx,sy);c.lineTo(sx+dx*len,sy);c.stroke();
   c.beginPath();c.arc(sx+dx*25,sy+dy*25,7,0,Math.PI*2);c.stroke();
  }c.restore();
 }
 function leaves(yBase,scale=1){
  c.save();c.strokeStyle=gold;c.fillStyle=shade;c.lineWidth=2;c.globalAlpha=.65;
  for(const side of [-1,1]){c.beginPath();c.moveTo(w/2,yBase);c.bezierCurveTo(w/2+side*90*scale,yBase-70*scale,w/2+side*160*scale,yBase-110*scale,w/2+side*245*scale,yBase-180*scale);c.stroke();
   for(let i=0;i<5;i++){const x=w/2+side*(60+i*35)*scale,y=yBase-(25+i*27)*scale;c.beginPath();c.ellipse(x,y,17*scale,7*scale,side*.65,0,Math.PI*2);c.fill();c.stroke();}}
  c.restore();
 }
 function drawArt(x,y,width,height,shadow=36){c.save();c.shadowColor='#24132b55';c.shadowBlur=shadow;c.drawImage(art,x,y,width,height);c.restore();}
 function roundedPath(x,y,width,height,radius){c.beginPath();c.roundRect(x,y,width,height,radius);}
 function sphere(x,y,r,colors){
  c.save();c.shadowColor=colors[0];c.shadowBlur=r*.42;
  const g=c.createRadialGradient(x-r*.36,y-r*.42,r*.04,x+r*.12,y+r*.18,r*1.15);
  g.addColorStop(0,colors[0]);g.addColorStop(.34,colors[1]);g.addColorStop(.78,colors[2]);g.addColorStop(1,colors[3]);
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.shadowBlur=0;
  c.globalAlpha=.42;c.strokeStyle='#fff8';c.lineWidth=Math.max(1,r*.025);c.beginPath();c.arc(x-r*.15,y-r*.2,r*.72,Math.PI*1.08,Math.PI*1.78);c.stroke();c.restore();
 }
 function crystal(x,y,size,color){
  c.save();c.shadowColor=color;c.shadowBlur=size*.4;c.fillStyle=color;c.beginPath();c.moveTo(x,y-size);c.lineTo(x+size*.55,y-size*.18);c.lineTo(x+size*.38,y+size*.8);c.lineTo(x-size*.48,y+size*.56);c.lineTo(x-size*.58,y-size*.16);c.closePath();c.fill();c.shadowBlur=0;
  c.globalAlpha=.36;c.fillStyle='#fff';c.beginPath();c.moveTo(x,y-size);c.lineTo(x+size*.55,y-size*.18);c.lineTo(x,y+size*.12);c.closePath();c.fill();
  c.globalAlpha=.2;c.fillStyle='#1b102f';c.beginPath();c.moveTo(x,y+size*.12);c.lineTo(x+size*.38,y+size*.8);c.lineTo(x-size*.48,y+size*.56);c.closePath();c.fill();c.restore();
 }
 function floatingPlaque(x,y,size,trim=gold){
  c.save();c.shadowColor='#120a2388';c.shadowBlur=70;c.shadowOffsetY=34;
  const g=c.createLinearGradient(x,y,x+size,y+size);g.addColorStop(0,'#fff9');g.addColorStop(.25,trim);g.addColorStop(.53,'#fff3');g.addColorStop(.78,shade);g.addColorStop(1,trim);
  roundedPath(x-18,y-18,size+36,size+36,48);c.fillStyle=g;c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
  roundedPath(x-6,y-6,size+12,size+12,40);c.strokeStyle='#fff9';c.lineWidth=3;c.stroke();
  c.globalAlpha=.23;roundedPath(x,y,size,size,34);c.fillStyle=shade;c.fill();c.restore();
  drawArt(x,y,size,size,44);
  c.save();roundedPath(x,y,size,size,34);c.strokeStyle='#fff9';c.lineWidth=3;c.stroke();c.restore();
 }
 function metadata(y,small=false){
  const size=small?19:24;text(edition.identity.affirmation,w/2,y,small?22:31,ink,w*.78);
  c.save();c.strokeStyle=gold;c.lineWidth=2;c.beginPath();c.moveTo(w*.39,y+36);c.lineTo(w*.61,y+36);c.stroke();c.restore();
  text(`${edition.name}  ·  ${rank.tier.toUpperCase()} RANK #${rank.rank.toLocaleString()}`,w/2,y+76,size,gold,w*.9);
 }

 if(format==='avatar'){
  stars(90,.27);
  if(chosen==='avatar-orbit'){
   orbits(w/2,h/2,w*.29,h*.29,5,.34);drawArt(54,54,916,916,42);c.save();c.strokeStyle=gold;c.lineWidth=5;c.beginPath();c.arc(w/2,h/2,w*.47,0,Math.PI*2);c.stroke();c.restore();
  }else if(chosen==='avatar-royal'){
   orbits(w/2,h/2,w*.27,h*.27,3,.24);drawArt(70,70,884,884,36);corners(22);c.save();c.strokeStyle=gold;c.lineWidth=2;c.beginPath();c.arc(w/2,h/2,w*.485,0,Math.PI*2);c.stroke();c.restore();
  }else{
   c.save();c.strokeStyle=gold;c.lineWidth=4;c.beginPath();c.arc(w/2,h/2,w*.44,0,Math.PI*2);c.stroke();c.lineWidth=1.5;c.beginPath();c.arc(w/2,h/2,w*.48,0,Math.PI*2);c.stroke();c.restore();drawArt(86,86,852,852,50);orbits(w/2,h/2,w*.38,h*.38,2,.3);
  }
 }else if(format==='wallpaper'){
  if(chosen==='wallpaper-journal'){
   const sky=c.createLinearGradient(0,0,w,h);sky.addColorStop(0,'#181225');sky.addColorStop(.45,'#51406b');sky.addColorStop(1,'#d4bfe5');c.fillStyle=sky;c.fillRect(0,0,w,h);
   const nebula=c.createRadialGradient(w*.5,h*.42,20,w*.5,h*.42,w*.62);nebula.addColorStop(0,'#f4d7ff88');nebula.addColorStop(.45,'#b87ce755');nebula.addColorStop(1,'#25133300');c.fillStyle=nebula;c.fillRect(0,0,w,h);
   stars(180,.58);orbits(w*.5,h*.5,245,500,7,.45);sphere(w*.28,h*.27,104,['#fff3da','#b38ed7','#604b87','#251632']);sphere(w*.78,h*.72,70,['#fff1c8','#d8a957','#80603a','#352442']);
   // Luminous portal ring behind the original NFT art creates a floating, 3D display without redrawing the collectible.
   c.save();c.shadowColor='#f5d9ff';c.shadowBlur=55;c.strokeStyle='#f7e9ff';c.lineWidth=24;c.beginPath();c.ellipse(w/2,h*.51,w*.39,h*.265,-.12,0,Math.PI*2);c.stroke();c.restore();
   floatingPlaque(148,548,784,'#d8c3ef');crystal(130,1250,52,'#e6d1ff');crystal(950,475,44,'#f3d495');
  }else if(chosen==='wallpaper-garden'){
   const sky=c.createLinearGradient(0,0,w,h);sky.addColorStop(0,'#d7cce8');sky.addColorStop(.48,'#ede4ee');sky.addColorStop(1,'#9281a6');c.fillStyle=sky;c.fillRect(0,0,w,h);
   const moon=c.createRadialGradient(w*.5,h*.16,8,w*.5,h*.16,310);moon.addColorStop(0,'#fffef3');moon.addColorStop(.58,'#f6e6c7');moon.addColorStop(.84,'#d5c3e2');moon.addColorStop(1,'#9984b4');c.save();c.shadowColor='#fff4d9';c.shadowBlur=75;c.fillStyle=moon;c.beginPath();c.arc(w*.5,h*.16,260,0,Math.PI*2);c.fill();c.restore();
   stars(105,.42);orbits(w*.5,h*.47,270,495,4,.22);leaves(660,.95);leaves(1540,1.05);sphere(145,h*.64,72,['#fff8de','#bf9870','#806449','#3d3047']);sphere(940,h*.4,58,['#fff','#c5a7df','#70608d','#392b48']);
   floatingPlaque(160,580,760,'#e5d2a9');
   // A second softly lit glass plane gives the foreground leaves parallax-like depth.
   c.save();c.globalAlpha=.22;c.strokeStyle='#fff';c.lineWidth=11;c.beginPath();c.ellipse(w*.5,h*.53,w*.47,h*.32,.12,0,Math.PI*2);c.stroke();c.restore();
  }else{
   const sky=c.createLinearGradient(0,0,w,h);sky.addColorStop(0,'#0b1028');sky.addColorStop(.5,'#243a69');sky.addColorStop(1,'#6d5e91');c.fillStyle=sky;c.fillRect(0,0,w,h);
   const glow=c.createRadialGradient(w*.5,h*.5,80,w*.5,h*.5,780);glow.addColorStop(0,'#8fe5f755');glow.addColorStop(.55,'#6a79d333');glow.addColorStop(1,'#10142b00');c.fillStyle=glow;c.fillRect(0,0,w,h);
   stars(220,.65);sphere(w*.5,h*.2,155,['#fff5e7','#e9ba81','#ad6c73','#382449']);sphere(w*.14,h*.73,84,['#e8fbff','#73c5d9','#375a8e','#18264b']);sphere(w*.86,h*.79,112,['#f7e7ff','#b79cdb','#6753a0','#242347']);
   orbits(w*.5,h*.26,205,88,4,.62);orbits(w*.5,h*.5,420,630,5,.3);
   floatingPlaque(160,576,760,'#93d8e7');
   crystal(100,420,68,'#8ee6f4');crystal(967,1320,76,'#d8afff');crystal(110,1550,48,'#d3b4ff');
  }
 }else{
  stars(100,.28);
  if(chosen==='banner-orbit'){
   orbits(1330,300,220,175,5,.32);drawArt(44,28,544,544,38);const x=660;text('THE HOUSE OF JOSHI  /  JOSHI ASTRALS',x,105,23,gold,1060,'left');text(title,x,230,61,ink,1060,'left');text(edition.identity.affirmation,x,320,30,ink,1060,'left');text(`${edition.name}  ·  ${rank.tier.toUpperCase()} RANK #${rank.rank.toLocaleString()}`,x,430,22,gold,1060,'left');
  }else if(chosen==='banner-royal'){
   corners(18);orbits(1280,300,190,185,4,.38);drawArt(1220,44,530,500,40);text('A CELESTIAL COLLECTIBLE',90,145,19,gold,980,'left');text(title,90,270,58,ink,1000,'left');text(edition.identity.affirmation,90,350,30,ink,1000,'left');text(`${edition.name} · ${rank.tier.toUpperCase()}`,90,445,22,gold,1000,'left');
  }else{
   leaves(570,.8);drawArt(1210,30,550,530,42);const x=86;text('ROOTED IN EARTH',x,130,19,gold,940,'left');text(title,x,250,61,ink,940,'left');text(edition.identity.affirmation,x,330,31,ink,940,'left');text(`${edition.name}  ·  RANK #${rank.rank.toLocaleString()}`,x,440,22,gold,940,'left');
  }
 }
 return canvas;
}
