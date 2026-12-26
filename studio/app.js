'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const on=(id,fn)=>$(id).addEventListener('click',fn);
  const {key,pos,clamp,compile,solve,metrics,validate}=GoosePuzzle;
  const {generate,blank}=GooseComposer;
  const view=GooseView($('board')), cam=view.camera;
  const autosaveKey='goose-studio-v1';
  const labels={
    normal:['Boden','Ziehen zum Malen. Mit Umschalt ein Rechteck füllen. Rechtsklick entfernt ein Objekt.'],
    fragile:['Brüchig','Zerbricht beim Verlassen. Plane vorher, wie du zurückkommst.'],
    ice:['Eis','Der Würfel rutscht bis zum nächsten festen Feld oder bis vor eine hohe Wand.'],
    danger:['Gefahr','Das Betreten beendet den Versuch. Im Studio kannst du den Zug zurücknehmen.'],
    switch:['Schalter','Schaltet die verbundenen Brücken bei jedem Besuch um. Mit L verknüpfen.'],
    bridge:['Brücke','Mit einem Schalter verbinden. Ohne Verbindung ist die Brücke immer begehbar.'],
    teleporter:['Portal','Zwei Portale verbinden. Wer eines betritt, landet sofort auf dem anderen.'],
    booster:['Booster','Im 3D-Spiel rollst du vier Züge schneller. Die Zugzahl bleibt gleich.'],
    start:['Start','Platziere den orangefarbenen Würfel auf einem sicheren Feld.'],
    exit:['Ziel','Erreiche den grünen Ring, nachdem du alle Prismen eingesammelt hast.'],
    prism:['Prisma','Alle goldenen Prismen einsammeln. Erneut klicken, um eines zu entfernen.'],
    wire:['Verbinden','Schalter und Brücke oder zwei Portale anklicken. Ein zweites Mal löst die Verbindung.'],
    erase:['Entfernen','Erst das Prisma, dann das Feld entfernen. Verschiebe Start oder Ziel vor dem Löschen.'],
    pan:['Verschieben','Ziehen zum Verschieben. Mausrad zum Zoomen. F passt das Level ein.']
  };
  const paints=Object.keys(labels).slice(0,11);
  const arrows=['→','↓','←','↑'];
  let level,game,result,mode='edit',tool='brush',paint='normal',layer=0;
  let hover=null,source=null,selection=null,drag=null,toastTimer,revision=0,worker;
  let dirty=true,lastPaint=0,lastSeed='',activeConfig=null,frameCells;
  let cursor=0,playing=false,deadline=0,speed=1,history=[],victory=false,anim=null,iceTimer=0;
  const undo=[],redo=[];
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  function notify(text,ms=2400){
    $('toast').textContent=text;$('toast').classList.add('show');
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),ms);
  }
  function status(text){$('autosave').textContent=text;}
  function invalidate(){dirty=true;}
  function saveDraft(){
    try{
      localStorage.setItem(autosaveKey,JSON.stringify({level,config:activeConfig}));
      status('Entwurf lokal gesichert');
    }catch{status('Speicher voll oder gesperrt · bitte exportieren');}
  }
  function readConfig(){return {seed:$('seed').value.trim(),style:$('style').value,difficulty:+$('difficulty').value};}
  function setConfig(c){
    if(!c) return;
    $('seed').value=c.seed;$('style').value=c.style;$('difficulty').value=c.difficulty;
    updateDifficulty();
  }
  function updateDifficulty(){
    const d=+$('difficulty').value;
    $('difficultyValue').textContent=d+' / 10';
    $('bars').querySelectorAll('span').forEach((el,i)=>el.className=i<d-1?'fill':i===d-1?'current':'');
  }
  function snap(){return JSON.stringify({level,config:activeConfig});}
  function buttons(){
    $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
    $('count').textContent=level.blocks.length+' Felder';
    $('height').textContent='Y  '+layer;
    $('zoom').textContent=Math.round(cam.zoom*100)+' %';
    for(const [id,value] of Object.entries({flat:cam.flat,iso:!cam.flat,wires:cam.wires,grid:cam.grid})){
      $(id).classList.toggle('on',value);$(id).setAttribute('aria-pressed',String(value));
    }
    invalidate();
  }
  function remember(before){
    if(before===snap()) return false;
    undo.push(before);if(undo.length>150) undo.shift();
    redo.length=0;buttons();return true;
  }
  function restore(from,to){
    if(!from.length || mode!=='edit' || drag) return;
    to.push(snap());
    const data=JSON.parse(from.pop());
    const change=data.level.name!==level.name;
    load(data.level,null,data.config,change);
  }
  function load(l,solution=null,config=null,fit=true){
    const compiled=compile(l);
    level=l;game=compiled;activeConfig=config;
    if(config){setConfig(config);lastSeed=JSON.stringify(config);}
    $('name').value=l.name;
    hover=source=selection=null;
    if(fit){resetCamera();layer=l.start[1];}
    buttons();check(solution);closePanels();
  }
  function replace(l,solution=null,config=null){
    const before=snap();load(l,solution,config);remember(before);
  }
  function randomize(){
    $('seed').value=String(Math.floor(100000+Math.random()*900000));
  }
  function make(dice=false){
    if(dice || !$('seed').value.trim() || lastSeed===JSON.stringify(readConfig())) randomize();
    const c=readConfig();
    try{
      const data=generate(c);
      replace(data.level,data.result,c);
      notify(data.tried+' Entwürfe geprüft · '+data.result.steps.length+' Züge bis zum Ziel');
    }catch(e){notify(e.message,4000);}
  }
  function check(known=null){
    const ver=++revision;
    result=null;$('show').disabled=$('refine').disabled=true;$('play').disabled=!!game.issues.length;
    $('classicPlay').disabled=!!game.issues.length;
    $('state').textContent='Prüfe …';$('state').className='';
    $('issue').hidden=true;$('strip').replaceChildren();$('par').textContent=$('turns').textContent='–';
    $('gems').textContent=level.prisms.length;
    saveDraft();
    if(known || game.issues.length || !worker) finishCheck(known || solve(game));
    else worker.postMessage({level,revision:ver});
  }
  function finishCheck(r){
    result=r;
    const ok=r.status==='solved';
    $('state').className=ok?'good':'bad';
    $('state').textContent=({solved:'Lösbar',limit:'Offen',unsolved:'Kein Weg',invalid:'Fehler'})[r.status];
    $('state').title=(r.visited||0).toLocaleString('de-DE')+' untersuchte Spielzustände';
    $('issue').hidden=ok;$('issue').textContent=r.text||'';
    $('show').disabled=$('refine').disabled=!ok;
    level.par=ok?r.steps.length:0;
    if(ok){
      const m=metrics(game,r);
      $('par').textContent=m.steps;$('turns').textContent=m.turns;
      $('stats').title='Kürzeste gefundene Route · '+m.climbs+' Höhenwechsel · '+m.decisions+' Abzweigungen';
      const colors={teleporter:'#c488ff',ice:'#61d5ff',switch:'#8aa1ff',bridge:'#809fff',fragile:'#fb7674',booster:'#ff9354'};
      const stride=Math.ceil(r.steps.length/80);
      for(let i=1;i<r.path.length;i+=stride){
        const q=r.path[i],c=game.cells[q.p],gem=r.path[i-1].g!==q.g;
        const el=document.createElement('button');
        el.style.background=gem?'#ffd66c':colors[c.t]||'#56647e';
        el.style.height=(gem?25:colors[c.t]?18:9+clamp(c.y,0,5))+'px';
        el.title='Zug '+i+' · '+(gem?'Prisma':labels[c.t][0])+' · Hier ansehen';
        el.setAttribute('aria-label',el.title);el.tabIndex=-1;
        el.onclick=()=>begin('replay',i,false);
        $('strip').append(el);
      }
    }
    saveDraft();invalidate();
  }
  if(location.protocol!=='file:' && window.Worker){
    try{
      worker=new Worker('studio/check.js');
      worker.onmessage=({data})=>{if(data.revision===revision) finishCheck(data.result);};
      worker.onerror=()=>{worker.terminate();worker=null;if(game && !result) finishCheck(solve(game));};
    }catch{worker=null;}
  }

  // Brush strokes form a single undo entry. Coordinates of raised tiles and
  // attached objects are changed together, including both ends of a wire.
  function setTool(t,p=paint){
    tool=t;paint=p;source=null;
    document.querySelectorAll('[data-tool],[data-paint]').forEach(el=>{
      const active=el.dataset.tool===t || (t==='brush' && el.dataset.paint===paint);
      el.classList.toggle('on',active);el.setAttribute('aria-pressed',String(active));
    });
    const [name,desc]=labels[t==='brush'?p:t];
    $('chosen').textContent=name;$('detail').textContent=desc;
    $('board').style.cursor=t==='pan'?'grab':'crosshair';invalidate();
  }
  function getBlock(at){return level.blocks.find(c=>pos(c)===pos(at));}
  const linkProps=['from','to','k1','k2'];
  const mentions=(link,k)=>linkProps.some(prop=>link[prop]===k);
  function unlink(k){level.links=level.links.filter(e=>!mentions(e,k));}
  function wire(at){
    const b=getBlock(at);
    if(!b || !['teleporter','switch','bridge'].includes(b[3])) return notify('Schalter, Brücke oder Portal wählen.');
    const k=key(b);
    if(source===k){source=null;invalidate();return;}
    if(!source){source=k;notify(b[3]==='teleporter'?'Zweites Portal wählen':'Gegenstück wählen');invalidate();return;}
    const a=level.blocks.find(c=>key(c)===source);
    const old=level.links.find(e=>mentions(e,source)&&mentions(e,k));
    if(old) level.links.splice(level.links.indexOf(old),1);
    else if(a?.[3]==='teleporter' && b[3]==='teleporter'){
      unlink(k);unlink(source);
      level.links.push({type:'teleporter-link',k1:source,k2:k});
    }else if(a && [a[3],b[3]].sort().join('/')==='bridge/switch'){
      const [from,to]=a[3]==='switch'?[source,k]:[k,source];
      unlink(to);level.links.push({type:'switch-trigger',from,to});
    }else {notify('Schalter mit Brücke oder Portal mit Portal verbinden.');return;}
    source=null;notify(old?'Verbindung entfernt':'Verbunden');
  }
  function apply(at,action){
    if(Math.abs(at[0])>500 || Math.abs(at[2])>500){notify('Außerhalb des Baurasters. Mit F zentrieren.');return;}
    const b=getBlock(at),k=b?key(b):key(at);
    const hasGem=level.prisms.some(p=>key(p)===k);
    const endpoint=['start','exit'].find(n=>key(level[n])===k);
    if(action==='wire'){wire(at);return;}
    if(action==='erase'){
      if(hasGem) level.prisms=level.prisms.filter(p=>key(p)!==k);
      else if(endpoint) notify('Erst '+labels[endpoint][0]+' verschieben.');
      else if(b){unlink(k);level.blocks.splice(level.blocks.indexOf(b),1);}
      return;
    }
    if(!b && level.blocks.length>=2500){notify('Maximal 2.500 Felder.');return;}
    const coords=b?b.slice(0,3):at.slice(0,3);
    if(['start','exit','prism'].includes(paint)){
      if(!b) level.blocks.push([...coords,'normal',{}]);
      if(paint==='prism'){
        if(hasGem) level.prisms=level.prisms.filter(p=>key(p)!==k);
        else level.prisms.push([...coords,'prism']);
      }else level[paint]=coords;
      return;
    }
    const target=[at[0],layer,at[2]];
    if(!b){level.blocks.push([...target,paint,{}]);return;}
    if(paint!==b[3]) unlink(k);
    if(endpoint) level[endpoint]=target.slice();
    for(const p of level.prisms) if(key(p)===k) p[1]=layer;
    for(const e of level.links) for(const prop of linkProps) if(e[prop]===k) e[prop]=key(target);
    b[1]=layer;b[3]=paint;
  }
  const board=$('board');
  function local(e){
    const r=board.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];
  }
  function target(e){
    const [x,y]=local(e);return view.hit(x,y,layer);
  }
  function stroke(at){
    const p=pos(at);
    if(drag.visited.has(p)) return;
    drag.visited.add(p);apply(at,drag.action);
  }
  function rectangle(start,end){
    const a=[];
    for(let x=Math.min(start[0],end[0]);x<=Math.max(start[0],end[0]);x++){
      for(let z=Math.min(start[2],end[2]);z<=Math.max(start[2],end[2]);z++){
        if(a.length>=625) return [];
        a.push([x,layer,z]);
      }
    }
    return a;
  }
  function move(e){
    if(drag?.id!==undefined && drag.id!==e.pointerId) return;
    if(drag?.action==='pan'){
      cam.dx=drag.dx+e.clientX-drag.x;cam.dy=drag.dy+e.clientY-drag.y;invalidate();return;
    }
    if(mode!=='edit') return;
    const at=target(e);
    hover=at;
    $('coord').textContent='X '+at[0]+'   Y '+at[1]+'   Z '+at[2];
    if(drag && drag.action!=='wire'){
      if(drag.rect) selection=rectangle(drag.at,at);
      else{
        const prev=drag.last;
        const len=Math.max(Math.abs(at[0]-prev[0]),Math.abs(at[2]-prev[2]));
        for(let i=1;i<=Math.min(len,120);i++) stroke(at.map((v,j)=>Math.round(prev[j]+(v-prev[j])*i/len)));
        drag.last=at;
        selection=Array.from(drag.visited,v=>{const [x,z]=v.split(',').map(Number);return [x,layer,z];});
      }
    }
    invalidate();
  }
  board.oncontextmenu=e=>e.preventDefault();
  board.onpointerdown=e=>{
    if(drag || closePanels()) return;
    e.preventDefault();board.focus({preventScroll:true});board.setPointerCapture(e.pointerId);
    const at=target(e);
    if(mode==='play' && e.button===0){
      const q=current(),p=game.cells[q.p];
      const d=GoosePuzzle.dirs.findIndex(([dx,dz])=>p.x+dx===at[0] && p.z+dz===at[2]);
      if(d>=0){roll(d);return;}
    }
    const action=(mode!=='edit'||e.button===1||e.altKey)?'pan':e.button===2?'erase':tool;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:cam.dx,dy:cam.dy,at,last:at,action,
      rect:e.shiftKey && ['brush','erase'].includes(action),before:snap(),visited:new Set()};
    if(action==='pan') return;
    if(!drag.rect) stroke(at);
    move(e);
  };
  board.onpointermove=move;
  board.onpointerleave=()=>{hover=null;$('coord').textContent='';invalidate();};
  function finishStroke(e){
    if(!drag || drag.id!==e.pointerId) return;
    const {before,action,rect}=drag;
    if(action!=='pan'){
      if(e.type==='pointercancel') level=JSON.parse(before).level;
      else if(rect){
        if(!selection?.length) notify('Maximal 625 Felder pro Rechteck.');
        else for(const at of selection) stroke(at);
      }
      if(remember(before)){
        game=compile(level);check();if(action!=='wire') source=null;
      }
    }
    drag=null;selection=null;hover=null;invalidate();
  }
  board.onpointerup=board.onpointercancel=board.onlostpointercapture=finishStroke;
  function zoom(factor,p){
    const next=clamp(cam.zoom*factor,.35,6),delta=next/cam.zoom;
    const x=(p?.[0]??board.clientWidth/2)-board.clientWidth/2;
    const y=(p?.[1]??board.clientHeight/2)-board.clientHeight/2;
    cam.dx=x-(x-cam.dx)*delta;cam.dy=y-(y-cam.dy)*delta;
    cam.zoom=next;buttons();
  }
  function height(n){layer=clamp(layer+n,-5,20);buttons();}
  function resetCamera(){Object.assign(cam,{zoom:1,dx:0,dy:0,angle:0});frameCells=game.cells;hover=null;invalidate();}
  board.addEventListener('wheel',e=>{
    e.preventDefault();
    if(e.shiftKey && mode==='edit') height(-Math.sign(e.deltaY));
    else zoom(Math.exp(-clamp(e.deltaY,-150,150)*.0016),local(e));
  },{passive:false});

  // Non-destructive playtest and solution timeline.
  function current(){return mode==='play'?history.at(-1):mode==='replay'?result.path[cursor]:game.initial;}
  function enterMode(type){
    clearTimeout(iceTimer);anim=null;mode=type;playing=false;victory=false;
    source=hover=null;closePanels();$('toast').classList.remove('show');
    document.body.classList.toggle('playing',mode!=='edit');
    document.body.classList.toggle('live',mode==='play');
    $('live').hidden=mode!=='play';$('replay').hidden=mode!=='replay';
    $('runText').textContent='';invalidate();
    board.focus({preventScroll:true});
  }
  function begin(type,at=0,auto=true){
    if(drag || game.issues.length || (type==='replay' && !result?.path)) return;
    enterMode(type);cursor=at;
    if(type==='play') history=[game.initial];
    else{
      $('scrub').max=result.steps.length;playing=auto;deadline=performance.now()+460/speed;
    }
    runInfo();
  }
  function runInfo(){
    const q=current();
    const n=mode==='play'?history.length-1:cursor;
    victory=game.won(q);
    $('runText').classList.toggle('done',victory);
    $('runName').textContent=mode==='play'?(victory?'Ziel erreicht!':level.name):'Lösungsweg';
    $('runGems').textContent='◆ '+q.g.toString(2).replaceAll('0','').length+' / '+level.prisms.length;
    $('runMoves').textContent=n+' Züge'+(level.par?' · Par '+level.par:'');
    if(mode==='replay'){
      if(victory) playing=false;
      $('prev').disabled=!cursor;$('next').disabled=$('take').disabled=victory;
      $('scrub').value=cursor;GooseIcon($('pause'),playing?'pause':'play');
      $('runText').textContent=victory?'Alle Prismen im Ziel.':description(cursor);
    }else{
      $('rewind').disabled=history.length<2;$('hint').disabled=victory;
      $('runText').textContent=victory?(n===level.par?'Perfekt! Du hast den kürzesten Weg gefunden.':'Geschafft! '+n+' Züge.'):'';
    }
    invalidate();
  }
  function direction(d){return arrows[(d+cam.angle)%4];}
  function description(i){
    const {path,steps}=result,a=path[i],b=path[i+1],c=game.cells[b.p];
    const what=a.g!==b.g?'Prisma einsammeln':c.sw?(c.sw&b.s?'Brücke einschalten':'Brücke ausschalten'):
      a.b!==b.b?'Bruchfeld hinter dir lassen':c.to>=0?'Portal nehmen':a.d>=0?'Auf Eis weitergleiten':labels[c.t][0];
    return 'Nächster Zug   '+direction(steps[i])+'   ·   '+what;
  }
  function transition(a,b,duration=158){
    if(!mq.matches && a.p!==b.p) anim={a:a.p,b:b.p,start:performance.now(),duration};
    invalidate();
  }
  function seek(to,smooth=false){
    const old=current();cursor=clamp(to,0,result.steps.length);
    anim=null;
    if(smooth) transition(old,current(),Math.min(230,260/speed));
    runInfo();
  }
  function slide(){
    clearTimeout(iceTimer);
    const q=current();
    if(mode==='play' && q.d>=0 && !victory) iceTimer=setTimeout(()=>roll(q.d,true),205);
  }
  function roll(d,forced=false){
    if(mode!=='play'||victory) return;
    const q=current();
    if(!forced && q.d>=0) return;
    const n=game.step(q,d);
    if(!n){
      const a=game.cells[q.p],b=game.cells[a.next[d]];
      if(b && game.visible(b,q) && b.y>a.y+1) return notify('Zu hoch. Suche eine Stufe.');
      if(forced) rewind();
      notify((b?.t==='danger'?'Gefahr!':'Abgrund!')+' Zum letzten sicheren Feld zurück.');
      return;
    }
    history.push(n);transition(q,n,game.cells[q.p].t==='booster'?86:150);runInfo();slide();
  }
  function rewind(){
    if(history.length<2) return;
    clearTimeout(iceTimer);
    do{history.pop();}while(history.length>1 && current().d!==-1);
    anim=null;runInfo();
  }
  function hint(){
    const q=current();
    const r=solve(game,q);
    $('runText').textContent=r.status==='solved'?'Nächster Zug   '+direction(r.steps[0])+'   ·   Noch '+r.steps.length+' Züge':
      r.status==='limit'?'Suchlimit erreicht.':'Sackgasse. Geh einen oder mehrere Züge zurück.';
  }
  on('play',()=>begin('play'));on('stop',()=>enterMode('edit'));
  on('show',()=>begin('replay'));on('hint',hint);
  on('rewind',rewind);on('restart',()=>begin('play'));
  on('prev',()=>{playing=false;seek(cursor-1);});on('next',()=>{playing=false;seek(cursor+1,true);});
  $('scrub').oninput=e=>{playing=false;seek(+e.target.value);};
  on('pause',()=>{
    if(victory) seek(0);
    playing=!playing;deadline=performance.now()+150;runInfo();
  });
  on('speed',()=>{speed=speed===4?.5:speed*2;$('speed').textContent=speed+'×';});
  on('take',()=>{
    enterMode('play');history=result.path.slice(0,cursor+1);runInfo();slide();
  });
  function screenMove(d){roll((4+d-cam.angle)%4);}
  document.querySelectorAll('[data-dir]').forEach(el=>el.onclick=()=>screenMove(+el.dataset.dir));

  // Persistence and game hand-off.
  function closePanels(){
    const open=document.querySelectorAll('aside.open');
    open.forEach(el=>el.classList.remove('open'));
    return !!open.length;
  }
  function dialog(title,html){
    $('modalTitle').textContent=title;$('modalBody').innerHTML=html;
    if(!$('dialog').open) $('dialog').showModal();
  }
  function close(){$('dialog').close();}
  function libraryStore(){return JSON.parse(localStorage.getItem('goose_levels')||'{}');}
  function persist(overwrite=false){
    try{
      const store=libraryStore();
      if(Object.hasOwn(store,level.name) && !overwrite){
        dialog('Level ersetzen?','<p>Es gibt bereits ein Level unter diesem Namen. Soll die gespeicherte Version ersetzt werden?</p><button id="confirmSave" class="primary">Ersetzen</button>');
        on('confirmSave',()=>{close();persist(true);});return;
      }
      Object.defineProperty(store,level.name,{value:JSON.stringify(level),enumerable:true,configurable:true});
      localStorage.setItem('goose_levels',JSON.stringify(store));notify('Level im Browser gespeichert.');
    }catch{notify('Speicher nicht verfügbar. Bitte als JSON exportieren.');}
  }
  function exportFile(){
    const blob=new Blob([JSON.stringify(level,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=level.name.replace(/[\\/:*?"<>|]/g,'-')+'.json';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function imported(l){
    validate(l);
    if(!Number.isInteger(l.world)|| l.world<0||l.world>4) l.world=0;
    l.name=String(l.name||'Import').slice(0,64);
    l.buildBlocksLimit=Number.isInteger(l.buildBlocksLimit)?clamp(l.buildBlocksLimit,0,99):0;
    return l;
  }
  async function importFile(file){
    if(!file) return;
    try{
      if(file.size>3000000) throw Error('Datei ist größer als 3 MB.');
      const l=imported(JSON.parse(await file.text()));
      replace(l);close();notify('Level geöffnet.');
    }catch(e){close();notify(e.message,5500);}
  }
  function miniature(canvas,l){
    const preview=GooseView(canvas),g=compile(l);
    preview.draw({level:l,game:g,q:g.initial,thumb:true});
  }
  function addCard(container,l,c=null){
    const card=document.createElement('button');
    const canvas=document.createElement('canvas'),title=document.createElement('span'),sub=document.createElement('small');
    title.textContent=l.name;sub.textContent=(c?'Stufe '+c.difficulty+' · ':'')+l.prisms.length+' Prismen · '+l.blocks.length+' Felder';
    card.append(canvas,title,sub);container.append(card);
    requestAnimationFrame(()=>miniature(canvas,l));
    card.onclick=()=>{replace(l,null,c);close();};
  }
  function library(){
    dialog('Level öffnen','<div class="row"><button id="blank" class="outlined">+ Neues Level</button><button id="upload" class="outlined">JSON importieren</button></div><h3>Herausforderungen</h3><div id="examples" class="shelf"></div><h3>Im Browser gespeichert</h3><div id="local" class="shelf"></div>');
    on('blank',()=>{
      const l=blank();l.blocks=[[0,0,0,'normal',{}],[1,0,0,'normal',{}],[2,0,0,'normal',{}]];
      replace(l);close();setTool('brush','normal');
    });
    on('upload',()=>$('file').click());
    for(const [seed,difficulty,style] of [['18',2,'ice'],['43',4,'switch'],['104',6,'mix'],['51',7,'fragile'],['13',8,'teleporter'],['77',10,'mix']]){
      const config={seed,difficulty,style};addCard($('examples'),generate(config).level,config);
    }
    let skipped=0;
    try{
      for(const json of Object.values(libraryStore())){
        try{addCard($('local'),imported(JSON.parse(json)));}catch{skipped++;}
      }
    }catch{skipped++;}
    if(!$('local').children.length) $('local').textContent='Noch keine Studio-Level gespeichert.';
    if(skipped) $('local').after('Weitere Level kannst du im 3D-Editor öffnen.');
  }
  function help(){
    dialog('So funktioniert das Studio', '<p><b>Ziel</b> · Sammle alle goldenen Prismen und rolle auf den grünen Ring. Du kannst eine Stufe hinauf und auf tiefere Felder hinunter. Das Studio setzt dich nach einem Absturz zurück auf sicheren Boden.</p>'+
      '<p><b>Generieren</b> · Wähle Schwierigkeit und Spielstil. Ein Klick auf den Würfel erzeugt eine Zufallsvariante. Für einen bestimmten Entwurf gib dieselbe Startnummer erneut ein. Auf höheren Stufen verbinden brüchige Stege die Inseln. Hol vor dem Übergang alle Prismen.</p>'+
      '<p><b>Bauen</b> · Klicke oder ziehe. Umschalt + Ziehen füllt ein Rechteck. Rechtsklick löscht. L verbindet Schalter mit Brücken und Portale miteinander. Eine Verbindung erneut zeichnen löst sie. Jedes Feld hat eine Höhe. Übermale es mit der gewünschten Bauhöhe.</p>'+
      '<p><b>Kamera</b> · Mit Alt + Ziehen oder der mittleren Maustaste verschieben, mit dem Mausrad zoomen. Umschalt + Mausrad ändert die Bauhöhe. Q und E drehen, F zentriert, C zeigt Verbindungen. In der Planansicht siehst du die Höhen.</p>'+
      '<p><b>Testen</b> · Leertaste startet den Test. Pfeile oder WASD bewegen den Würfel, Z nimmt einen Zug zurück, R startet neu, T gibt einen Tipp. Mit Esc zurück zum Editor. Die Lösung kannst du ab jedem Zug selbst übernehmen.</p>'+
      '<p><b>Lösungscheck</b> · Par zählt alle Rollbewegungen, auch auf Eis. Wenden zählt Richtungswechsel. Die farbigen Balken zeigen die Route. Gold steht für ein Prisma. Klicke auf einen Balken, um zu diesem Zug zu springen.</p>'+
      '<p><b>GOOSE</b> · Die Prüfung gilt für eine Ebene pro Säule ohne Zusatzblöcke, Zeitdruck oder Gegner. Für andere Mechaniken gibt es den 3D-Editor. Strg + S speichert im Browser, Export erzeugt eine GOOSE-Datei.</p>');
  }
  async function challenge(){
    const start=revision;
    dialog('Kniffliger machen','<p>Ich prüfe neue Wege auf demselben Grundriss …</p><progress id="progress"></progress>');
    function progress(i,n){
      if(!$('dialog').open || !$('progress') || start!==revision) return false;
      $('progress').value=i/n;return true;
    }
    const best=await GooseComposer.refine(level,result,progress);
    if(!progress(1,1)) return;
    if(!best){
      dialog('Kein besserer Weg gefunden','<p>Keine getestete Variante hatte einen längeren Lösungsweg mit mindestens so vielen Richtungswechseln. Dein Level bleibt unverändert.</p>');
      return;
    }
    dialog('Kniffliger machen','<p>Start, Ziel, Höhen und Verbindungen bleiben erhalten. Die Variante verändert Prismen oder Bodenfelder und ist vollständig lösbar.</p>'+
      '<div class="comparison"><article><b>Dein Entwurf</b><canvas id="before"></canvas><span></span></article>'+
      '<article><b>Variante</b><canvas id="after"></canvas><span></span></article></div>'+
      '<div class="row"><button id="keep" class="outlined">Beibehalten</button><button class="primary" id="apply">Variante übernehmen</button></div>');
    for(const id of ['before','after']){
      const m=best[id];
      $(id).nextElementSibling.textContent=m.steps+' Züge · '+m.turns+' Wenden';
      miniature($(id),id==='before'?level:best.level);
    }
    on('keep',close);on('apply',()=>{close();replace(best.level,best.result,activeConfig);});
  }
  function classic(action){
    if(location.protocol==='file:'){
      saveDraft();
      location.href='index.html?studio='+action+'#level='+encodeURIComponent(JSON.stringify(level));
      return;
    }
    try{
      sessionStorage.setItem('goose-transfer',JSON.stringify(level));saveDraft();location.href='index.html?studio='+action;
    }catch{notify('Übertragung nicht möglich. Bitte als JSON exportieren.');}
  }

  document.querySelectorAll('[data-icon]').forEach(el=>GooseIcon(el));
  for(let i=0;i<10;i++) $('bars').append(document.createElement('span'));
  for(const [i,t] of paints.entries()){
    const btn=document.createElement('button'),c=document.createElement('canvas');
    btn.dataset.paint=t;btn.title=labels[t][1];btn.append(c,labels[t][0]);
    if(i<8){const k=document.createElement('sup');k.textContent=i+1;btn.append(k);}
    $(i<8?'blocks':'objects').append(btn);btn.onclick=()=>setTool('brush',t);
  }
  function drawIcons(){document.querySelectorAll('[data-paint]').forEach(el=>GooseView(el.querySelector('canvas')).icon(el.dataset.paint));}
  document.querySelectorAll('[data-tool]').forEach(el=>el.onclick=()=>setTool(el.dataset.tool));
  for(const [id,panel] of [['toggleTools','tools'],['toggleSettings','settings']]){
    on(id,()=>{const was=$(panel).classList.contains('open');closePanels();if(!was) $(panel).classList.add('open');drawIcons();});
  }
  $('difficulty').oninput=updateDifficulty;
  $('seed').oninput=()=>{lastSeed='';};
  $('seed').onkeydown=e=>{if(e.key==='Enter'){e.target.blur();make();}};
  $('name').onchange=e=>{
    const before=snap();level.name=e.target.value.trim()||'Ohne Titel';e.target.value=level.name;
    remember(before);saveDraft();
  };
  $('name').onkeydown=e=>{if(e.key==='Enter') e.target.blur();};
  $('file').onchange=e=>{importFile(e.target.files[0]);e.target.value='';};
  window.ondragover=e=>e.preventDefault();
  window.ondrop=e=>{e.preventDefault();if(mode==='edit') importFile(e.dataTransfer.files[0]);};
  on('generate',()=>make());on('dice',()=>make(true));
  on('undo',()=>restore(undo,redo));on('redo',()=>restore(redo,undo));
  on('out',()=>zoom(1/1.2));on('in',()=>zoom(1.2));on('zoom',()=>{cam.dx=cam.dy=0;zoom(1/cam.zoom);});
  on('down',()=>height(-1));on('up',()=>height(1));
  on('grid',()=>{cam.grid=!cam.grid;buttons();});
  on('wires',()=>{cam.wires=!cam.wires;buttons();});
  on('center',()=>{resetCamera();buttons();});
  for(const [id,delta] of [['left',-1],['right',1]]) on(id,()=>{
    cam.angle=(cam.angle+delta+4)%4;cam.dx=cam.dy=0;buttons();if(mode==='replay') runInfo();
  });
  on('iso',()=>{cam.flat=false;buttons();});on('flat',()=>{cam.flat=true;buttons();});
  on('library',library);on('export',exportFile);on('save',()=>persist());
  on('help',help);on('toggleHelp',help);on('close',close);on('classic',()=>classic('edit'));
  on('refine',challenge);on('classicPlay',()=>classic('play'));
  $('dialog').onclick=e=>{if(e.target===$('dialog')) close();};
  document.addEventListener('keydown',e=>{
    if($('dialog').open || drag) return;
    if(['INPUT','SELECT'].includes(e.target.tagName) && e.target!==$('scrub')){
      if(e.key==='Escape') e.target.blur();return;
    }
    if(e.ctrlKey||e.metaKey){
      if(mode==='edit' && ['KeyZ','KeyY','KeyS'].includes(e.code)){
        e.preventDefault();$(e.code==='KeyS'?'save':e.code==='KeyY'||e.shiftKey?'redo':'undo').click();
      }
      return;
    }
    if(e.code==='Escape'){
      if(mode!=='edit') enterMode('edit');
      else {source=null;closePanels();invalidate();}
      return;
    }
    if(e.code==='KeyH'){help();return;}
    const movement={ArrowRight:0,KeyD:0,ArrowDown:1,KeyS:1,ArrowLeft:2,KeyA:2,ArrowUp:3,KeyW:3};
    if(mode==='play' && Object.hasOwn(movement,e.code)){
      e.preventDefault();if(!e.repeat) screenMove(movement[e.code]);return;
    }
    if(e.repeat) return;
    const map=mode==='edit'?{Space:'play',KeyG:'grid',KeyC:'wires',PageUp:'up',PageDown:'down'}:
      mode==='play'?{KeyR:'restart',KeyZ:'rewind',KeyT:'hint'}:{Space:'pause',ArrowRight:'next',ArrowLeft:'prev'};
    const id=map[e.code]||({KeyQ:'left',KeyE:'right',KeyF:'center'})[e.code];
    if(id){e.preventDefault();$(id).click();return;}
    if(e.code==='Tab' && e.target===board && !e.shiftKey){e.preventDefault();$(cam.flat?'iso':'flat').click();}
    if(mode!=='edit') return;
    const t=({KeyB:'brush',KeyV:'pan',KeyL:'wire',KeyX:'erase'})[e.code];
    if(t) setTool(t);
    if(/^Digit[1-8]$/.test(e.code)) setTool('brush',paints[+e.key-1]);
  });
  function frame(time){
    if(mode==='replay' && playing && !$('dialog').open && time>=deadline){
      seek(cursor+1,true);deadline=time+480/speed;
    }
    if(anim){anim.t=Math.min(1,(time-anim.start)/anim.duration);if(anim.t>=1) anim=null;invalidate();}
    if(dirty || (!mq.matches && time-lastPaint>70 && level.blocks.length<300)){
      dirty=false;lastPaint=time;
      view.draw({level,game,frameCells:mode==='edit'?frameCells:game.cells,mode,layer,hover,selection,source,q:current(),anim,time:mq.matches?0:time,
        problem:result?.i===undefined?null:game.cells[result.i]?.k,
        route:mode==='replay'?result.path.slice(cursor,cursor+5):null});
    }
    requestAnimationFrame(frame);
  }
  function init(){
    let data,transfer,error;
    try{
      data=JSON.parse(localStorage.getItem(autosaveKey)||'null');
      if(location.hash==='#import' || location.hash.startsWith('#import=')){
        const incoming=location.hash==='#import'?sessionStorage.getItem('goose-transfer'):decodeURIComponent(location.hash.slice(8));
        if(incoming) transfer=imported(JSON.parse(incoming));
      }
    }catch(e){error=e.message;}
    try{
      if(data?.level) load(imported(data.level),null,data.config);
    }catch(e){error=e.message;}
    if(!level){
      const c=readConfig(),data=generate(c);load(data.level,data.result,c);
    }
    if(transfer){
      replace(transfer);
      if(location.hash==='#import') sessionStorage.removeItem('goose-transfer');
      window.history.replaceState(null,'',location.href.split('#')[0]);
    }
    if(error) notify(error,6500);
    updateDifficulty();setTool('brush');drawIcons();buttons();
    new ResizeObserver(invalidate).observe(board);
    window.addEventListener('resize',drawIcons);
    requestAnimationFrame(frame);
  }
  init();
})();
