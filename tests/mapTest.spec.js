let arr = ["1:3","2:7","3:12","4:33"];

let mapped = arr.map(n=> Number(n.replace("1:", "") .replace("2:","") .replace("3:","") .replace("4:","")))

console.log(mapped)