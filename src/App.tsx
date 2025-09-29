import { useState } from "react";
import { Button } from "./components/ui/button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col justify-center items-center gap-2 h-screen w-screen">
      <p>Hit {count}</p>
      <Button onClick={() => setCount(count + 1)}>Hit Me! </Button>
    </div>
  );
}

export default App;
