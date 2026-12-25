// Personaje de RJ Studio en sus tres estilos: cartel, papel por capas y papel con foto real.
// Personaje.pinta(ctx, {estilo, pose, exp, t, boca, mira, color, ropa}) dibuja en un cuadro de 800 × 1300.
// Se mueve a 12 dibujos por segundo, como recortes de papel. Cada parte se dibuja una vez y se guarda.
const Personaje = (() => {
const W=800,H=1300,TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const hs=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)},j=(a,b=0)=>hs(a,b)*2-1;
const mir=P=>P.map(([x,y])=>[800-x,y]).reverse();
const ov=(x,y,rx,ry,n=16)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*rx,y+Math.sin(i/n*TAU)*ry]);
const rr=(x,y,w,h,r=16,q=1.15)=>[[x-w+r,y-h],[x+w-r,y-h],[x+w,y-h+r],[x+w*.96,y+h-r*q],[x+w-r*q,y+h],[x-w+r*q,y+h],[x-w*.96,y+h-r*q],[x-w,y-h+r]];
const COL={pelo:'#231A18',pelo2:'#3E2E29',barba:'#2C201C',piel:'#E9B796',piel2:'#D99C7C',labio:'#C46F66',dentro:'#6E2B2E',polar:'#EADFC9',polar2:'#CFC0A4',negro:'#1F2129',zap:'#F5F1E8',suela:'#BDB5A6',gafa:'#17181C',bl:'#FCFAF3',iris:'#4A2D1D',oro:'#D9A93C',am:'#F0B429',az:'#1F4183',ro:'#CB3F2E'};
const COLC={...COL,piel:'#EDB28C',piel2:'#D98F68',polar:'#F5EAD2',polar2:'#D8C6A2',negro:'#13293D',pelo:'#13202E',pelo2:'#24394D',barba:'#13202E',gafa:'#0B141D'};

