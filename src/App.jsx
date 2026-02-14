 import React from 'react'

// Step 3: Define a variable OUTSIDE the component
const courseTitle = "Web Development";

function App() {
  // Step 2: Variable INSIDE the component
  const studentName = "Farah Touati"; 

  return (
    <div>
      <h1>My Creative React Project</h1>
      
      {/* Step 4: Displaying both using JSX curly braces */}
      <p>Welcome to {courseTitle}, {studentName}!</p>
    </div>
  );
}

export default App;