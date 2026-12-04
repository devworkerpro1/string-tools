function capitalise(text) {
  if (typeof text !== "string") {
    throw new TypeError("Expected a string");
  };
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function reverse(text) {
  if (typeof text !== "string") {
    throw new TypeError("Expected a string")
  }

  return [...text].reverse().join("");
}

function countWords(text) {
    if (typeof text !== "string") {
    throw new TypeError("Expected a string")
  };
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function cleanWhitespace(text) {
    if (typeof text !== "string") {
    throw new TypeError("Expected a string")
  };

  return text.trim().replace(/\s+/g, " ");
}


module.exports ={
  capitalize, reverse, countWords, cleanWhitespace
};

