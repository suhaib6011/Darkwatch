// C:\Users\Suhaib\Desktop\DarkWatch\frontend\src\api.js
const BASE_URL = "http://localhost:3000";

export async function addKeyword(keyword) {
  const res = await fetch(`${BASE_URL}/add-keyword`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ keyword }),
  });
  return await res.json();
}

export async function getFindings() {
  const res = await fetch(`${BASE_URL}/findings`);
  return await res.json();
}

export async function mockPush(keyword, snippet) {
  const res = await fetch(`${BASE_URL}/mock-findings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ keyword, snippet }),
  });
  return await res.json();
}