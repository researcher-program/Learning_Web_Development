/*
 Props (Data from Parent → Child)
*/

import { React } from "react";

function Child(props) {
  return <p>Hi, {props.name}</p>;
}
function App() {
  return <Child name="Arafat" />;
}