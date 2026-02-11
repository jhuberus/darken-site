(function(){
  const y=document.getElementById("year");
  if(y) y.textContent=new Date().getFullYear();

  const canvas=document.getElementById("stars");
  if(!canvas) return;
  const ctx=canvas.getContext("2d");
  let w=0,h=0,dpr=Math.max(1,Math.min(2,window.devicePixelRatio||1));
  const stars=[];
  const STAR_COUNT=140;

  function resize(){
    w=canvas.clientWidth=window.innerWidth;
    h=canvas.clientHeight=window.innerHeight;
    canvas.width=Math.floor(w*dpr);
    canvas.height=Math.floor(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function rand(min,max){return Math.random()*(max-min)+min;}
  function init(){
    stars.length=0;
    for(let i=0;i<STAR_COUNT;i++){
      stars.push({x:rand(0,w),y:rand(0,h),r:rand(0.6,1.8),a:rand(0.15,0.85),s:rand(0.15,0.55),tw:rand(0.002,0.01)});
    }
  }
  function tick(){
    ctx.clearRect(0,0,w,h);
    for(const st of stars){
      st.y+=st.s;
      st.a+=Math.sin(Date.now()*st.tw)*0.002;
      if(st.y>h+4){st.y=-4;st.x=rand(0,w);}
      ctx.beginPath();
      ctx.arc(st.x,st.y,st.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(234,240,255,${Math.max(0.05,Math.min(0.9,st.a))})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  resize(); init(); tick();
  window.addEventListener("resize",()=>{resize(); init();});
})();