// ---- cuerpo articulado: hombro, codo y muñeca ----
const lerp=(a,b,k)=>a+(b-a)*k,mix=(p,q,k)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k)];
const espejo=P=>P.map(([x,y])=>[800-x,y]).reverse();
// extremidad: eje con anchos → contorno y mitad en sombra
function miembro(J,An){const n=J.length,L=[],R=[];for(let i=0;i<n;i++){const a=J[Math.max(0,i-1)],b=J[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=An[i]/2;L.push([J[i][0]+dy/l*w,J[i][1]-dx/l*w]);R.push([J[i][0]-dy/l*w,J[i][1]+dx/l*w])}return{L,R,P:[...L,...R.slice().reverse()],der:[...L,...J.slice().reverse()],izq:[...J,...R.slice().reverse()]}}
const local=(P,[ox,oy],a,s=1,fl=1)=>P.map(([x,y])=>{const X=x*fl*s,Y=y*s,c=Math.cos(a),d=Math.sin(a);return[ox+X*c-Y*d,oy+X*d+Y*c]});
function brazo(id,{S,E,W,mano='relax',fl=1,giro=0}){const out=[];
 const eje=[S,mix(S,E,.28),mix(S,E,.62),mix(mix(S,E,.88),mix(E,W,.10),.35),mix(E,W,.16),mix(E,W,.45),mix(E,W,.78),W],an=[58,74,69,58,57,57,45,37];
 const cn=S[0]<400?1:-1;eje.unshift([S[0]+cn*15,S[1]-17]);an.unshift(28);const m=miembro(eje,an);{const a=[E[0]-S[0],E[1]-S[1]],b=[W[0]-E[0],W[1]-E[1]],la=Math.hypot(...a),lb=Math.hypot(...b),cz=(a[0]*b[1]-a[1]*b[0])/la/lb,do_=(a[0]*b[0]+a[1]*b[1])/la/lb;if(do_<.75){const bx=-a[0]/la+b[0]/lb,by=-a[1]/la+b[1]/lb,bl=Math.hypot(bx,by)||1,p=[E[0]+bx/bl*29,E[1]+by/bl*29],q=[E[0]-bx/bl*27,E[1]-by/bl*27];const lado=cz<0?m.L:m.R,otro=cz<0?m.R:m.L;const dentro=(cz<0)?m.L:m.R;dentro.splice(4,2,p);otro.splice(4,2,mix(otro[4],q,.6),mix(otro[5],q,.45));m.P=[...m.L,...m.R.slice().reverse()];m.der=[...m.L,...eje.slice().reverse()]}}const dir=Math.atan2(W[1]-E[1],W[0]-E[0])+Math.PI/2,a=dir+giro;
 const M=[];
 if(mano==='abierta'){const dedo=(x,y,l,g,w)=>local([[-w/2,2],[-w/2,-l*.7],[-w*.36,-l*.94],[0,-l],[w*.36,-l*.94],[w/2,-l*.7],[w/2,2]].map(([p,q])=>{const c=Math.cos(g),d=Math.sin(g);return[x+p*c-q*d,y+p*d+q*c]}),W,a,1.16,fl);
  M.push(['d1','piel',dedo(-16,-44,33,-.20,11.5)],['d2','piel',dedo(-5,-47,39,-.05,12)],['d3','piel',dedo(6.5,-46,36,.09,11.5)],['d4','piel',dedo(17,-41,27,.25,10.5)]);
  M.push(['pul','piel',local([[-17,-6],[-24,-18],[-38,-31],[-43,-42],[-37,-47],[-28,-41],[-17,-29],[-10,-14]],W,a,1.16,fl)]);
  M.push(['palma','piel',local([[-15,6],[-20,-10],[-23,-30],[-21,-49],[-6,-53],[9,-52],[22,-46],[23,-28],[18,-9],[14,6]],W,a,1.16,fl)]);
  M.push(['pl','piel2',local([[-19,-31],[-8,-25],[-3,-12],[-4,0]],W,a,1.16,fl),{l:1,z:2.4,d:1}]);
 }else if(mano==='relax'){
  M.push(['palma','piel',local([[-14,6],[-18,-12],[-19,-32],[-15,-50],[-10,-68],[-2,-75],[7,-71],[13,-54],[17,-32],[16,-10],[13,6]],W,a,1.12,fl)]);
  M.push(['pul','piel',local([[-15,-6],[-22,-20],[-23,-38],[-18,-51],[-11,-49],[-8,-34],[-6,-14]],W,a,1.12,fl)]);
  M.push(['pl','piel2',local([[1,-71],[3,-54],[3,-42]],W,a,1.12,fl),{l:1,z:2.2,d:1}],['pl2','piel2',local([[8,-64],[10,-50],[9,-40]],W,a,1.12,fl),{l:1,z:2.2,d:1}]);
 }else if(mano==='punta'){
  M.push(['d2','piel',local([[-14,-34],[-14,-66],[-10,-82],[-4,-82],[-1,-66],[0,-34]],W,a,1.14,fl)]);
  M.push(['palma','piel',local([[-14,6],[-19,-12],[-19,-34],[-12,-46],[4,-48],[17,-42],[20,-26],[17,-8],[13,6]],W,a,1.14,fl)]);
  M.push(['pl','piel2',local([[3,-44],[4,-33]],W,a,1.14,fl),{l:1,z:2.2,d:1}],['pl2','piel2',local([[10,-41],[11,-31]],W,a,1.14,fl),{l:1,z:2.2,d:1}],['pul','piel',local([[-16,-8],[-20,-22],[-10,-36],[4,-36],[6,-28],[-4,-24],[-6,-12]],W,a,1.14,fl)]);}
 const pre=M.map(([i,c,P,e])=>[id+i,c,P,{...(e||{}),mano:1}]);
 const p0=mix(E,W,.90),v=[(W[0]-E[0]),(W[1]-E[1])],l=Math.hypot(...v),nx=-v[1]/l,ny=v[0]/l,ux=v[0]/l,uy=v[1]/l,q=(p,k,t)=>[p[0]+nx*k+ux*t,p[1]+ny*k+uy*t];
 const manga=[id+'manga','polar',m.P,{s:id==='i'?m.der:(W[1]<E[1]?m.der:m.der)}],puno=[id+'puno','polar2',[q(p0,-21,-2),q(p0,21,-2),q(W,20,4),q(W,-20,4)],{d:1}];
 return{atras:mano==='bolsillo'?[]:pre,manga:[manga,puno]}}
const POSES={
 saluda:{i:{S:[280,436],E:[244,560],W:[258,672],mano:'relax',fl:-1},d:{S:[520,436],E:[614,524],W:[662,412],mano:'abierta',fl:1,giro:-.10}},
 explica:{i:{S:[280,436],E:[234,556],W:[164,470],mano:'abierta',fl:-1,giro:-.35},d:{S:[520,436],E:[566,556],W:[636,470],mano:'abierta',fl:1,giro:.35}},
 senala:{i:{S:[280,436],E:[230,572],W:[312,704],mano:'bolsillo',fl:-1},d:{S:[520,436],E:[614,520],W:[672,418],mano:'punta',fl:1,giro:.1}}};
const CORD=[[[336,1150],[366,1152]],[[330,1159],[364,1161]],[[324,1168],[360,1170]]],PUNT=[[311,1183],[318,1174],[336,1173],[350,1183]];
function cuerpo(P) {const zap=[[324,1142],[378,1142],[383,1164],[384,1190],[352,1195],[312,1194],[300,1186],[301,1175],[312,1161]],suela=[[299,1183],[330,1187],[385,1184],[386,1203],[350,1206],[303,1204]];
 const I=brazo('i',P.i),D=brazo('d',P.d);
 return[
 ['zi','zap',zap,{}],['si','suela',suela,{d:1}],...CORD.map((P,n)=>['zc'+n,'pelo2',P,{l:1,z:2.6,d:1}]),['zt','suela',PUNT,{l:1,z:3,d:1}],
 ['zd','zap',espejo(zap),{}],['sd','suela',espejo(suela),{d:1}],...CORD.map((P,n)=>['zd'+n,'pelo2',espejo(P),{l:1,z:2.6,d:1}]),['zu','suela',espejo(PUNT),{l:1,z:3,d:1}],
 ['pant','negro',[[318, 690], [302, 728], [297, 790], [303, 868], [316, 938], [313, 992], [315, 1052], [324, 1116], [328, 1156], [376, 1158], [380, 1112], [386, 1046], [386, 990], [383, 940], [393, 862], [400, 784], [407, 862], [417, 940], [414, 990], [414, 1046], [420, 1112], [424, 1158], [472, 1156], [476, 1116], [485, 1052], [487, 992], [484, 938], [497, 868], [503, 790], [498, 728], [482, 690]],{ss:[[[352, 672], [350, 800], [350, 938], [352, 1000], [352, 1160], [385, 1160], [392, 1000], [392, 900], [402, 784], [400, 672]],[[450, 740], [450, 938], [448, 1000], [450, 1160], [480, 1160], [492, 1000], [506, 800], [492, 672], [450, 672]]]}],
 ['br','gafa',[[400,712],[400,776]],{l:1,z:2,d:1}],['b1','polar2',[[326,706],[315,752]],{l:1,z:2.6,d:1}],['b2','polar2',[[474,706],[485,752]],{l:1,z:2.6,d:1}],
 ...I.atras,
 ['cuello','piel2',[[367,318],[433,318],[437,360],[452,390],[400,424],[348,390],[363,360]],{}],
 ['camis','negro',[[362,384],[380,398],[400,404],[420,398],[438,384],[430,446],[404,520],[396,520],[370,446]],{}],
 ['cad','oro',[[367,384],[382,404],[400,411],[418,404],[433,384]],{l:1,z:3.4,d:1}],
 ['torso','polar',[[362,366],[330,380],[288,396],[266,416],[262,472],[272,540],[296,612],[313,662],[314,694],[400,702],[486,694],[487,662],[504,612],[528,540],[538,472],[534,416],[512,396],[470,380],[438,366],[428,430],[402,526],[372,430]],{}],
 ['tap','polar2',[[402,526],[412,530],[406,574],[395,571]],{d:1}],['cinta','polar2',[[313,676],[400,684],[487,676],[487,697],[400,705],[313,697]],{d:1}],
 ['ci','polar',[[366,346],[354,362],[350,386],[370,436],[397,520],[403,500],[388,440],[376,396]],{}],['cd','polar',espejo([[366,346],[354,362],[350,386],[370,436],[397,520],[403,500],[388,440],[376,396]]),{}],
 ['cierre','negro',[[401,526],[396,552]],{l:1,z:4,d:1}],
 ['p1','am',[[436,468],[466,465],[466,473],[436,476]],{d:1,p:1}],['p2','az',[[436,476],[466,473],[466,481],[436,484]],{d:1,p:1}],['p3','ro',[[436,484],[466,481],[466,489],[436,492]],{d:1,p:1}],
 ...I.manga].concat([...D.atras,...D.manga].map(q=>[q[0],q[1],q[2],{...(q[3]||{}),bd:1}]))}
Object.assign(POSES,{
 celebra:{i:{S:[280,436],E:[196,366],W:[214,236],mano:'abierta',fl:-1,giro:-.1},d:{S:[520,436],E:[604,366],W:[586,236],mano:'abierta',fl:1,giro:.1}},
 jarra:{i:{S:[280,436],E:[196,566],W:[306,690],mano:'bolsillo',fl:-1},d:{S:[520,436],E:[604,566],W:[494,690],mano:'bolsillo',fl:1}}});

// ---- cabeza ----
const CABEZA=[
 ['oi','piel2',ov(288,236,21,35),{h:1}],['od','piel2',ov(512,236,21,35),{h:1}],
 ['nuca','pelo2',[[290,214],[284,140],[320,90],[400,74],[480,90],[516,140],[510,214],[500,236],[300,236]],{h:1}],
 ['cara','piel',[[302,190],[312,126],[400,104],[488,126],[498,190],[500,268],[482,330],[442,370],[400,380],[358,370],[318,330],[300,268]],{h:1}],
 ['barba','barba',[[298,212],[309,214],[314,262],[324,304],[346,328],[372,336],[400,338],[428,336],[454,328],[476,304],[486,262],[491,214],[502,212],[504,282],[486,340],[448,384],[400,398],[352,384],[314,340],[296,282]],{h:1}],
 ['boca','labio',[[374,325],[400,323],[426,325],[416,337],[400,341],[384,337]],{h:1,d:1}],['bocal','barba',[[365,316],[382,327],[400,330],[418,327],[435,316]],{l:1,z:4,h:1,d:1}],
 ['big','barba',[[334,334],[346,304],[380,289],[400,294],[420,289],[454,304],[466,334],[448,324],[428,315],[400,313],[372,315],[352,324]],{h:1}],
 ['nariz','piel2',[[389,206],[411,206],[416,250],[428,272],[412,286],[388,286],[372,272],[384,250]],{h:1}],
 ['oji','bl',[[326,226],[344,212],[362,212],[378,226],[362,237],[342,238]],{h:1,d:1}],['ojd','bl',mir([[326,226],[344,212],[362,212],[378,226],[362,237],[342,238]]),{h:1,d:1}],
 ['iri','iris',ov(353,224,11.5,12.5,12),{h:1,d:1}],['ird','iris',ov(447,224,11.5,12.5,12),{h:1,d:1}],
 ['ci1','pelo',[[314,186],[330,167],[384,174],[387,188],[340,184]],{h:1,d:1}],['ci2','pelo',mir([[314,186],[330,167],[384,174],[387,188],[340,184]]),{h:1,d:1}],
 ['gi','gafa',rr(351,226,41,30),{h:1,l:1,z:3.6,c:1}],['gd','gafa',rr(449,226,41,30),{h:1,l:1,z:3.6,c:1}],['gti','gafa',[[313,198],[388,198]],{h:1,l:1,z:7,d:1}],['gtd','gafa',[[412,198],[487,198]],{h:1,l:1,z:7,d:1}],['gp','gafa',[[391,216],[400,212],[409,216]],{h:1,l:1,z:5}],
 ['pelo','pelo',[[296,216],[284,196],[280,140],[292,92],[322,62],[346,44],[372,48],[396,32],[424,42],[448,36],[470,54],[494,66],[512,98],[520,142],[516,196],[504,216],[498,176],[486,142],[462,130],[430,136],[398,128],[362,136],[332,132],[314,146],[302,178]],{h:1}],
 ['m1','pelo2',[[318,112],[330,78],[364,62],[352,86],[344,112]],{h:1,d:1}],['m2','pelo2',[[366,110],[378,70],[412,52],[400,80],[396,108]],{h:1,d:1}],['m3','pelo2',[[420,110],[434,72],[466,66],[452,88],[450,112]],{h:1,d:1}],['m4','pelo2',[[470,118],[478,88],[498,92],[494,120]],{h:1,d:1}],
 ['aro','gafa',ov(284,274,7,9,10),{h:1,d:1,l:1,z:5,c:1}],['aro2','gafa',ov(516,274,7,9,10),{h:1,d:1,l:1,z:5,c:1}]];

// ---- trazo ----
function catm(P,paso,ru,sem,ab,rec,ten=.8){const n=P.length,R=[],g=k=>P[ab?cl(k,0,n-1):(k+n)%n];
 for(let i=0;i<n-(ab?1:0);i++){const [a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)],m=Math.max(1,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/paso));
  for(let q=0;q<m;q++){const t=q/m,f=z=>{if(rec)return b[z]+(c[z]-b[z])*t;const m1=(c[z]-a[z])*.5*ten,m2=(d[z]-b[z])*.5*ten;return(2*t**3-3*t*t+1)*b[z]+(t**3-2*t*t+t)*m1+(-2*t**3+3*t*t)*c[z]+(t**3-t*t)*m2};R.push([f(0)+j(R.length,sem)*ru,f(1)+j(R.length,sem+7)*ru])}}
 if(ab)R.push(P[n-1]);return R}
