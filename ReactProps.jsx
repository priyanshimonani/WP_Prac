import React from "react";

function Student(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>Roll No: {props.roll}</p>
            <p>Marks: {props.marks}</p>
            <p>{props.marks >= 40 ? "Pass" : "Fail"}</p>
        </div>
    );
}

function App() {

    const students = [
        {name: "Amit", roll: 1, marks: 80},
        {name: "Riya", roll: 2, marks: 35},
        {name: "Raj", roll: 3, marks: 90}
    ];

    return (
        <div>
            <h1>Student Details</h1>

            {students.map((s) => (
                <Student
                    name={s.name}
                    roll={s.roll}
                    marks={s.marks}
                />
            ))}

        </div>
    );
}

export default App;