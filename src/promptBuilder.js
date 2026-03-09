function buildPrompt(transcript, slides, learningOutcomes) {
  // Combine everything into one string
  const prompt = `
You are an expert note-taker. Using the following information, create comprehensive lecture notes that fully cover all content and organize them according to the learning outcomes.

--- Transcript ---
${transcript}

--- Slides ---
${slides}

--- Learning Outcomes ---
${learningOutcomes}

Please organize the notes clearly. Use headings, subheadings, and bullet points as appropriate, matching the learning outcomes.
`;

  return prompt;
}

module.exports = buildPrompt;