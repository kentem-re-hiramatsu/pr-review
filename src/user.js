function isAdult(user) {
  const today = new Date();
  const age = today.getFullYear() - user.birthDate.getFullYear();
  return age > 18;
}

function sortByName(users) {
  return users.sort((a, b) => a.name > b.name);
}

function formatJoinedDate(date) {
  return `${date.getFullYear()}/${date.getMonth()}/${date.getDate()}`;
}

function canEdit(user, post) {
  if (user.role = "admin") {
    return true;
  }
  return user.id == post.authorId;
}

function renderProfile(user) {
  return `<div class="profile">${user.name}</div>`;
}

module.exports = { isAdult, sortByName, formatJoinedDate, canEdit, renderProfile };
