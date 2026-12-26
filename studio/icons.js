'use strict';
globalThis.GooseIcon = (() => {
  const paths={
    pen:'M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4',
    undo:'M9 5L3 11l6 6M4 11h10q7 0 7 8',
    redo:'M15 5l6 6-6 6m5-6H10q-7 0-7 8',
    folder:'M2 19V5q0-1 1-1h6l3 3h8v4M2 19l3-9h17l-3 10H3z',
    save:'M4 3h13l4 4v14H3V3zM7 3v6h9V3M7 21v-8h10v8',
    download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    play:'M6 4v16l14-8z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',
    back:'M20 12H4m7-7-7 7 7 7',
    brush:'M9 14 19 3q3-1 2 2L11 17M10 15c-5-3-4 5-8 5 10 3 12-3 8-5z',
    erase:'M3 13 14 2l8 8-10 11H9zM8 8l8 8M9 21h13',
    wire:'M8 14l-2 2a4 4 0 0 0 6 6l4-4a4 4 0 0 0-1-6M16 10l2-2a4 4 0 0 0-6-6L8 6a4 4 0 0 0 1 6M9 15l6-6',
    hand:'M7 13V6a1.7 1.7 0 0 1 3.4 0v5-7a1.7 1.7 0 0 1 3.4 0v7-5a1.7 1.7 0 0 1 3.4 0v6-3a1.7 1.7 0 0 1 3.4 0v6a7 7 0 0 1-7 7c-5 0-6-3-11-9q0-3 2-2z',
    box:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10',
    plan:'M3 3h18v18H3zM3 12h18M12 3v18',
    grid:'M8 3v18M16 3v18M3 8h18M3 16h18',
    rotL:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
    rotR:'M21 4v6h-6m6 0a9 9 0 1 0-2 8',
    fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    minus:'M5 12h14',plus:'M5 12h14M12 5v14',x:'M5 5l14 14m0-14L5 19',
    next:'M5 5v14l11-7zM19 5v14',prev:'M19 5v14L8 12zM5 5v14',
    bulb:'M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 22h4',
    arrow:'M12 21V3M5 10l7-7 7 7',
    spark:'M10 4l2.2 7L19 13l-6.8 2L10 22l-2.2-7L1 13l6.8-2zM19 1v6m-3-3h6',
    dice:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zM8 8h.4M16 8h.4M12 12h.4M8 16h.4M16 16h.4',
    route:'M8 18a3 3 0 1 0-6 0 3 3 0 0 0 6 0h9a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
    external:'M13 3h8v8m0-8L10 14m0-10H4v16h16v-6',
    help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3h.1'
  };
  return function setIcon(el,icon=el.dataset.icon){
    el.querySelector('svg')?.remove();
    if(el.title && !el.textContent.trim()) el.setAttribute('aria-label',el.title);
    const fill=['play','prev','next','pause'].includes(icon)?'currentColor':'none';
    el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+fill+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="'+paths[icon]+'"/></svg>');
  };
})();
