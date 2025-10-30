import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function RadialGauge({ value }) {
  return (
    <div style={{ width: "100px", margin: "10px auto" }}>
      <CircularProgressbar
        value={value}
        text={`${value}%`}
        styles={buildStyles({
          textColor: "#fff",
          pathColor: value > 75 ? "#22c55e" : value > 50 ? "#facc15" : "#ef4444",
          trailColor: "#334155",
        })}
      />
    </div>
  );
}
