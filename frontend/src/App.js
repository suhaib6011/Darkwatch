import React, { useState, useEffect } from "react";
import { addKeyword, getFindings, mockPush } from "./api";

function App() {
  const [keyword, setKeyword] = useState("");
  const [findings, setFindings] = useState([]);

  const handleAddKeyword = async () => {
    if(keyword) {
      await addKeyword(keyword);
      setKeyword("");
      alert("Keyword added!");
    }
  };

  const fetchFindings = async () => {
    const data = await getFindings();
    setFindings(data);
  };

  useEffect(() => {
    fetchFindings();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>DarkWatch Dashboard</h2>
      <input 
        value={keyword} 
        onChange={e => setKeyword(e.target.value)} 
        placeholder="Enter keyword" 
      />
      <button onClick={handleAddKeyword}>Add Keyword</button>

      <h3>Findings</h3>
      <ul>
        {findings.map((f, i) => (
          <li key={i}><strong>{f.keyword}</strong>: {f.snippet}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;