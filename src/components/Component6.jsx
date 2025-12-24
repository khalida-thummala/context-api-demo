import { useContext } from "react";
import { AppContext } from "..src/context/AppContext";

function Component6() {
  const { e } = useContext(AppContext);

  return (
    <div>
      <h3>Component 6</h3>
      <h4>This is prop e: {e}</h4>
    </div>
  );
}

export default Component6;
