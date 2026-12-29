import "./App.css";
import Counter2 from "./components/Counter2";
import PersonCard from "./components/PersonCard";

function App() {
  return (
    <>
      <PersonCard firstName="Emil" lastName="Toubassi" age={30} />

      <Counter2 />
    </>
  );
}

export default App;
