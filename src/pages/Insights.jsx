import { aiInsights } from "../data/mockData";
import RadialGauge from "../components/RadialGauge";

export default function Insights() {
  return (
    <div>
      <h2>AI Insights</h2>
      <div className="stats-grid">
        {aiInsights.map((item, i) => (
          <div key={i} className="insight-card">
            <h3>{item.productName}</h3>
            <RadialGauge value={item.score} />
            <p>{item.explanation}</p>
            <ul>
              {item.suggestions.map((s, j) => (
                <li key={j}> {s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
