import { comments } from "./comments.js";
import { initLikeListeners, initReplyListeners } from "./handlers.js";

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderComments() {
  const commentsList = document.querySelector(".comments");

  commentsList.innerHTML = comments
    .map((comment, index) => {
      const activeClass = comment.isLiked ? "-active-like" : "";
      const safeName = escapeHtml(comment.name);
      const safeComment = escapeHtml(comment.text).replaceAll("\n", "<br>");

      return `
        <li class="comment" data-index="${index}">
          <div class="comment-header">
            <div>${safeName}</div>
            <div>${comment.date}</div>
          </div>
          <div class="comment-body">
            <div class="comment-text">
              ${safeComment}
            </div>
          </div>
          <div class="comment-footer">
            <div class="likes">
              <span class="likes-counter">${comment.likes}</span>
              <button class="like-button ${activeClass}" data-index="${index}"></button>
            </div>
          </div>
        </li>
      `;
    })
    .join("");

  initLikeListeners();
  initReplyListeners();
}