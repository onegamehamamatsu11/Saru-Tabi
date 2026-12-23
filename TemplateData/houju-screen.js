/* HoujuNoSaru 1.9-precinct. Does not change Unity render resolution. */
(function(){
  function fit(){
    var v=window.visualViewport,w=v?v.width:window.innerWidth,h=v?v.height:window.innerHeight;
    var s=Math.min(w/1280,h/720),r=document.documentElement.style;
    if(!isFinite(s)||s<=0)return;
    r.setProperty('--houju-w',(1280*s)+'px');
    r.setProperty('--houju-h',(720*s)+'px');
    r.setProperty('--houju-left',((v?v.offsetLeft:0)+w/2)+'px');
    r.setProperty('--houju-top',((v?v.offsetTop:0)+h/2)+'px');
  }
  window.addEventListener('resize',fit);
  window.addEventListener('orientationchange',fit);
  if(window.visualViewport){window.visualViewport.addEventListener('resize',fit);window.visualViewport.addEventListener('scroll',fit);}
  fit();
})();
