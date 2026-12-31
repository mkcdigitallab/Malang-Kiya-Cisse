(()=>{
 const root=document.getElementById("mkcHolo"); if(!root)return;
 const visual=document.getElementById("holoVisual"), status=document.getElementById("holoStatus");
 const speak=document.getElementById("holoSpeak"), stop=document.getElementById("holoStop");
 const minimize=document.getElementById("holoMinimize"), launch=document.getElementById("holoLaunch");
 const supported="speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
 const intro="Bonjour et bienvenue sur mon portfolio. Je suis Malang Kiya Cissé, développeur web et mobile. Je conçois des applications utiles, du frontend au backend, en accordant une attention particulière à l'architecture, aux données et à la qualité. À travers mes projets, vous découvrirez notamment FlexEdu, Évolia, Fondé 44 et d'autres réalisations. Je suis ouvert aux opportunités, aux collaborations et aux projets concrets. Prenez le temps d'explorer mon travail et n'hésitez pas à me contacter. À bientôt.";
 let active=null;
 const setSpeaking=value=>{root.classList.toggle("is-speaking",value);visual.classList.toggle("speaking",value);speak.disabled=value;stop.disabled=!value;speak.innerHTML=value?'<span class="holo-sound-icon">◖</span> Présentation en cours…':'<span class="holo-sound-icon">▶</span> Écouter ma présentation'};
 const end=()=>{setSpeaking(false);status.textContent="Présentation terminée. Merci pour votre visite !";active=null};
 speak?.addEventListener("click",()=>{
  if(!supported){status.textContent="La synthèse vocale n'est pas disponible dans ce navigateur.";return;}
  window.speechSynthesis.cancel(); const utterance=new SpeechSynthesisUtterance(intro); utterance.lang="fr-FR";utterance.rate=.96;utterance.pitch=1.02;utterance.volume=1;
  const chooseVoice=()=>{const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>/^fr[-_]/i.test(v.lang)&&/France|French/i.test(v.name))||voices.find(v=>/^fr[-_]/i.test(v.lang));if(voice)utterance.voice=voice;};chooseVoice();
  utterance.onstart=()=>{active=utterance;setSpeaking(true);status.textContent="Je vous présente mon parcours…"};
  utterance.onend=end;utterance.onerror=()=>{end();status.textContent="La lecture vocale a été interrompue."};
  active=utterance;window.speechSynthesis.speak(utterance);
 });
 stop?.addEventListener("click",()=>{window.speechSynthesis?.cancel();end()});
 minimize?.addEventListener("click",()=>root.classList.add("is-minimized"));
 launch?.addEventListener("click",()=>root.classList.remove("is-minimized"));
 window.addEventListener("beforeunload",()=>window.speechSynthesis?.cancel());
})();