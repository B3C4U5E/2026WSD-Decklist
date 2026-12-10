const form = document.querySelector('.login form');
const { userInput, passInput } = form.querySelectorAll('input');
const submitBtn = form.querySelector('button');

function Hash(password) {
  // TODO: Hash the password
  return password;
}

async function login() {
  const username = userInput.value;
  const password = Hash(passInput.value);
  const responce = await fetch('/api/login', {
    // -- JSON copied/modified from Google AI Overview --
    method: 'GET',
    // headers: {
    //   'Content-Type': 'application/json', // Tell the server you're sending JSON
    // },
    body: JSON.stringify(username, password), // Convert JS object to a JSON string
  });
  const result = responce.json();
  if (result.error != null) {
    const error = document.createElement('p');
    error.classList.add('responce');
    error.textContent = result.error;
    form.appendChild(error);
  }
}

submitBtn.addEventListener("click", login());