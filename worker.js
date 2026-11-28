const WIFI_CONFIG = {
  brandName: "TAWHID (HOTSPOT)",
  ssid: "TAWHID_HOTSPOT_5G",
  password: "CHANGE_THIS_WIFI_PASSWORD_123",
  packageName: "১ মাস পাস",
  price: 300,
  days: 30,
  bkashNumber: "01788964128",
  nagadNumber: "01581521009"
};

const PORTAL_HTML = `<!DOCTYPE html>
<html lang="bn" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TAWHID (HOTSPOT) | ১ মাস Wi-Fi পাস</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@300;400;600;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <script>
    if (window.tailwind) {
      tailwind.config = {
        darkMode: 'class',
        theme: {
          extend: {
            colors: {
              brand: {
                cyan: '#00f2fe',
                violet: '#7928ca',
                pink: '#ff0080',
                bkash: '#e2136e',
                nagad: '#f7941d',
              }
            },
            fontFamily: {
              sans: ['Hind Siliguri', 'Inter', 'sans-serif'],
            }
          }
        }
      };
    }
  </script>
  <style>
    html, body {
      background-color: #020617;
      color: #f1f5f9;
      font-family: 'Hind Siliguri', 'Inter', system-ui, sans-serif;
    }
    .glass-card {
      background: rgba(18, 24, 38, 0.72);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
    }
    .glass-modal {
      background: rgba(11, 15, 25, 0.92);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.15);
    }
    .neon-border-cyan {
      box-shadow: 0 0 18px rgba(0, 242, 254, 0.35);
    }
  </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col justify-between overflow-x-hidden">

  <div class="fixed top-[-10%] left-[-10%] w-[460px] h-[460px] bg-gradient-to-r from-brand-violet/25 to-brand-cyan/25 rounded-full blur-[120px] pointer-events-none"></div>
  <div class="fixed bottom-[-10%] right-[-10%] w-[460px] h-[460px] bg-gradient-to-r from-brand-pink/25 to-purple-800/25 rounded-full blur-[120px] pointer-events-none"></div>

  <!-- HEADER -->
  <header class="w-full max-w-4xl mx-auto p-4 sm:p-6 flex justify-between items-center relative z-10">
    <div class="flex items-center gap-3">
      <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-cyan via-brand-violet to-brand-pink p-[2px]">
        <div class="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
          <i class="fa-solid fa-wifi text-brand-cyan text-lg"></i>
        </div>
      </div>
      <div>
        <h1 class="text-xl sm:text-2xl font-extrabold text-white">
          TAWHID (HOTSPOT) <span class="text-xs text-brand-pink font-semibold px-2 py-0.5 rounded-full bg-brand-pink/10 border border-brand-pink/30">১ মাস পাস</span>
        </h1>
        <p class="text-xs text-slate-400">হাই-স্পিড শেয়ার্ড ওয়াইফাই নেটওয়ার্ক</p>
      </div>
    </div>

    <div id="accessBadge" class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
      <span class="w-2 h-2 rounded-full bg-amber-400"></span>
      <span id="accessBadgeText">পাসওয়ার্ড লকড</span>
    </div>
  </header>

  <!-- MAIN -->
  <main class="w-full max-w-4xl mx-auto px-4 py-4 flex-grow relative z-10">

    <!-- UNLOCKED WIFI PASSWORD CARD -->
    <div id="unlockedCard" class="hidden mb-8 glass-card rounded-3xl p-6 sm:p-8 border-2 border-emerald-400/60">
      <span class="inline-block px-3 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold mb-2">
        মার্চেন্ট পেমেন্ট যাচাইকৃত • ১ মাস পাস সচল
      </span>
      <h2 class="text-2xl font-extrabold text-white mb-1">আপনার Wi-Fi পাসওয়ার্ড প্রস্তুত</h2>
      <p id="verifiedMetaText" class="text-xs text-slate-400 mb-5 font-mono"></p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="bg-slate-950/90 border border-white/10 rounded-2xl p-4">
          <span class="text-xs text-slate-400 block mb-1">Wi-Fi নেটওয়ার্ক (SSID)</span>
          <div class="flex justify-between items-center gap-2">
            <span id="revealedSsid" class="text-base sm:text-lg font-extrabold font-mono text-brand-cyan break-all"></span>
            <button type="button" onclick="copyText(document.getElementById('revealedSsid').innerText, 'Wi-Fi নাম কপি হয়েছে')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white font-bold shrink-0">
              কপি
            </button>
          </div>
        </div>

        <div class="bg-slate-950/90 border border-emerald-400/30 rounded-2xl p-4">
          <span class="text-xs text-slate-400 block mb-1">Wi-Fi পাসওয়ার্ড</span>
          <div class="flex justify-between items-center gap-2">
            <span id="revealedPassword" class="text-base sm:text-lg font-extrabold font-mono text-emerald-400 break-all"></span>
            <button type="button" onclick="copyText(document.getElementById('revealedPassword').innerText, 'Wi-Fi পাসওয়ার্ড কপি হয়েছে')" class="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 text-xs font-extrabold shrink-0">
              কপি করুন
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- SINGLE 1-MONTH PACKAGE CARD -->
    <div class="glass-card rounded-3xl p-6 sm:p-8 border-2 border-brand-cyan/50 neon-border-cyan">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div class="space-y-3 max-w-xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold">
            <i class="fa-solid fa-shield-check"></i> মার্চেন্ট গেটওয়ে যাচাই • ৩০ দিন মেয়াদ
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-white">
            ১ মাস পাস <span class="text-brand-cyan">(৳${WIFI_CONFIG.price})</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
            মার্চেন্ট গেটওয়ের মাধ্যমে পেমেন্ট সম্পন্ন বা সঠিক <strong class="text-white">TrxID / Payment ID</strong> সার্ভারে যাচাই হওয়ার পরই আপনার জন্য সংরক্ষিত <strong class="text-emerald-400">Wi-Fi পাসওয়ার্ড</strong> আনলক হবে। ভুয়া বা অযাচাইকৃত লেনদেনে পাসওয়ার্ড দেখানো হবে না।
          </p>
          <ul class="text-xs text-slate-300 space-y-1.5 pt-1">
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-brand-cyan"></i> মেয়াদ: ৩০ দিন (${WIFI_CONFIG.days} দিন)</li>
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-brand-cyan"></i> অটো-ডিসকানেক্ট নেই — পাসওয়ার্ড পেলে ব্যবহার করতে পারবেন</li>
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-brand-cyan"></i> সার্ভার-সাইড মার্চেন্ট API ভেরিফিকেশন বাধ্যতামূলক</li>
          </ul>
        </div>

        <div class="w-full md:w-auto min-w-[230px] bg-slate-900/80 border border-white/10 rounded-2xl p-5 text-center">
          <span class="text-xs text-slate-400 block">মাসিক প্যাকেজ মূল্য</span>
          <div class="text-4xl font-black text-white my-2">৳${WIFI_CONFIG.price}</div>
          <span class="text-xs text-slate-400 block mb-4">/ ৩০ দিন</span>
          <button type="button" onclick="openPaymentModal()" class="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-pink text-white font-extrabold text-sm shadow-lg transition active:scale-95">
            এখনই কিনুন ও পাসওয়ার্ড নিন
          </button>
        </div>
      </div>
    </div>
  </main>

  <!-- FOOTER -->
  <footer class="w-full max-w-4xl mx-auto p-6 text-center text-xs text-slate-500 border-t border-white/5 relative z-10">
    <p>© 2026 TAWHID (HOTSPOT). All Rights Reserved.</p>
  </footer>

  <!-- PAYMENT MODAL -->
  <div id="paymentModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md hidden">
    <div class="glass-modal w-full max-w-md rounded-3xl p-6 sm:p-7 relative border border-white/20">
      <button type="button" onclick="closePaymentModal()" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <div class="text-center mb-5">
        <span class="inline-block px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold mb-2">
          ${WIFI_CONFIG.packageName} - ৳${WIFI_CONFIG.price}
        </span>
        <h3 class="text-xl font-bold text-white">মার্চেন্ট পেমেন্ট ও যাচাই</h3>
        <p class="text-xs text-slate-400 mt-1">গেটওয়ে চেকআউট শুরু করুন অথবা প্রাপ্ত TrxID দিয়ে যাচাই করুন</p>
      </div>

      <div class="grid grid-cols-2 gap-2 mb-4 p-1 bg-slate-900/90 rounded-2xl border border-white/5">
        <button type="button" onclick="selectPayMethod('bkash')" id="tab-bkash" class="py-2 rounded-xl font-bold text-xs bg-brand-bkash text-white">
          bKash
        </button>
        <button type="button" onclick="selectPayMethod('nagad')" id="tab-nagad" class="py-2 rounded-xl font-bold text-xs bg-slate-800 text-slate-300">
          Nagad
        </button>
      </div>

      <button type="button" id="startGatewayBtn" onclick="startMerchantCheckout()" class="w-full py-2.5 px-4 mb-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-bold text-xs transition flex items-center justify-center gap-2">
        <i class="fa-solid fa-up-right-from-square"></i> মার্চেন্ট পেমেন্ট গেটওয়ে খুলুন (৳${WIFI_CONFIG.price})
      </button>

      <div class="bg-slate-900/90 rounded-2xl p-3.5 border border-white/10 mb-4 text-xs space-y-1.5">
        <div class="flex justify-between items-center text-slate-300">
          <span>রেফারেন্স নম্বর:</span>
          <span id="merchantNumber" class="font-mono font-bold text-brand-cyan">${WIFI_CONFIG.bkashNumber}</span>
        </div>
        <p class="text-[11px] text-slate-400">
          পরিমাণ: <strong class="text-white">৳${WIFI_CONFIG.price}</strong> • সার্ভার API দিয়ে লেনদেন যাচাই হবে।
        </p>
      </div>

      <form id="paymentForm" onsubmit="verifyAndGetPassword(event)" class="space-y-3.5">
        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1">আপনার মোবাইল নম্বর</label>
          <input type="tel" id="userPhone" required placeholder="017XXXXXXXX" pattern="01[3-9][0-9]{8}" class="w-full bg-slate-950/90 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white font-mono focus:outline-none focus:border-brand-cyan">
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1">Transaction ID / Payment Ref</label>
          <input type="text" id="trxIdInput" required placeholder="e.g. B7A9X2M1KL" class="w-full bg-slate-950/90 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white uppercase font-mono focus:outline-none focus:border-brand-cyan">
        </div>

        <button type="submit" id="verifyBtn" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-pink text-white font-extrabold text-sm shadow-xl transition active:scale-95">
          মার্চেন্ট API দিয়ে ভেরিফাই করুন
        </button>
      </form>
    </div>
  </div>

  <div id="toastContainer" class="fixed top-5 right-5 z-50 flex flex-col gap-2"></div>

  <script>
    let selectedMethod = 'bkash';

    function showToast(msg) {
      const box = document.getElementById('toastContainer');
      const el = document.createElement('div');
      el.className = 'glass-card border border-brand-cyan/40 text-white text-xs px-4 py-2.5 rounded-2xl shadow-xl';
      el.innerText = msg;
      box.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }

    function copyText(val, doneMsg) {
      if (!val) return;
      navigator.clipboard?.writeText(val).catch(() => {});
      showToast(doneMsg || 'কপি হয়েছে');
    }

    function openPaymentModal() {
      document.getElementById('paymentModal').classList.remove('hidden');
    }

    function closePaymentModal() {
      document.getElementById('paymentModal').classList.add('hidden');
    }

    function selectPayMethod(method) {
      selectedMethod = method;
      const b = document.getElementById('tab-bkash');
      const n = document.getElementById('tab-nagad');
      const num = document.getElementById('merchantNumber');
      if (method === 'bkash') {
        b.className = 'py-2 rounded-xl font-bold text-xs bg-brand-bkash text-white';
        n.className = 'py-2 rounded-xl font-bold text-xs bg-slate-800 text-slate-300';
        num.innerText = '${WIFI_CONFIG.bkashNumber}';
      } else {
        n.className = 'py-2 rounded-xl font-bold text-xs bg-brand-nagad text-slate-950';
        b.className = 'py-2 rounded-xl font-bold text-xs bg-slate-800 text-slate-300';
        num.innerText = '${WIFI_CONFIG.nagadNumber}';
      }
    }

    async function startMerchantCheckout() {
      const phone = document.getElementById('userPhone').value.trim();
      try {
        const res = await fetch('/api/create-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            method: selectedMethod,
            amount: ${WIFI_CONFIG.price},
            phone: phone || undefined
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok && data.checkoutUrl) {
          window.open(data.checkoutUrl, '_blank', 'noopener,noreferrer');
          showToast('পেমেন্ট গেটওয়ে খোলা হয়েছে। পেমেন্ট শেষে TrxID দিয়ে ভেরিফাই করুন।');
          return;
        }
        showToast(data.message || 'মার্চেন্ট গেটওয়ে API কনফিগার করা প্রয়োজন।');
      } catch (_) {
        showToast('পেমেন্ট গেটওয়ে শুরু করা যায়নি।');
      }
    }

    function showUnlockedWifi(ssid, password, phone, trxId) {
      document.getElementById('revealedSsid').innerText = ssid;
      document.getElementById('revealedPassword').innerText = password;
      document.getElementById('verifiedMetaText').innerText = 'নম্বর: ' + phone + ' • TrxID: ' + trxId + ' • মেয়াদ: ${WIFI_CONFIG.days} দিন';
      document.getElementById('unlockedCard').classList.remove('hidden');
      document.getElementById('accessBadge').className = 'flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-semibold';
      document.getElementById('accessBadgeText').innerText = 'পাসওয়ার্ড আনলকড';
      try {
        localStorage.setItem('tawhid_wifi_unlock', JSON.stringify({ ssid, password, phone, trxId }));
      } catch (_) {}
    }

    async function verifyAndGetPassword(e) {
      e.preventDefault();
      const phone = document.getElementById('userPhone').value.trim();
      const trxId = document.getElementById('trxIdInput').value.trim().toUpperCase();

      if (!/^01[3-9]\\d{8}$/.test(phone)) {
        showToast('সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।');
        return;
      }
      if (!/^[A-Z0-9]{6,25}$/.test(trxId)) {
        showToast('সঠিক Transaction ID / Reference লিখুন।');
        return;
      }

      try {
        const res = await fetch('/api/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            phone,
            trxId,
            method: selectedMethod,
            amount: ${WIFI_CONFIG.price}
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.ok === false || !data.wifiPassword) {
          showToast(data.message || 'মার্চেন্ট গেটওয়ে থেকে পেমেন্ট যাচাই হয়নি।');
          return;
        }
        closePaymentModal();
        showUnlockedWifi(data.ssid, data.wifiPassword, phone, trxId);
        showToast('মার্চেন্ট পেমেন্ট নিশ্চিত হয়েছে! Wi-Fi পাসওয়ার্ড আনলক করা হয়েছে।');
        document.getElementById('paymentForm').reset();
      } catch (_) {
        showToast('সার্ভারে ভেরিফিকেশন সম্পন্ন করা যায়নি।');
      }
    }

    (function restoreSavedWifi() {
      try {
        const saved = JSON.parse(localStorage.getItem('tawhid_wifi_unlock') || 'null');
        if (saved && saved.wifiPassword) {
          showUnlockedWifi(saved.ssid, saved.password, saved.phone, saved.trxId);
        }
      } catch (_) {}
    })();
  </script>
</body>
</html>`;

