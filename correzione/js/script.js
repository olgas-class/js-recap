// const loadButton = document.querySelector("#load");

const formElem = document.querySelector("form");
const numInput = document.getElementById("num-emails");

getEmails(10);

formElem.addEventListener("submit", function (event) {
  event.preventDefault();
  const numEmail = parseInt(numInput.value);
  getEmails(numEmail);
});

// loadButton.addEventListener("click", function () {
//   getEmails(10);
// });

// Functions
function getEmails(num) {
  const emailsArray = [];
  for (let i = 0; i < num; i++) {
    axios
      .get("https://flynn.boolean.careers/exercises/api/random/mail")
      .then((resp) => {
        const email = resp.data.response;
        emailsArray.push(email);
        if (emailsArray.length === num) {
          printEmails(emailsArray);
        }
      });
  }
}

function printEmails(array) {
  const listElem = document.querySelector("ul");
  let listString = "";
  array.forEach(function (element) {
    listString += `<li>${element}</li>`;
  });
  listElem.innerHTML = listString;
}
