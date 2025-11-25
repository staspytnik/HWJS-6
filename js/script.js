//Вивести в консоль всі числа від 1 до 10 за допомогою циклу while.
let number = 0;

while (number < 10) {
  number++;
  console.log(number);
}

//Вивести в консоль всі парні числа від 2 до 20 за допомогою циклу for. Якщо число парне, пропустити його за допомогою continue.
let min = 1;
let max = 20;

for (let i = min; i <= max; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

//Вивести в консоль таблицю множення числа 7 за допомогою циклу for.
for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

//Створити скрипт, який виводить в консоль всі числа , які менші за n. Якщо зустрічається число, що більше або дорівнює n, цикл повинен бути закінчений за допомогою break.
let n = 12;
for (let i = 1; i < n; i++) {
  if (i >= n) {
    break;
  }
  console.log(i);
}

//За допомогою циклу while вивести в консоль всі числа від 1 до 20, крім чисел, кратних 3. Якщо зустрінете число, кратне 3, цикл повинен продовжити виконання за допомогою оператора continue.
let numberForCount = 0;

while (numberForCount < 20) {
  numberForCount++;
  if (numberForCount % 3 === 0) {
    continue;
  }
  console.log(numberForCount);
}
