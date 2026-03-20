// --- Activar Sonido ---
const openSound=document.getElementById('openSound');
const clickSound=document.getElementById('clickSound');
document.getElementById('enableSound').addEventListener('click', ()=>{
    openSound.play().then(()=>openSound.pause());
    clickSound.play().then(()=>clickSound.pause());
    document.getElementById('enableSound').style.display='none';
});

// --- Ventanas ---
function openWindow(id){
    const win=document.getElementById(id);
    win.style.display='flex';
    win.style.top='100px';
    win.style.left='100px';
    setTimeout(()=>win.classList.add('show'),10);
    openSound.play();
}
function closeWindow(id){
    const win=document.getElementById(id);
    win.classList.remove('show');
    setTimeout(()=>win.style.display='none',300);
}

// --- Drag & Drop PC y Touch ---
let dragItem=null, offsetX, offsetY;
document.querySelectorAll('.titlebar').forEach(bar=>{
    // Mouse
    bar.addEventListener('mousedown', e=>{
        dragItem=bar.parentElement;
        offsetX=e.clientX-dragItem.offsetLeft;
        offsetY=e.clientY-dragItem.offsetTop;
    });
    // Touch
    bar.addEventListener('touchstart', e=>{
        dragItem=bar.parentElement;
        const touch=e.touches[0];
        offsetX=touch.clientX-dragItem.offsetLeft;
        offsetY=touch.clientY-dragItem.offsetTop;
    });
});
document.addEventListener('mousemove', e=>{
    if(dragItem){
        dragItem.style.left=(e.clientX-offsetX)+'px';
        dragItem.style.top=(e.clientY-offsetY)+'px';
    }
});
document.addEventListener('mouseup', ()=>{dragItem=null;});
document.addEventListener('touchmove', e=>{
    if(dragItem){
        const touch=e.touches[0];
        dragItem.style.left=(touch.clientX-offsetX)+'px';
        dragItem.style.top=(touch.clientY-offsetY)+'px';
    }
});
document.addEventListener('touchend', ()=>{dragItem=null;});

// --- Notas ---
const notesArea=document.getElementById('notesContent');
notesArea.value=localStorage.getItem('notes')||'';
notesArea.addEventListener('input', ()=>{ localStorage.setItem('notes', notesArea.value); });

// --- Calculadora CORREGIDA ---
let calcValue = '';
function calcPress(v){
    const display = document.getElementById('calcDisplay');

    // Limpiar si estaba en Error
    if(display.value === 'Error' && v !== 'C') calcValue = '';

    if(v === 'C'){ 
        calcValue = '';
    } else if(v === '='){ 
        if(calcValue.trim() === '') return; // No evalúa si está vacío
        try {
            // Evalúa de forma segura
            calcValue = Function('"use strict";return (' + calcValue + ')')();
        } catch(e){
            calcValue = 'Error';
        }
    } else {
        calcValue += v;
    }
    display.value = calcValue;
}

// --- Chat ---
const chatMessages=document.getElementById('chatMessages');
const chatInput=document.getElementById('chatInput');
let chatHistory=JSON.parse(localStorage.getItem('chat'))||[];
function renderChat(){
    chatMessages.innerHTML='';
    chatHistory.forEach(msg=>{
        const p=document.createElement('p');
        p.textContent=msg;
        chatMessages.appendChild(p);
    });
    chatMessages.scrollTop=chatMessages.scrollHeight;
}
function sendMessage(){
    if(chatInput.value.trim()==='') return;
    chatHistory.push(chatInput.value);
    localStorage.setItem('chat', JSON.stringify(chatHistory));
    chatInput.value='';
    renderChat();
}
renderChat();

// --- Agenda ---
const agendaList=document.getElementById('agendaList');
const agendaInput=document.getElementById('agendaInput');
let reminders=JSON.parse(localStorage.getItem('reminders'))||[];
function renderAgenda(){
    agendaList.innerHTML='';
    reminders.forEach((r,i)=>{
        const li=document.createElement('li');
        li.textContent=r;
        li.onclick=()=>{reminders.splice(i,1); localStorage.setItem('reminders', JSON.stringify(reminders)); renderAgenda();}
        agendaList.appendChild(li);
    });
}
function addReminder(){
    if(agendaInput.value.trim()==='') return;
    reminders.push(agendaInput.value);
    localStorage.setItem('reminders', JSON.stringify(reminders));
    agendaInput.value='';
    renderAgenda();
}
renderAgenda();

// --- Mini Juego ---
const circle=document.getElementById('circle');
const scoreSpan=document.getElementById('score');
let score=0;
function moveCircle(){
    const area=document.getElementById('gameArea');
    const maxX=area.clientWidth-circle.offsetWidth;
    const maxY=area.clientHeight-circle.offsetHeight;
    const x=Math.random()*maxX;
    const y=Math.random()*maxY;
    circle.style.left=x+'px';
    circle.style.top=y+'px';
}
circle.addEventListener('click', ()=>{
    score++;
    scoreSpan.textContent=score;
    moveCircle();
    clickSound.play();
});

// --- Partículas de fondo ---
const canvas=document.getElementById('stars');
const ctx=canvas.getContext('2d');
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
window.addEventListener('resize', ()=>{canvas.width=window.innerWidth; canvas.height=window.innerHeight;});
const stars=[];
for(let i=0;i<200;i++){
    stars.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, radius:Math.random()*1.5, dx:(Math.random()-0.5)*0.2, dy:(Math.random()-0.5)*0.2});
}
function animateStars(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    stars.forEach(s=>{
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.radius,0,Math.PI*2);
        ctx.fillStyle='white';
        ctx.fill();
        s.x+=s.dx; s.y+=s.dy;
        if(s.x<0)s.x=canvas.width;
        if(s.x>canvas.width)s.x=0;
        if(s.y<0)s.y=canvas.height;
        if(s.y>canvas.height)s.y=0;
    });
    requestAnimationFrame(animateStars);
}
animateStars();