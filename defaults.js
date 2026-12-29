window.DEFAULTS = {
  theme: "emerald",
  ayah: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
  meaning: "اور اسی کے نشانات (اور تصرفات) میں سے ہے کہ اُس نے تمہارے لئے تمہاری ہی جنس کی عورتیں پیدا کیں تاکہ اُن کی طرف (مائل ہو کر) آرام حاصل کرو اور تم میں محبت اور مہربانی پیدا کر دی۔ جو لوگ غور کرتے ہیں اُن کے لئے ان باتوں میں (بہت سی) نشانیاں ہیں۔ (سورۃ الروم 30:21)",
  groom: "Ali", bride: "Zaouja-e-Ali",
  groomFather: "Groom’s father name", brideFather: "Bride’s father name",
  hosts: "Your father’s name\nYour chachu’s name",
  date: "Sunday, 14 February 2027",
  timeline: "6:00 PM | Arrival of baraat\n7:00 PM | Nikkah\n8:30 PM | Dinner\n10:30 PM | Rukhsati",
  venue: "Marquee name, street, Lahore", map: "",
  ending: "Your presence and duas will be the joy of our celebration."
};
if (document.getElementById("stage")) document.head.appendChild(Object.assign(document.createElement("script"), { src: "/party.js" }));

// Look polish. Added on top of the card, so dance, music and photos are unchanged.
if (document.getElementById("stage")) {
  const font = Object.assign(document.createElement("link"), { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@500;700&display=swap" });
  font.onload = () => document.fonts.load('20px "Noto Nastaliq Urdu"', "اور").then(() => window.fit && window.fit());
  const css = document.createElement("style");
  css.textContent = `
#stage:after{content:"";position:absolute;inset:7px;z-index:6;pointer-events:none;border:2px solid #c99a35;border-radius:20px;box-shadow:inset 0 0 0 3px #fff8,inset 0 0 0 4px #c99a3566,inset 0 0 40px #c99a3533}
#stage .page .urdu{font-family:"Noto Nastaliq Urdu",Amiri,serif;font-size:.92em;line-height:2.35;color:#3d1a12}
#stage .page .title,#stage .page .big{color:#8a1226;text-shadow:0 1px 0 #fff,0 2px 8px #c99a3555}
#stage .page .title:first-child:after{content:"";display:block;width:110px;height:9px;margin:6px auto 0;background:linear-gradient(90deg,transparent,#c99a35 30%,#c99a35 70%,transparent) center/100% 1.5px no-repeat,radial-gradient(circle,#c99a35 4px,transparent 5px) center/9px 9px no-repeat}
#stage .count div{background:linear-gradient(160deg,#8d1428,#4a0712);border:1.5px solid #e0b354;color:#fbe9bd;box-shadow:0 6px 12px #0003}
#stage .count b{color:#fff6dc}
#stage .row{border-bottom:1px solid #c99a3566;background:#ffffff73;border-radius:10px;padding:.45em .7em}
#stage .row span:first-child{color:#9a6b12}
#stage button{background:linear-gradient(160deg,#8d1428,#4a0712);border:1.5px solid #e0b354;color:#ffeec2;box-shadow:0 4px 10px #0003}
#stage button:active{transform:translateY(1px)}
#stage #mute{background:#fff9;color:#76101f}
#stage #head h1{background:linear-gradient(100deg,#76101f 35%,#c99a35 50%,#76101f 65%) 0/250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:name-shine 4s linear infinite}
@keyframes name-shine{to{background-position:-250% 0}}
.mote{opacity:.5;transform:scale(.8)}`;
  document.head.append(font, css);
}
