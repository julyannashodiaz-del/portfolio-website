function login() {
  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;
  let msg = document.getElementById("loginMsg");

  if (user === "admin" && pass === "1234") {
    msg.innerText = "Login Successful!";
    msg.style.color = "green";
  } else {
    msg.innerText = "Invalid credentials!";
    msg.style.color = "red";
  }
}