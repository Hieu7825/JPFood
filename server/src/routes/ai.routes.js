const router = require("express").Router();
const { protect } = require("../middleware/auth.middleware");

router.post("/translate", protect, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim())
      return res
        .status(400)
        .json({ message: "翻訳するテキストを入力してください" });

    if (!process.env.ANTHROPIC_API_KEY)
      return res.status(500).json({ message: "AI翻訳が設定されていません" });

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1024,
        messages: [
          {
            role: "user",
            content: `以下のベトナム語テキストを、日本人レストランユーザー向けに自然で魅力的な日本語に翻訳してください。翻訳文のみを返してください。余分な説明は不要です。\n\n${text}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return res
        .status(500)
        .json({ message: "翻訳APIエラー: " + err.error?.message });
    }

    const data = await response.json();
    const translated = data.content?.[0]?.text || "";
    res.json({ translated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
