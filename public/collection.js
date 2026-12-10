const user = sessionStorage.getItem("decklist_username");
if (!user) {
  sessionStorage.setItem("decklist_redirect", "collection.html");
  window.location.href("login.html");
}

const userField = document.createElement('p');
userField.textContent = user;

document.querySelector('section').appendChild(userField);