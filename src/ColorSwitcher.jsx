import { useState } from "react";

const ColorSwitcher = () => {
  const colors = ["red", "blue", "purple", "black", "green", "yellow"];
  const [index, setIndex] = useState(0);
  function handleClick() {
    setIndex(index + 1);
  }
  return (
    <div onClick={handleClick} style={{ backgroundColor: colors[index % 6] }}>
      <h1>Нажми на блок</h1>
    </div>
  );
};

export default ColorSwitcher;