const cam=(R,ab)=>{const p=new Path2D();R.forEach((r,i)=>i?p.lineTo(...r):p.moveTo(...r));if(!ab)p.closePath();return p};
const K=.545,aCab=([x,y])=>[400+(x-400)*K*1.05,362+(y-396)*K];
// expresión: cejas, ojos y boca. Devuelve los puntos de cada pieza de la cabeza
const EXP={alegre:{},sorpresa:{ceja:[2.4,2.4],ojo:1.22,boca:1.5,bx:.62},piensa:{ceja:[2.4,-.5],giro:[0,.10],boca:0,mx:5,cab:.06},guino:{ceja:[.9,-.7],cierra:1,cab:-.05},miedo:{ceja:[1.6,1.6],giro:[-.2,.2],ojo:1.16,boca:.7,bx:.8}};
function gesticula(id,P,e,o){const X=EXP[o.exp]||{},lado=/^(oji|iri|ci1)$/.test(id)?0:1,cx=lado?448:352;
 if(/^(oj|ir)[id]$/.test(id)){const parp=o.parp||(X.cierra&&lado),z=X.ojo||1,r=id[0]==='i';return P.map(([x,y])=>[r?x+o.mx*5+(x-cx)*(z>1?-.06:0):cx+(x-cx)*(1+(z-1)*.35),parp?227+(y-227)*(r?.02:.10):r?y+o.my*3:225+(y-225)*z])}
 if(/^ci[12]$/.test(id)){const s=(X.ceja||[0,0])[lado],g=(X.giro||[0,0])[lado],C=Math.cos(g),D=Math.sin(g);return P.map(([x,y])=>[cx+(x-cx)*C-(y-180)*D,180+(x-cx)*D+(y-180)*C-s*6])}
 if(id==='boca'){const b=Math.max(X.boca||0,o.boca),w=o.boca?1:X.bx||1;return P.map(([x,y])=>[400+(x-400)*w+(X.mx||0),y>322?322+(y-322)*(1+b*1.15):y])}
 return P}
