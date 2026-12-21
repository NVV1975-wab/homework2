import { comments } from "./comments.js";
import { renderComments } from "./render.js";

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

function formatDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}.${month}.${year} ${hours}:${minutes}`;
}

export function initFormListeners() {
  const nameInput = document.querySelector(".add-form-name");
  const commentInput = document.querySelector(".add-form-text");
  const addButton = document.querySelector(".add-form-button");

  addButton.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const text = commentInput.value.trim();

    if (!name || !text) {
      return;
    }

    comments.push({
      name,
      date: formatDate(new Date()),
      text,
      likes: 0,
      isLiked: false,
    });

    nameInput.value = "";
    commentInput.value = "";
    renderComments();
  });
}