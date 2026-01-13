// reverse a string
const reverseString = (str) => str.split('').reverse().join('');
console.log(reverseString("hello"));


// find the largest number
const findLargest = (arr) => Math.max(...arr);
console.log(findLargest([2, 4, 5, 6, 10, 15, 3, 1, 4, 5]));


// even or odd count
const countEvenOdd = (arr) => {
  const counts = { even: 0, odd: 0 };
  for (let num of arr) {
    if (num % 2 === 0) {
      counts.even++;
    } else {
      counts.odd++;
    }
  }
  return `even: ${counts.even}, odd: ${counts.odd}`;
};
console.log(countEvenOdd([2, 4, 3, 6, 5, 7, 1]));


// sum of digits
const sumDigits = (num) => {
  return num.toString().split('').reduce((sum, digit) => sum + Number(digit), 0);
};
console.log(sumDigits(1234));


// remove duplicates
const removeDuplicates = (arr) => [...new Set(arr)];
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));


// frequency counter
const frequencyCounter = (arr) => {
  const counts = {};
  for (const val of arr) {
    counts[val] = (counts[val] || 0) + 1;
  }
  return counts;
};
console.log(frequencyCounter(["a", "b", "a", "c", "b"])); 