async function verifyWithMerchantGateway(env, { trxId, method, amount }) {
  // Replace endpoint & payload with your registered Merchant Payment Gateway API
  // Required env secrets in Cloudflare Worker: MERCHANT_VERIFY_URL, MERCHANT_API_KEY
  if (!env.MERCHANT_VERIFY_URL || !env.MERCHANT_API_KEY) {
    return {
      verified: false,
      reason: "GATEWAY_NOT_CONFIGURED",
      message: "মার্চেন্ট পেমেন্ট গেটওয়ে API সেট করা হয়নি (MERCHANT_VERIFY_URL ও MERCHANT_API_KEY প্রয়োজন)।"
    };
  }

  const response = await fetch(env.MERCHANT_VERIFY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${env.MERCHANT_API_KEY}`
    },
    body: JSON.stringify({
      trxId,
      method,
      expectedAmount: amount
    })
  });

  if (!response.ok) {
    return {
      verified: false,
      reason: "GATEWAY_HTTP_ERROR",
      message: "মার্চেন্ট গেটওয়ে থেকে লেনদেন যাচাই করা যায়নি।"
    };
  }

  const payload = await response.json().catch(() => ({}));
  const status = String(payload?.status || "").toLowerCase();
  const paidAmount = Number(payload?.amount ?? 0);

  const isCompleted = status === "completed" || status === "success" || status === "paid";
  const amountMatches = paidAmount >= Number(amount);

  if (!isCompleted || !amountMatches) {
    return {
      verified: false,
      reason: "PAYMENT_NOT_COMPLETED",
      message: "সঠিক পরিমাণ (৳৩০০) পেমেন্ট সম্পন্ন হয়নি বা লেনদেন পাওয়া যায়নি।"
    };
  }

  return { verified: true, gatewayData: payload };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (url.pathname === "/api/create-payment" && request.method === "POST") {
      if (!env.MERCHANT_CREATE_URL || !env.MERCHANT_API_KEY) {
        return Response.json({
          ok: false,
          message: "মার্চেন্ট চেকআউট API (MERCHANT_CREATE_URL / MERCHANT_API_KEY) এখনো কনফিগার করা হয়নি।"
        }, { status: 503, headers: corsHeaders });
      }

      try {
        const body = await request.json();
        const gwRes = await fetch(env.MERCHANT_CREATE_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${env.MERCHANT_API_KEY}`
          },
          body: JSON.stringify({
            amount: WIFI_CONFIG.price,
            currency: "BDT",
            method: String(body?.method || "bkash"),
            phone: body?.phone ? String(body.phone) : undefined,
            packageName: WIFI_CONFIG.packageName
          })
        });

        const gwData = await gwRes.json().catch(() => ({}));
        const checkoutUrl = gwData?.checkoutUrl || gwData?.bkashURL || gwData?.payment_url || null;

        if (!gwRes.ok || !checkoutUrl) {
          return Response.json({
            ok: false,
            message: "মার্চেন্ট চেকআউট লিংক তৈরি করা যায়নি।"
          }, { status: 502, headers: corsHeaders });
        }

        return Response.json({ ok: true, checkoutUrl }, { headers: corsHeaders });
      } catch (_) {
        return Response.json({
          ok: false,
          message: "মার্চেন্ট গেটওয়ে সংযোগে সমস্যা হয়েছে।"
        }, { status: 500, headers: corsHeaders });
      }
    }

    if (url.pathname === "/api/verify" && request.method === "POST") {
      try {
        const body = await request.json();
        const phone = String(body?.phone || "").trim();
        const trxId = String(body?.trxId || "").trim().toUpperCase();
        const method = String(body?.method || "bkash").trim();

        if (!/^01[3-9]\d{8}$/.test(phone)) {
          return Response.json({ ok: false, message: "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।" }, { status: 400, headers: corsHeaders });
        }
        if (!/^[A-Z0-9]{6,25}$/.test(trxId)) {
          return Response.json({ ok: false, message: "সঠিক Transaction ID / Reference লিখুন।" }, { status: 400, headers: corsHeaders });
        }

        if (env.HOTSPOT_KV) {
          const used = await env.HOTSPOT_KV.get(`TRX:${trxId}`);
          if (used) {
            return Response.json({ ok: false, message: "এই TrxID ইতিমধ্যে ব্যবহৃত হয়েছে।" }, { status: 409, headers: corsHeaders });
          }
        }

        const check = await verifyWithMerchantGateway(env, {
          trxId,
          method,
          amount: WIFI_CONFIG.price
        });

        if (!check.verified) {
          return Response.json({
            ok: false,
            message: check.message || "মার্চেন্ট গেটওয়ে থেকে পেমেন্ট যাচাই হয়নি।"
          }, { status: 402, headers: corsHeaders });
        }

        if (env.HOTSPOT_KV) {
          await env.HOTSPOT_KV.put(
            `TRX:${trxId}`,
            JSON.stringify({
              phone,
              trxId,
              method,
              packageName: WIFI_CONFIG.packageName,
              price: WIFI_CONFIG.price,
              days: WIFI_CONFIG.days,
              verifiedAt: new Date().toISOString()
            }),
            { expirationTtl: 86400 * 30 }
          );
        }

        return Response.json({
          ok: true,
          ssid: WIFI_CONFIG.ssid,
          wifiPassword: WIFI_CONFIG.password,
          packageName: WIFI_CONFIG.packageName,
          days: WIFI_CONFIG.days
        }, { headers: corsHeaders });
      } catch (_) {
        return Response.json({ ok: false, message: "ভেরিফিকেশনে সার্ভার ত্রুটি হয়েছে।" }, { status: 500, headers: corsHeaders });
      }
    }

    return new Response(PORTAL_HTML, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store, no-cache, must-revalidate",
        ...corsHeaders
      }
    });
  }
};
