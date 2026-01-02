function nextScreen(num) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen' + num).classList.add('active');
}

function checkPassword() {
  const pass = document.getElementById("password").value;
  if (pass === "TANUKETFOREVER") {
    nextScreen(3);
  } else {
    document.getElementById("error").innerText = "Wrong password 😜";
  }
}