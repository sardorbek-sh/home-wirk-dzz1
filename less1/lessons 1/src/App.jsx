import { useState } from "react";
import Num from "./Num";
import Btn from "./Btn";

export default function App() {
  const [num, setNum] = useState(0);

  return (
    <div className="App flex flex-col items-center justify-center min-h-screen gap-6">
      <Num num={num} />
      <Btn num={num} setNum={setNum} />
    </div>
  );
}
