const API_URL = "https://wedev-api.sky.pro/api/v1/NovikNatalia/comments";

function formatDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}.${month}.${year} ${hours}:${minutes}`;
}

function mapComment(apiComment) {
  const authorName =
    apiComment.author && apiComment.author.name
      ? apiComment.author.name
      : apiComment.name || "";

  return {
    name: authorName,
    date: formatDate(new Date(apiComment.date)),
    text: apiComment.text || "",
    likes: apiComment.likes || 0,
    isLiked: Boolean(apiComment.isLiked),
  };
}

export function fetchComments() {
  return fetch(API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Не удалось загрузить комментарии");
      }

      return response.json();
    })
    .then((data) => {
      const apiComments = data.comments || [];
      return apiComments.map(mapComment);
    });
}

export function postComment({ name, text }) {
  return fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      name,
      text,
    }),
  }).then((response) => {
    if (response.status === 400) {
      return response.json().then((data) => {
        throw new Error(
          data.error || "Имя и текст должны быть не короче 3 символов"
        );
      });
    }

    if (response.status === 500) {
      throw new Error("Сервер сломался, попробуй позже");
    }

    if (!response.ok) {
      throw new Error("Не удалось добавить комментарий");
    }

    return true;
  });
}