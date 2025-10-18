import "./App.css";
import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css";
import { useState } from "react";
function Stars() {
  const [stars, setStars] = useState(null);
  return (
    <div className="main-container">
      <div className="stars">
        <i
          className={stars >= 1 ? "fa-solid fa-star" : "fa-regular fa-star"}
          onClick={() => setStars(1)}
        ></i>
        <i
          className={stars >= 2 ? "fa-solid fa-star" : "fa-regular fa-star"}
          onClick={() => setStars(2)}
        ></i>
        <i
          className={stars >= 3 ? "fa-solid fa-star" : "fa-regular fa-star"}
          onClick={() => setStars(3)}
        ></i>
        <i
          className={stars >= 4 ? "fa-solid fa-star" : "fa-regular fa-star"}
          onClick={() => setStars(4)}
        ></i>
        <i
          className={stars >= 5 ? "fa-solid fa-star" : "fa-regular fa-star"}
          onClick={() => setStars(5)}
        ></i>
      </div>
      {stars ? (
        <h2 className="rating">
          {stars === 1
            ? "Worst"
            : stars === 2
            ? "Bad"
            : stars === 3
            ? "Average"
            : stars === 4
            ? "Good"
            : "Best"}
        </h2>
      ) : (
        <></>
      )}
    </div>
  );
}

function Container() {
  return (
    <div className="content">
      <h1>Rate your Experience!</h1>
      <Stars />
      <button>Submit</button>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <Container />
    </div>
  );
}

export default App;
