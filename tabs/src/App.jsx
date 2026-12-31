import "./App.css";
import Tabs from "./components/Tabs";

function App() {
  const tabs = [
    {
      label: "Tab 1",
      content: "Tab 1 content showing here",
      callback: () => console.log("Tab 1 has been clicked"),
    },
    {
      label: "Tab 2",
      content: "Tab 2 content showing here",
      callback: () => console.log("Tab 2 has been clicked"),
    },
    {
      label: "Tab 3",
      content: "Tab 3 content showing here",
      callback: () => console.log("Tab 3 has been clicked"),
    },
  ];
  return (
    <div>
      <Tabs tabs={tabs} />
    </div>
  );
}

export default App;
