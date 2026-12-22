import { comments, replaceComments } from "./comments.js";
import { renderComments } from "./render.js";
import { fetchComments, postComment } from "./api.js";

export function initLikeListeners() {
  const likeButtons = document.querySelectorAll(".like-button");

  for (const likeButton of likeButtons) {
    likeButton.addEventListener("click", (event) => {
      event.stopPropagation();

      const index = Number(likeButton.dataset.index);
      const comment = comments[index];

      comment.isLiked = !comment.isLiked;
      comment.likes += comment.isLiked ? 1 : -1;

      renderComments();
    });
  }
}

export function initReplyListeners() {
  const commentElements = document.querySelectorAll(".comment");
  const commentInput = document.querySelector(".add-form-text");

  for (const commentElement of commentElements) {
    commentElement.addEventListener("click", () => {
      const index = Number(commentElement.dataset.index);
      const comment = comments[index];

      commentInput.value = `> ${comment.name}: ${comment.text}\n`;
      commentInput.focus();
    });
  }
}

export function initFormListeners() {
  const nameInput = document.querySelector(".add-form-name");
  const commentInput = document.querySelector(".add-form-text");
  const addButton = document.querySelector(".add-form-button");

  addButton.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const text = commentInput.value.trim();

    if (name.length < 3 || text.length < 3) {
      alert("Имя и текст должны быть не короче 3 символов");
      return;
    }

    addButton.disabled = true;
    addButton.textContent = "Написать";

    postComment({ name, text })
      .catch((error) => {
        if (error.message === "Сервер сломался, попробуй позже") {
          return postComment({ name, text });
        }

        throw error;
      })
      .then(() => fetchComments())
      .then((loadedComments) => {
        replaceComments(loadedComments);
        nameInput.value = "";
        commentInput.value = "";
        renderComments();
      })
      .catch((error) => {
        alert(error.message);
      })
      .finally(() => {
        addButton.disabled = false;
        addButton.textContent = "Написать";
      });
  });
}