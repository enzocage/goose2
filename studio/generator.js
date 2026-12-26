/* Seeded island composer. Construct many small puzzles, solve the candidates,
   then verify the assembled course from scratch before offering it to the player. */
'use strict';
globalThis.GooseComposer = (() => {
  const {key,pos,clamp,compile,solve,metrics}=GoosePuzzle;
  const styles=['mix','switch','ice','fragile','teleporter'];
  const names={
    mix:['Lichtbruch','Schwebegärten','Sternensteg','Polarnacht','Kaskaden','Sonnenwende'],
    switch:['Relais','Schaltkreis','Hochspannung','Weichenwerk','Impuls'],
    ice:['Gletscher','Polardrift','Eiswind','Permafrost','Frostlinie'],
    fragile:['Nachbeben','Sollbruch','Einbahnstraße','Gratwanderung','Splitter'],
    teleporter:['Wurmloch','Doppelstern','Raumfalte','Zeitsprung','Spiegelwelt']
  };
  function random(seed){
    let h=1779033703;
    for(const c of seed) h=Math.imul(h^c.charCodeAt(0),3432918353);
    return ()=>{
      h=(h+0x6d2b79f5)|0;
      let t=Math.imul(h^(h>>>15),1|h);
      t^=t+Math.imul(t^(t>>>7),61|t);
      return ((t^(t>>>14))>>>0)/4294967296;
    };
  }
  function blank(name='Neuer Entwurf'){
    return {name,world:2,par:0,start:[0,0,0],exit:[2,0,0],blocks:[],links:[],prisms:[],enemies:[],buildBlocksLimit:0};
  }

  // Counterfactual test: can the player finish without ever using this mechanic?
  // A cosmetic shortcut gets less weight than a detour or an unavoidable gate.
  function bypass(game,type,limit){
    return solve({...game,step(q,d){
      const n=game.step(q,d);
      return n && game.cells[n.p].t!==type?n:null;
    }},game.initial,limit);
  }

  function generate({seed='101',difficulty=6,style='mix'}={}){
    const d=clamp(Math.round(Number(difficulty)||1),1,10);
    if(!styles.includes(style)) style='mix';
    const rnd=random(String(seed)+'|'+style+'|'+d);
    const pick=a=>a[Math.floor(rnd()*a.length)];
    function shuffle(a){
      for(let i=a.length-1;i>0;i--){
        const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]];
      }
      return a;
    }
    const count=d<4?1:d<8?2:d<10?3:4;
    const themes=shuffle(styles.slice(1));
    if(style==='mix' && d<3) themes.unshift(d===1?'normal':'switch');
    if(style==='mix' && d>=4 && !themes.slice(0,count).includes('switch')) themes.unshift('switch');
    const chosen=Array.from({length:count},(_,i)=>style==='mix'?themes[i]:style);
    const name=pick(names[style])+' · '+String(seed).slice(0,20);
    const level=blank(name);
    level.world=styles.indexOf(style);
    const centers=[[0,0],[8,0],[8,-8],[0,-8]];
    const origins=[[-1,0],[-1,0],[0,1],[1,0]];
    const ends=[[1,0],count===2?[1,0]:[0,-1],[-1,0],[-1,0]];
    const reported=[];
    let tried=0;
    function candidate(index,theme,relax){
      const lvl=blank(),map=new Map(),edges=[],nodes=[];
      const [cx,cz]=centers[index];
      const wide=()=>d<=2?2:pick([2,2,3]);
      const X=[-wide(),0,wide()],Z=[-wide(),0,wide()];
      const base=[0,1,2,1][index], highX=pick([-1,1]),highZ=pick([-1,1]);
      const slope=pick([0,1,2,3]);
      const elevation=(x,z)=>base+(d<2?0:
        Number(x*highX>=2 && slope!==1) + Number(z*highZ>=2 && slope!==0));
      function block(x,z,t='normal'){
        const b=[cx+x,elevation(x,z),cz+z,t,{}];
        if(!map.has(pos(b))) map.set(pos(b),b);
        return map.get(pos(b));
      }
      for(const x of X) for(const z of Z) nodes.push(block(x,z));
      // Variable spans and negative space give each island its own silhouette.
      const spans=[];
      for(let i=0;i<3;i++) for(let j=0;j<3;j++){
        if(i<2) spans.push([X[i],Z[j],1,0,X[i+1]-X[i]]);
        if(j<2) spans.push([X[i],Z[j],0,1,Z[j+1]-Z[j]]);
      }
      const remove=d<3?2:pick([0,1,1,2]);
      for(const [x,z,dx,dz,n] of shuffle(spans).slice(remove)){
        const line=[];
        for(let i=1;i<n;i++) line.push(block(x+dx*i,z+dz*i));
        edges.push(line);
      }
      for(const x of [-1,1]) for(const z of [-1,1]){
        if(rnd()<0.45) block(x,z,rnd()<0.32 && d>=3?'danger':'normal');
      }
      const at=([u,v])=>block(X[u+1],Z[v+1]);
      const a=at(origins[index]), b=at(ends[index]);
      lvl.start=a.slice(0,3); lvl.exit=b.slice(0,3);
      const free=()=>nodes.filter(n=>n!==a && n!==b && n[3]==='normal');
      const available=()=>edges.filter(row=>row.every(c=>c[3]==='normal'));
      function paint(t){
        const line=pick(available());
        if(line) line.forEach(c=>c[3]=t);
      }
      function switches(){
        const s=pick(free());
        if(!s) return;
        s[3]='switch';
        // At higher tiers a single switch can open a whole pair of corridors.
        for(const row of shuffle(available()).slice(0,d>=5 && rnd()<0.65?2:1)){
          for(const cell of row){
            cell[3]='bridge';
            lvl.links.push({type:'switch-trigger',from:key(s),to:key(cell)});
          }
        }
      }
      function portals(){
        const pair=shuffle(free()).slice(0,2);
        if(pair.length!==2) return;
        pair.forEach(c=>c[3]='teleporter');
        lvl.links.push({type:'teleporter-link',k1:key(pair[0]),k2:key(pair[1])});
      }
      function ice(){
        // Freeze intersections as well as straight segments. The direction of
        // approach now decides which side of a junction the cube can reach.
        const junctions=free().filter(c=>c[0]===cx||c[2]===cz);
        if(junctions.length) pick(junctions)[3]='ice';
        paint('ice');
      }
      if(theme==='switch') switches();
      if(theme==='teleporter') portals();
      if(theme==='ice') ice();
      if(theme==='fragile') { paint('fragile'); paint('fragile'); }
      if(d>=3 && !relax){
        if(theme!=='fragile') paint('fragile');
        if(d>=5 && theme!=='ice' && rnd()<0.65) ice();
        if(d>=6 && theme!=='switch' && rnd()<0.72) switches();
        if(d>=7 && theme==='switch') switches();
        if(d>=8) {paint('fragile'); if(theme!=='teleporter' && rnd()<0.45) portals();}
      }
      const gems=d<2?1:d<=4?2:d<=7?pick([2,3]):3;
      const candidates=shuffle(free().concat(available().map(row=>pick(row))));
      if(candidates.length<gems) return null;
      for(const c of candidates.slice(0,gems)) lvl.prisms.push([...c.slice(0,3),'prism']);
      lvl.blocks=[...map.values()];
      const game=compile(lvl), route=solve(game,game.initial,3800);
      if(route.status!=='solved') return null;
      const m=metrics(game,route);
      const used=m.used.includes(theme==='switch'?'bridge':theme);
      if(theme!=='normal' && !used) return null;
      if(theme==='ice' && m.forced===0) return null;
      const detour=m.steps-(Math.abs(a[0]-b[0])+Math.abs(a[2]-b[2]));
      const alt=theme==='normal'?route:bypass(game,theme==='switch'?'bridge':theme,3800);
      const impact=alt.status==='unsolved'?14:alt.status==='solved'?Math.min(9,alt.steps.length-m.steps):0;
      const target=5+[0,2,6,11,8,11,15,19,15,21,20][d];
      const score= impact - Math.abs(target-m.steps)*1.5 + m.special*1.7 + m.used.length*2 +
        Math.min(m.decisions,6) + Math.min(m.turns,10)*0.45 + Math.min(detour,10)*0.3 +
        Math.min(route.cut,4)*0.5 - Math.max(0,m.revisits-6)*0.7 - route.visited/450;
      return {lvl,score,m};
    }
    for(let i=0;i<count;i++){
      let best=null;
      for(let j=0;j<120;j++){
        tried++;
        const option=candidate(i,chosen[i],j>=65);
        if(option && (!best || option.score>best.score)) best=option;
        if(best && j>=12+d*2) break;
      }
      if(!best) throw Error('Kein passender Inselentwurf. Bitte eine andere Startnummer wählen.');
      const {lvl}=best;
      if(i===0) level.start=lvl.start;
      else {
        const [x,y,z]=level.exit,[u,v,w]=lvl.start;
        const length=Math.abs(x-u)+Math.abs(z-w);
        // Keep a single-cell neck. Later stages are deliberately irreversible.
        for(let k=1;k<length;k++){
          const h=Math.round(y+(v-y)*k/length);
          level.blocks.push([x+k*Math.sign(u-x),h,z+k*Math.sign(w-z),
            k===Math.floor(length/2) && d>=5?'fragile':'normal',{}]);
        }
      }
      level.exit=lvl.exit;
      level.blocks.push(...lvl.blocks); level.prisms.push(...lvl.prisms); level.links.push(...lvl.links);
      reported.push(best.m);
    }
    const result=solve(compile(level));
    if(result.status!=='solved') throw Error('Kombination nicht bestätigt. Bitte eine andere Startnummer wählen.');
    level.par=result.steps.length;
    return {level,result,tried,rooms:reported};
  }
  // Improve a handmade puzzle while preserving its silhouette, elevation,
  // endpoints and wires. Only offer a change with a verified longer optimum.
  async function refine(original,solution,progress=()=>true){
    const rng=random(JSON.stringify(original.blocks)+JSON.stringify(original.prisms));
    const pick=a=>a[Math.floor(rng()*a.length)];
    const base=metrics(compile(original),solution);
    let best=null,score=0;
    const tries=clamp(Math.floor(145000/solution.visited),12,48);
    for(let i=0;i<tries;i++){
      if(i%3===0){
        if(!progress(i,tries)) return null;
        await new Promise(resolve=>setTimeout(resolve,0));
      }
      const parent=best && i%3!==0?best:{level:original,result:solution};
      const l=structuredClone(parent.level), g=compile(l);
      const path=parent.result.path;
      const candidates=g.cells.filter(c=>c.i!==g.exit && c.i!==g.initial.p && c.t==='normal');
      if(!candidates.length) break;
      const used=new Set(path.map(q=>q.p));
      const off=candidates.filter(c=>!c.gem && !used.has(c.i));
      const on=candidates.filter(c=>used.has(c.i));
      if(i%3!==2 && off.length){
        const c=pick(off), p=[c.x,c.y,c.z,'prism'];
        if(l.prisms.length && i%6!==0) l.prisms[Math.floor(rng()*l.prisms.length)]=p;
        else if(l.prisms.length<original.prisms.length+1) l.prisms.push(p);
      }
      if(i%3!==0 && on.length) l.blocks[pick(on).i][3]=pick(['ice','fragile']);
      const game=compile(l), r=solve(game,game.initial,Math.min(95000,Math.max(3000,solution.visited*3)));
      if(r.status!=='solved' || r.steps.length<=base.steps) continue;
      const m=metrics(game,r);
      if(m.turns<base.turns || m.used.length<base.used.length) continue;
      const gain=m.steps-base.steps+(m.turns-base.turns)*2+(m.used.length-base.used.length)*3;
      if(gain>score){
        l.par=m.steps;
        best={level:l,result:r,before:base,after:m};score=gain;
      }
    }
    return best;
  }
  return {generate,blank,styles,refine,bypass};
})();
