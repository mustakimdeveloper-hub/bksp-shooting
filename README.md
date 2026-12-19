# BKSP Shooting — সেটআপ নির্দেশিকা

তিনটা ধাপ: **(১) Google Sheet + Script → (২) GitHub-এ অ্যাপ → (৩) ফোন/ল্যাপটপে ইনস্টল ও সংযোগ।**

---

## ধাপ ১ — Google Sheet ও Apps Script

1. Google Drive-এ নতুন একটা **Google Sheet** খুলুন (নাম: `BKSP Shooting Data`)।
2. মেনু: **Extensions → Apps Script**।
3. ওখানে আগের সব কোড মুছে `apps-script/Code.gs` ফাইলের পুরো লেখা বসান।
4. ওপরের দিকে `SECRET_KEY` লাইনে নিজের একটা **লম্বা গোপন পাসওয়ার্ড** দিন (কমপক্ষে ২০ অক্ষর)। এটা মনে রাখুন বা কোথাও লিখে রাখুন।
5. **Save** করুন। ওপরের ফাংশন তালিকা থেকে `setup` বেছে **Run** চাপুন। Google অনুমতি চাইবে → আপনার অ্যাকাউন্ট বেছে *Advanced → Go to … (unsafe) → Allow* দিন। (এটা আপনারই লেখা স্ক্রিপ্ট, তাই নিরাপদ।)
6. **Deploy → New deployment → ⚙ → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - **Deploy** চাপুন, তারপর যে **Web app URL** (`https://script.google.com/macros/s/.../exec`) আসবে সেটা কপি করে রাখুন।

> পরে Code.gs বদলালে: Deploy → Manage deployments → ✏ → Version: New version → Deploy।

---

## ধাপ ২ — GitHub-এ অ্যাপ তোলা

1. github.com-এ লগইন করে **New repository** খুলুন (নাম যেমন `bksp-shooting`), **Public** রাখুন, Create দিন।
   - কোডে আপনার কোনো ডেটা বা পাসওয়ার্ড নেই, ডেটা থাকে আপনার Google Sheet-এ। তাই Public রাখলে সমস্যা নেই। (Free অ্যাকাউন্টে Private repo-তে Pages চলে না।)
2. এই জিপ ফাইল আনজিপ করে ভেতরের **সব ফাইল ও ফোল্ডার** repo-তে আপলোড করুন (**Add file → Upload files**, ড্র্যাগ করে ছাড়ুন)।
   - `.github` ফোল্ডারটা আপলোডে না এলে: **Add file → Create new file** চেপে নামের ঘরে `.github/workflows/deploy.yml` লিখে ওই ফাইলের লেখা বসান।
3. **Commit changes** চাপুন।
4. repo-র **Settings → Pages → Build and deployment → Source: GitHub Actions** বেছে নিন।
5. **Actions** ট্যাবে `Deploy to GitHub Pages` চলবে (২–৩ মিনিট)। সবুজ ✔ হলে অ্যাপ প্রস্তুত।
6. ঠিকানা হবে: `https://আপনার-ইউজারনেম.github.io/bksp-shooting/`

> Actions-এ লাল ✖ এলে ওই রানটা খুলে লগের লেখা আমাকে পাঠান, ঠিক করে দেব।

---

## ধাপ ৩ — ইনস্টল ও সংযোগ

**ইনস্টল**
- **Android:** Chrome-এ ঠিকানা খুলে মেনু (⋮) → *Install app*।
- **iPhone:** Safari-তে খুলে Share → *Add to Home Screen*।
- **ল্যাপটপ:** Chrome বা Edge-এ ঠিকানার ঘরের ডানে *Install* আইকন চাপুন।

**Sheet-এর সঙ্গে সংযোগ (প্রতিটি ডিভাইসে একবার)**
1. অ্যাপে **Settings** খুলুন।
2. *Google Sheets Web App URL* ঘরে ধাপ ১-এর URL বসান।
3. *Sync key* ঘরে `SECRET_KEY` হুবহু দিন।
4. **Sheet থেকে লোড** চাপুন। ✔ দেখালে সংযোগ হয়ে গেছে।

**আগে ডেটা থাকলে:** পুরোনো অ্যাপ থেকে *Settings → Backup & Restore → ব্যাকআপ ডাউনলোড* করে নিন। নতুন অ্যাপে *ব্যাকআপ রিস্টোর* দিলে ডেটা উঠবে, কয়েক সেকেন্ডে Sheet-এও চলে যাবে।

---

## কীভাবে কাজ করে

- যেকোনো পরিবর্তনের কয়েক সেকেন্ড পর অ্যাপ নিজেই Sheet-এ সেভ করে। অ্যাপ খুললে বা নেট ফিরলে Sheet থেকে নতুন ডেটা আনে।
- ছবি Drive-এর `BKSP Shooting Photos` ফোল্ডারে যায় (ছোট করে)।
- নেট না থাকলেও অ্যাপ চলে, নেট এলে মিলে যায়।
- দুই ডিভাইসে একই সময়ে বদল হলে অ্যাপ জিজ্ঞেস করবে কোন ডেটা রাখবেন।
- **Sheet শুধু দেখা ও বিশ্লেষণের জন্য।** ডেটা বদলাতে হলে অ্যাপ থেকে বদলান। Sheet-এ হাতে বদলালে অ্যাপে আসবে না, আর পরের সেভে মুছে যাবে।
- কোনো ট্যাবের ডানের লুকানো `_json` কলাম মুছবেন না।
- Sheet-এর **File → Version history** থেকে আগের অবস্থায় ফেরা যায়।
