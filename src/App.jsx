import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("olive");
  return (
    <>
      <div
        className="w-full h-screen duration-200"
        style={{ backgroundColor: color }}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
          <div className="flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-2 rounded-3xl">
            <button
              onClick={() => setColor("red")}
              style={{ backgroundColor: "red" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Red
            </button>
            <button
              onClick={() => setColor("blue")}
              style={{ backgroundColor: "blue" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Blue
            </button>
            <button
              onClick={() => setColor("green")}
              style={{ backgroundColor: "green" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Green
            </button>
            <button
              onClick={() => setColor("purple")}
              style={{ backgroundColor: "purple" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Purple
            </button>
            <button
              onClick={() => setColor("pink")}
              style={{ backgroundColor: "pink" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Pink
            </button>
            <button
              onClick={() => setColor("yellow")}
              style={{ backgroundColor: "yellow" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Yellow
            </button>
            <button
              onClick={() => setColor("orange")}
              style={{ backgroundColor: "orange" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Orange
            </button>
            <button
              onClick={() => setColor("violet")}
              style={{ backgroundColor: "violet" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Violet
            </button>
            <button
              onClick={() => setColor("magenta")}
              style={{ backgroundColor: "magenta" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Magenta
            </button>
            <button
              onClick={() => setColor("plum")}
              style={{ backgroundColor: "plum" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Plum
            </button>
            <button
              onClick={() => setColor("teal")}
              style={{ backgroundColor: "teal" }}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            >
              Teal
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
