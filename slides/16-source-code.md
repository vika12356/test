<div style="font-size: 20px; text-align: left;">

# Исходный код программы 

```javascript
function calculateCredit() {
  const P = parseFloat(document.getElementById('p').value);
  const i = parseFloat(document.getElementById('i').value) / 100;
  const t = parseFloat(document.getElementById('t').value);
  const rateType = document.getElementById('rateType').value;
  const practice = document.getElementById('practice').value;

  let K = 365;
  if (practice === '2' || practice === '3') K = 360;

  const n = t / K;
  let I, S;

  if (rateType === 'simple') {
    I = P * i * n;
    S = P + I;
  } else {
    S = P * Math.pow(1 + i, n);
    I = S - P;
  }

  document.getElementById('result').innerHTML =
    `Срок: ${t} дн. (n = ${n.toFixed(4)} года)<br>` +
    `Начисленные проценты: <b>${I.toFixed(2)} ₽</b><br>` +
    `Итоговая сумма: <b>${S.toFixed(2)} ₽</b>`;
}