function piezas(L,{ru,paso},h,o){return L.map(([id,c,P,e={}],i)=>{const ab=e.l&&!e.c,Q=h?gesticula(id,P,e,o).map(aCab):P,n=h?i+60:i;
  const R=catm(Q,e.p?40:Math.min(paso,e.mano?7:99),ru*(e.d||e.mano?.45:1),n*3+1,ab,e.p,e.mano?.9:.85),x=R.map(r=>r[0]),y=R.map(r=>r[1]);
  return{id,c:id==='boca'&&Math.max((EXP[o.exp]||{}).boca||0,o.boca)>.4?'dentro':c,p:cam(R,ab),e,i:n,h,z:(e.z||0)*(h?K*1.12:1),b:[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]}})}

// ---- materiales ----
const lien=(w,h)=>{const k=document.createElement('canvas');k.width=Math.ceil(w);k.height=Math.ceil(h);return[k,k.getContext('2d')]};
const GR={};function grano(a,fib=0,sem=1){const q=a+'/'+fib+'/'+sem;if(GR[q])return GR[q];const[k,c]=lien(500,500),d=c.createImageData(500,500);for(let i=0;i<250000;i++){const v=128+j(i,sem)*70;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=a}c.putImageData(d,0,0);
 for(let i=0;i<fib;i++){c.strokeStyle=hs(i,9)>.5?'rgba(255,255,255,.22)':'rgba(40,25,10,.16)';c.lineWidth=1.2;const x=hs(i,4)*500,y=hs(i,5)*500,r=hs(i,6)*TAU,l=8+hs(i,7)*22;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(r)*l*.5+4,y+Math.sin(r)*l*.5,x+Math.cos(r+.4)*l,y+Math.sin(r+.4)*l);c.stroke()}
 return GR[q]=k}
