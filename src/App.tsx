import { useState } from "react";
import Addition from "./Addition";

function App() {

  const [state, setState] = useState("default")
  return (
    <div className="App">
      <h1>App started</h1>
      <input
        onChange={(event) => {
          console.log(event.target.value);
          setState(event.target.value);

        }}
      />
      <h1>{state}</h1>
      <h2>{state}</h2>
      <hr />

      <Addition />
      <h1>App ended</h1>

    </div>
  );
}

export default App;
