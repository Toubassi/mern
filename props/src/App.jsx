import "./App.css";
import PersonCard from "./components/PersonCard";
import Header from "./components/Header";

function App() {
  return (
    <div>
      <Header />
      <PersonCard
        firstName="Emil"
        lastName="Toubassi"
        age="30"
        hairColor="Black"
      />
      <PersonCard
        firstName="Moh"
        lastName="Hamdan"
        age="27"
        hairColor="Blonde"
      />
      <PersonCard
        firstName="Bashar"
        lastName="Nowwar"
        age="35"
        hairColor="Green"
      />
    </div>
  );
}

export default App;
