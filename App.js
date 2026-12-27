import React from "react";
import ReactDOM from "react-dom/client";

const elem = <span>React Element</span>;

const jsxheading = <h1 id="heading">{elem} Namaste React From JSX</h1>;

const Title = () => <h1 id="heading">Namste React using JSX</h1>;

const HeadingComponent = () => (
  <div id="container">
    {jsxheading}
    <h1 className="heading">Namaste React Functional Component</h1>
  </div>
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);