const llena=(c,k)=>{c.fillStyle=c.createPattern(k,'repeat');c.fillRect(-20,-20,W+40,H+40)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=v=>'#'+v.map(x=>Math.round(cl(x,0,255)).toString(16).padStart(2,'0')).join('');
const mez=(a,b,k)=>{const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>v+(B[i]-v)*k))};
// una pieza de papel: color, canto claro, fibra y su sombra sobre la de abajo
function papel(c,q,col,alto,Z){const s=(q.e.d?4:11)*alto,m=8,x0=q.b[0]-m,y0=q.b[1]-m,[k,x]=lien((q.b[2]-x0+m)*Z,(q.b[3]-y0+m)*Z);x.scale(Z,Z);x.translate(-x0,-y0);
 if(q.e.l){x.lineWidth=q.z+(q.c==='gafa'?1:1.6);x.strokeStyle=col[q.c];x.stroke(q.p)}else{x.fillStyle=col[q.c];x.fill(q.p)}
 x.globalCompositeOperation='source-atop';
 if(!q.e.l){x.lineWidth=4;x.strokeStyle='rgba(255,255,255,.4)';x.save();x.translate(1,1.5);x.stroke(q.p);x.restore();x.lineWidth=3;x.strokeStyle='rgba(20,10,0,.2)';x.save();x.translate(-2,-3);x.stroke(q.p);x.restore()}
 llena(x,grano(38,70,3));
 c.save();c.shadowColor='rgba(10,8,20,.55)';c.shadowBlur=s*Z;c.shadowOffsetX=s*.4*Z;c.shadowOffsetY=s*.7*Z;c.drawImage(k,x0,y0,k.width/Z,k.height/Z);c.restore()}
