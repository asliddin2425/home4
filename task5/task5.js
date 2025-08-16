function ball(son){
    if (son >= 90 && son <= 100) {
        return "A"
    } else if (son >= 80 && son <= 89) {
        return "B"
    } else if (son >= 70 && son <= 79) {
        return "C"
    } else if (son >= 60 && son <= 69) {
        return "D"
    } else if (son >= 0 && son <= 59) {
        return "O'tgan"
    }
}
    alert(ball(85));