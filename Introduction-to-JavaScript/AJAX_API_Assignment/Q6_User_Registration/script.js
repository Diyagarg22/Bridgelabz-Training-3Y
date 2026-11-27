const API_URL = "http://localhost:3006/users";
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");
const submitButton = document.getElementById("submitButton");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();

  if (!name || !email) {
    message.className = "error";
    message.textContent = "Please enter both name and email.";
    return;
  }

  submitButton.disabled = true;
  message.className = "";
  message.textContent = "Checking email...";

  try {
    // Check whether the email is already present before creating a user.
    const checkResponse = await axios.get(API_URL, {
      params: { email: email }
    });

    if (checkResponse.data.length > 0) {
      message.className = "error";
      message.textContent = "Email already registered.";
      return;
    }

    await axios.post(API_URL, { name: name, email: email });
    message.className = "";
    message.textContent = "Registration successful!";
    form.reset();
  } catch (error) {
    message.className = "error";
    message.textContent = "Registration failed. Please check that JSON Server is running.";
  } finally {
    submitButton.disabled = false;
  }
});
