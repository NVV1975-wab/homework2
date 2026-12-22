import { replaceComments } from "./comments.js";
import { renderComments } from "./render.js";
import { initFormListeners } from "./handlers.js";
import { fetchComments } from "./api.js";

initFormListeners();
renderComments();

fetchComments()
  .then((loadedComments) => {
    replaceComments(loadedComments);
    renderComments();
  })
  .catch((error) => {
    console.error(error);
    alert(
      "Не удалось загрузить комментарии. Проверьте имя-фамилию в api.js и откройте страницу через Live Server."
    );
  });