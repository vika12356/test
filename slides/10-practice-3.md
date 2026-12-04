# Пример 3

**Задача**: 
<div style="display: flex; justify-content: center; width: 100%;">
  <ul style="list-style-type: none; padding-left: 0; margin: 0; text-align: left;">
    <li><strong>P</strong> = 100 000 ₽</li>
    <li><strong>i</strong> = 10% (0.10)</li>
    <li><strong>Период</strong>: с 01.03 по 01.06</li>
  </ul>
</div>

### Решение:

**Шаг 1.** Найдем приближённое число дней для периода с марта по июнь. Для этого считаем каждый полный месяц за 30 дней:
*(С 1 марта по 1 июня проходит ровно 3 месяца)*

$$
t_{\text{прибл}} = 3 \cdot 30 = 90 \text{ дней}
$$

**Шаг 2.** Найдем сумму начисленных процентов \(I\) по формуле:

$$
I = P \cdot i \cdot \frac{t_{\text{прибл}}}{360}
$$

**Шаг 3.** Подставим значения и вычислим:

$$
I = 100\,000 \cdot 0.10 \cdot \frac{90}{360} = 2\,500 \text{ ₽}
$$

**Шаг 4.** Найдем наращенную сумму \(S\), прибавив проценты к первоначальному долгу:

$$
S = P + I
$$

$$
S = 100\,000 + 2\,500 = 102\,500 \text{ ₽}
$$

**Ответ**:
<div style="display: flex; justify-content: center; width: 100%;">
  <ul style="list-style-type: disc; padding-left: 20px; margin: 0; text-align: left;">
    <li>Начисленные проценты: <strong>I = 2 500 ₽</strong></li>
    <li>Наращенная сумма: <strong>S = 102 500 ₽</strong></li>
  </ul>
</div>

<div style="text-align: center; font-style: italic; color: #64748b; margin-top: 20px;">
  Отличие от примера 2 — только в способе подсчёта дней (приближённое количество дней вместо точного).
</div>

</div>