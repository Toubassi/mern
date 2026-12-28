import { useState } from "react";

const PersonCard = (props) => {
  const [age, setAge] = useState(props.age);
  function increaseAge() {
    setAge(age + 1);
  }
  return (
    <div>
      <h2>Name: {props.name}</h2>
      <p>Age: {age}</p>
      <p>Hair Color: {props.hairColor}</p>
      <button onClick={increaseAge}>Increase Age for {props.name}</button>
    </div>
  );
};

export default PersonCard;
