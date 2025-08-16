function task11() {
    const kurs = 10650;
    let dollar = prompt("Dollar miqdorini kiriting:");
    dollar = Number(dollar);
    const som = dollar * kurs;
    alert(`${dollar} dollar = ${som} so'm`);
}
task11();
