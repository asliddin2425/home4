function task20(){
    let a=prompt("a sonni kiriting")
    let b=prompt("b sonni kiriting")
    let c=prompt("c sonni kiriting")
    if(a>b && a>c){
        return "eng katta son: " + a
    }else if(b>a && b>c){
        return "eng katta son: " + b
    }else{
        return "eng katta son: " + c
    }
}
alert(task20());