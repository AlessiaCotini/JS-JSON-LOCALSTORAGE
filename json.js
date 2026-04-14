const firstname = document.getElementById("name");
const surname = document.getElementById("surname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmpassword = document.getElementById("confirmpassword");
const saveButton = document.getElementById("saveButton");
const deleteButton = document.getElementById("deleteButton");
const form = document.getElementById("form");
const userDiv = document.getElementById("userDiv");

saveButton.addEventListener("click", function (e) {
  e.preventDefault();
  if (password.value === confirmpassword.value) {
    localStorage.setItem("user", firstname.value);
    const saved = localStorage.getItem("user");
    console.log(saved);
    form.reset();
    const userName = document.createElement("p");
    userName.innerText = saved;
    userDiv.appendChild(userName);
  } else {
    alert("Check your password!");
  }
});
deleteButton.addEventListener("click", function (e) {
  e.preventDefault();
  localStorage.removeItem("user");
  form.reset();
});

let time = sessionStorage.getItem("contatore");
const contatore = document.getElementById("contatore");
const timer = function () {
  time++;
  contatore.innerText = time;
  sessionStorage.setItem("contatore", time);
};
setInterval(timer, 1000);
