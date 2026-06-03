import { useParams } from "react-router-dom";
import Box from "../components/Box";

function NestedBoxes() {
  const { number } = useParams();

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

      <Box level={parseInt(number)} />
    </div>
  );
}

export default NestedBoxes;