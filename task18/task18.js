function task18() {
    let summa = prompt(" Summani kiriting");
    summa = Number(summa);

    let stavka = prompt("Yillik foiz stavkasini kiriting ");
    stavka = Number(stavka);

    let yil = prompt("Muddati necha yil");
    yil = Number(yil);

    let foiz = (summa * stavka * yil) / 100;
    alert(`Sodda foiz: ${foiz} so'm`);
}

task18();
