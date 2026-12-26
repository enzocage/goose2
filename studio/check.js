'use strict';
importScripts('engine.js');
onmessage=({data:{level,revision}})=>{
  try {
    postMessage({revision,result:GoosePuzzle.solve(GoosePuzzle.compile(level))});
  } catch(e) {
    postMessage({revision,result:{status:'invalid',text:e.message}});
  }
};
