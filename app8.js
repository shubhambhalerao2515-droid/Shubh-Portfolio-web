
const send=$("#send"),v=id=>$(id).value.trim();
$(".form").addEventListener("input",()=>{
 const body=v("#msg")+"\n\nFrom: "+v("#fn")+" "+v("#ln")+" "+v("#em");
 send.href="mailto:shubhambhalerao2515@gmail.com?subject="+encodeURIComponent("Portfolio enquiry")+"&body="+encodeURIComponent(body)});
if(window.gsap&&matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches){
 addEventListener("pointermove",e=>gsap.to("#ring",{x:e.clientX,y:e.clientY,opacity:1,duration:.25}));
 addEventListener("pointerover",e=>gsap.to("#ring",{scale:e.target.closest("a,button")?1.8:1,duration:.2}));
}
if(window.gsap&&window.ScrollTrigger&&matchMedia("(prefers-reduced-motion:no-preference)").matches){
 gsap.from(".form",{y:120,scale:.92,opacity:0,ease:"none",scrollTrigger:{trigger:"#contact",start:"top 90%",end:"top 60%",scrub:1}});
 gsap.from("#about p",{y:60,opacity:0,duration:1,scrollTrigger:{trigger:"#about",start:"top 75%"}});
}
