const form = document.querySelector('.login form');
const userInput = form.querySelector('input');
const passInput = form.querySelectorAll('input')[1];
const submitBtn = form.querySelector('button');
const newAccount = document.getElementById('new');

async function login(event) {
  const responce = await fetch('/api/credentials/', {
    headers: {
      'Accept': 'application/json'
      //   'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      username: userInput.value,
      password: passInput.value
    })
  });
  const result = await responce.json();
  // TODO
  if (!result.ok) {
    if (result.error != null) {
      event.preventDefault();
      const error = document.createElement('p');
      error.classList.add('responce');
      error.textContent = result.error;
      form.appendChild(error);
    };
  } else {
    sessionStorage.setItem("decklist_username", userInput.value);
    window.location.href(sessionStorage.getItem("decklist_redirect"));
    sessionStorage.removeItem("decklist_redirect");
  }
}

async function createAccount(event) {
  const responce = await fetch('/api/credentials/', {
    method: 'POST',
    body: JSON.stringify({
      username: userInput.value,
      password: passInput.value
    })
  });
  result = await responce.json();
  if (!result.ok) {
    if (result.error != null) {
      event.preventDefault();
      const error = document.createElement('p');
      error.classList.add('responce');
      error.textContent = result.error;
      form.appendChild(error);
    }
  } else {
    document.title.textContent = "Login";
    userInput.textContent = '';
    passInput.textContent = '';
    form.method = 'get';
  }
}

submitBtn.addEventListener("click", event => {
  if (form.method === 'get') { login(event); return; }
  if (form.method === 'post') { createAccount(event); return; }

  const error = document.createElement('p');
  error.classList.add('responce');
  error.textContent = "Bad Method";
  form.appendChild(error);
});

newAccount.addEventListener("click", event => {
  document.title.textContent = "Create Account";
  userInput.textContent = '';
  passInput.textContent = '';
  form.method = 'post';
})