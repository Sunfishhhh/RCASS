const bannedWords = [
  "violence",
  "explicit",
  "hate",
  "porn",
  "drugs",
  "terror",
];

exports.scanContent = (text) => {
  const lowerText = text.toLowerCase();

  for (const word of bannedWords) {
    if (lowerText.includes(word)) {
      return {
        flagged: true,
        reason: `Contains banned word: ${word}`,
      };
    }
  }

  return {
    flagged: false,
    reason: null,
  };
};
