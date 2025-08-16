function task13() {
    let soat = prompt("Ishlagan soatlar sonini kiriting:");
    soat = Number(soat);
    let haq = prompt("Soatlik ish haqini kiriting:");
    haq = Number(haq);
    let maosh = soat * haq;
    alert(`Maoshingiz: ${maosh} so'm`);
}

task13();
