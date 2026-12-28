import "./App.css";
import PersonCard from "./components/PersonCard";

function App() {
  return (
    <>
      <h1>Person Card</h1>

      <PersonCard name="Emil" age={30} hairColor="Black" />
    </>
  );
}

export default App;
