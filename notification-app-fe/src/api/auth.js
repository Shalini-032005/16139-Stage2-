const AUTH_URL =
  "http://4.224.186.213/evaluation-service/auth";

export async function getAccessToken() {
  const response = await fetch(AUTH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: import.meta.env.VITE_EMAIL,
      name: import.meta.env.VITE_NAME,
      rollNo: import.meta.env.VITE_ROLLNO,
      accessCode: import.meta.env.VITE_ACCESS_CODE,
      clientID: import.meta.env.VITE_CLIENT_ID,
      clientSecret: import.meta.env.VITE_CLIENT_SECRET,
    }),
  });

  if (!response.ok) {
    throw new Error("Authentication failed");
  }

  const data = await response.json();

  return data.access_token;
}