const fs = require("fs");

export default function handler(req, res) {
  const { url, apikey } = req.query;

  // load keys
  const data = JSON.parse(fs.readFileSync("keys.json", "utf8"));

  // invalid api key
  if (!apikey || !data.keys.includes(apikey)) {
    return res.status(403).json({
      status: "error",
      result: "Invalid API key",
      madeby: "rtao",
      discord: "https://dsc.gg/rtaobypass"
    });
  }

  // missing url
  if (!url) {
    return res.json({
      status: "error",
      result: "Missing url",
      madeby: "rtao"
    });
  }

  // success (example)
  res.json({
    status: "success",
    input_url: url,
    result: "Bypass successful",
    madeby: "rtao"
  });
}
