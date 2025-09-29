function hitung(operator) {
  const a = parseFloat(document.getElementById("angka1").value);
  const b = parseFloat(document.getElementById("angka2").value);
  let hasil;

  if (isNaN(a) || isNaN(b)) {
    document.getElementById("hasil").innerText = "Masukkan angka yang valid!";
    return;
  }

  switch (operator) {
    case '+':
      hasil = a + b;
      break;
    case '-':
      hasil = a - b;
      break;
    case '*':
      hasil = a * b;
      break;
    case '/':
      if (b === 0) {
        document.getElementById("hasil").innerText = "Error: Tidak bisa dibagi dengan nol!";
        return;
      }
      hasil = a / b;
      break;
    default:
      hasil = "Operator tidak dikenali";
  }

  document.getElementById("hasil").innerText = hasil;
}
