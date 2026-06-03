import { useState } from "react";

function Box({ level, inheritedColor = "white" }) {
  const [ownColor, setOwnColor] = useState(null);
  const [input, setInput] = useState("");

  const currentColor = ownColor || inheritedColor;

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setOwnColor(input.trim().replaceAll(" ", ""));
    }
  };

  return (
    <div
      style={{
        border: "2px solid black",
        padding: "20px",
        margin: "15px",
        backgroundColor: currentColor,
      }}
    >
      <h3>~Level {level}</h3>

      <input
        type="text"
        list="colors"
        placeholder="Enter color"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <datalist id="colors">
        <option value="red" />
        <option value="blue" />
        <option value="green" />
        <option value="yellow" />
        <option value="pink" />
        <option value="purple" />
        <option value="orange" />
        <option value="black" />
        <option value="white" />
        <option value="gray" />
        <option value="lightblue" />
        <option value="lightgreen" />
        <option value="lavender" />
        <option value="coral" />
        <option value= "turquoise"/>
        <option value="peachpuff" />
        <option value="mistyrose" />
      </datalist>

      {level > 1 && (
        <Box
          level={level - 1}
          inheritedColor={currentColor}
        />
      )}
    </div>
  );
}

export default Box;