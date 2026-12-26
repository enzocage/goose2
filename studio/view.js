/* Orthographic tile painter. All picking and previews use the same transform. */
'use strict';
globalThis.GooseView=(()=>{
  const {key,dirs,clamp}=GoosePuzzle;
  const palettes={
    normal:['#a4b2da','#697da6','#48577e','#303957','#c0cef1'],
    fragile:['#ff998c','#d74455','#9b354b','#64243f','#ffc0a5'],
    ice:['#c2ffff','#35b6f3','#258bc8','#1a5289','#ecffff'],
    bridge:['#87adff','#4770d3','#3d62ba','#293c92','#bfd6ff'],
    switch:['#809aff','#485bdd','#3848a0','#273680','#a9ceff'],
    teleporter:['#cd9aff','#8742ce','#682fae','#432079','#f7beff'],
    danger:['#913a55','#501c3a','#421c30','#321328','#fc516c'],
    booster:['#ffcf6d','#f18241','#af582d','#7a3a29','#ffe7aa'],
    goal:['#80fddc','#1caf91','#19847e','#0f505a','#a7ffec'],
    player:['#ffd678','#ff8734','#ff7620','#ed490f','#fff4ba']
  };
  const top=(c,x=0,z=0)=>[c.x+x,c.y,c.z+z];
  function view(canvas){
    const g=canvas.getContext('2d');
    let w=0,h=0,ratio=1,s=50,ox=0,oy=0,cos,sin,depth,rise;
    let faces=[];
    const camera={zoom:1,angle:0,flat:false,dx:0,dy:0,grid:true,wires:false};
    const transform=(x,y,z)=>[(x*cos-z*sin),(x*sin+z*cos)*depth-y*rise];
    function point(x,y,z){const [u,v]=transform(x,y,z); return [ox+u*s,oy+v*s];}
    function invert(px,py,y){
      const u=(px-ox)/s, v=((py-oy)/s+y*rise)/depth;
      return [Math.round(u*cos+v*sin),y,Math.round(v*cos-u*sin)];
    }
    function hit(x,y,layer){
      for(let i=faces.length-1;i>=0;i--){
        const [p,c]=faces[i];
        if(g.isPointInPath(p,x*ratio,y*ratio)) return [c.x,c.y,c.z];
      }
      return invert(x,y,layer);
    }
    function resize(){
      w=canvas.clientWidth;h=canvas.clientHeight;
      ratio=Math.min(2,window.devicePixelRatio||1);
      const W=Math.round(w*ratio),H=Math.round(h*ratio);
      if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
      g.setTransform(ratio,0,0,ratio,0,0);
      g.clearRect(0,0,w,h);
      g.lineJoin='round';g.lineCap='round';
    }
    function basis(){
      const a=camera.angle*Math.PI/2+(camera.flat?0:0.64);
      cos=Math.cos(a);sin=Math.sin(a);
      depth=camera.flat?1:0.625;rise=camera.flat?0:0.72;
    }
    function fit(cells,thumb){
      basis();
      let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
      for(const c of cells.length?cells:[{x:0,y:0,z:0}]){
        const [x,y]=transform(c.x,c.y,c.z);
        x0=Math.min(x0,x-.78);x1=Math.max(x1,x+.78);
        y0=Math.min(y0,y-1.28);y1=Math.max(y1,y+1.14);
      }
      const pad=thumb?4:Math.min(44,0.045*w);
      s=Math.max(.15,Math.min(thumb?28:108,(w-2*pad)/(x1-x0),(h-(thumb?4:116))/(y1-y0)))*camera.zoom;
      ox=w/2-(x0+x1)*s/2+camera.dx;oy=h/2-(y0+y1)*s/2+camera.dy;
    }
    function line(pts,stroke,width=1,fill=null,close=false){
      const p=new Path2D();
      pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));
      if(close) p.closePath();
      if(fill){g.fillStyle=fill;g.fill(p);}
      if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p);}
      return p;
    }
    function gradient(x,y,b,t,len){
      const m=g.createLinearGradient(x,y-len,x,y+len);
      m.addColorStop(0,b);m.addColorStop(1,t);return m;
    }
    function oval(x,y,r,dy,fill,stroke,width=1){
      g.beginPath();g.ellipse(x,y,r,r*dy,0,0,Math.PI*2);
      if(fill){g.fillStyle=fill;g.fill();}
      if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke();}
    }
    function shine(x,y,r,color){
      const l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,color);l.addColorStop(1,color.slice(0,7)+'00');
      g.fillStyle=l;g.fillRect(x-r,y-r,2*r,2*r);
    }
    function grid(layer){
      const corners=[[0,0],[w,0],[0,h],[w,h]].map(([x,y])=>invert(x,y,layer));
      const [xs,zs]=[0,2].map(n=>corners.map(a=>a[n]));
      const x0=Math.min(...xs)-2,z0=Math.min(...zs)-2,x1=Math.max(...xs)+2,z1=Math.max(...zs)+2;
      const step=Math.max(1,Math.ceil(15/s));
      for(let x=Math.floor(x0/step)*step;x<=x1;x+=step)
        line([point(x-.5,layer,z0-.5),point(x-.5,layer,z1-.5)],x%5?'#9abaff12':'#94adff22',.85);
      for(let z=Math.floor(z0/step)*step;z<=z1;z+=step)
        line([point(x0-.5,layer,z-.5),point(x1-.5,layer,z-.5)],z%5?'#9abaff12':'#94adff22',.85);
      for(let x=Math.floor(x0/step)*step;x<=x1;x+=step*2)
        for(let z=Math.floor(z0/step)*step;z<=z1;z+=step*2){
          const [u,v]=point(x-.5,layer,z-.5);
          g.fillStyle='#849acc52';g.fillRect(u-1,v-1,2,2);
        }
    }
    function corners(x,y,r){
      return [[-r,-r],[r,-r],[r,r],[-r,r]].map(([u,v])=>[x+(u*cos-v*sin)*s,y+(u*sin+v*cos)*depth*s]);
    }
    function tile(c,x,y,kind,sz,thickness,select=true,lit=false){
      const [a,b,l,r,edge]=palettes[kind]||palettes.normal;
      const half=sz*.48,H=camera.flat?0:thickness*s;
      const cornersTop=corners(x,y,half);
      const stroke=clamp(s*.017,.55,1.8);
      for(let i=0;i<4 && H>0;i++){
        const [u,v]=cornersTop[i], [j,k]=cornersTop[(i+1)%4];
        if(j>=u) continue;
        const bright=v>k;
        const color=bright?l:r;
        const p=line([[u,v],[j,k],[j,k+H*.94],[j+(u-j)*.05,k+H],[u+(j-u)*.05,v+H],[u,v+H*.94]],
          kind==='player'?edge:'#141b30',stroke,gradient(x,(v+k+H)/2,color,kind==='player'?(bright?'#f5540d':'#cc3106'):'#161e37',H*.9),true);
        if(select) faces.push([p,c]);
        if(s>=24 && kind!=='player'){
          line([[u,v+H*.12],[j,k+H*.12]],edge+'70',stroke*.78);
          line([[u,v+H*.79],[j,k+H*.79]],'#0b102970',stroke);
          if(kind==='ice'||kind==='bridge'||kind==='teleporter'||lit)
            line([[u,v+H*.84],[j,k+H*.84]],lit?'#64ffd2':edge,stroke);
        }
      }
      const plane=line(cornersTop,edge,stroke,gradient(x,y,a,b,s*sz*.42),true);
      if(select) faces.push([plane,c]);
      if(s>25 && kind!=='player'){
        line(corners(x,y,half*.89),'#ffffff32',stroke*.76,null,true);
        if(kind==='normal' && s>38){
          for(const [u,v] of corners(x,y,half*.73)) oval(u,v,s*.014,depth,'#22325368');
        }
      }
    }
    function diamond(x,y,col='#ffca41'){
      const d=s*.205,t=s*.345;
      oval(x,y+s*.355,d*.8,depth,'#2f1e4b66');
      shine(x,y,d*2.7,col+'88');
      const A=[x,y-t],B=[x+d,y],C=[x,y+t*.89],D=[x-d,y],E=[x-d*.16,y+t*.14];
      line([A,B,E],null,0,col,true);line([A,D,E],null,0,'#fff6b8',true);
      line([D,C,E],null,0,'#ffb20e',true);line([B,E,C],null,0,'#fc7a11',true);
      line([A,B,C,D],'#ffffbf',Math.max(.7,s*.019),null,true);
      line([A,E,C],'#ffffdd',Math.max(.6,s*.015));
      shine(x-d*.48,y-t*.51,d*.78,'#ffffeec9');
    }
    function special(c,x,y,time,active){
      const u=(a,b)=>[x+(a*cos-b*sin)*s,y+(a*sin+b*cos)*depth*s];
      const lw=Math.max(1,s*.039);
      switch(c.t){
        case 'ice':
          for(const k of [-.24,0,.24]) line([u(k-.1,-.28),u(k+.1,.28)],'#e4ffffda',lw);
          break;
        case 'fragile':
          line([u(-.33,-.46),u(-.01,-.14),u(-.21,.04),u(.12,.22),u(.26,.46)],'#661b34',lw*1.35);
          line([u(-.08,.12),u(.22,-.12),u(.45,-.08)],'#ffe1ca',lw*.87);
          break;
        case 'bridge':
          for(let k=-.32;k<.36;k+=.16) line([u(-.42,k),u(.42,k)],'#253f9c',lw*1.55);
          line([u(-.34,-.42),u(-.34,.42)],'#9bffff',lw);
          line([u(.34,-.42),u(.34,.42)],'#9bffff',lw);break;
        case 'teleporter':
          shine(x,y,s*.7,'#ad66ffbd');
          oval(x,y,s*.37,depth,'#511595','#dbc1ff',lw*1.18);
          oval(x,y,s*.26,depth,'#250449','#cd6bff',lw);
          for(let k=0;k<3;k++){
            const phase=(time/2000+k/3)%1;
            oval(x,y-s*.48*phase,s*(.29-.14*phase),depth,null,'rgba(253,197,255,'+(1-phase)+')',lw*.7);
          }break;
        case 'switch': {
          const color=active?'#51ffb6':'#bdefff';
          oval(x,y,s*.32,depth,'#223685',color,lw);
          oval(x,y-s*.074,s*.21,depth,active?'#35edd3':'#4496ff','#ebffff',lw);
          shine(x,y-s*.11,s*.38,color+'85');break;
        }
        case 'danger':
          for(let k=-1;k<=1;k++){
            const X=x+s*k*.2,Y=y+s*Math.abs(k)*.08;
            line([[X-s*.105,Y+s*.1],[X,Y-s*.30],[X+s*.105,Y+s*.1]],'#ff7891',lw*.67,'#f62353',true);
          }break;
        case 'booster':
          for(const k of [-.13,.14]) line([u(k-.1,-.22),u(k+.1,0),u(k-.1,.22)],'#fff3bc',lw*1.45);break;
      }
    }
    function goal(x,y,time){
      const r=s*.38;
      const glow=g.createLinearGradient(x,y,x,y-s*1.32);
      glow.addColorStop(0,'#32ffd46b');glow.addColorStop(1,'#52ffce00');
      g.fillStyle=glow;g.fillRect(x-r,y-s*1.32,2*r,s*1.32);
      shine(x,y,s*.92,'#17f6b57a');
      oval(x,y,r,depth,'#176667','#abffe4',s*.06);
      oval(x,y,r*.63,depth,'#163846','#33ffba',s*.038);
      for(let k=0;k<7;k++){
        const v=(time/1900+k/7)%1;
        g.fillStyle='#cffff0';g.fillRect(x+r*.86*Math.cos(k*11),y-v*s*1.15,s*.036,s*.05);
      }
    }
    function player(x,y,hop=0){
      const base=y-(camera.flat?0:s*.55)-s*hop;
      oval(x,y,s*.46,depth,'#271b398c');
      shine(x,base+s*.2,s*.97,'#ff762baa');
      tile(null,x,base,'player',.81,.55,false);
      line(corners(x,base,.31),'#fff7b679',s*.023,null,true);
    }
    function link(A,B,color,bezier=true){
      const [x,y]=point(A.x,A.y,A.z),[u,v]=point(B.x,B.y,B.z);
      g.beginPath();g.moveTo(x,y);
      if(bezier){
        const bow=Math.min(s*2.2,Math.hypot(u-x,v-y)*.4);
        g.quadraticCurveTo((x+u)/2,(y+v)/2-bow,u,v);
      } else g.lineTo(u,v);
      g.strokeStyle='#09152d9c';g.lineWidth=4.5;g.stroke();
      g.lineWidth=2;g.strokeStyle=color;g.stroke();
      for(const [a,b] of [[x,y],[u,v]]) oval(a,b,3,1,color,'#161b29',1);
    }
    function label(x,y,str,color){
      g.font='bold 10px "Segoe UI",sans-serif';
      const a=g.measureText(str).width/2+7;
      g.beginPath();g.roundRect(x-a,y-9,a*2,18,4);
      g.fillStyle='#0a1125eb';g.fill();g.strokeStyle=color;g.lineWidth=1;g.stroke();
      g.fillStyle=color;g.textAlign='center';g.fillText(str,x,y+3.5);
    }
    function draw(model){
      const {game,level,q,hover,layer=0,mode='edit',time=0,thumb=false,source,problem,route,anim,selection}=model;
      const cells=game.cells;
      resize();fit(model.frameCells||cells,thumb);faces=[];
      if(camera.grid && !thumb) grid(layer);
      const editing=mode==='edit';
      const show=c=>editing || game.visible(c,q);
      const sorted=cells.filter(show).sort((a,b)=>(a.x-b.x)*sin+(a.z-b.z)*cos+(a.y-b.y)*.20);
      for(const c of sorted){
        const [x,y]=point(...top(c));
        if(x< -s || x>w+s || y< -s || y>h+s) continue;
        oval(x,y+s*.59,s*.73,depth,'#04082055');
      }
      for(const c of sorted){
        const [x,y]=point(...top(c));
        if(x< -s || x>w+s || y< -s || y>h+2*s) continue;
        const exit=c.i===game.exit;
        const live=!!(q.s&c.sw);
        tile(c,x,y,exit?'goal':c.t,1,c.t==='bridge'?.19:.51,true,live);
        special(c,x,y,time,live);
        if(exit) goal(x,y,time);
        if(c.gem && !(q.g&c.gem)) diamond(x,y-s*(camera.flat?.1:.46+.042*Math.sin(time/460+c.i)));
        if(c.i===q.p && !anim) player(x,y);
        if(camera.flat && !thumb && editing && s>=30){
          g.font='bold '+clamp(s*.22,9,13)+'px monospace';g.textAlign='left';g.fillStyle='#091932';
          g.fillText(c.y,x-s*.39,y+s*.35);
        }
      }
      if(thumb) return;
      if(editing){
        for(const e of level.links){
          const a=e.from||e.k1,b=e.to||e.k2;
          const A=cells[game.ids.get(a)],B=cells[game.ids.get(b)];
          if(A&&B && (camera.wires||[a,b].includes(source)|| (hover && [a,b].includes(key(hover))))){
            g.setLineDash([6,4]); link(A,B,e.from?'#a7f5ff':'#f6b4ff');g.setLineDash([]);
          }
        }
        if(hover){
          const [x,y]=point(...hover);
          line(corners(x,y,.49),'#ffffff',2,'#ffeaca43',true);
        }
        if(selection) for(const c of selection){
          const [x,y]=point(...c);line(corners(x,y,.46),'#ffb990',1.25,'#fe8c4c58',true);
        }
        for(const [k,col] of [[source,'#b3fbff'],[problem,'#ff5577']]){
          const c=cells[game.ids.get(k)];
          if(c){ const [x,y]=point(...top(c));line(corners(x,y,.52),col,3,null,true); }
        }
        for(const [c,text,color] of [[cells[game.initial.p],'START','#ffad75'],[cells[game.exit],'ZIEL','#6ffdd3']]){
          if(c && s>=22){
            const [x,y]=point(...top(c));label(x,y-(camera.flat?.54:1.04)*s-7,text,color);
          }
        }
      }
      if(route){
        for(let i=1;i<route.length;i++){
          const a=cells[route[i-1].p],b=cells[route[i].p];
          const portal=b.to>=0;
          if(portal) g.setLineDash([4,5]);
          link(a,b,portal?'#ebbbff':'#fff3ae',portal);g.setLineDash([]);
        }
      }
      if(anim) {
        const [u,v]=point(...top(cells[anim.a])),[x,y]=point(...top(cells[anim.b]));
        const p=anim.t;
        if(cells[anim.b].to>=0){
          g.globalAlpha=Math.abs(2*p-1);
          player(p>.5?x:u,p>.5?y:v);
          g.globalAlpha=1;
        }else player(u+(x-u)*p,v+(y-v)*p,.17*Math.sin(p*Math.PI));
      }else if(!editing && cells[q.p]) player(...point(...top(cells[q.p])));
    }
    function icon(t){
      resize();basis();
      const x=w/2,y=h*.4;s=Math.min(w,h)*.69;
      if(t==='prism'){s*=1.53;diamond(x,h/2);return;}
      if(t==='start'){s*=1.15;player(x,h*.77);return;}
      tile(null,x,y,t==='exit'?'goal':t,1,t==='bridge'?.19:.51,false);
      if(t==='exit') goal(x,y,350);else special({t},x,y,600,false);
    }
    return {camera,hit,draw,icon,invert,point,get scale(){return s;}};
  }
  return view;
})();
