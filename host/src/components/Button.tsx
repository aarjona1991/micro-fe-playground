import React, { useState } from "react";
import '../index.css';
const Button = () => {
    const [count, setCount] = useState(0);
    const handleCount = () => {
        console.log('handleCount');
        setCount(count + 1);
    }
    return (
        <>
            <button onClick={handleCount} className="button">
                <span>Click me</span>
            </button>
            <p>Count: {count}</p>
        </>
    );
};

export default Button;