import { useParams } from "react-router-dom";
import Box from "../components/Box";

function NestedBoxes() {
  const { number } = useParams();

  const levels = parseInt(number);

  if (isNaN(levels) || levels < 1) {
    return (
      <h2
        style={{
          textAlign: "center",
          color: "red",
          marginTop: "50px",
        }}
      >
        Please enter a number greater than 0
      </h2>
    );
  }

  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          color: "#444",
        }}
      >
        🎨 Nested Color Boxes
      </h1>

      <Box level={levels} />
    </div>
  );
}

export default NestedBoxes;