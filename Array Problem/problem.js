// যাদের marks 50 এর বেশি তাদের আলাদা করো।

// শুধু তাদের নাম নিয়ে একটি নতুন array তৈরি করো।

// সব student এর মোট marks বের করো।

// average marks বের করো।

// যে student এর marks সবচেয়ে বেশি তার নাম বের করো।

const students = [
  { name: 'Rahim', marks: 85 },
  { name: 'Karim', marks: 42 },
  { name: 'Salam', marks: 73 },
  { name: 'Jamal', marks: 30 },
  { name: 'Nadia', marks: 90 },
];

// ১. Marks > 50 filter করা
const passedStudents = students.filter(student => student.marks > 50);
// console.log(passedStudents);


// ২. শুধু নামের array
const passedNames = passedStudents.map(student => student.name);
// console.log(passedNames);

// ৩. Total marks (reduce ব্যবহার করে)
const totalMarks = students.reduce((sum, student) => {
  return sum + student.marks;
}, 0);

// console.log(totalMarks);

// ৪. Average বের করা
const average = totalMarks / students.length;
// console.log(average);


// ৫. Highest marks student বের করা
const highest = students.reduce((max, student) => {
  return student.marks > max.marks ? student : max;
});

// console.log(highest.name);


// Final Output হবে:
// Passed Students: Rahim, Salam, Nadia
// Total Marks: 320
// Average: 64
// Highest: Nadia


// const numbers = [5, 8, 12, 7, 3, 10];
// শুধু even numbers বের করো।
// তাদের যোগফল বের করো।


const numbers = [5, 8, 12, 7, 3, 10];

const sumEven = numbers
  .filter(num => num % 2 === 0)
  .reduce((sum, num) => sum + num, 0);

console.log(sumEven); 



// শুধু ODD numbers বের করো।
// তাদের যোগফল বের করো।
const numbers2 = [5, 8, 12, 7, 3, 10];

const sumOdd = numbers2
  .filter(num => num % 2 === 1)
  .reduce((sum, num) => sum + num, 0);

console.log(sumOdd); 