
$(".marquee div").textContent=(me.skills.join("  •  ")+"  •  ").repeat(2);
if(window.gsap&&window.ScrollTrigger&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
 gsap.registerPlugin(ScrollTrigger);
 const card=$("#card");
 addEventListener("pointermove",e=>{
  gsap.to("#glow",{x:e.clientX,y:e.clientY,duration:.4});
  gsap.to(card,{rotationY:(e.clientX/innerWidth-.5)*30,rotationX:(.5-e.clientY/innerHeight)*20,duration:.5});
 });
 gsap.from("header .intro>*",{y:60,opacity:0,stagger:.15,duration:1,delay:1.4});
 gsap.from(card,{scale:.7,opacity:0,duration:1.3,delay:1.6,ease:"back.out"});
 gsap.to("#bar",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:true}});
 gsap.to("header .intro",{yPercent:-25,opacity:.2,ease:"none",scrollTrigger:{trigger:"header",start:"top top",end:"bottom top",scrub:true}});
 units.forEach((u,i)=>{
  gsap.fromTo(u,{x:i%2?60:-60,scale:.9,opacity:.25},{x:0,scale:1,opacity:1,ease:"none",scrollTrigger:{trigger:u,start:"top 95%",end:"top 45%",scrub:.5}});
  ScrollTrigger.create({trigger:u,start:"top 60%",end:"bottom 40%",toggleClass:{targets:u,className:"on"}});
 });
 const cards=gsap.utils.toArray(".skill");
 document.body.classList.add("stack");
 const tl=gsap.timeline({scrollTrigger:{trigger:"#skills",start:"top top",end:"+="+cards.length*450,pin:true,scrub:1,invalidateOnRefresh:true}});
 cards.slice(1).forEach((c,i)=>{
  tl.fromTo(c,{x:()=>innerWidth*.75,y:90,rotation:18,opacity:.3},{x:0,y:0,rotation:0,opacity:1,ease:"none",duration:1},i*1.4)
    .to(cards[i],{x:-60,scale:.85,opacity:0,rotation:-6,ease:"none",duration:1},i*1.4);
 });
 tl.to({},{duration:.5});
 [["h2","h2"],["#links","#links a"]].forEach(([t,q])=>
  gsap.utils.toArray(t).forEach(tr=>gsap.from(t==="h2"?tr:q,{y:50,opacity:0,stagger:.07,duration:.8,scrollTrigger:{trigger:tr,start:"top 85%"}})));
}
