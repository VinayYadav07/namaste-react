import React from "react";
import ReactDOM from "react-dom/client";

const parent = React.createElement(
  "div",
  { id: "parent" },
  [
    React.createElement(
      "div",
      { id: "child1", key: "child1" },   // ✅ key
      [
        React.createElement("h1", { key: "h1-1" }, "Heading 1"),
        React.createElement("h2", { key: "h2-1" }, "Heading 2")
      ]
    ),
    React.createElement(
      "div",
      { id: "child2", key: "child2" },   // ✅ key
      [
        React.createElement("h1", { key: "h1-2" }, "Heading 1"),
        React.createElement("h2", { key: "h2-2" }, "Heading 2")
      ]
    )
  ]
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
