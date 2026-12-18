const $ = (s, root=document) => root.querySelector(s);
const chat = $('#chatMessages');
const form = $('#chatForm');
const input = $('#userMessage');
const toast = $('#toast');
$('#year').textContent = new Date().getFullYear();

const plantInfo = {
  tulsi: {name:'Tulsi (holy basil)', text:'Tulsi has a long history in Indian traditional practices and is commonly used as a culinary herb or tea. Reliable evidence that it treats infections or other specific diseases is limited. Food-level use is different from concentrated extracts. Ask a clinician or pharmacist before using supplements, especially during pregnancy, while breastfeeding, before surgery, or if you take regular medicines.'},
  ginger: {name:'Ginger', text:'Ginger is a common food ingredient and has been studied for some forms of nausea. It can cause heartburn or stomach upset and may interact with blood-thinning medicines or other treatments. Avoid treating persistent vomiting, dehydration, severe abdominal pain or fever with ginger instead of getting medical care.'},
  turmeric: {name:'Turmeric', text:'Turmeric is widely used as a cooking spice. Evidence for treating disease is not established. High-dose curcumin supplements are not the same as using turmeric in food and have been linked to side effects, including rare liver injury. Seek professional advice before supplements, particularly if you take medicines or have liver or gallbladder problems.'}
};

const redFlags = [
  /chest pain|chest pressure|tightness in (my )?chest/i,
  /can.?t breathe|cannot breathe|difficulty breathing|shortness of breath|breathless/i,
  /faint(ed|ing)?|unconscious|not waking/i,
  /severe bleeding|bleeding heavily/i,
  /seizure|convulsion/i,
  /sudden weakness|face droop|slurred speech|one side.*weak/i,
  /severe allergic|throat.*swelling|tongue.*swelling/i,
  /confusion|sudden confusion/i
];
function addMessage(text, who='bot') {
  const row = document.createElement('div'); row.className = `message-row ${who==='user'?'user-row':'bot-row'}`;
  if(who==='bot'){const av=document.createElement('div');av.className='mini-avatar';av.textContent='✳';row.append(av);}
  const bubble=document.createElement('div');bubble.className=`bubble ${who==='user'?'user-bubble':'bot-bubble'}`;
  const label=document.createElement('span');label.className='bubble-time';label.textContent=who==='user'?'YOU':'AAYURHERB GUIDE';
  const p=document.createElement('p');p.textContent=text;bubble.append(label,p);row.append(bubble);chat.append(row);chat.scrollTop=chat.scrollHeight;
}
function answerFor(raw) {
  const q=raw.toLowerCase();
  if(redFlags.some(r=>r.test(q))) return 'Your message mentions a possible emergency warning sign. Please seek emergency medical help now rather than trying a home remedy. In India, call 112 or go to the nearest emergency department. Do not drive yourself if you feel faint or severely unwell. I cannot assess an emergency through chat.';
  if(/pregnan|breastfeed|baby|infant|newborn|child|toddler|elderly|blood thinner|warfarin|diabetes medicine|kidney disease|liver disease|multiple medicines/i.test(q)) return 'Because you mentioned a situation that can change what is safe, please check with a qualified doctor or pharmacist before trying herbs, supplements or home remedies. “Natural” products can still interact with medicines or be unsuitable in pregnancy, for children and for some health conditions. If symptoms are severe or rapidly worsening, seek urgent care.';
  if(/tulsi|holy basil/.test(q)) return plantInfo.tulsi.text;
  if(/ginger/.test(q)) return plantInfo.ginger.text;
  if(/turmeric|curcumin/.test(q)) return plantInfo.turmeric.text;
  if(/cold|runny nose|sneez|sore throat|cough/.test(q)) return 'For mild cold-like symptoms, rest, drink enough fluids and consider a clean humidifier or saline nasal spray. A warm drink may soothe an irritated throat, but it does not cure an infection. Honey may soothe cough for adults and children over 1 year only — never give honey to an infant under 12 months. Avoid smoke. Seek medical advice if symptoms worsen, last longer than expected, fever is high or persistent, you are at higher risk, or you have trouble breathing. Do not use herbs as a replacement for prescribed treatment.';
  if(/headache|migraine/.test(q)) return 'For a mild, familiar headache, consider water, a quiet rest, regular food if you have skipped a meal, and a break from screens. Do not assume every headache is minor. Get urgent medical help for a sudden “worst-ever” headache, headache after a head injury, or headache with weakness, confusion, fever with stiff neck, vision loss or trouble speaking. If headaches recur or persist, arrange a clinician review.';
  if(/fever|temperature|shivering/.test(q)) return 'Fever can have many causes, and symptoms alone cannot identify the disease. Rest, drink fluids and monitor your temperature. Do not use cold baths or alcohol rubs. Seek urgent help for confusion, breathing difficulty, seizure, stiff neck, severe dehydration or a very unwell appearance. Babies under 3 months with a temperature of 38°C or higher need urgent medical assessment. For persistent or worsening fever, contact a clinician. I cannot recommend a medicine dose without a proper clinical assessment.';
  if(/stomach|diarrh|vomit|nausea|abdominal|belly pain/.test(q)) return 'For mild loose stools, small frequent sips of oral rehydration solution can help replace fluids. Seek urgent care for blood in stool or vomit, severe or worsening abdominal pain, fainting, confusion, very little urine or inability to keep fluids down. Persistent symptoms, fever, pregnancy, young age or older age warrant medical advice. Avoid experimenting with herbal mixtures.';
  if(/acne|skin|rash|itch/.test(q)) return 'Skin changes have many possible causes. Keep the area clean, avoid scratching and stop any new product that seems to trigger irritation. Do not apply undiluted essential oils, lemon juice or unknown plant pastes to skin. Seek urgent help for a rapidly spreading rash with fever, facial or tongue swelling, or breathing trouble. A painful, infected, persistent or worsening rash should be assessed by a clinician.';
  if(/plant|herb|ayurved|ingredient|remed/.test(q)) return 'I can help explain a plant’s traditional use, what evidence is known and its safety cautions. Tell me the plant name. I won’t create a disease prescription or recommend an unverified homemade medicine: herbs can interact with medicines, vary in strength and sometimes cause harm.';
  return 'Thank you for sharing. I can provide general health education, but I can’t diagnose a disease or prescribe medicines. Could you tell me how long this has been happening and whether symptoms are mild, worsening or severe? If you have chest pain, trouble breathing, fainting, sudden weakness, confusion, severe bleeding or a seizure, seek emergency care now. For persistent or worsening symptoms, consult a qualified doctor.';
}
function send(text){const clean=text.trim();if(!clean)return;addMessage(clean,'user');input.value='';$('#suggestions').style.display='none';setTimeout(()=>addMessage(answerFor(clean)),350);}
form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});
$('#suggestions').addEventListener('click',e=>{const b=e.target.closest('[data-prompt]');if(b)send(b.dataset.prompt)});
document.querySelectorAll('[data-plant]').forEach(btn=>btn.addEventListener('click',()=>{const p=plantInfo[btn.dataset.plant];addMessage(`Tell me about ${p.name}`,'user');setTimeout(()=>addMessage(p.text),300);$('#suggestions').style.display='none';$('#assistant').scrollIntoView({behavior:'smooth'});}));
$('#menuToggle').addEventListener('click',()=>$('.nav-links').classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>$('.nav-links').classList.remove('open')));
let toastTimer;function showToast(t){toast.textContent=t;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300)}
$('#languageBtn').addEventListener('click',()=>showToast('Telugu interface is a planned enhancement. This demo currently uses English.'));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
