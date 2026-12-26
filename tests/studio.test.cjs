// node --test tests/studio.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../studio/engine.js');
require('../studio/generator.js');
const {compile,solve,key,dirs,validate}=GoosePuzzle;
const {blank,generate,refine,styles}=GooseComposer;
function board(rows){
  const level=blank();
  const names={s:'switch',b:'bridge',p:'teleporter',i:'ice',f:'fragile','!':'danger'};
  rows.forEach((row,z)=>[...row].forEach((t,x)=>{
    if(t===' ')return;
    const c=[x,parseInt(t)||0,z];
    level.blocks.push([...c,names[t]||'normal',{}]);
    if(t==='S')level.start=c;
    if(t==='E')level.exit=c;
    if(t==='*')level.prisms.push([...c,'prism']);
  }));
  return level;
}
test('A reachable exit and individually reachable prisms do not suffice',()=>{
  const level=board(['S.f*','E   ']);
  assert.equal(solve(compile(level)).status,'unsolved');
  level.blocks[2][3]='normal';
  assert.equal(solve(compile(level)).steps.length,7);
});
test('GOOSE climbs one step, survives a deep drop, and slides across junctions',()=>{
  const l=board(['S123.E']);
  assert.equal(solve(compile(l)).steps.length,5);
  [l.start,l.exit]=[l.exit,l.start];
  assert.equal(solve(compile(l)).status,'unsolved');
  assert.equal(solve(compile(board(['Si.',' E ']))).status,'unsolved');
  assert.equal(solve(compile(board(['Si2',' E ']))).steps.length,2);
  assert.equal(solve(compile(board(['Si!E']))).status,'unsolved');
});
test('Wired bridges toggle both ways. Dangling and conflicting links are rejected',()=>{
  const l=board(['Ss.bE']);
  assert.equal(solve(compile(l)).status,'invalid');
  l.links=[{type:'switch-trigger',from:'1,0,0',to:'3,0,0'}];
  const g=compile(l);
  assert.equal(solve(g).steps.length,4);
  const a=g.step(g.initial,0),b=g.step(g.step(a,2),0);
  assert.equal(g.visible(g.cells[3],g.initial),false);
  assert.equal(g.visible(g.cells[3],a),true);
  assert.equal(g.visible(g.cells[3],b),false);
  l.links.push(l.links[0]);
  assert.equal(solve(compile(l)).status,'invalid');
});
test('Portals collect at both ends, with no automatic return',()=>{
  const l=board(['Sp pE']);
  l.links=[{type:'teleporter-link',k1:'1,0,0',k2:'3,0,0'}];
  l.prisms=[[1,0,0,'prism'],[3,0,0,'prism']];
  const r=solve(compile(l));
  assert.deepEqual(r.steps,[0,0]);assert.equal(r.path[1].g,3);
  assert.equal(solve(compile(l),undefined,1).status,'limit');
});
test('Unsupported levels cannot silently lose objects or a second floor',()=>{
  const l=board(['S.E']);
  l.blocks.push([0,2,0,'normal',{}]);
  assert.throws(()=>validate(l));
  l.blocks.pop();l.enemies=[[1,0,0]];assert.throws(()=>validate(l));
  l.enemies=[];l.blocks[1][3]='moving';assert.throws(()=>validate(l));
});

// Replay exported data independently using coordinate maps rather than the
// solver's indexed graph, state compression or movement function.
function replay(l,r){
  const map=new Map(l.blocks.map(c=>[c[0]+','+c[2],c]));
  const gates=new Set(),portals=new Map(),sw=new Map();
  for(const e of l.links){
    if(e.from){
      gates.add(e.to);
      sw.set(e.from,[...(sw.get(e.from)||[]),e.to]);
    }else{
      portals.set(e.k1,e.k2);portals.set(e.k2,e.k1);
    }
  }
  const gems=new Set(l.prisms.map(key));
  let p=l.start,slip=-1;
  for(const [i,d] of r.steps.entries()){
    if(slip>=0) assert.equal(d,slip);
    const [u,v]=dirs[d], [x,y,z]=p;
    const next=map.get((x+u)+','+(z+v));
    assert(next && next[1]<=y+1 && next[3]!=='danger' && !gates.has(key(next)));
    if(map.get(x+','+z)[3]==='fragile') map.delete(x+','+z);
    p=next;gems.delete(key(p));
    if(p[3]==='switch'){
      for(const t of sw.get(key(p))) if(gates.has(t)) gates.delete(t);else gates.add(t);
    }
    if(p[3]==='teleporter'){
      const [a,,b]=portals.get(key(p)).split(',').map(Number);
      p=map.get(a+','+b);gems.delete(key(p));
    }
    assert.equal(key(p),key(l.blocks[r.path[i+1].p]));
    const ahead=map.get((p[0]+u)+','+(p[2]+v));
    slip=p[3]==='ice' && (!ahead || ahead[1]<=p[1]+1)?d:-1;
  }
  assert.equal(key(p),key(l.exit));assert.equal(gems.size,0);
  assert.equal(l.par,r.steps.length);assert.equal(l.buildBlocksLimit,0);
}
test('Same inputs reproduce identical maps. Refinement preserves terrain and requires more rolls',async()=>{
  const options={seed:'104',difficulty:6,style:'mix'};
  const a=generate(options),b=generate(options);
  assert.deepEqual(a,b);
  const c=await refine(a.level,a.result);
  assert(c && c.level.par>a.level.par);
  for(const attr of ['start','exit','links']) assert.deepEqual(c.level[attr],a.level[attr]);
  assert.deepEqual(c.level.blocks.map(key),a.level.blocks.map(key));
  replay(c.level,c.result);
});
test('All styles and difficulties pass an independent simulated playthrough',()=>{
  const count=Number(process.env.GOOSE_SAMPLES||3);
  let total=0;
  for(let d=1;d<=10;d++){
    const pars=[];
    for(const style of styles) for(let i=0;i<count;i++){
      const options={style,difficulty:d,seed:String(i)};
      try {
        const {level,result}=generate(options);
        replay(JSON.parse(JSON.stringify(level)),result);
        pars.push(level.par);total++;
      }catch(e){throw Error(JSON.stringify(options),{cause:e});}
    }
    console.log('Difficulty',d,'mean par',Math.round(pars.reduce((a,b)=>a+b)/pars.length),'min',Math.min(...pars),'max',Math.max(...pars));
  }
  console.log(total,'verified levels');
});
