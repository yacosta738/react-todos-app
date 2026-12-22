import React from "react"
import { createRoot } from "react-dom/client"

import { HashRouter as Router } from "react-router-dom"

//component
import TodoContainer from "./functionBased/components/TodoContainer"

//stylesheet
import "./functionBased/App.css"

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <TodoContainer />
    </Router>  
  </React.StrictMode>
);
