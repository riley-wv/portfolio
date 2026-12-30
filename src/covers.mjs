// The picture in each project's frame, 300 x 300.
const n=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
const c=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const r=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const l=(d,s,w=6,o='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const F={bag:'Gabarito',bow:'Gabarito',rig:'Gabarito',mon:'Gabarito',mono:'Gabarito',fam:'Gabarito'};
const t=(s,x,y,z,f,font,a='start',o='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" font-family="${F[font]}, sans-serif" text-anchor="${a}" font-weight="${font==='fam'?700:900}" ${o}>${s}</text>`;
const CR='#f9e9cd',BR='#33190f',MU='#efb032',BU='#d9542b',TE='#176b6b',AV='#75853f',PK='#f3a6a0',NV='#152a45',SK='#9fd0d6';
// Real logos, in public/img/logos. GWOP, BTS and de.iterate come from their own sites, Suada from suada.ai, Botly from its old website files.
const logo=(f,x,y,w,h)=>`<image x="${x}" y="${y}" width="${w}" height="${h}" href="/img/logos/${f}"/>`;
const A={
 mergepond:[TE,()=>n(7,i=>c(150,176,150-i*21,i%2?'#1f8582':TE))+p('M150 176L214 140A74 74 0 1 1 186 112Z',AV)+l('M150 176V96M150 130q34-4 34-34',CR,7)+c(150,92,9,MU)+c(184,92,9,MU)+c(150,176,9,MU)+t('Mergepond',150,48,45,CR,'bag','middle')],
 autorouter:[CR,()=>n(17,i=>l(`M-10 ${70+i*15}C110 ${70+i*15} 120 190 196 190`,i%4===1?BU:BR,4))+l('M196 190H310',BU,12)+c(196,190,17,BR)+t('autorouter',20,44,38,BR,'rig')],
 tsr:['#b8441b',()=>n(6,i=>p(`M${20+i*22} ${92+i*30}H300V${114+i*30}H${8+i*22}Z`,[MU,CR,BR,PK,MU,CR][i]))+t('ts-r',18,68,74,CR,'bow')],
 cabinmode:[NV,()=>r(82,34,136,186,CR,'rx="66"')+`<clipPath id="cw"><rect x="94" y="46" width="112" height="162" rx="55"/></clipPath><g clip-path="url(#cw)">${r(94,46,112,162,'#2c5a86')}${p('M94 140q30-22 58-8t54-8v90H94z',MU)}${p('M94 170q34-12 60 0t52-6v50H94z',BU)}</g>`+l('M132 96h38l16-8M150 96l-13-18M150 96l-13 18',CR,6)+t('Cabin Mode',150,266,40,CR,'bag','middle')],
 mindly:['#f6cfd6',()=>[[105,130,BU],[195,130,TE],[105,205,MU],[195,205,NV]].map(([x,y,f])=>c(x,y,68,f,'style="mix-blend-mode:multiply"')).join('')+t('Mindly',150,46,44,NV,'bow','middle')],
 bts:['#000000',()=>logo('bts.svg',60,66,180,154)],
 wvcloud:[SK,()=>n(9,i=>n(5,j=>c(48+i*26,206+j*18+(i%2)*9,4,TE)))+[[90,150,42],[140,122,54],[200,146,46],[150,160,44]].map(([x,y,z])=>c(x,y,z,CR)).join('')+t('WV Cloud',150,48,43,NV,'rig','middle')],
 fleet:['#1d4d6b',()=>[0,1,2,3].map(y=>n(y+1,i=>{const X=150-y*32+i*64,Y=78+y*46;return p(`M${X-20} ${Y+20}h40l-9 13h-22z`,CR)+p(`M${X} ${Y+15}V${Y-18}l17 33z`,y===0?MU:BU)})).join('')+n(3,i=>l(`M0 ${262+i*13}q19-10 38 0t38 0 38 0 38 0 38 0 38 0 38 0 38 0`,SK,3))+t('fleet',18,52,44,CR,'bag')],
 orchestrator:[CR,()=>[52,82,112].map((R,j)=>n(7+j*3,i=>{const a=Math.PI*(1+i/(6+j*3));return c(150+Math.cos(a)*R,236+Math.sin(a)*R,10,[BU,TE,MU][j])})).join('')+c(150,232,15,BR)+l('M156 222L196 168',BR,5)+t('fleet',150,48,38,BR,'bow','middle')+t('orchestrator',150,84,30,BR,'bow','middle')],
 multiclaude:[BR,()=>n(9,i=>{const x=36+(i%3)*78,y=74+Math.floor(i/3)*72;return r(x,y,70,64,[MU,BU,TE,PK,CR,AV,SK,MU,BU][i],'rx="32"')+c(x+25,y+30,5,BR)+c(x+45,y+30,5,BR)+l(`M${x+28} ${y+43}q7 6 14 0`,BR,3)})+t('multi-claude',150,48,34,CR,'rig','middle')],
 ledger:[AV,()=>n(3,j=>n(3,i=>{const x=30+i*88,y=92+j*64;return n(4,k=>l(`M${x+k*15} ${y}v42`,CR,6))+l(`M${x-7} ${y+36}l60-30`,MU,6)}))+t('Usage ledger',150,52,35,CR,'bag','middle')],
 devcleaner:['#bfe0cf',()=>[[70,120,34],[128,92,18],[232,104,44],[186,74,12],[48,196,16]].map(([x,y,z])=>c(x,y,z,'none',`stroke="${TE}" stroke-width="6"`)).join('')+l('M206 60L128 176',BU,12)+p('M104 160l52 34-30 56q-52-6-74-36z',MU)+l('M84 214l24-36M104 230l22-38',BR,4)+t('devcleaner',150,286,37,BR,'bag','middle')],
 wtexplorer:[PK,()=>l('M150 250V110M150 200q-60-10-66-70M150 176q58-6 70-72M150 140q-34-6-38-50M84 160q-30-4-38-34M208 136q32 0 42-28',BR,9)+[[84,122],[220,96],[112,82],[44,118],[252,100],[150,100]].map(([x,y],i)=>c(x,y,17,[TE,BU,MU,AV,TE,CR][i])).join('')+t('Worktree',150,42,34,BR,'rig','middle')+t('Explorer',150,286,34,BR,'rig','middle')],
 appstore:['#2f6fb0',()=>n(5,i=>r(52+i*22,196-i*27,96,96,[CR,MU,PK,SK,BU][i],'rx="24"'))+t('App Store',18,44,38,CR,'bow')+t('Connect MCP',18,72,22,CR,'fam')],
 ingram:['#c98f55',()=>[[90,150],[210,150],[150,82],[150,218]].map(([x,y],i)=>p(`M${x} ${y-34}l56 28-56 28-56-28z`,CR)+p(`M${x-56} ${y-6}l56 28v48l-56-28z`,[BU,TE,MU,AV][i])+p(`M${x+56} ${y-6}l-56 28v48l56-28z`,BR)).join('')+r(0,0,300,44,BR)+t('Ingram Micro MCP',150,30,23,CR,'rig','middle')],
 punters:['#4b1f38',()=>r(88,26,124,196,'#6d2e4e','rx="62"')+c(150,104,24,MU)+p('M150 104l22 78h-44z',MU)+t('Punters',150,252,33,CR,'rig','middle')+t('Paradise',150,284,33,CR,'rig','middle')],
 guaranteed:[TE,()=>p('M108 196l-26 92 44-20 24 24 24-24 44 20-26-92z',BU)+`<path fill="${MU}" d="M${n(40,i=>{const a=i*Math.PI/20,R=i%2?84:98;return `${(150+Math.cos(a)*R).toFixed(1)} ${(134+Math.sin(a)*R).toFixed(1)}L`}).slice(0,-1)}Z"/>`+c(150,134,68,CR)+t('TypeScript Go',150,130,18,BR,'fam','middle')+t('Guaranteed',150,152,20,BR,'bow','middle','textLength="124" lengthAdjust="spacingAndGlyphs"')],
 stem:[PK,()=>l('M150 300V80',TE,12)+[[1,236],[-1,196],[1,156],[-1,120]].map(([s,y])=>p(`M150 ${y}q${s*30}-54 ${s*92}-46q${-s*16} 56 ${-s*92} 46z`,s>0?TE:AV)).join('')+c(150,70,22,BU)+t('Stem',22,284,46,BR,'bag')],
 apsm:[NV,()=>n(7,i=>l(`M50 ${92+i*17}q25 ${i*7-30} 50 0t50 0 50 0 50 0`,[MU,BU,PK,CR,SK,MU,BU][i],5))+l('M34 66h232v152H34z',CR,8)+p('M12 232h276l-16 18H28z',CR)+t('APSM',150,48,34,CR,'mono','middle')+t('for laptops',150,284,22,CR,'fam','middle')],
 tms3:['#2b5d8a',()=>r(44,150,212,92,CR,'rx="14"')+r(44,196,212,5,NV)+c(222,174,8,BU)+c(222,220,8,TE)+l('M66 174h84M66 220h84',NV,7)+c(150,104,46,MU)+l('M150 76v28l20 14',NV,8)+t('tm-s3-adapter',150,280,33,CR,'rig','middle')],
 swebench:['#d8dfa9',()=>l('M92 130l-44-22M88 164H36M92 198l-40 26M208 130l44-22M212 164h52M208 198l40 26M128 82l-18-28M172 82l18-28',BR,8)+`<ellipse cx="150" cy="166" rx="62" ry="76" fill="${BU}"/>`+c(150,92,28,BR)+l('M150 112v128',BR,6)+[[122,142],[178,142],[116,184],[184,184]].map(([x,y])=>c(x,y,11,BR)).join('')+t('SWE Bug Bench',150,284,27,BR,'bow','middle')],
 prsidebar:[BU,()=>r(0,0,96,300,CR)+n(6,i=>c(28,50+i*40,9,[TE,MU,BU,TE,AV,TE][i])+r(46,45+i*40,36,10,BR,'rx="5"'))+t('pr',116,214,78,CR,'bag')+t('sidebar',116,262,46,CR,'bag')],
 digifax:[SK,()=>r(46,176,208,86,BR,'rx="12"')+r(78,42,144,150,CR)+n(6,i=>l(`M94 ${66+i*20}h${[112,84,100,60,106,72][i]}`,i===3?BU:BR,5))+n(9,i=>c(80+(i%3)*22,206+Math.floor(i/3)*18,6,MU))+r(150,202,84,30,TE,'rx="4"')+t('Digifax',192,252,20,CR,'rig','middle')],
 brick:['#e8c9a2',()=>n(6,j=>n(4,i=>r(-40+i*92+(j%2)*46,84+j*36,86,30,(i+j)%3?'#b84a2b':'#963719')))+t('Br1ck',150,66,72,BR,'bow','middle')],
 container:[SK,()=>[[6,BU],[66,TE],[126,NV],[186,AV]].map(([y,f],i)=>r(24+(i%2)*26,y+12,226,54,f)+n(12,k=>r(36+(i%2)*26+k*17,y+20,5,38,'#00000030'))).join('')+t('Cont4iner',150,292,30,BR,'bow','middle')],
 deiterate:['#ffffff',()=>logo('deiterate.svg',20,90,260,120)],
 botly:['#d3daff',()=>logo('botly.webp',45,45,210,210)],
 suada:['#ddd0ea',()=>logo('suada.svg',45,45,210,210)],
 gwop:['#e6d8ff',()=>logo('gwop.webp',45,45,210,210)],
 silent:['#26315c',()=>c(150,140,88,CR)+c(186,118,78,'#26315c')+l('M86 146q14 12 28 2',BR,6)+[[214,92],[246,140],[204,170],[52,48],[262,52]].map(([x,y])=>c(x,y,4,MU)).join('')+t('Silent Secrets',150,278,34,CR,'bag','middle')],
 webbit:['#eadcb8',()=>`<g transform="translate(18 14) rotate(44 150 140)">${r(134,-6,32,100,BU,'rx="14"')}${l('M144 8v70M156 8v70',BR,3)}${r(144,94,12,96,'#8b979c')}${p('M142 190h16l-4 18h-8z','#8b979c')}</g>`+c(92,226,30,'#8b979c')+l('M76 226h32M92 210v32',BR,7)+t('Webb I.T.',24,50,32,BR,'bow')+t('Solutions',284,284,32,BR,'bow','end')],
};
export const symbols=ids=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${ids.map(id=>{const [bg,f]=A[id];return `<symbol id="pic-${id}" viewBox="0 0 300 300">${r(0,0,300,300,bg)}${f()}</symbol>`}).join('')}</svg>`;
