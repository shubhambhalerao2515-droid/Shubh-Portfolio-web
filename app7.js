
(()=>{
 const card=$("#card");el("span","Open to opportunities",card).className="open";
 $(".badge-row").className="badge-row";
 $(".badge-row").innerHTML='<div class="pod"><i class="dial"></i><span><b>8.84</b>CGPA out of 10</span></div><div class="pod"><i class="radar"></i><span><b>Pune</b>Maharashtra, India</span></div>';
 const t=$(".highlight");t.innerHTML='<div class="dots">● ● ●</div><pre></pre>';
 const out=t.querySelector("pre"),txt='$ terraform apply\n\n+ engineer "shubham" {\n    role       = "Cloud & DevOps"\n    internship = "Cravita"\n    training   = "AWS & DevOps"\n    projects   = "AWS + Terraform"\n    status     = "open to work"\n  }\n\nApply complete! 1 added.';
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){out.textContent=txt;return}
 let n=0;setTimeout(function type(){out.textContent=txt.slice(0,++n)+"▌";if(n<txt.length)setTimeout(type,35)},1800);
})();