// una pieza de cartel: color plano y media pieza en sombra
function plano(c,q,col){if(q.e.l){c.strokeStyle=col[q.c];c.lineWidth=q.z;c.stroke(q.p);return}
 c.fillStyle=col[q.c];c.fill(q.p);if(q.e.mano)return;c.save();c.clip(q.p);c.fillStyle='rgba(20,30,70,.20)';
 if(q.e.s||q.e.ss)for(const z of q.e.ss||[q.e.s])c.fill(cam(catm(z,6,0,1,0,0,.85)));
 else if(!q.e.d||q.id==='boca')c.fillRect(q.h||['torso','cuello'].includes(q.id)?400:(q.b[0]+q.b[2])/2,0,900,H);
 c.restore()}

// ---- color: cada cuenta tiene el suyo; con un color libre se calcula la paleta ----
const PALETA={vl:{c:['#1F4183','#F0B429','#CB3F2E'],k:['#FFF0B8','#F9D35A','#F0A52E','#D9603B','#2F5FB0','#1C3B78','#0E2A5C'],d:['#142C64','#FAD678'],s:'#CB3F2E'},
 ll:{c:['#1F7367','#F0805F','#FBE3CF'],k:['#FBEAD9','#F9C9AE','#F0805F','#C9573A','#2E8B7A','#176057','#0A3531'],d:['#0C3E3A','#FAD6BE'],s:'#F0805F'},
 la:{c:['#3A5C92','#E5BD45','#14213D'],k:['#FBF1CF','#EFD98F','#E0B63E','#B98A1C','#4A6A9A','#2B4272','#14213D'],d:['#142146','#F0D896'],s:'#E5BD45'},
 ca:{c:['#129A8F','#FFD23F','#0B4A4C'],k:['#FFF6CF','#FFE07A','#F9C22E','#35C2B6','#13938A','#0B6660','#0B3B3F'],d:['#085456','#FFEAA0'],s:'#F9C22E'}};
