 import React from 'react'

// Step 3: Global Variable (Outside the component)
const courseTitle = "Web Development";

function App() {
  // Step 2 & 4: Local Variable
  const studentName = "Farah Touati";

  // Step 6: JavaScript Object
  const student = {
    name: "Farah Touati",
    age: 22, 
    track: "Full-Stack Development"
  };

  // Step 7: Define a Function
  const sayHello = () => {
    return `Hello from the function, ${studentName}!`;
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {/* Step 1: Custom Title */}
      <h1>My Creative React Project</h1>
      
      {/* Step 4: Dynamic Content using multiple variables */}
      <p>Welcome to {courseTitle}, {studentName}!</p>
      
      <hr />

      {/* Step 5: Form Elements (htmlFor constraint) */}
      <div style={{ margin: '20px 0' }}>
        <label htmlFor="student-feedback">Enter Feedback: </label>
        <input type="text" id="student-feedback" placeholder="Your thoughts..." />
      </div>

      <hr />

      {/* Step 6: Displaying Object Properties */}
      <section>
        <h3>Student Profile</h3>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Age:</strong> {student.age}</p>
        <p><strong>Track:</strong> {student.track}</p>
      </section>

      <hr />

      {/* Step 7: Executing a Function */}
      <section>
        <h3>Function Execution</h3>
        <p>{sayHello()}</p>
      </section>
    </div>
  );
}

export default App;

/* STEP 8: REFLECTION QUESTIONS
  1. One thing I understand well: I understand how to use curly braces {} to inject 
     JavaScript variables and object properties into my HTML.
  2. One thing that is still confusing: Managing the terminal paths and keeping 
     the server running while doing Git commands was a bit tricky at first.
  3. One mistake I made and fixed: I had an error where 'App' was declared twice. 
     I fixed it by deleting the duplicate function and keeping only one App component.
*/

