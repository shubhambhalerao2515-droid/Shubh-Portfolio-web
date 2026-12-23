
(()=>{
 const c=$("#net"),g=c.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const pts=Array.from({length:innerWidth<700?28:60},()=>[Math.random(),Math.random(),.4+Math.random()]);
 function draw(){
  const w=c.width=innerWidth,h=c.height=innerHeight;
  const p=pts.map(([x,y,z])=>[x*w,((y*h-(still?0:scrollY*.15*z))%h+h)%h]);
  p.forEach(([x,y],i)=>{
   g.fillStyle="#e5233b80";g.fillRect(x-2,y-2,4,4);
   for(let j=i+1;j<p.length;j++){const d=Math.hypot(x-p[j][0],y-p[j][1]);
    if(d<170){g.strokeStyle=`rgba(229,35,59,${.22*(1-d/170)})`;g.beginPath();g.moveTo(x,y);g.lineTo(...p[j]);g.stroke()}}
  });
 }
 addEventListener("scroll",()=>requestAnimationFrame(draw),{passive:true});
 addEventListener("resize",draw);draw();
})();