const lum=h=>rgb(h).reduce((s,v,i)=>s+[.299,.587,.114][i]*v/255,0);
function paleta(color){if(PALETA[color])return PALETA[color];const os=mez(color,'#0E1420',lum(color)>.55?.62:.45),cla=mez(color,'#FFF6E2',.82),ac=lum(color)>.55?mez(color,'#FFFFFF',.12):mez(color,'#FFE9C4',.55);
 return{c:[os,lum(color)>.2?color:ac,mez(os,'#0A0E18',.45)],k:[cla,mez(color,'#FFF0D2',.62),mez(color,'#FFE3B4',.34),color,mez(color,os,.5),os,mez(os,'#0A0E18',.5)],d:[mez(os,'#0A0E18',.25),cla],s:color}}
const colores=(st,o)=>{const b=st==='cartel'?COLC:COL;if(o.ropa!=='marca')return b;const p=paleta(o.color),m=/^#/.test(o.color)?o.color:p.c[1];return{...b,polar:m,polar2:mez(m,lum(m)<.25?'#FFFFFF':'#1A1420',.28)}};

// ---- fondos ----
const ciudad=(y0,h,sem)=>{const P=[[-40,1400]];let x=-40;while(x<860){const w=54+hs(x,sem)*66,t=y0-hs(x,sem+1)*h,m=hs(x,sem+2);P.push([x,t]);if(m>.72)P.push([x+w*.5,t-90-hs(x,3)*60]);else if(m>.35)P.push([x+w*.5,t-34]);P.push([x+w,t]);x+=w}P.push([860,1400]);return P};
function hoja(c,P,fc,sh,Z){const[k,x]=lien(W*Z,H*Z);x.scale(Z,Z);x.fillStyle=fc;x.fill(cam(catm(P,22,1.4,3,0,1)));x.globalCompositeOperation='source-atop';llena(x,grano(34,60,4));c.save();c.shadowColor='rgba(8,10,30,.6)';c.shadowBlur=sh*1.4*Z;c.shadowOffsetY=-sh*.35*Z;c.drawImage(k,0,0,W,H);c.restore()}
let puerta=null,avisa=()=>{};
function pideFoto(){if(puerta)return;puerta=new Image();puerta.onload=()=>{for(const k of[...GUARDA.keys()])if(k.startsWith('f/foto'))GUARDA.delete(k);avisa()};puerta.src='img/puerta.webp'}
const FONDO={
 cartel(c,p){c.fillStyle=p.c[0];c.fillRect(0,0,W,H);c.fillStyle=p.c[1];c.beginPath();c.arc(400,520,360,0,TAU);c.fill();c.fillStyle=p.c[2];c.fillRect(0,1130,W,H);c.globalAlpha=.3;llena(c,grano(34));c.globalAlpha=1},
 capas(c,p,Z){c.fillStyle=p.k[0];c.fillRect(0,0,W,H);[[470,150,2],[640,140,5],[800,130,8],[950,120,11],[1080,80,14]].forEach(([y,h,m],n)=>hoja(c,ciudad(y,h,m),p.k[n+1],16,Z));hoja(c,[[-20,1140],[260,1126],[560,1144],[820,1128],[820,1320],[-20,1320]],p.k[6],16,Z)},
 foto(c,p,Z){pideFoto();c.fillStyle=p.d[0];c.fillRect(0,0,W,H);if(puerta.naturalWidth){const k=Math.max(W/puerta.naturalWidth,H/puerta.naturalHeight),w=puerta.naturalWidth*k,h=puerta.naturalHeight*k;c.drawImage(puerta,(W-w)/2,(H-h)/2,w,h);
   const cv=c.canvas,d=c.getImageData(0,0,cv.width,cv.height),D=d.data,a=rgb(p.d[0]),b=rgb(p.d[1]);for(let i=0,n=D.length/4;i<n;i++){const x=i%cv.width,y=(i/cv.width)|0,o=i*4,v=cl(((D[o]*.3+D[o+1]*.59+D[o+2]*.11)/255-.5)*1.35+.5+Math.sin((x+y)/Z*.9)*Math.sin((x-y)/Z*.9)*.09*Math.min(1,Z)+j(i,2)*.05);for(let z=0;z<3;z++)D[o+z]=a[z]+(b[z]-a[z])*v}c.putImageData(d,0,0)}
  hoja(c,[[-20,1150],[200,1138],[560,1156],[820,1140],[820,1320],[-20,1320]],p.s,14,Z)}};

// ---- capas guardadas ----
const GUARDA=new Map(),TOPE=90;
function capa(k,Z,[x,y,w,h],pinta){let q=GUARDA.get(k);if(q){GUARDA.delete(k);GUARDA.set(k,q);return q}const[l,c]=lien(w*Z,h*Z);c.scale(Z,Z);c.translate(-x,-y);pinta(c);q={l,x,y,w,h};GUARDA.set(k,q);if(GUARDA.size>TOPE)GUARDA.delete(GUARDA.keys().next().value);return q}
const pon=(c,q,dx=0,dy=0)=>c.drawImage(q.l,q.x+dx,q.y+dy,q.w,q.h);
const TRAZO={cartel:{paso:4,ru:0},capas:{paso:13,ru:1},foto:{paso:14,ru:1}},ALTO={capas:1.7,foto:1.3};
const OLA=[0,.16,.30,.16,0,-.14,-.24,-.12],SUAVE=[0,.05,.10,.05,0,-.04,-.08,-.04];
const gira=(B,g)=>{const x=B.W[0]-B.E[0],y=B.W[1]-B.E[1],C=Math.cos(g),D=Math.sin(g);return{...B,W:[B.E[0]+x*C-y*D,B.E[1]+x*D+y*C]}};
// Z: puntos de imagen por unidad (nitidez). fondo:false deja solo el personaje
function pinta(c,op={}){const o={estilo:'cartel',pose:'saluda',exp:'alegre',t:0,boca:0,mira:[0,0],color:'vl',ropa:'polar',fondo:true,Z:.8,...op},{estilo:st,Z}=o,n=Math.floor(o.t*12),pose=POSES[o.pose]||POSES.saluda;
 const col=colores(st,o),k=[st,o.ropa==='marca'?o.color:'',Z].join('/'),T=TRAZO[st],dib=(x,L)=>L.forEach(q=>st==='cartel'?plano(x,q,col):papel(x,q,col,ALTO[st],Z));
 const quieto=o.quieto,paso=quieto?0:Math.floor(n/2)%8,ang=o.pose==='jarra'?0:(o.pose==='saluda'?OLA:SUAVE)[paso];
 if(o.fondo)pon(c,capa(['f',st,o.color,o.ropa,Z].join('/'),Z,[0,0,W,H],x=>FONDO[st](x,o.ropa==='marca'&&!PALETA[o.color]?{...paleta(o.color),c:[paleta(o.color).c[0],mez(o.color,'#FFF0D2',.8),paleta(o.color).c[2]]}:paleta(o.color),Z)));
 if(o.fondo&&st==='cartel')pon(c,capa(['s',o.pose,Z].join('/'),Z,[0,1130,W,170],x=>{x.globalAlpha=.25;x.fillStyle='#0E1B28';x.transform(1,0,-1.1,-.22,1330,1470);for(const q of piezas(cuerpo(pose),T))if(!q.e.l)x.fill(q.p)}));
 const tb=quieto?0:j(3,Math.floor(n/2))*.9;
 pon(c,capa('c/'+k+o.pose,Z,[60,90,680,1160],x=>dib(x,piezas(cuerpo(pose),T).filter(q=>!q.e.bd))),0,0);
 pon(c,capa('b/'+k+o.pose+ang,Z,[440,90,360,680],x=>dib(x,piezas(cuerpo({...pose,d:gira(pose.d,ang)}),T).filter(q=>q.e.bd))),tb*.5,tb*.4);
 const X=EXP[o.exp]||{},cab={exp:o.exp,parp:!quieto&&n%41<2,boca:Math.round(cl(o.boca)*4)/4,mx:Math.round(cl(o.mira[0],-1,1)*2)/2,my:Math.round(cl(o.mira[1],-1,1)*2)/2};
 const q=capa('h/'+k+JSON.stringify(cab),Z,[300,130,200,270],x=>dib(x,piezas(CABEZA,T,1,cab)));
 const a=(X.cab||0)+(quieto?0:Math.round(Math.sin(n*.21)*4)/4*.045);
 c.save();c.translate(400,360);c.rotate(a);c.translate(-400,-360);pon(c,q,tb,quieto?0:n%12<3?-2:0);c.restore()}
return{pinta,paleta,W,H,alCargar:f=>{avisa=f},POSES:Object.keys(POSES),EXP:Object.keys(EXP)};
})();
