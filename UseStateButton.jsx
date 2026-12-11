import React, {useState} from "react";

function App() {

    const [count, setCount] = useState(0);
    const [step, setStep] = useState(1);

    function increment() {
        setCount(count + Number(step));
    }

    function decrement() {
        if(count - Number(step) < 0) {
            alert("Count cannot be negative");
        }
        else {
            setCount(count - Number(step));
        }
    }

    function reset() {
        setCount(0);
    }

    return (
        <div>

            <h1>Counter: {count}</h1>

            Step:
            <input
                type="number"
                value={step}
                onChange={(e) => setStep(e.target.value)}
            />

            <button onClick={increment}>Increment</button>

            <button onClick={decrement}>Decrement</button>

            <button onClick={reset}>Reset</button>

        </div>
    );
}

export default App;