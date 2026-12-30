const messagesEl=document.querySelector("#messages");
const form=document.querySelector("#chatForm");
const input=document.querySelector("#messageInput");
const clearBtn=document.querySelector("#clearBtn");
const KEY="nova-local-chat-v1";
let history=[];
try{history=JSON.parse(localStorage.getItem(KEY)||"[]")}catch{history=[]}
function save(){localStorage.setItem(KEY,JSON.stringify(history))}
function addMessage(role,text,store=true){const el=document.createElement("div");el.className="message "+role;el.textContent=text;messagesEl.appendChild(el);messagesEl.scrollTop=messagesEl.scrollHeight;if(store){history.push({role,text});save()}}
function showWelcome(){messagesEl.innerHTML='<div class="welcome"><div class="welcome-orb">✦</div><h2>Merhaba, ben Nova.</h2><p>Buradayım. Aklından geçenleri birlikte düşünelim.</p><div class="suggestions"><button class="suggestion">Bugün için plan yapalım</button><button class="suggestion">Bir fikri birlikte geliştirelim</button><button class="suggestion">Aklımdakini anlatmak istiyorum</button></div></div>';messagesEl.querySelectorAll(".suggestion").forEach(b=>b.addEventListener("click",()=>{input.value=b.textContent;input.focus()}))}
if(history.length){messagesEl.innerHTML="";history.forEach(m=>addMessage(m.role,m.text,false))}else showWelcome();
form.addEventListener("submit",e=>{e.preventDefault();const text=input.value.trim();if(!text)return; if(messagesEl.querySelector(".welcome"))messagesEl.innerHTML="";addMessage("user",text);input.value="";input.style.height="auto";addMessage("nova","Bu Nova'nın ilk arayüz sürümü. Mesajların bu cihazda saklanıyor; gerçek yapay zekâ yanıtları için güvenli bir AI sunucu bağlantısı henüz kurulmadı. Bu bağlantıyı eklediğimizde seninle gerçekten sohbet edebileceğim.")});
input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,130)+"px"});
clearBtn.addEventListener("click",()=>{if(confirm("Bu cihazdaki Nova sohbet geçmişi silinsin mi?")){history=[];save();showWelcome()}});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}