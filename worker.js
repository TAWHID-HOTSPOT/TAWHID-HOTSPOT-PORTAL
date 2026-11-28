const SECRET_CODE = "paid_300";
const WIFI_SSID = "TAWHID";
const WIFI_PASS = "TAWHID_SARKAR";

const HTML = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TAWHID (HOTSPOT)</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      background: #090d16;
      color: #f8fafc;
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .box {
      width: 100%;
      max-width: 380px;
      background: #111827;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 20px;
    }
    .title {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .sub {
      font-size: 12px;
      color: #94a3b8;
      margin-bottom: 18px;
    }
    .plan-card {
      background: #0b101b;
      border: 1px solid rgba(56, 189, 248, 0.35);
      border-radius: 12px;
      padding: 14px;
      cursor: pointer;
      transition: 0.15s ease;
    }
    .plan-card:hover {
      border-color: #38bdf8;
      background: #0f172a;
    }
    .plan-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
    }
    .plan-name { font-size: 15px; font-weight: 700; }
    .plan-price { font-size: 16px; font-weight: 800; color: #38bdf8; }
    .plan-hint { font-size: 12px; color: #94a3b8; }

    .code-area {
      display: none;
      margin-top: 14px;
      padding-top: 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .code-area.show { display: block; }
    .label {
      display: block;
      font-size: 12px;
      color: #cbd5e1;
      margin-bottom: 8px;
    }
    input {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: #090d16;
      color: #fff;
      font-size: 14px;
      outline: none;
    }
    input:focus { border-color: #38bdf8; }
    .error {
      color: #f87171;
      font-size: 12px;
      margin-top: 6px;
      display: none;
    }
    .result {
      display: none;
      margin-top: 14px;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.4);
      border-radius: 12px;
      padding: 12px;
      font-size: 13px;
      line-height: 1.7;
    }
    .result.show { display: block; }
    .wifi-val {
      font-family: monospace;
      font-weight: 700;
      color: #34d399;
    }
  </style>
</head>
<body>
  <div class="box">
    <div class="title">TAWHID (HOTSPOT)</div>
    <div class="sub">নিচের প্ল্যানে ক্লিক করে সিক্রেট কোড দিন</div>

    <div class="plan-card" onclick="openCodeBox()">
      <div class="plan-top">
        <span class="plan-name">১ মাস প্ল্যান</span>
        <span class="plan-price">৳৩০০</span>
      </div>
      <div class="plan-hint">ক্লিক করুন এবং আপনার ক্রয় করা সিক্রেট কোড লিখুন</div>
    </div>

    <div id="codeArea" class="code-area">
      <label for="secretInput" class="label">তোমার ক্রয় করা সেই সিক্রেট কোডটা এখানে দাও (Enter চাপুন)</label>
      <input
        type="password"
        id="secretInput"
        placeholder="সিক্রেট কোড লিখে Enter দিন..."
        onkeydown="handleEnter(event)"
      >
      <div id="errText" class="error">ভুল সিক্রেট কোড! আবার চেষ্টা করুন।</div>
    </div>

    <div id="wifiResult" class="result">
      <div>Wi-Fi নাম: <span id="ssidOut" class="wifi-val"></span></div>
      <div>Wi-Fi পাসওয়ার্ড: <span id="passOut" class="wifi-val"></span></div>
    </div>
  </div>

  <script>
    const SECRET_CODE = ${JSON.stringify(SECRET_CODE)};
    const WIFI_SSID = ${JSON.stringify(WIFI_SSID)};
    const WIFI_PASS = ${JSON.stringify(WIFI_PASS)};

    function openCodeBox() {
      document.getElementById("codeArea").classList.add("show");
      document.getElementById("secretInput").focus();
    }

    function handleEnter(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        const val = document.getElementById("secretInput").value.trim();
        const err = document.getElementById("errText");
        const res = document.getElementById("wifiResult");

        if (val === SECRET_CODE) {
          err.style.display = "none";
          document.getElementById("ssidOut").textContent = WIFI_SSID;
          document.getElementById("passOut").textContent = WIFI_PASS;
          res.classList.add("show");
        } else {
          res.classList.remove("show");
          err.style.display = "block";
        }
      }
    }
  </script>
</body>
</html>`;

export default {
  async fetch() {
    return new Response(HTML, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store, no-cache, must-revalidate"
      }
    });
  }
};
