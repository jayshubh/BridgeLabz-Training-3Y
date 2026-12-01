const apiUrl = "http://localhost:3006/users";
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";

  const user = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value,
  };

  try {
    const existingUsers = await axios.get(apiUrl, {
      params: { email: user.email },
    });

    if (existingUsers.data.length > 0) {
      message.textContent = "Email already registered.";
      return;
    }

    await axios.post(apiUrl, user);
    message.textContent = "Registration successful.";
    form.reset();
  } catch (error) {
    message.textContent = "Unable to register user.";
  }
});
