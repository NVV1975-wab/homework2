import { replaceComments } from "./comments.js";
import { renderComments, renderLoading } from "./render.js";
import { initFormListeners } from "./handlers.js";
import { fetchComments } from "./api.js";

initFormListeners();
renderLoading();

fetchComments()
  .then((loadedComments) => {
    replaceComments(loadedComments);
    renderComments();
  })
  .catch((error) => {
    const commentsList = document.querySelector(".comments");
    commentsList.textContent =
      "Не удалось загрузить комментарии. Обновите страницу.";
    console.error(error);
  });