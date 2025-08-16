function task10(son){
    if(son<50){
        return "Internet sekin"
    }
    else if(son>=50 && son<100){
        return "Internet ortacha"
    }
    else if(son>=100){
        return "Internet juda tez"
    }
}
alert(task10(120))