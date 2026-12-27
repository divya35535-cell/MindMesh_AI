document.getElementById("loginForm")
  .addEventListener("submit", function (event) {

    event.preventDefault();

    sessionStorage.setItem("mindmeshLoggedIn", "true");

    window.location.href = "index.html";
  });