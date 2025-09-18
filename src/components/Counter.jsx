import React, { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div className="container">
      <h1 className="title">Beautiful Counter</h1>
      <div className="counter-box">
        <button className="btn decrement" onClick={decrement}>
          Decrement
        </button>
        <span className="count">{count}</span>
        <button
          className="btn increment"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>
      </div>
      <button className="reset" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
