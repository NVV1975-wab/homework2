export const comments = [];

export function replaceComments(newComments) {
  comments.length = 0;

  for (const comment of newComments) {
    comments.push(comment);
  }
}