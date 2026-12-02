const T={
en:{pain:"Knee pain (0–10)",stiff:"Morning stiffness (minutes)",rom:"Knee bend range (degrees)",asym:"Left–right foot pressure gap (%)",
 lv:["Low risk","Moderate risk","High risk"],
 ac:["Share prevention advice and recheck in 6 months.","Advise activity changes and schedule a follow-up screening.","Refer for X-ray/MRI and laboratory tests."]},
hi:{pain:"घुटने का दर्द (0–10)",stiff:"सुबह की जकड़न (मिनट)",rom:"घुटना मोड़ने की सीमा (डिग्री)",asym:"बाएँ–दाएँ पैर के दबाव का अंतर (%)",
 lv:["कम जोखिम","मध्यम जोखिम","उच्च जोखिम"],
 ac:["बचाव की सलाह दें और 6 महीने बाद दोबारा जाँच करें।","गतिविधि में बदलाव सुझाएँ और फॉलो-अप जाँच तय करें।","एक्स-रे/एमआरआई और प्रयोगशाला जाँच के लिए रेफर करें।"]},
as:{pain:"আঁঠুৰ বিষ (0–10)",stiff:"ৰাতিপুৱাৰ কঠিনতা (মিনিট)",rom:"আঁঠু ভাঁজ কৰাৰ সীমা (ডিগ্ৰী)",asym:"বাওঁ–সোঁ ভৰিৰ চাপৰ পাৰ্থক্য (%)",
 lv:["কম বিপদ","মধ্যম বিপদ","বেছি বিপদ"],
 ac:["প্ৰতিৰোধৰ পৰামৰ্শ দিয়ক আৰু ৬ মাহৰ পাছত পুনৰ পৰীক্ষা কৰক।","কাম-কাজৰ অভ্যাস সলনিৰ পৰামৰ্শ দিয়ক আৰু ফলো-আপ নিৰ্ধাৰণ কৰক।","এক্স-ৰে/এমআৰআই আৰু লেব পৰীক্ষাৰ বাবে ৰেফাৰ কৰক।"]}
};
const $=id=>document.getElementById(id),ids=["pain","stiff","rom","asym"];
function render(){
  const t=T[$("lang").value];
  document.documentElement.lang=$("lang").value;
  document.querySelectorAll("[data-k]").forEach(l=>l.textContent=t[l.dataset.k]);
  ids.forEach(i=>$(i).nextElementSibling.textContent=$(i).value);
  // Illustrative weights only: pain 35%, stiffness 20%, reduced bend 25%, pressure gap 20%.
  const s=.35*$("pain").value/10+.2*$("stiff").value/60+.25*(140-$("rom").value)/80+.2*$("asym").value/40;
  const k=s<.3?0:s<.55?1:2,col=["--moss","--amber","--clay"][k];
  $("bar").style.width=Math.max(6,Math.round(s*100))+"%";
  $("bar").style.background=`var(${col})`;
  $("lvl").textContent=t.lv[k];$("lvl").style.color=`var(${col})`;
  $("act").textContent=t.ac[k];
}
ids.concat("lang").forEach(i=>$(i).addEventListener("input",render));
render();
