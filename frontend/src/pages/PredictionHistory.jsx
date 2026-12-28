import { useEffect, useState } from "react";
import axios from "axios";
function PredictionHistory() {

  const [history, setHistory] = useState([]);

useEffect(() => {
  async function fetchData() {
    try {
      const response = await axios.get(
        "http://localhost:8000/predictions/"
      );

      console.log("API Response:", response.data);

      setHistory(response.data);

    } catch (err) {
      console.error("Error fetching predictions:", err);
    }
  }

  fetchData();
}, []);

  return (
    <div>
      <h2>Prediction History</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Living Area</th>
            <th>Quality</th>
            <th>Predicted Price</th>
          </tr>
        </thead>

<tbody>
  {history.length === 0 ? (
    <tr>
      <td colSpan="4">No prediction history found.</td>
    </tr>
  ) : (
    history.map((item, index) => (
      <tr key={item.id || index}>
        <td>{index + 1}</td>
        <td>{item.GrLivArea}</td>
        <td>{item.OverallQuality}</td>
        <td>
          ${Number(item.Prediction).toLocaleString("en-US")}
        </td>
      </tr>
    ))
  )}
</tbody>
      </table>

    </div>
  );
}

export default PredictionHistory;