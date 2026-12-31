# Employee Portal (Gift Keiko)

موقع بسيط فيه صفحة تسجيل للموظفين (`/`) وصفحة أدمن محمية بكلمة سر (`/admin`)، مبني بـ Node.js و Express، والبيانات متخزنة في ملف `data/employees.json` على السيرفر نفسه.

## تشغيله على جهازك

```bash
npm install
npm start
```

بعدها افتح:
- `http://localhost:3000` — صفحة التسجيل
- `http://localhost:3000/admin` — صفحة الأدمن (كلمة السر الافتراضية: `Admin@2026`)

## تغيير كلمة سر الأدمن

قبل ما ترفعه على أي سيرفر، غيّر كلمة السر عن طريق متغيّر بيئة `ADMIN_PASSWORD` بدل ما تسيبها زي ما هي في الكود:

```bash
ADMIN_PASSWORD="كلمة_سر_قوية" npm start
```

## رفعه على سيرفر (مثال: Render)

1. ارفع المجلد ده على GitHub (repo جديد).
2. روح على [render.com](https://render.com) → New → Web Service → اختر الـ repo.
3. Build command: `npm install`
4. Start command: `npm start`
5. من Environment Variables ضيف `ADMIN_PASSWORD` بقيمة كلمة السر بتاعتك.
6. Deploy. هتاخد لينك عام (public) تقدر تبعته لأي حد.

أي استضافة Node.js تانية (Railway, Fly.io, VPS عادي بنظام PM2 أو Docker) هتشتغل بنفس الطريقة: `npm install` ثم `npm start`.

## ملاحظات أمان مهمة

- كلمات مرور الموظفين بتتحفظ **ظاهرة (plain text)** في `data/employees.json` عشان تقدر تشوفها كأدمن. ده مناسب كأداة داخلية بسيطة، لكنه مش أسلوب آمن لو هتستخدمه كنظام حقيقي بكلمات مرور حساسة.
- حماية صفحة الأدمن هنا بكلمة سر واحدة بسيطة، مفيش تسجيل دخول متعدد المستخدمين أو تتبع محاولات دخول فاشلة.
- اعمل نسخة احتياطية (backup) لملف `data/employees.json` بشكل دوري لو البيانات مهمة.
