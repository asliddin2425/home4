function task19(){
let qiymat=prompt("Dil izhorni kiriting")
if(typeof qiymat === "number"){
    alert("Bu bir raqam.")
}else if(typeof qiymat === "string"){
    alert("Bu bir matn.")
}else if(typeof qiymat === "boolean"){
    alert("Bu bir mantiqiy qiymat.")
}}
task19();