function task9(namlik){
    if(namlik<30){
        return "Haco juda quruq"
    }else if(namlik>=30 && namlik<60){
        return "Havo qulay"
    }else if (namlik>=60){
        return "Havo nam"
    }   

}
alert(task9(25));