
if(window.gsap&&window.ScrollTrigger&&matchMedia("(prefers-reduced-motion:no-preference)").matches){
 gsap.fromTo(".line i",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:"#exp",start:"top 70%",end:"bottom 80%",scrub:true}});
 gsap.utils.toArray(".step").forEach(s=>{
  gsap.from(s,{x:60,opacity:0,duration:.8,scrollTrigger:{trigger:s,start:"top 80%"}});
  ScrollTrigger.create({trigger:s,start:"top 70%",onEnter:()=>s.classList.add("lit"),onLeaveBack:()=>s.classList.remove("lit")});
 });
 gsap.fromTo(".ring",{"--v":0},{"--v":88.4,duration:1.5,scrollTrigger:{trigger:".ring",start:"top 85%"}});
 ScrollTrigger.refresh();
}else document.querySelectorAll(".step").forEach(s=>s.classList.add("lit"));
