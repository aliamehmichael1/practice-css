// ✅ Using const to declare a constant array of student objects
const students = [
  { name: "Ali", score: 80 },
  { name: "Maya", score: 55 },
  { name: "John", score: 92 },
  { name: "Lola", score: 45 }
];

// Arrow function and block scope
const runArrayMethods = () => {
  const output = document.getElementById("output");
  output.innerHTML = "";

  // Using map() to transform array into names only
  const names = students.map(student => student.name);


  // Using filter() to select students who passed (score >= 60)
  const passed = students.filter(s => s.score >= 60);

  // Using reduce() to calculate total score of all students
  const totalScore = students.reduce((sum, s) => sum + s.score, 0);

  // Using forEach() to loop over each student and log details
  students.forEach(s => console.log(`${s.name} scored ${s.score}`));


  // Using spread operator to copy array (to avoid modifying original)
  let copy = [...students];

  // Using splice() to remove 1 item starting from index 1
  copy.splice(1, 1);


  // Updating the DOM with results using innerHTML
  output.innerHTML = `
    <p><strong>Names :</strong> ${names.join(', ')}</p>
    <p><strong>Passed Students :</strong> ${passed.map(p => p.name).join(', ')}</p>
    <p><strong>Total Score :</strong> ${totalScore}</p>
    <p><strong>After Splice :</strong> ${copy.map(s => s.name).join(', ')}</p>
  `;
};