// Task 7
function task7(arr) {
  return arr.filter(name => name.length <= 5);
}
console.log("Task 7:", task7(['Евдоким','Ivan', 'Игнат', 'Denis ']));

// Task 8
function task8(arr) {
  return arr.map(num => {
    if (num % 3 === 0 && num % 5 === 0) {
      return 0;
    }
    return num ** 3;
  });
}
console.log("Task 8:", task8([7, 8, 15, 30, 2]));

// Task 9
function task9(arr) {
  return arr.map(word => word.length);
}
console.log("Task 9:", task9(['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень']));

// Task 10
function task10(arr) {
  return arr.map(num => `<div>${num}</div>`);
}
console.log("Task 10:", task10([1, 2, 3, 4, 5]));

// Task 11
function task11(arr) {
  return arr.filter(str => str.length % 2 === 0);
}
console.log("Task 11:", task11(['ab', 'abc', 'abcd']));