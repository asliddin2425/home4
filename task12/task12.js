function task12() {
    let yosh = prompt("Yoshingizni kiriting:");
    yosh = Number(yosh);
    let tur = prompt("Avtomobil turini kiriting (yengil yoki yuk):");

    if (yosh >= 18 && tur.toLowerCase() === "yengil") {
        alert("Siz yengil avtomobil boshqarishingiz mumkin.");
    } else if (yosh < 18) {
        alert("Siz hali avtomobil boshqara olmaysiz.");
    } else if (tur.toLowerCase() === "yuk") {
        alert("Yuk avtomobilini boshqarish uchun maxsus huquq kerak.");
    } else {
        alert("Noto‘g‘ri tur kiritildi.");
    }
}

task12();
