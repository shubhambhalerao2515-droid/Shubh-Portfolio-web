
[["Networking","The base of everything in the cloud: how machines find and reach each other.","TCP/IP, DNS, CIDR, Subnets, Routing"],
["Linux","Getting comfortable on servers, from files and permissions to processes and cgroups.","Ubuntu, Amazon Linux, Permissions, Processes"],
["AWS","Building with compute, storage, databases and security, and connecting them inside a VPC.","EC2, VPC, S3, IAM, RDS"],
["Git","Tracking every change, so work can be reviewed and rolled back.","Commits, Version Control"],
["GitHub","Publishing my hands-on projects and exploring workflow automation.","Repositories, GitHub Actions"],
["Terraform","Turning manual setup into code with reusable modules and shared remote state.","Modules, Workspaces, S3 Backend, Provisioners"],
["DevOps","Bringing it together with containers and automation. I share what I learn on LinkedIn.","Docker, Docker Compose, CI/CD"]
].forEach(([name,text,tags],i)=>{
 const s=el("div","",$(".path"));s.className="stop";el("b",i+1,s);const k=el("article","",s);el("h3",name,k);el("p",text,k);const c=el("div","",k);c.className="chips";tags.split(", ").forEach(t=>el("span",t,c));
});
if(window.gsap&&window.ScrollTrigger&&matchMedia("(prefers-reduced-motion:no-preference)").matches){
 gsap.utils.toArray(".stop").forEach((s,i)=>{
  gsap.from(s.querySelector("article"),{x:i%2?90:-90,opacity:0,ease:"none",scrollTrigger:{trigger:s,start:"top 92%",end:"top 62%",scrub:.5}});
  ScrollTrigger.create({trigger:s,start:"top 65%",onEnter:()=>s.classList.add("lit"),onLeaveBack:()=>s.classList.remove("lit")});
 });
 ScrollTrigger.refresh();
}else document.querySelectorAll(".stop").forEach(s=>s.classList.add("lit"));
