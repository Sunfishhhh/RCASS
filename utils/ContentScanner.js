exports.scanResearchContent = async (research) => {
  // Simulated scan rules (placeholder)
  const suspiciousWords = ["hack", "malware", "virus", "pirated"];

  const titleLower = research.title.toLowerCase();

  for (let word of suspiciousWords) {
    if (titleLower.includes(word)) {
      return {
        status: "rejected",
        reason: "Suspicious content detected",
      };
    }
  }

  // If category is unknown, require admin review
  if (research.category === "Other") {
    return {
      status: "pending",
      reason: "Requires manual review",
    };
  }

  // Default safe
  return {
    status: "approved",
    reason: "Content passed automated scan",
  };
};
