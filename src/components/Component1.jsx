import { AppContextProvider } from "..src/context/AppContext";
import Component2 from "./Component2";

function Component1() {
  return (
    <AppContextProvider>
      <h3>Component 1</h3>
      <Component2 />
    </AppContextProvider>
  );
}

export default Component1;
