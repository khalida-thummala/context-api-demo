import Component1 from "./components/Component1";

function App() {
  return <Component1 />;
}

export default App;
/*
Key Observation:
No props are passed between components.
All required data is accessed directly using Context API.
This eliminates props drilling and removes unnecessary middle components.
*/
