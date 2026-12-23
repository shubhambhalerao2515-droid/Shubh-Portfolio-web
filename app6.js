
(()=>{
 const nav=$("nav"),head=$("header"),intro=$("header .intro"),h1=$("header h1");
 const hire=el("a","Hire me",nav);hire.className="hire";hire.href="#contact";
 h1.innerHTML="Shubham <em>Bhalerao</em>";
 const role=el("div","AWS Cloud & DevOps Engineer",intro);role.className="role";intro.insertBefore(role,h1);
 const stack=el("div","",intro);stack.className="chips stackrow";["AWS","Terraform","Linux","Docker","GitHub Actions"].forEach(t=>el("span",t,stack));h1.after(stack);
 const top=el("div","",head);top.className="chips badge-row";el("span","CGPA 8.84",top);el("span","Pune, India",top);head.prepend(top);
 const hi=el("aside","",head);hi.className="highlight";el("h3","Highlights",hi);
 ["Cloud & DevOps Intern, Cravita Technologies","8 AWS and Terraform project entries (1 planned, 1 in progress)","AWS & DevOps training certificate"].forEach(t=>el("p",t,hi));
 el("div","Building cloud infrastructure with Terraform",head).className="foot";
})();
