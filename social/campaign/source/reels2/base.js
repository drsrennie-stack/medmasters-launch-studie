const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3);
window.extra=window.extra||(()=>{});
window.setT=function(t){
  document.querySelectorAll('.sc').forEach(s=>{
    const a=+s.dataset.a,b=+s.dataset.b;const out=ease((t-(b-0.35))/0.35);const vis=t>=a&&t<b;
    s.style.opacity=vis?1-out:0;s.style.transform=`translateY(${-40*out}px)`;
    s.querySelectorAll('.l').forEach(l=>{const p=ease((t-a-(+l.dataset.d))/0.5);l.style.opacity=p;l.style.transform=`translateY(${(1-p)*36}px)`;});
  });
  document.getElementById('foot').style.opacity=ease((t-window.FOOT)/0.5);
  document.getElementById('bar').style.width=(888*Math.min(1,t/window.D))+'px';
  window.extra(t);
};
