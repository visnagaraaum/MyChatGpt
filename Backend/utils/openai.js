import 'dotenv/config';

const airesponce = async (message) => {
     try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: message,
                },
              ],
            },
          ],
        }),
      }
    );

//    const data = await response.json();

// const reply =
//   data?.candidates?.[0]?.content?.parts?.[0]?.text;

// return reply;

const data = await response.json();

console.log("Gemini Response:");
console.log(JSON.stringify(data, null, 2));

const reply =
  data?.candidates?.[0]?.content?.parts?.[0]?.text ||
  "No response received from AI";

return reply;



  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Something went wrong",
    });
  }
}

export default airesponce;