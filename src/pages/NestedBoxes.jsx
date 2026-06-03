import { useParams } from "react-router-dom";
import Box from "../components/Box";

function NestedBoxes() {
  const { number } = useParams();

  const levels = parseInt(number) || 3;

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