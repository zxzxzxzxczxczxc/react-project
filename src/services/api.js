const API_URL = "https://fakestoreapi.com/products";

async function request(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Не удалось загрузить данные с сервера");
  }
  return response.json();
}

export function getProducts() {
  return request(API_URL);
}

export function getProductById(id) {
  return request(`${API_URL}/${id}`);
}
