function task14(taqqosla){
    let a=prompt("Birinchi sonni kiriting:");
    let b=prompt("Ikkinchi sonni kiriting:");
    a=Number(a);
    b=Number(b);
    if (a>b){
        return "Birinchi son ikkinchi sondan katta.";
    }else{
        return "Ikkinchi son birinchi sondan katta.";
    }
}
alert(task14());