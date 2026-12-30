const messagesEl=document.querySelector("#messages");
const form=document.querySelector("#chatForm");
const input=document.querySelector("#messageInput");
const clearBtn=document.querySelector("#clearBtn");
const KEY="nova-local-chat-v1";
const API_URL="https://old-forest-85d3.d9c2dkyfvb.workers.dev/chat";
let history=[];
try{history=JSON.parse(localStorage.getItem(KEY)||"[]")}catch{history=[]}
function save(){localStorage.setItem(KEY,JSON.stringify(history))}
function addMessage(role,text,store=true){const el=document.createElement("div");el.className="message "+role;el.textContent=text;messagesEl.appendChild(el);messagesEl.scrollTop=messagesEl.scrollHeight;if(store){history.push({role,text});save()}return el}
function showWelcome(){messagesEl.innerHTML='<div class="welcome"><div class="welcome-orb">✦</div><h2>Merhaba, ben Nova.</h2><p>Buradayım. Aklından geçenleri birlikte düşünelim.</p><div class="suggestions"><button class="suggestion">Bugün için plan yapalım</button><button class="suggestion">Bir fikri birlikte geliştirelim</button><button class="suggestion">Aklımdakini anlatmak istiyorum</button></div></div>';messagesEl.querySelectorAll(".suggestion").forEach(b=>b.addEventListener("click",()=>{input.value=b.textContent;input.focus()}))}
if(history.length){messagesEl.innerHTML="";history.forEach(m=>addMessage(m.role,m.text,false))}else showWelcome();
form.addEventListener("submit",async e=>{e.preventDefault();const text=input.value.trim();if(!text)return;if(messagesEl.querySelector(".welcome"))messagesEl.innerHTML="";addMessage("user",text);input.value="";input.style.height="auto";const waiting=addMessage("nova","Nova düşünüyor…",false);try{const response=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history.slice(-20)})});const data=await response.json();if(!response.ok)throw new Error([data.error,data.details].filter(Boolean).join(": ")||"Sunucu yanıt vermedi.");const answer=(data.reply||"Yanıt alınamadı.").trim();waiting.textContent=answer;history.push({role:"nova",text:answer});save()}catch(error){waiting.textContent="Bağlantı kurulamadı: "+error.message+" Lütfen biraz sonra tekrar dene."}});
input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,130)+"px"});
clearBtn.addEventListener("click",()=>{if(confirm("Bu cihazdaki Nova sohbet geçmişi silinsin mi?")){history=[];save();showWelcome()}});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
