const Connection = require('../connection');
const { OpenAI } = require('openai');
const dotenv = require('dotenv');

dotenv.config();

async function askAI(req, res) {
  const con = await Connection();

  try {
    const { search, user_id } = req.body; // logged-in user ID passed from frontend

    if (!user_id) {
      return res.json({ message: "User not logged in.", status: false });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    // 1️⃣ Database schema reference for AI
    const schema = {
      users: ["user_id", "username", "email", "full_name", "bio", "profile_pic", "website", "created_at"],
      posts: ["post_id", "author_user_id", "caption", "media_url", "created_at"],
      post_likes: ["post_id", "user_id", "liked_at"],
      followers: ["follower_id", "following_id", "followed_at"],
      stories: ["story_id", "user_id", "media_type", "media_url", "created_at", "expires_at"],
      messages: ["message_id", "sender_id", "receiver_id", "text_content", "media_url", "created_at"],
    };

    // 2️⃣ Prompt AI to generate SQL, including user context
    const tablePrompt = `
      You are a MySQL assistant.
      Database schema: ${JSON.stringify(schema, null, 2)}.

      Logged-in user ID: ${user_id}

      User request: "${search}"

      - Generate a valid SQL query that answers the user's request.
      - Use proper JOINs if needed.
      - Automatically filter queries by the logged-in user where appropriate (e.g., "my posts" → author_user_id = ${user_id}).
      - Return ONLY the SQL query (no explanation, no markdown, no backticks).
      - Make sure the query is executable in MySQL.
    `;

    const detect = await client.responses.create({
      model: "gpt-4o-mini",
      input: [
        { role: "system", content: "You are a helpful SQL assistant." },
        { role: "user", content: tablePrompt },
      ],
    });

    // 3️⃣ Clean AI output
    let sqlQuery = detect.output_text.replace(/```sql|```/gi, "").trim();
    console.log("🧩 AI generated query:", sqlQuery);

    // 4️⃣ Execute the SQL safely
    let tableData = [];
    let queryType = sqlQuery.trim().split(" ")[0].toUpperCase();

    try {
      const [result] = await con.execute(sqlQuery);

      if (queryType === "SELECT") {
        tableData = result;
      } else if (["UPDATE", "DELETE", "INSERT"].includes(queryType)) {
        tableData = {
          affectedRows: result.affectedRows,
          changedRows: result.changedRows || 0,
          insertId: result.insertId || null,
        };
      }
    } catch (err) {
      console.error("Error executing AI SQL:", err.message);
      return res.json({
        message: "Failed to execute AI-generated SQL.",
        query_attempted: sqlQuery,
        error: err.message,
        status: false,
      });
    }

    // 5️⃣ Ask AI to generate human-readable response
    let aiPrompt;
    if (tableData.affectedRows !== undefined) {
      aiPrompt = `The query affected ${tableData.affectedRows} row(s). Answer the user's request in a natural and clear way: ${search}`;
    } else if (tableData.length) {
      aiPrompt = `Here is the result of your request:\n${JSON.stringify(tableData, null, 2)}\n\nAnswer the user's request in a natural and clear way: ${search}`;
    } else {
      aiPrompt = `No data was returned from your request, but answer the user as best as possible: ${search}`;
    }

    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: [
        {
          role: "system",
          content: "You are a social media data assistant. Use the database data to answer naturally and clearly.",
        },
        { role: "user", content: aiPrompt },
      ],
    });

    const answer = response.output_text;

    // 6️⃣ Return the final response
    return res.json({
      message: "AI response generated successfully",
      query_used: sqlQuery,
      ai_answer: answer,
      sample_data: tableData,
      status: true,
    });

  } catch (error) {
    console.error(error);
    return res.json({ message: error.message, status: false });
  } finally {
    if (con) await con.end();
  }
}

module.exports = {
  askAI
};
