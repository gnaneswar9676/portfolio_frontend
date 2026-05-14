const BASE_URL =
"http://localhost:5000/api";

export async function fetchWithAuth(
  endpoint,
  options = {}
) {

  const token =
  localStorage.getItem(
    "token"
  );

  const response =
  await fetch(

    `${BASE_URL}${endpoint}`,

    {

      ...options,

      headers: {

        "Content-Type":
        "application/json",

        Authorization:
        `Bearer ${token}`,

        ...(options.headers || {}),
      },
    }
  );


  return response.json();
}