# Bela Shoes POS

Billing, stock, UPI QR, customer SMS/WhatsApp and customer display.

## Files

- `index.html` - poora app (ek hi file). Laptop aur Android dono isi se chalte hain.
- `main.js` - laptop (Windows) desktop app ka entry point.
- `package.json` - Electron (laptop) + Capacitor (Android) settings.
- `capacitor.config.json` - Android app settings.
- `.github/workflows/android-apk.yml` - GitHub par APK apne-aap banata hai.

## Android APK (GitHub se)

1. Is repo ko GitHub par push karein (ya web par upload karein).
2. GitHub par **Actions** tab kholen > **Build Android APK** > **Run workflow**.
3. Build khatam hone par run ke neeche **bela-shoes-apk** artifact se zip download karein.
4. Zip mein `app-debug.apk` hai. Use phone par copy karke install karein.
   (Phone mein "Unknown apps se install" allow karna hoga.)

Note: APK mein customer display (doosri window) aur kuch browser links
(jaise sms: aur print) alag tarah se chalenge. Pehle APK test karke batayein
kaunsi cheez kaam nahi kar rahi.

## Laptop (Windows) software

```
npm install
npm start          # test
npm run dist       # dist/ mein "Bela Shoes POS.exe" banega
```

Customer display ke liye "Phone screen kholen" button dabayein, phir window
doosri screen par drag karke Fullscreen karein.

## Update

`index.html` badalne ke baad GitHub par commit karein. APK workflow dobara
chalayein, naya APK milega.
