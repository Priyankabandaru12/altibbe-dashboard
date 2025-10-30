import { aiInsights } from "../data/mockData";

export default function Products() {
  return (
    <div>
      <h2>Product Management</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Score</th>
            <th>Flags</th>
          </tr>
        </thead>
        <tbody>
          {aiInsights.map((item, i) => (
            <tr key={i}>
              <td>{item.productName}</td>
              <td>{item.score}</td>
              <td>{item.flags.length ? item.flags.join(", ") : "None"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
