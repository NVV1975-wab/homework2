
      "use strict";

      const commentsList = document.querySelector(".comments");
      const nameInput = document.querySelector(".add-form-name");
      const commentInput = document.querySelector(".add-form-text");
      const addButton = document.querySelector(".add-form-button");

      const comments = [
        {
          name: "Глеб Фокин",
          date: "12.02.22 12:18",
          text: "Это будет первый комментарий на этой странице",
          likes: 3,
          isLiked: false,
        },
        {
          name: "Варвара Н.",
          date: "13.02.22 19:22",
          text: "Мне нравится как оформлена эта страница! ❤",
          likes: 75,
          isLiked: true,
        },
      ];

      let userName = "";
      let commentText = "";

      function escapeHtml(text) {
        return String(text)
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#39;");
      }

      function initLikeListeners() {
        const likeButtons = document.querySelectorAll(".like-button");

        for (const likeButton of likeButtons) {
          likeButton.addEventListener("click", (event) => {
            event.stopPropagation();

            const index = Number(likeButton.dataset.index);
            const targetComment = comments[index];

            if (targetComment.isLiked) {
              targetComment.likes -= 1;
              targetComment.isLiked = false;
            } else {
              targetComment.likes += 1;
              targetComment.isLiked = true;
            }

            renderComments();
          });
        }
      }

      function initReplyListeners() {
        const commentCards = document.querySelectorAll(".comment");

        for (const card of commentCards) {
          card.addEventListener("click", (event) => {
            if (event.target.closest(".like-button")) {
              return;
            }

            const index = Number(card.dataset.index);
            const targetComment = comments[index];

            commentInput.value =
              "> " + targetComment.name + ": " + targetComment.text + "\n\n";
            commentInput.focus();
            updateForm();
          });
        }
      }

      function renderComments() {
        const commentsHtml = comments
          .map((comment, index) => {
            const activeClass = comment.isLiked ? "-active-like" : "";
            const safeName = escapeHtml(comment.name);
            const safeComment = escapeHtml(comment.text).replace(/\r?\n/g, "<br>");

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
                    <button
                      class="like-button ${activeClass}"
                      data-index="${index}"
                      type="button"
                      aria-label="Поставить лайк"
                    ></button>
                  </div>
                </div>
              </li>
            `;
          })
          .join("");

        commentsList.innerHTML = commentsHtml;
        initLikeListeners();
        initReplyListeners();
      }

      function updateForm() {
        userName = nameInput.value.trim();
        commentText = commentInput.value.trim();
        addButton.disabled = userName === "" || commentText === "";
      }

      nameInput.addEventListener("input", updateForm);
      commentInput.addEventListener("input", updateForm);

      addButton.addEventListener("click", () => {
        updateForm();

        if (userName === "" || commentText === "") {
          return;
        }

        const now = new Date();
        const day = String(now.getDate()).padStart(2, "0");
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const year = String(now.getFullYear()).slice(-2);
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        const dateTime = day + "." + month + "." + year + " " + hours + ":" + minutes;

        comments.push({
          name: userName,
          date: dateTime,
          text: commentText,
          likes: 0,
          isLiked: false,
        });

        renderComments();

        nameInput.value = "";
        commentInput.value = "";
        updateForm();
        nameInput.focus();
      });

      renderComments();
      updateForm();
