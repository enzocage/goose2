/* GOOSE Studio • deterministic puzzle rules shared by editor, worker and tests.
   Plain script so the workbench can also run directly from disk. */
'use strict';
globalThis.GoosePuzzle = (() => {
  const dirs = [[1,0],[0,1],[-1,0],[0,-1]];
  const key = a => a.slice(0,3).join(',');
  const pos = a => a[0]+','+a[2];
  const clamp = (x,lo,hi) => Math.max(lo,Math.min(hi,x));
  const types = ['normal','ice','fragile','bridge','switch','teleporter','danger','booster'];
  const coords = a => Array.isArray(a) && a.length >= 3 && a.slice(0,3).every(n => Number.isInteger(n) && Math.abs(n)<=500);
  function validate(l) {
    if (!l || !Array.isArray(l.blocks) || !Array.isArray(l.prisms) || !Array.isArray(l.links)
        || !coords(l.start) || !coords(l.exit) || ![...l.blocks,...l.prisms].every(coords))
      throw Error('Ungültiges GOOSE-Level. Erwartet werden Blöcke, Prismen, Links, Start und Ziel.');
    if (l.blocks.length>2500 || l.links.length>3000 || l.prisms.length>2500)
      throw Error('Zu groß für die Werkstatt. Bitte im 3D-Editor öffnen.');
    if (l.enemies?.length || l.blocks.some(b=>!types.includes(b[3])) ||
        l.prisms.some(p=>!['prism','normal'].includes(p[3])) ||
        new Set(l.blocks.map(pos)).size!==l.blocks.length ||
        l.blocks.some(b=>b[1]<-5 || b[1]>20) ||
        l.links.some(e=>!e || !['switch-trigger','teleporter-link'].includes(e.type)))
      throw Error('Dieses Level benötigt den 3D-Editor. Die Werkstatt unterstützt eine Spielfläche pro Säule, Y −5 bis 20 und zeitunabhängige Rätsel.');
    return l;
  }

  // Compile adjacency once. Search states are immutable and can also be used for
  // scrubbing a replay, rewinding a playtest or finding a hint from a wrong turn.
  function compile(level) {
    validate(level);
    const cells = level.blocks.map(([x,y,z,t],i)=>({x,y,z,t,i,k:[x,y,z].join(','),gem:0,gate:0,sw:0,floor:0,to:-1}));
    const ids = new Map(cells.map(c=>[c.k,c.i]));
    const columns = new Map(cells.map(c=>[c.x+','+c.z,c.i]));
    const start = ids.get(key(level.start)), exit = ids.get(key(level.exit));
    const issues = [];
    function issue(text,i){ issues.push({text,i}); }
    let ng=0, ns=0, nf=0, all=0;
    for(const c of cells){
      if(c.t==='switch') c.sw=1<<ns++;
      if(c.t==='fragile') c.floor=1<<nf++;
      c.next=dirs.map(([dx,dz])=>columns.get((c.x+dx)+','+(c.z+dz)) ?? -1);
    }
    for(const p of level.prisms){
      const c=cells[ids.get(key(p))];
      if(!c || c.t==='danger') issue('Prisma ohne sicheren Boden bei '+key(p)+'.',c?.i);
      else if(c.gem) issue('Doppeltes Prisma.',c.i);
      else { c.gem=1<<ng++; all|=c.gem; }
    }
    for(const link of level.links) {
      if(link.type==='switch-trigger'){
        const s=cells[ids.get(link.from)], b=cells[ids.get(link.to)];
        if(s?.t!=='switch' || b?.t!=='bridge') issue('Schalter und Brücke neu verbinden.',s?.i);
        else if(b.gate) issue('Jede Brücke braucht genau einen Schalter.',b.i);
        else { b.gate=s.sw; s.linked=true; }
      } else {
        const a=cells[ids.get(link.k1)], b=cells[ids.get(link.k2)];
        if(a?.t!=='teleporter'||b?.t!=='teleporter'||a===b||a.to>=0||b.to>=0)
          issue('Zwei verschiedene, freie Portale verbinden.',a?.i);
        else { a.to=b.i; b.to=a.i; }
      }
    }
    for(const c of cells){
      if(c.t==='teleporter' && c.to<0) issue('Zweites Portal mit „Verbinden“ zuweisen.',c.i);
      if(c.sw && !c.linked) issue('Schalter mit einer Brücke verbinden.',c.i);
    }
    if(start===undefined || cells[start].t==='danger' || cells[start].gate) issue('Start auf sicheren Boden setzen.',start);
    if(exit===undefined || cells[exit].t==='danger') issue('Ziel auf sicheren Boden setzen.',exit);
    if(start===exit && start!==undefined) issue('Start und Ziel trennen.',start);
    if(Math.max(ng,ns,nf)>30) issue('Maximal je 30 Prismen, Schalter und Bruchfelder prüfbar.');
    const initial={p:start,g:0,s:0,b:0,d:-1};
    const won = q=>q.p===exit && q.g===all;
    const visible=(c,q)=>!(c.floor&q.b) && (!c.gate || (c.gate&q.s)!==0);
    function step(q,d){
      if(q.d>=0 && d!==q.d) return null;
      const from=cells[q.p], at=cells[from.next[d]];
      if(!at || !visible(at,q) || at.y>from.y+1 || at.t==='danger') return null;
      const to=at.to<0?at:cells[at.to];
      const n={p:to.i,g:q.g|at.gem|to.gem,s:q.s^at.sw,b:q.b|from.floor,d:-1};
      if(to.t==='ice' && !won(n)){
        const ahead=cells[to.next[d]];
        // An actual wall stops a slide. A missing tile leads into the void.
        if(!ahead || !visible(ahead,n) || ahead.y<=to.y+1) n.d=d;
      }
      return n;
    }
    return {cells,ids,initial,exit,won,visible,step,issues,all};
  }

  // BFS counts *rolls*, including forced ice steps, like GOOSE's move counter.
  // After a collapse, prune branches that maroon a prism. The fill is an
  // over-approximation: all gates open, portals traversable in both directions.
  function solve(game, origin=game.initial, limit=95000) {
    const {cells,step,won,issues,exit,all}=game;
    if(issues.length) return {status:'invalid',...issues[0],visited:0};
    const fills=new Map(), reached=new Uint8Array(cells.length);
    function component(q){
      if(fills.size>1000) fills.clear();
      let f=fills.get(q.b);
      if(!f){
        const queue=[exit], seen=new Uint8Array(cells.length);
        seen[exit]=1;
        let gems=0, gates=0, boundary=0;
        for(let i=0;i<queue.length;i++){
          const c=cells[queue[i]];
          gems|=c.gem;
          gates|=c.gate;
          for(const j of c.to<0?c.next:[...c.next,c.to]){
            if(j<0 || seen[j] || cells[j].t==='danger') continue;
            if(cells[j].floor&q.b){ boundary|=cells[j].floor; continue; }
            seen[j]=1; queue.push(j);
          }
        }
        f={seen,gems,gates,boundary}; fills.set(q.b,f);
      }
      return f;
    }
    // Two histories are equivalent if they only differ behind a permanent
    // cut. Keep full states for replay, but omit those bits from the BFS key.
    function hash(q){
      if(!q.b) return [q.p,q.g,q.s,0,q.d].join('/');
      const f=component(q);
      if(!f.seen[q.p] || (f.gems|q.g)!==all) return null;
      return [q.p,q.g,q.s&f.gates,f.boundary,q.d].join('/');
    }
    const states=[origin],prev=[-1],moves=[-1],seen=new Set([hash(origin)]);
    let cut=0;
    for(let i=0;i<states.length;i++){
      const q=states[i]; reached[q.p]=1;
      if(won(q)){
        const path=[],steps=[];
        for(let j=i;j>=0;j=prev[j]){
          path.push(states[j]);
          if(j) steps.push(moves[j]);
        }
        path.reverse(); steps.reverse();
        return {status:'solved',path,steps,visited:i+1,cut};
      }
      for(let d=0;d<4;d++){
        const n=step(q,d);
        if(!n) continue;
        const id=hash(n);
        if(seen.has(id)) continue;
        if(id===null){ cut++; continue; }
        if(states.length>=limit) return {status:'limit',visited:i+1,text:'Suchlimit erreicht. Weniger unabhängige Schalter oder Bruchfelder versuchen.'};
        states.push(n); prev.push(i); moves.push(d); seen.add(id);
      }
    }
    const missed=cells.find(c=>c.gem && !(origin.g&c.gem) && !reached[c.i]);
    const i=missed?.i ?? (!reached[exit]?exit:undefined);
    let text=missed?'Prisma nicht erreichbar. Höhe, Eis oder Verbindung prüfen.':
      !reached[exit]?'Kein Weg zum Ziel mit allen Prismen. Übergänge prüfen.':
      'Keine gemeinsame Route. Rückwege und Reihenfolge der Schalter prüfen.';
    return {status:'unsolved',text,i,visited:states.length};
  }

  function metrics(game,result) {
    const {path,steps}=result;
    const used=new Set(),places=new Set(),special=new Set();
    let turns=0,revisits=0,gems=0,climbs=0,forced=0,decisions=0;
    for(let i=0;i<path.length;i++){
      const q=path[i],c=game.cells[q.p];
      if(i && path[i-1].g!==q.g) gems++;
      if(i && game.cells[path[i-1].p].y!==c.y && c.to<0) climbs++;
      if(i>0 && i<steps.length && steps[i]!==steps[i-1]) turns++;
      if(q.d!==-1) forced++;
      if(places.has(c.i)) revisits++;
      if(c.t!=='normal'){ used.add(c.t); special.add(c.i); }
      places.add(c.i);
      if(q.d<0 && !game.won(q) && dirs.filter((_,d)=>game.step(q,d)).length>=3) decisions++;
    }
    return {used:[...used],special:special.size,steps:steps.length,turns,revisits,gems,climbs,forced,decisions};
  }
  return {key,pos,clamp,types,dirs,validate,compile,solve,metrics};
})();
