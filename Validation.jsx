
import React, {useState} from "react";

function App() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");

    function validate(e) {
        e.preventDefault();

        if(name == "") {
            alert("Enter name");
        }
        else if(!email.includes("@") || !email.includes(".")) {
            alert("Enter valid email");
        }
        else if(password.length < 8) {
            alert("Password must be at least 8 characters");
        }
        else if(password != confirm) {
            alert("Passwords do not match");
        }
        else {
            alert("Registration Successful");
        }
    }

    return (
        <div>
            <h2>Registration Form</h2>

            <form onSubmit={validate}>

                Name:
                <input type="text"
                    onChange={(e) => setName(e.target.value)}
                />
                <br/><br/>

                Email:
                <input type="text"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <br/><br/>

                Password:
                <input type="password"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <br/><br/>

                Confirm Password:
                <input type="password"
                    onChange={(e) => setConfirm(e.target.value)}
                />
                <br/><br/>

                <button type="submit">Register</button>

            </form>
        </div>
    );
}

export default App;
