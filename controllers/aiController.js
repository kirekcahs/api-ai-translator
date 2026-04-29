import OpenAI from "openai";

export const getAIresponse = async (req, res) => {
  const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
  });

  const messages = [
    {
      role: "system",
      content: `Only repeat what the user says but in the language of French`,
    },
    {
      role: "user",
      content: `Hello neighbor!`,
    },
  ];

  try {
    const response = await openai.chat.completions.create({
      model: process.env.AI_MODEL,
      messages,
    });

    res.status(200).json({ message: "OK", response });
  } catch (err) {
    console.log("Message: ", err);
  }
};
