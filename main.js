
// TASK 7

const filterNames = (names) => {
  return names.filter(name => name.trim().length <= 5);
};


console.log(filterNames(['Евдоким','Ivan', 'Игнат', 'Denis '])); 


// TASK 8
const transformNumbers = (numbers) => {
  return numbers.map(num => {
    if (num % 3 === 0 && num % 5 === 0) {
      return 0;
    }
    return Math.pow(num, 3);
  });
};


console.log(transformNumbers([7, 8, 15, 30, 2])); 


// TASK 9
const getWordLengths = (words) => {
  return words.map(word => word.length);
};


console.log(getWordLengths(['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень'])); 


// TASK 10
const convertToStrings = (numbers) => {
  return numbers.map(num => `${num}`);
};

ё
console.log(convertToStrings([1, 2, 3, 4, 5])); 



// TASK 11
const filterEvenLength = (strings) => {
  return strings.filter(str => str.length % 2 === 0);
};


console.log(filterEvenLength(['ab', 'abc', 'abcd'])); 


