// Typing Effect
let textAr = "أهلاً بيك في موقعي 🚀";
let textEn = "Welcome to my website 🚀";
let i = 0;
let currentLang = 'ar';

function typing() {
  let text = currentLang === 'ar' ? textAr : textEn;
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}
typing();

// Dark Mode
function toggleMode(){
  let body = document.body;
  let btn = document.getElementById("modeBtn");
  body.classList.toggle("dark");
  btn.innerText = body.classList.contains("dark") ? "☀️" : "🌙";
  localStorage.setItem("mode", body.classList.contains("dark") ? "dark" : "light");
}
window.onload = function(){
  if(localStorage.getItem("mode")==="dark"){
    document.body.classList.add("dark");
    document.getElementById("modeBtn").innerText="☀️";
  }
}

// Contact Form
function sendMessage(e){
  e.preventDefault();
  let name=document.getElementById("name").value;
  let email=document.getElementById("email").value;
  let message=document.getElementById("message").value;
  if(message.length<10){ alert(currentLang==='ar'?"الرسالة قصيرة 😅":"Message too short 😅"); return; }
  alert(currentLang==='ar'?"تم إرسال الرسالة يا "+name+" ✅":"Message sent, "+name+" ✅");
}

// Toggle Language
function toggleLanguage(){
  currentLang = currentLang==='ar'?'en':'ar';
  i=0;
  document.getElementById("typing").innerText='';
  typing();

  document.getElementById("heroText").innerText=currentLang==='ar'?"موقع جذاب وأنيق بتجربة مستخدم رائعة 🔥":"Elegant and attractive site with great UX 🔥";
  document.getElementById("aboutTitle").innerText=currentLang==='ar'?"من أنا؟":"About Me";
  document.getElementById("aboutP1").innerText=currentLang==='ar'?"أنا أحمد، مطور مواقع ومهتم بالبرمجة والاختراق الأخلاقي.":"I am Ahmed, a web developer interested in ethical hacking.";
  document.getElementById("aboutP2").innerText=currentLang==='ar'?"بحب أتعلم وأطور نفسي كل يوم وأبني مشاريع قوية 🔥":"I love learning, improving myself daily, and building strong projects 🔥";

  document.getElementById("skillsTitle").innerText=currentLang==='ar'?"المهارات":"Skills";
  document.getElementById("skill1Desc").innerText=currentLang==='ar'?"تصميم مواقع احترافية":"Professional web design";
  document.getElementById("skill2Desc").innerText=currentLang==='ar'?"تفاعل وحركات في الموقع":"Site interactions and animations";
  document.getElementById("skill3Desc").innerText=currentLang==='ar'?"أساسيات الحماية":"Basic security";

  document.getElementById("contactTitle").innerText=currentLang==='ar'?"تواصل معي 📩":"Contact Me 📩";
  document.getElementById("name").placeholder=currentLang==='ar'?"اسمك":"Your Name";
  document.getElementById("email").placeholder=currentLang==='ar'?"البريد الإلكتروني":"Email Address";
  document.getElementById("message").placeholder=currentLang==='ar'?"اكتب رسالتك...":"Write your message...";
  document.getElementById("sendBtn").innerText=currentLang==='ar'?"إرسال":"Send";

  document.getElementById("langBtn").innerText=currentLang==='ar'?"EN":"AR";
}