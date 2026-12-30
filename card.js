/* 9:16 share cards: specs, facility icons and three layouts */
const FI={road:['Tarred roads','M8 21L10 3M16 21L14 3M12 4v3M12 10.500v3M12 17v3'],gravel:['Gravel roads','M8 21L10 3M16 21L14 3M12 6h.01M11.500 11h.01M12.500 15h.01M12 19h.01'],water:['Water','M12 3s6.500 7 6.500 11.500a6.500 6.500 0 01-13 0C5.500 10 12 3 12 3zM9 15a3 3 0 003 3'],borehole:['Borehole','M4 21h16M8 21V10h6v11M8 13h6M14 11h3a2 2 0 012 2v2M11 10V5M7 5h8M19 18v.5'],sewer:['Sewer','M3 8h9a5 5 0 015 5v2M3 14h7v1M14 15h6v3h-6zM10 15v6M14 18v3M7 14V8M3 6v10'],power:['Electricity','M13 2L5 14h6l-1 8 8-12h-6z'],light:['Street lights','M7 21V6a3 3 0 013-3h5M13 3h6l1 4h-8zM4 21h6M16 10v2M13 10l-1 2M19 10l1 2'],solar:['Solar lighting','M5 14h14l2 7H3zM12 14v7M4 17.500h16M12 3v2M7 5l1.500 1.500M17 5l-1.500 1.500M9 11a3 3 0 016 0'],guard:['24-hour security','M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4'],cctv:['CCTV','M3 7l13-3 2 6-13 3zM8 12v5H4M4 14v6M18 7l3 1'],gate:['Gated','M4 21V6M20 21V6M3 6h2M19 6h2M4 11c5-4 11-4 16 0M8 21V9.300M12 21V8M16 21V9.300M4 17h16'],fibre:['Fibre internet','M3 9a13 13 0 0118 0M6 12.500a8.500 8.500 0 0112 0M9 16a4 4 0 016 0M12 19.500h.01'],mall:['Shops','M5 8h14l1 13H4zM9 11V7a3 3 0 016 0v4'],school:['School','M12 4l10 5-10 5L2 9zM6 11v5c3 3 9 3 12 0v-5M22 9v6'],serviced:['Fully serviced','M4 12l5 5L20 6'],hospital:['Hospital','M4 5h16v16H4zM12 9v8M8 13h8'],clinic:['Clinic','M4 5h16v16H4zM12 9v8M8 13h8'],parking:['Parking','M4 4h16v16H4zM9.500 17V8H13a2.500 2.500 0 010 5.500H9.500'],balcony:['Balcony','M6 13V4h12v9M3 13h18v8H3zM8 13v8M12 4v17M16 13v8'],gym:['Gym','M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12'],pool:['Pool','M3 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 21c2-2 4-2 6 0s4 2 6 0 4-2 6 0M8 14V5a2 2 0 014 0M16 14V5a2 2 0 014 0M8 9h8'],golf:['Golf course','M9 18V3l8 4-8 4M4 19c4-2 12-2 16 0-4 3-12 3-16 0z'],factory:['Industrial land','M3 21V10l6 4v-4l6 4V4h5v17zM7 18h2M12 18h2'],hotel:['Hotels','M3 20V6M3 16h18v4M21 16v-3a3 3 0 00-3-3h-8v6M6.500 13a1.700 1.700 0 100-3.400 1.700 1.700 0 000 3.400'],fuel:['Fuel station','M4 21V5a2 2 0 012-2h6a2 2 0 012 2v16M3 21h12M7 7h4v4H7zM14 12h2a2 2 0 012 2v3a1.500 1.500 0 003 0V9l-3-3'],bed:['Bedrooms','M3 20V6M3 16h18v4M21 16v-3a3 3 0 00-3-3h-8v6M6.500 13a1.700 1.700 0 100-3.400 1.700 1.700 0 000 3.400'],bath:['Bathrooms','M3 12h18v2a5 5 0 01-5 5H8a5 5 0 01-5-5zM6 12V6a2.500 2.500 0 015 0M7 19l-1 2M17 19l1 2'],size:['Stand size','M4 9V4h5M20 15v5h-5M4 4l16 16M15 4h5v5M9 20H4v-5'],pay:['Deposit','M3 6h18v12H3zM3 10h18M7 15h4'],cal:['Balance over','M4 6h16v15H4zM4 11h16M8 3v5M16 3v5'],pin:['Location','M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 11.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z'],plots:['Stands','M4 4h16v16H4zM12 4v16M4 12h16']};
/* [icon, value, label] then facilities, both as advertised in the source listing */
const SPEC={
'p-royal-havens':[[['size','236 m²','promo stand'],['pin','Lower Rangemore','area']],['gate','borehole','sewer']],
'p-lydiate':[[['size','1.6 to 11 ha','plot size'],['pin','Norton','near']],['school']],
'p-bridgewood-commercial':[[['plots','Nearly 3,000','stands in estate'],['pin','Gweru','city']],['mall','fuel','school','hospital','hotel']],
'p-batanai':[[['size','300–500 m²','stand size'],['pay','50%','deposit'],['cal','12 months','balance over']],['road','sewer']],
'p-the-glory':[[['bed','2','bedrooms'],['pay','40%','deposit'],['cal','Dec 2027','completion']],['gate','guard','borehole','power','parking']],
'p-chivhu-heights':[[['size','1,200 m²','stand size'],['pin','4.5 km','from Chivhu'],['cal','14 months','payment plan']],['water','gravel']],
'p-greendale-clusters':[[['bed','2','bedrooms'],['bath','1','bathroom'],['pin','Greendale Drive','address']],['guard','cctv','balcony']],
'p-connaught':[[['pin','Avondale West','area']],[]],
'p-newport':[[['size','300–1,500 m²','stand size'],['pin','22 km','from Harare'],['cal','36 months','payment terms']],['road','solar','water','power','factory']],
'p-gutu':[[['size','1,369 m²','promo stand'],['pin','2 km','from Mupandawana'],['cal','3 months','payment terms']],['water','power','gravel']],
'p-bridgewood':[[['plots','Nearly 3,000','stands in estate'],['pin','Gweru','city']],['mall','fuel','school','hospital','hotel']],
'p-glen-view':[[['size','292 m²','promo stand'],['cal','3 months','payment terms']],['road','water','sewer','power','light']],
'p-borrowdale-park':[[['size','400–800 m²','stand size'],['pin','Borrowdale','suburb']],['gate','guard','road','fibre','mall','school','clinic']],
'p-hudson-mews':[[['bed','4','bedrooms'],['bath','2','bathrooms'],['size','450 m²','stand size'],['pay','50%','deposit']],['gate','borehole']],
'p-graylands':[[['pin','Harare South','area']],[]],
'p-alloa-brooke':[[['size','1,250 m²','stand size'],['pin','Rusape CBD','near']],[]],
'p-lions-den':[[['size','3,000–10,000 m²','stand size'],['pay','40%','deposit']],['gate','guard']],
'p-pearvile':[[['size','From 500 m²','stand size'],['plots','1,400','stands'],['pay','50%','deposit'],['cal','12 months','balance over']],[]],
'p-turnpike':[[['pin','29 km','from Harare CBD']],['factory']],
'p-jetway':[[['plots','49 + 5','industrial and commercial'],['pin','Airport','area']],['factory']],
'p-dunnotar':[[['size','280–1,200 m²','stand size'],['pay','40%','deposit'],['cal','36 months','payment terms']],['serviced']],
'p-boulders':[[['size','1,261–2,500 m²','stand size'],['plots','24','stands in phase 1'],['pin','2 km','off Mutare Road']],[]],
'p-rainham':[[['size','200 or 350 m²','stand size'],['pay','57%','deposit'],['cal','12 months','balance over']],[]],
'p-northbrook':[[['pin','11 km','from Bulawayo CBD']],[]],
'p-10x-city':[[['size','US$55','per m²'],['pay','Zero','deposit']],['gate','guard','road','factory']],
'p-the-hills':[[['plots','862','home sites']],['golf']],
'p-pomona-city':[[['pay','30%','deposit, flats'],['cal','18 months','balance over']],[]],
'p-millennium-heights':[[],['gym','pool']],
'p-mall-of-zimbabwe':[[],['mall']],
'p-126-coronation':[[['plots','30','apartments']],[]],
'p-ruwa-stands':[[['size','400 m²','stand size']],[]],
'p-shurugwi':[[['size','300–600 m²','stand size'],['plots','445','stands']],[]],
'p-tsl-harare-south':[[['plots','1,900','stands planned']],[]]};
/* o: {name,place,kind,price,img,ill,status:[text,tone],checks:[6 states],specs,fac,logoL,logoD} (img and logos are ImageBitmap) */
function drawCard(o,style){const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const F=(w,s)=>{g.font=`${w} ${s}px Poppins, sans-serif`},T=(t,x,y,col,al='left')=>{g.textAlign=al;g.fillStyle=col;g.fillText(t,x,y)};
 const fit=(t,w,s,max,min=24)=>{let z=max;F(s,z);while(g.measureText(t).width>w&&z>min){z-=2;F(s,z)}return z};
 const wrap=(t,w)=>{const L=[];let l='';for(const k of String(t).split(' ')){if(l&&g.measureText(l+' '+k).width>w){L.push(l);l=k}else l=l?l+' '+k:k}L.push(l);return L};
 const title=(t,w,max,lines)=>{let z=max;for(;;){F(600,z);const L=wrap(t,w);if((L.length<=lines&&L.every(l=>g.measureText(l).width<=w))||z<44)return[L,z];z-=4}};
 const icon=(n,x,y,s,col,lw=1.7)=>{g.save();g.translate(x,y);g.scale(s/24,s/24);g.strokeStyle=col;g.lineWidth=lw;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(FI[n][1]));g.restore()};
 const rr=(x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}};
 const cover=(x,y,w,h)=>{const m=o.img;g.save();g.clip();if(m){const k=Math.max(w/m.width,h/m.height);g.imageSmoothingQuality='high';g.drawImage(m,x+(w-m.width*k)/2,y+(h-m.height*k)/2,m.width*k,m.height*k)}else{const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#2a8a5b');q.addColorStop(1,'#10301f');g.fillStyle=q;g.fillRect(x,y,w,h);F(500,h*.4);T(o.mono||'',x+w/2,y+h*.6,'#fff','center')}g.restore()};
 const logo=(m,cx,y,h)=>{const w=h*m.width/m.height;g.drawImage(m,cx-w/2,y,w,h);return w};
 const ill=(x,y,al='left')=>{if(!o.ill)return;F(500,24);const w=g.measureText(o.ill).width+36,X=al=='right'?x-w:x;rr(X,y,w,46,23,'#000000a0');T(o.ill,X+18,y+32,'#fff')};
 const CC={ok:'#3FBF7F',claim:'#EFA92B',flag:'#FF6B5E'};
 const bars=(x,y,w,off,h=14)=>{if(!o.checks)return;const k=(w-5*12)/6;o.checks.forEach((s,i)=>rr(x+i*(k+12),y,k,h,h/2,CC[s]||off))};
 const price=o.price||'Ask the seller',pl=o.pl||(o.price?'Advertised from':'Price'),foot=o.foot;
 if(style==1){ /* Night view */
  g.fillStyle='#0b1512';g.fillRect(0,0,W,H);g.beginPath();g.rect(0,0,W,1080);cover(0,0,W,1080);let q=g.createLinearGradient(0,420,0,1082);q.addColorStop(0,'#0b151200');q.addColorStop(1,'#0b1512');g.fillStyle=q;g.fillRect(0,420,W,662);q=g.createLinearGradient(0,0,0,260);q.addColorStop(0,'#000a');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,W,260);
  F(500,30);const kw=g.measureText(o.kind).width+52;rr(72,80,kw,62,31,'#fff');T(o.kind,98,122,'#0b1512');ill(W-72,88,'right');
  const [L,z]=title(o.name,936,112,2);let y=1000-(L.length-1)*z*1.02;for(const l of L){F(600,z);T(l,72,y,'#fff');y+=z*1.02}F(400,36);T(o.place,72,1062,'#c9d3cd');
  F(400,30);T(pl,72,1142,'#9fb0a7');fit(price,936,600,92);T(price,72,1228,'#8ff0be');
  const n=Math.max(1,o.specs.length),cw=936/n;o.specs.forEach(([i,v,l],k)=>{const x=72+k*cw;icon(i,x,1284,52,'#8ff0be');fit(v,cw-26,600,46);T(v,x,1390,'#fff');fit(l,cw-26,400,28,20);T(l,x,1428,'#9fb0a7')});
  if(o.fac.length){g.fillStyle='#ffffff26';g.fillRect(72,1466,936,2);const m=Math.min(7,o.fac.length),fw=Math.min(160,936/m);o.fac.slice(0,7).forEach((f,k)=>{const cx=72+fw*k+fw/2;g.beginPath();g.arc(cx,1540,42,0,7);g.fillStyle='#ffffff1c';g.fill();icon(f,cx-22,1518,44,'#fff');F(400,22);wrap(FI[f][0],fw-8).forEach((l,j)=>T(l,cx,1612+j*27,'#c9d3cd','center'))})}
  bars(72,1690,936,'#ffffff30');F(500,28);T(o.status,72,1746,'#fff');T(foot,W-72,1746,'#9fb0a7','right');
  logo(o.logoL,W/2-150,1782,86);F(500,34);T('Real Estate',W/2-70,1846,'#fff');}
 if(style==2){ /* Bento tiles */
  g.fillStyle='#EFEDEB';g.fillRect(0,0,W,H);const G=20,X=48,w=W-96;logo(o.logoD,X+70,56,92);F(600,36);T('Real Estate',X+160,120,'#121412');F(500,28);T('Check before you pay',W-X,118,'#5D625E','right');
  const E=!o.fac.length?376:o.fac.length<=4?126:0;rr(X,184,w,560+E,44);cover(X,184,w,560+E);F(500,28);const kw=g.measureText(o.kind).width+48;rr(X+24,208,kw,58,29,'#fff');T(o.kind,X+48,247,'#121412');ill(W-X-24,674+E,'right');g.save();g.translate(0,E);
  rr(X,764,w,250,44,'#fff');{const [L,z]=title(o.name,w-80,84,2);const two=L.length>1;const z2=two?Math.min(z,72):z;let y=two?764+78:764+124;for(const l of L){F(600,z2);T(l,X+40,y,'#121412');y+=z2*1.02}F(400,34);T(o.place,X+40,two?986:954,'#5D625E')}
  const sp=o.specs.slice(0,3),ph=236,pw=sp.length>2?356:sp.length?420:w;rr(X,1034,pw,ph,44,'#0C0D0C');F(400,28);T(pl,X+36,1092,'#b9c2bc');fit(price,pw-72,600,74);T(price,X+36,1196,'#fff');
  if(sp.length){const sw=(w-pw-G*sp.length)/sp.length;sp.forEach(([i,v,l],k)=>{const x=X+pw+G+k*(sw+G);rr(x,1034,sw,ph,44,k?'#fff':'#0F5A38');const a=k?'#121412':'#fff',b=k?'#5D625E':'#bfe8d2';icon(i,x+26,1060,54,k?'#12814B':'#8ff0be');fit(v,sw-48,600,48);T(v,x+26,1186,a);fit(l,sw-48,400,28,18);T(l,x+26,1230,b)})}
  const f=o.fac.slice(0,8),n=f.length;if(n){const cols=n<=4?n:Math.ceil(n/2),rows=n<=4?1:2,fw=(w-G*(cols-1))/cols,fh=rows==1?230:168;f.forEach((k,i)=>{const r=Math.floor(i/cols),inrow=r==rows-1?n-cols*r:cols,ww=(w-G*(inrow-1))/inrow,x=X+(i-cols*r)*(ww+G),y=1290+r*(fh+G);rr(x,y,ww,fh,36,'#fff');icon(k,x+ww/2-30,y+(rows==1?44:28),60,'#12814B');fit(FI[k][0],ww-20,500,26,17);T(FI[k][0],x+ww/2,y+(rows==1?164:134),'#121412','center')})}
  g.restore();rr(X,1666,w,150,44,'#fff');F(600,32);T(o.status,X+40,o.checks?1726:1752,'#121412');bars(X+40,1756,w-80,'#E0DEDC',18);F(400,25);T(o.checks?'Specs and facilities are as advertised by the seller':foot,W/2,1868,'#5D625E','center')}
 if(style==3){ /* Doorway */
  g.fillStyle='#0F5A38';g.fillRect(0,0,W,H);fit(o.kind=='Stands'?'Stands':o.kind,1500,600,300);
  const [L,z]=title(o.name,936,104,2);let y=176;for(const l of L){F(600,z);T(l,W/2,y,'#fff','center');y+=z*1.02}F(400,36);T(o.place,W/2,y-z*1.02+62,'#bfe8d2','center');
  const ay=L.length>1?390:300,ah=1040-ay,ax=190,aw=700;g.beginPath();g.moveTo(ax,ay+ah);g.lineTo(ax,ay+aw/2);g.arc(W/2,ay+aw/2,aw/2,Math.PI,0);g.lineTo(ax+aw,ay+ah);g.closePath();cover(ax,ay,aw,ah);ill(W/2-(F(500,24),g.measureText(o.ill||'').width/2+18),ay+ah-70);
  g.fillStyle='#fff';g.fillRect(120,1040,840,14);rr(200,1090,680,176,88,'#FFD35C');F(500,28);T(pl,W/2,1144,'#3b2c00','center');fit(price,600,600,84);T(price,W/2,1230,'#121412','center');
  const n=o.specs.length;o.specs.forEach(([i,v,l],k)=>{const cw=936/n,cx=72+cw*k+cw/2;fit(v,cw-30,600,46);T(v,cx,1352,'#fff','center');fit(l,cw-30,400,28,20);T(l,cx,1392,'#bfe8d2','center');if(k){g.fillStyle='#ffffff40';g.fillRect(72+cw*k,1312,2,84)}});
  const f=o.fac.slice(0,7),m=f.length,fw=Math.min(170,936/Math.max(1,m));f.forEach((k,i)=>{const cx=W/2-fw*m/2+fw*i+fw/2;rr(cx-46,1444,92,92,28,'#fff');icon(k,cx-27,1463,54,'#0F5A38');F(400,22);wrap(FI[k][0],fw-8).forEach((l,j)=>T(l,cx,1572+j*27,'#fff','center'))});
  bars(172,1650,736,'#ffffff38',16);F(500,28);T(o.status+'. '+foot+'.',W/2,1712,'#fff','center');logo(o.logoL,W/2,1752,112);F(500,28);T('Real Estate',W/2,1896,'#fff','center')}
 return c}

/* US$ per m2 and where it comes from; seller plan as [deposit %, months] */
const PX='Promotional, before VAT',PA='Advertised',PW='Worked out from the advert';
const PM={'p-royal-havens':[28,PX],'p-batanai':[45,'Advertised, with VAT'],'p-chivhu-heights':[8,PX],'p-gutu':[7.5,PX],'p-glen-view':[70,PX],'p-alloa-brooke':[12,PX],'p-lions-den':[50,PA],'p-pearvile':[30,PA],'p-dunnotar':[50,PA],'p-10x-city':[55,PA],'p-borrowdale-park':[210,PW],'p-rainham':[125,PW],'p-boulders':[57,PW],'p-newport':[66,PW]};
const PLN={'p-batanai':[50,12],'p-the-glory':[40,12],'p-hudson-mews':[50,6],'p-pearvile':[50,12],'p-dunnotar':[40,36],'p-rainham':[57,12]};
