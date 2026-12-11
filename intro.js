// Introduzione a storia, dipinta (stile «cinematica di gioco fantasy»): paesaggio, villaggio, notte, eroe, i due senpai, le leggi di fisica.
// Le scene sono disegnate qui; intro/scena1.png … scena6.png (di Anna Maria) le sostituiranno quando arrivano.
const W=1600,H=900,c=document.createElement('canvas');c.id='intro';c.width=W;c.height=H;c.hidden=true;
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;background:#000';document.body.append(c);
const g=c.getContext('2d');
let seme=11;const r=(a=1,b=0)=>b+(seme=(seme*16807)%2147483647)/2147483647*(a-b);
const grad=(x,y0,y1,...col)=>{const q=x.createLinearGradient(0,y0,0,y1);col.forEach((k,i)=>q.addColorStop(i/(col.length-1),k));return q};
const macchie=(x,n,colori,y0,y1,rx,ry,a)=>{for(let i=0;i<n;i++){x.globalAlpha=r(a,a*.3);x.fillStyle=colori[Math.floor(r(colori.length))];x.beginPath();x.ellipse(r(W+100,-50),r(y1,y0),r(rx,rx*.3),r(ry,ry*.3),r(.5,-.5),0,7);x.fill()}x.globalAlpha=1};
const poli=(x,punti,col)=>{x.fillStyle=col;x.beginPath();punti.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
const tondo=(x,a,b,rx,ry,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()};
const tela=f=>{const k=document.createElement('canvas');k.width=W;k.height=H;seme=11;f(k.getContext('2d'));return k};
function montagne(x,base,alt,col,neve){let a=-100;while(a<W+100){const l=r(520,300),h=r(alt,alt*.55);poli(x,[[a,base],[a+l*.35,base-h*.72],[a+l*.5,base-h],[a+l*.68,base-h*.6],[a+l,base]],col);if(neve)poli(x,[[a+l*.43,base-h*.86],[a+l*.5,base-h],[a+l*.58,base-h*.82],[a+l*.52,base-h*.84],[a+l*.48,base-h*.79]],'#f4f1ee');
 x.globalAlpha=.25;poli(x,[[a+l*.5,base-h],[a+l*.68,base-h*.6],[a+l,base],[a+l*.55,base]],'#12233f');x.globalAlpha=1;a+=l*.62}}
function nebbia(x,y,a=.5){macchie(x,60,['#ffffff','#fdeef2','#e8f4ff'],y-50,y+40,220,34,a)}
function pino(x,a,b,s,col){for(let k=0;k<3;k++)poli(x,[[a-s*(1-k*.22),b-k*s*.62],[a,b-s*1.4-k*s*.62],[a+s*(1-k*.22),b-k*s*.62]],col)}
function tetto(x,a,b,l,col){x.fillStyle=col;x.beginPath();x.moveTo(a-l*.72,b+6);x.quadraticCurveTo(a-l*.42,b-4,a-l*.28,b-l*.34);x.lineTo(a+l*.28,b-l*.34);x.quadraticCurveTo(a+l*.42,b-4,a+l*.72,b+6);x.quadraticCurveTo(a,b+22,a-l*.72,b+6);x.fill();x.strokeStyle='#f2c14e';x.lineWidth=4;x.stroke()}
function casa(x,a,b,l,muro,col,luce){x.fillStyle=muro;x.fillRect(a-l*.42,b,l*.84,l*.62);x.fillStyle=luce;for(const e of[-.28,.1])x.fillRect(a+e*l,b+l*.2,l*.17,l*.22);x.fillStyle='#5a2d1c';x.fillRect(a-l*.08,b+l*.3,l*.16,l*.32);tetto(x,a,b,l*.8,col)}
function pagoda(x,a,b,s,muro,col,luce){for(let k=0;k<4;k++){const l=s*(1-k*.17),y=b-k*s*.42;x.fillStyle=muro;x.fillRect(a-l*.32,y-s*.3,l*.64,s*.34);x.fillStyle=luce;x.fillRect(a-l*.08,y-s*.22,l*.16,s*.18);tetto(x,a,y-s*.3,l*.74,col)}x.fillStyle='#f2c14e';x.fillRect(a-4,b-s*1.95,8,s*.4)}
const POSTI_L=[[470,500],[560,540],[660,505],[930,520],[1040,500],[1160,545],[1290,505],[1420,540]];
function villaggio(notte){return tela(x=>{x.fillStyle=notte?grad(x,0,H,'#0c1030','#2a2f5e','#4a3f66'):grad(x,0,H,'#ff9e6d','#ffd59a','#fdf0cf');x.fillRect(0,0,W,H);
 if(notte){for(let i=0;i<130;i++)tondo(x,r(W),r(400),r(2.4,.6),r(2.4,.6),'#fff');tondo(x,1330,130,62,62,'#f3efd8');tondo(x,1355,118,55,55,'#161b40')}else{tondo(x,1300,170,90,90,'#fff3c4');macchie(x,80,['#fff','#ffd9c2'],50,260,170,26,.4)}
 montagne(x,640,430,notte?'#232a55':'#9a86b5',true);nebbia(x,560,notte?.12:.45);montagne(x,700,230,notte?'#18203f':'#5f8a86');
 x.fillStyle=grad(x,620,H,notte?'#1c3034':'#8fbf5a',notte?'#0d191d':'#4d8f46');x.beginPath();x.moveTo(0,660);x.bezierCurveTo(400,590,900,720,W,630);x.lineTo(W,H);x.lineTo(0,H);x.fill();macchie(x,500,notte?['#25423f','#102426']:['#a9d36a','#5c9c4a','#cbe07a'],660,H,26,9,.55);
 const luce=notte?'#2a2d45':'#ffe27a',muro=notte?'#3b3550':'#f4dcb4',coppi=notte?'#3c2440':'#c0392b';
 pagoda(x,800,640,300,muro,coppi,luce);casa(x,330,580,190,muro,notte?'#232c4c':'#2e6f8e',luce);casa(x,560,640,150,muro,coppi,luce);casa(x,1100,610,180,muro,notte?'#232c4c':'#2e6f8e',luce);casa(x,1350,660,160,muro,coppi,luce);
 for(let i=0;i<22;i++)pino(x,r(250,0),r(820,690),r(60,34),notte?'#0f2a2a':'#2f6d4a');for(let i=0;i<20;i++)pino(x,r(W,1380),r(830,700),r(60,34),notte?'#0f2a2a':'#2f6d4a');
 x.strokeStyle=notte?'#241c2c':'#5a3320';x.lineWidth=4;x.beginPath();x.moveTo(440,470);for(const [a,b] of POSTI_L)x.quadraticCurveTo(a-50,b+10,a,b-30);x.stroke()})}
const TELE={};
const tela_=n=>TELE[n]||(TELE[n]=SFONDI[n]?SFONDI[n]():({
 cielo:()=>tela(x=>{x.fillStyle=grad(x,0,H,'#7fc4f5','#d9efff','#fff6e8');x.fillRect(0,0,W,H);macchie(x,90,['#fff','#ffe3ea','#e9dcff'],40,330,190,44,.5);montagne(x,560,300,'#8fb0cf',true);nebbia(x,520);montagne(x,660,300,'#5d85a8',true);nebbia(x,610,.35);
  x.fillStyle=grad(x,600,H,'#8cc06a','#3f7d52');x.fillRect(0,640,W,H);macchie(x,700,['#a8d27a','#4f9158','#c9e08c','#6fae63'],645,H,60,14,.5);
  x.strokeStyle='#bfe8ff';x.lineCap='round';for(const [w,a] of[[34,.9],[12,1]]){x.globalAlpha=a;x.lineWidth=w;x.beginPath();x.moveTo(900,640);x.bezierCurveTo(700,720,1100,760,760,W/2+120);x.stroke()}x.globalAlpha=1;for(let i=0;i<90;i++)pino(x,r(W),r(880,690),r(26,12),'#2d6248')}),
 giorno:()=>villaggio(false),notte:()=>villaggio(true),
 pergamena:()=>tela(x=>{x.fillStyle=grad(x,0,H,'#f7e6c0','#e8c891');x.fillRect(0,0,W,H);macchie(x,700,['#d9b476','#fbf0d4','#c99f5f'],0,H,90,40,.22);x.globalAlpha=.18;montagne(x,H,380,'#8a5a30');x.globalAlpha=1;x.strokeStyle='#7a3b22';x.lineWidth=18;x.strokeRect(40,40,W-80,H-80);x.strokeStyle='#c0392b';x.lineWidth=5;x.strokeRect(66,66,W-132,H-132)})
})[n]());
const nuvola=(x,y,s,a)=>{g.globalAlpha=a;for(const [i,j,k] of[[0,0,1],[.9,.15,.7],[-.9,.2,.65],[.3,-.35,.75]])tondo(g,x+i*s,y+j*s,s*k,s*k*.55,'#fff');g.globalAlpha=1};
const lanterna=(a,b,accesa,t)=>{const d=Math.sin(t/600+a)*5;if(accesa){const q=g.createRadialGradient(a+d,b,5,a+d,b,70);q.addColorStop(0,'#ffd25acc');q.addColorStop(1,'#ffd25a00');tondo(g,a+d,b,70,70,q)}tondo(g,a+d,b,22,27,accesa?'#e2463c':'#4a2a3a');g.fillStyle=accesa?'#f2c14e':'#6a5a4a';g.fillRect(a+d-11,b-31,22,7);g.fillRect(a+d-11,b+24,22,7)};
function gongone(a,b,s,t,suona,spento){g.fillStyle=spento?'#5a2c34':'#b5342c';for(const e of[-1,1])g.fillRect(a+e*s*1.15-s*.09,b-s*1.35,s*.18,s*2.5);g.fillRect(a-s*1.4,b-s*1.5,s*2.8,s*.2);
 const d=suona?Math.sin(t/35)*s*.05*suona:0;tondo(g,a+d,b,s,s,spento?'#6e6247':'#c9962f');tondo(g,a+d,b,s*.82,s*.82,spento?'#847553':'#f2c14e');tondo(g,a+d,b,s*.3,s*.3,spento?'#5a3a3a':'#e2463c');
 if(suona)for(let k=0;k<3;k++){const f=(t/700+k/3)%1;g.globalAlpha=(1-f)*.9;g.strokeStyle='#fff3b0';g.lineWidth=12;g.beginPath();g.arc(a,b,s*(1.1+f*1.7),0,7);g.stroke()}g.globalAlpha=1}
const biglia=(a,b,s,rot=0)=>{g.save();g.translate(a,b);const q=g.createRadialGradient(-s*.35,-s*.4,s*.1,0,0,s);q.addColorStop(0,'#eef4ff');q.addColorStop(1,'#6d7f9f');tondo(g,0,0,s,s,q);g.rotate(rot);for(const e of[-.34,.34]){tondo(g,e*s,-s*.15,s*.26,s*.3,'#fff');tondo(g,e*s,-s*.1,s*.12,s*.13,'#111')}g.strokeStyle='#111';g.lineWidth=s*.09;g.beginPath();g.arc(0,s*.22,s*.28,.2,2.9);g.stroke();g.restore()};
const freccia=(a,b,A,B,col='#c2128f')=>{const an=Math.atan2(B-b,A-a);g.strokeStyle=g.fillStyle=col;g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(a,b);g.lineTo(A,B);g.stroke();poli(g,[[A+Math.cos(an)*44,B+Math.sin(an)*44],[A+Math.cos(an+2.4)*52,B+Math.sin(an+2.4)*52],[A+Math.cos(an-2.4)*52,B+Math.sin(an-2.4)*52]],col)};
/* i due senpai dipinti: parla quello con la bocca che si muove, ed è più avanti */
function senpai(chi,a,b,s,t,parla){const k=chi=='kenji';g.save();g.translate(a,b+Math.sin(t/500+(k?2:0))*6);g.scale(s*(parla?1.08:1),s*(parla?1.08:1));
 if(parla){const q=g.createRadialGradient(0,-90,40,0,-90,330);q.addColorStop(0,'#fff3b0aa');q.addColorStop(1,'#fff3b000');tondo(g,0,-90,330,330,q)}
 poli(g,[[-190,260],[-105,-35],[105,-35],[190,260]],k?'#2b5fa8':'#c9322b');poli(g,[[-60,-35],[0,60],[60,-35],[34,-45],[0,12],[-34,-45]],k?'#fff':'#f2c14e');g.fillStyle=k?'#222':'#f2c14e';g.fillRect(-135,95,270,30);
 tondo(g,0,-150,108,116,'#f0c29a');for(const e of[-1,1])tondo(g,e*106,-145,20,28,'#f0c29a');
 if(k){g.fillStyle='#222';g.beginPath();g.arc(0,-165,113,3.14,6.28);g.fill();tondo(g,0,-292,38,34,'#222');g.fillStyle='#c9322b';g.fillRect(-22,-272,44,13)}else{g.fillStyle='#222';g.beginPath();g.arc(0,-188,104,3.14,6.28);g.fill();tondo(g,0,-294,17,17,'#c9322b')}
 const occhio=t%3300<130?3:14;for(const e of[-40,40]){tondo(g,e,-160,12,occhio,'#222');g.strokeStyle=k?'#222':'#fff';g.lineWidth=13;g.beginPath();g.moveTo(e-26,-195+(e<0?5:-5));g.lineTo(e+26,-195+(e<0?-5:5));g.stroke();if(k){g.strokeStyle='#222';g.lineWidth=6;g.beginPath();g.arc(e,-160,30,0,7);g.stroke()}}
 tondo(g,0,-128,20,17,'#e3a982');if(!k)poli(g,[[-66,-92],[66,-92],[18,70],[0,92],[-18,70]],'#fbfaf5');
 tondo(g,0,-72,26,parla?8+Math.abs(Math.sin(t/75))*24:7,'#7a2a2a');for(const e of[-1,1]){g.strokeStyle=k?'#222':'#fbfaf5';g.lineWidth=k?12:20;g.lineCap='round';g.beginPath();g.moveTo(e*8,-102);g.quadraticCurveTo(e*55,-100,e*(k?62:92),k?-78:-40);g.stroke()}g.restore()}
function eroe(a,b,t){const v=Math.sin(t/400)*7;poli(g,[[a-34,b],[a-20,b-105],[a+20,b-105],[a+34,b]],'#3b3f6e');poli(g,[[a-46,b-100],[a-26,b-205],[a+26,b-205],[a+46,b-100]],'#e07a2f');poli(g,[[a+20,b-195],[a+78+v,b-165],[a+66+v,b-140],[a+24,b-165]],'#c9322b');tondo(g,a,b-240,46,48,'#2c1a12');for(const e of[-1,1])tondo(g,a+e*44,b-232,10,14,'#f0c29a');g.strokeStyle='#6a4020';g.lineWidth=11;g.beginPath();g.moveTo(a-62,b);g.lineTo(a-54,b-290);g.stroke()}
/* ogni scena: f(t = ms dall'inizio della scena, ora, chi parla) */
const SCENE={
 volo(t,ora){const k=Math.min(t/9000,1);g.save();g.translate(W/2,H/2);g.scale(1.28-k*.2,1.28-k*.2);g.translate(-W/2,-H/2+60-k*70);g.drawImage(tela_('cielo'),0,0);g.restore();for(let i=0;i<7;i++)nuvola(((i*310+ora*(.02+i%3*.012))%2100)-250,90+i*131%700,110+i%3*60,.5)},
 paese(t,ora){const k=Math.min(t/8000,1);g.save();g.translate(800,520);g.scale(1+k*.14,1+k*.14);g.translate(-800,-520);g.drawImage(tela_('giorno'),0,0);POSTI_L.forEach(([a,b])=>lanterna(a,b,true,ora));gongone(1215,720,78,ora,Math.min(1,t/600)*(t%3000<1500?1:0));g.restore();for(let i=0;i<26;i++)tondo(g,(i*97+ora*.05)%1700-50,(i*211+ora*.07)%950,9,5,'#ffb7ca')},
 buio(t,ora){const k=Math.min(t/8000,1);g.save();g.translate(800,520);g.scale(1.14-k*.1,1.14-k*.1);g.translate(-800,-520);g.drawImage(tela_('notte'),0,0);POSTI_L.forEach(([a,b],i)=>lanterna(a,b,t<900+i*520,ora));gongone(1215,720,78,ora,0,true);g.restore();
  for(let i=0;i<24;i++){const a=i*.7+ora/2200,d=60+i*13;g.globalAlpha=.11*Math.min(1,t/2500);tondo(g,800+Math.cos(a)*d*1.9,190+Math.sin(a)*d*.55,120,60,'#05030f')}g.globalAlpha=1},
 tu(t,ora){const k=Math.min(t/6000,1);g.save();g.translate(800,700);g.scale(1+k*.18,1+k*.18);g.translate(-800,-700);g.drawImage(tela_('notte'),0,0);const q=g.createRadialGradient(800,520,30,800,520,520);q.addColorStop(0,`rgba(255,214,120,${.2+k*.45})`);q.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=q;g.fillRect(0,0,W,H);eroe(800,860,ora);g.restore();for(let i=0;i<30;i++)tondo(g,(i*173)%1600,900-(i*61+ora*.08)%900,4,4,'#ffe9a0')},
 maestri(t,ora,chi){g.drawImage(tela_('giorno'),0,0);g.fillStyle='rgba(30,15,40,.45)';g.fillRect(0,0,W,H);const e=1-Math.pow(1-Math.min(t/700,1),3);senpai('taro',-300+e*760,640,1.15,ora,chi=='taro');senpai('kenji',1900-e*760,640,1.15,ora,chi=='kenji')},
 gravita(t,ora,chi){scheda(chi,ora);const f=(t%1600)/1600,y=190+f*f*520;g.fillStyle='#4d8f46';g.fillRect(330,745,640,34);biglia(640,y,62);freccia(840,260,840,640)},
 discesa(t,ora,chi){scheda(chi,ora);poli(g,[[210,330],[210,760],[1060,760]],'#c8985f');g.strokeStyle='#8a5a30';g.lineWidth=14;g.beginPath();g.moveTo(210,330);g.lineTo(1060,760);g.stroke();const f=Math.pow((t%2200)/2200,2),a=250+f*760,b=350+f*383-58;for(let k=1;k<5;k++){g.strokeStyle='#c2128f';g.lineWidth=9;g.globalAlpha=f*(1-k/5);g.beginPath();g.moveTo(a-70-k*34,b-34-k*17);g.lineTo(a-30-k*34,b-14-k*17);g.stroke()}g.globalAlpha=1;biglia(a,b,62,f*25)},
 salita(t,ora,chi){scheda(chi,ora);poli(g,[[1060,330],[1060,760],[210,760]],'#c8985f');const f=Math.sin(Math.min((t%2000)/2000,1)*Math.PI)*.2;biglia(330+f*600,690-f*300,62);freccia(430,520,640,415,'#8a5a30');if((t%2000)>900){g.strokeStyle='#d62828';g.lineWidth=34;g.beginPath();g.moveTo(520,230);g.lineTo(660,370);g.moveTo(660,230);g.lineTo(520,370);g.stroke()}},
 gradini(t,ora,chi){scheda(chi,ora);[[230,3],[510,2],[790,1]].forEach(([a,n])=>{for(let k=0;k<n;k++){g.fillStyle='#c8985f';g.fillRect(a,660-k*130,250,124);g.fillStyle=['#9a9a9a','#a763c4','#ef8f2f'][n-1];g.fillRect(a,720-k*130,250,24)}});const f=(t%3000)/1000,i=Math.min(Math.floor(f),2),u=f-i,a=355+i*280,b=[340,470,600][i];if(i<2){const s=Math.min(u*1.4,1);biglia(a+s*280,b+s*130-Math.sin(s*Math.PI)*110,54,s*6)}else biglia(a,600,54)},
 suono(t,ora,chi){scheda(chi,ora);const f=(t%1800)/1800,hit=f>.45;gongone(720,470,170,ora,hit?1-f:0);biglia(hit?330-(f-.45)*200:190+f/.45*330,470,58,f*12)}
};
/* la scheda delle leggi: pergamena, e il senpai che spiega di lato */
function scheda(chi,ora){g.drawImage(tela_('pergamena'),0,0);senpai(chi||'taro',1330,660,.82,ora,!!chi)}
/* ---------- le 3 sfide: sfondi, presentazione e premio (Valerio 11/12/2026: «finita una sfida mette un'introduzione… cambia lo sfondo dietro») ---------- */
function canna(x,a,l,col,nodo){x.fillStyle=col;x.fillRect(a,-10,l,H+20);x.fillStyle=nodo;for(let y=r(200,40);y<H;y+=r(230,150))x.fillRect(a-3,y,l+6,9);x.globalAlpha=.25;x.fillStyle='#fff';x.fillRect(a+l*.2,-10,l*.18,H+20);x.globalAlpha=1}
const SFONDI={
 bambu:()=>tela(x=>{x.fillStyle=grad(x,0,H,'#e9f7d8','#a9d9b0','#6fae7a');x.fillRect(0,0,W,H);macchie(x,90,['#fff','#fff6c9'],0,420,150,60,.35);for(let i=0;i<34;i++)canna(x,r(W),r(18,10),'#9cc796','#85b283');nebbia(x,520,.3);
  for(let i=0;i<16;i++){const a=i<8?r(330,0):r(W,1270);canna(x,a,r(40,24),'#4c9a54','#2f6b37');for(let k=0;k<9;k++){x.save();x.translate(a+r(90,-60),r(330,0));x.rotate(r(1,-1));tondo(x,0,0,r(60,34),11,k%2?'#3f8a49':'#5aa845');x.restore()}}
  x.fillStyle=grad(x,740,H,'#7fb765','#3f7d45');x.beginPath();x.moveTo(0,790);x.bezierCurveTo(450,720,1100,850,W,760);x.lineTo(W,H);x.lineTo(0,H);x.fill();macchie(x,420,['#a9d36a','#4f9158','#c9e08c'],790,H,30,9,.6)}),
 neve:()=>tela(x=>{x.fillStyle=grad(x,0,H,'#5f8fd0','#bfd9f2','#fdf3ee');x.fillRect(0,0,W,H);macchie(x,70,['#fff','#e9dcff'],40,300,200,40,.45);montagne(x,640,520,'#8aa6c8',true);nebbia(x,540,.35);montagne(x,760,400,'#6382a8',true);
  pagoda(x,1360,640,200,'#f4dcb4','#c0392b','#ffe27a');x.fillStyle=grad(x,690,H,'#ffffff','#cfe0f4');x.beginPath();x.moveTo(0,740);x.bezierCurveTo(500,660,1000,800,W,690);x.lineTo(W,H);x.lineTo(0,H);x.fill();
  for(let i=0;i<14;i++){const a=i<7?r(300,0):r(W,1300),b=r(880,730),s=r(60,36);pino(x,a,b,s,'#2d5c52');pino(x,a,b-s*1.75,s*.42,'#fff')}}),
 festa:()=>tela(x=>{x.drawImage(villaggio(true),0,0);POSTI_L.forEach(([a,b])=>{const q=x.createRadialGradient(a,b,4,a,b,80);q.addColorStop(0,'#ffd25acc');q.addColorStop(1,'#ffd25a00');tondo(x,a,b,80,80,q);tondo(x,a,b,22,27,'#e2463c')});
  [[300,170,'#ffc300'],[620,120,'#ff6fb5'],[1040,190,'#6fe0ff']].forEach(([a,b,col])=>scoppio(x,a,b,1,col,.75))})
};
function scoppio(x,a,b,f,col,alfa){x.save();x.globalAlpha=alfa;x.strokeStyle=x.fillStyle=col;x.lineWidth=7;x.lineCap='round';for(let k=0;k<14;k++){const an=k*Math.PI/7,r1=30+f*80,r2=60+f*130;x.beginPath();x.moveTo(a+Math.cos(an)*r1,b+Math.sin(an)*r1+f*f*30);x.lineTo(a+Math.cos(an)*r2,b+Math.sin(an)*r2+f*f*40);x.stroke();tondo(x,a+Math.cos(an+.2)*r2*1.15,b+Math.sin(an+.2)*r2*1.15+f*f*50,6,6,col)}x.restore()}
const fuochi=(ora,quanti)=>{for(let k=0;k<quanti;k++){const f=(ora/1300+k*.37)%1,giro=Math.floor(ora/1300+k*.37);scoppio(g,180+(k*433+giro*271)%1250,110+(k*157+giro*89)%300,f,['#ffc300','#ff6fb5','#6fe0ff','#8dff7a','#ffffff'][(k+giro)%5],1-f*f)}};
function drago(a,b,t,sveglio,volo){const p=i=>[a-i*46*(volo?1:.45),b+Math.sin(i*.7-(volo?t/220:0))*(volo?55:14)+(volo?0:Math.cos(i*1.1)*22)];
 for(let i=11;i>0;i--){const [x,y]=p(i),s=62-i*3.6;poli(g,[[x-14,y-s+6],[x,y-s-30],[x+14,y-s+6]],'#ffc300');tondo(g,x,y,s,s,'#3f9b57');tondo(g,x,y+s*.45,s*.55,s*.4,'#cfe88a')}
 const [x,y]=p(0);for(const e of[-1,1]){poli(g,[[x+e*38,y-62],[x+e*72,y-140],[x+e*66,y-52]],'#f2c14e')}tondo(g,x,y,92,82,'#48ad62');tondo(g,x+46,y+24,62,44,'#62c476');for(const e of[26,74])tondo(g,x+e,y+10,7,6,'#244c2e');
 for(const e of[-26,30]){if(sveglio){tondo(g,x+e,y-24,22,24,'#fff');tondo(g,x+e+4,y-20,11,12,'#111');tondo(g,x+e+8,y-26,4,4,'#fff')}else{g.strokeStyle='#111';g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(x+e,y-28,18,.4,2.7);g.stroke()}}
 g.strokeStyle='#7a2a2a';g.lineWidth=8;g.beginPath();g.arc(x+40,y+34,26,.3,2.6);g.stroke();for(const e of[-1,1]){g.strokeStyle='#fbfaf5';g.lineWidth=9;g.beginPath();g.moveTo(x+60,y+28+e*8);g.quadraticCurveTo(x+150,y+e*30+Math.sin(t/200)*14,x+170,y+60*e);g.stroke()}
 if(!sveglio){g.fillStyle='#fff';g.font='700 70px Segoe Print';for(let k=0;k<3;k++){const f=(t/1500+k/3)%1;g.globalAlpha=1-f;g.fillText('z',x+60+f*130,y-100-f*160)}g.globalAlpha=1}}
const lanternona=(a,b,s,accesa,ora)=>{g.save();g.translate(a,b);g.scale(s,s);lanterna(0,0,accesa,ora);g.restore()};
const SIMBOLI=[null,(o)=>lanternona(800,300,3.4,true,o),(o)=>drago(820,300,o,true,false),(o)=>{fuochi(o,3)}];
const FONDI=['','bambu','neve','festa'];
for(const s of[1,2,3]){
 SCENE['sfida'+s]=(t,ora,chi)=>{g.drawImage(tela_(FONDI[s]),0,0);const e=1-Math.pow(1-Math.min(t/700,1),3);SIMBOLI[s](ora);senpai('taro',-300+e*640,700,1.05,ora,chi=='taro');senpai('kenji',1900-e*640,700,1.05,ora,chi=='kenji')};
}
SCENE.premio1=(t,ora)=>{g.drawImage(tela_('bambu'),0,0);g.fillStyle=`rgba(20,20,60,${.45*Math.max(0,1-t/3500)+.15})`;g.fillRect(0,0,W,H);for(let i=0;i<5;i++)lanternona(240+i*280,300+(i%2)*70,3,t>500+i*520,ora);for(let i=0;i<40;i++)tondo(g,(i*173)%1600,900-(i*61+ora*.1)%900,5,5,'#ffe9a0')};
SCENE.premio2=(t,ora)=>{g.drawImage(tela_('neve'),0,0);const sv=t>1600,v=t>2600,k=Math.max(0,(t-2600)/1000);if(!v)drago(950,640,ora,sv,false);else drago(950+Math.sin(k*1.3)*520,640-Math.min(k/1.2,1)*330+Math.sin(k*2.6)*90,ora,true,true);for(let i=0;i<50;i++)tondo(g,(i*131+ora*.03)%1600,(i*197+ora*(.08+i%3*.03))%900,5,5,'#fff')};
SCENE.premio3=(t,ora)=>{g.drawImage(tela_('festa'),0,0);fuochi(ora,t<1500?3:7)};
export const quadro=n=>tela_(n);
let nome='volo',da=0,vecchia=null,cambio=0,gira=false,chiParla=()=>null;
function disegna(ora){if(!gira)return;SCENE[nome](ora-da,ora,chiParla());const k=(ora-cambio)/700;if(vecchia&&k<1){g.globalAlpha=1-k;g.drawImage(vecchia,0,0);g.globalAlpha=1}requestAnimationFrame(disegna)}
export function scena(n){if(!gira){gira=true;c.hidden=false;nome=n;da=performance.now();requestAnimationFrame(disegna);return}if(n==nome)return;vecchia=vecchia||document.createElement('canvas');vecchia.width=W;vecchia.height=H;vecchia.getContext('2d').drawImage(c,0,0);nome=n;da=cambio=performance.now()}
export function via(){gira=false;c.hidden=true;vecchia=null}
export function chi(f){chiParla=f}
export const prepara=()=>['cielo','giorno','notte','pergamena'].forEach(tela_);
