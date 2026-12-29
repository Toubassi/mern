import { useState } from "react";

const PersonCard = (props) => {
  const [age, setAge] = useState(props.age);
  return (
    <div>
      <h1>Name: {props.lastName}, {props.firstName}</h1>
      <p>Age: {age}</p>
      <button onClick={() => setAge(age+1)}>Click here to increase the age</button>
    </div>
  )
}

export default PersonCard
