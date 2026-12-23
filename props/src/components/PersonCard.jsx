function PersonCard(props) {
  return (
    <div>
      <h4>
        Name: {props.lastName}, {props.firstName}
      </h4>
      <p>Age: {props.age}</p>
      <p>Hair Color: {props.hairColor}</p>
    </div>
  );
}
export default PersonCard;
