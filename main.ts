import*as f from'fs'
let[n]=f.readdirSync('/input'),r=(f.readFileSync('/input/'+n)+'').slice(0,-1).split('\n').map(x=>[x.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,0)),x])
f.writeFileSync('/output/'+n.slice(0,-2)+'out',r.sort((a,b)=>(a[0]>b[0])-(a[0]<b[0])).map(x=>x[1]).join('\n')+'\n')
