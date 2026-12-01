const baseUrl = "http://localhost:3004";

async function loadDashboard() {
  try {
    const [users, orders, products] = await Promise.all([
      fetch(`${baseUrl}/users`).then((response) => {
        if (!response.ok) throw new Error("Users failed");
        return response.json();
      }),
      fetch(`${baseUrl}/orders`).then((response) => {
        if (!response.ok) throw new Error("Orders failed");
        return response.json();
      }),
      fetch(`${baseUrl}/products`).then((response) => {
        if (!response.ok) throw new Error("Products failed");
        return response.json();
      }),
    ]);

    document.getElementById("users").textContent = users.length;
    document.getElementById("orders").textContent = orders.length;
    document.getElementById("products").textContent = products.length;
  } catch (error) {
    document.getElementById("warning").textContent = "Some data could not be loaded.";
    document.getElementById("warning").className = "warning";
  }
}

loadDashboard();
