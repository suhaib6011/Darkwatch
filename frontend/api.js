export const addKeyword = async (keyword) => {
  const response = await fetch("http://localhost:3000/add-keyword", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ keyword }),
  });
  return response.json();
};

export const getFindings = async () => {
  const response = await fetch("http://localhost:3000/findings");
  return response.json();
};