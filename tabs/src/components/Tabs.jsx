import { useState } from "react";

const Tabs = (props) => {
  const [activeTab, setActiveTab] = useState(0);

  const handleClick = (tab, index) => {
    setActiveTab(index);
    if (tab.callback) {
      tab.callback();
    }
  };

  return (
    <div>
      <h1>Tabs</h1>
      <div className="tab-headers">
        {props.tabs.map((tab, index) => (
          <button key={index} onClick={() => handleClick(tab, index)}>
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tab-content" key={activeTab}>
        {props.tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;
