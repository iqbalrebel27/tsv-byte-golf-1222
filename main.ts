f=require('fs'),k=t=>t.split`	`[1]?.replace(/\d+/g,d=>d.padStart(99,0))||'',f.globSync`/input/*.in`.map(p=>(r=`${f.readFileSync(p)}`.split`
`,r.pop(),f.writeFileSync('/output'+p.slice(6,-2)+'out',r.sort((x,y)=>k(x)<k(y)?-1:k(x)>k(y)).join`
`+`
`)))