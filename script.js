function reveal(){
  const reveals=document.querySelectorAll(".reveal");
  reveals.forEach(el=>{
    const windowHeight=window.innerHeight;
    const elementTop=el.getBoundingClientRect().top;
    if(elementTop<windowHeight-100){
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll",reveal);

function abrirModalCurso(){
  document.getElementById('modal-body').innerHTML=
  `<h2>Curso Profissional Pet</h2>
   <p>Duração: 3 meses</p>
   <p>Aulas práticas com acompanhamento</p>
   <a class="btn" href="https://wa.me/5543996838376?text=Quero%20me%20inscrever">Quero me inscrever</a>`;
  document.getElementById('modal').style.display='flex';
}

function fecharModal(){
  document.getElementById('modal').style.display='none';
}
const horarios = [
  "09:00","09:30","10:00","10:30",
  "11:00","11:30","13:00","13:30",
  "14:00","14:30","15:00","15:30"
];

function abrirAgendamento(servico){
  document.getElementById('servico').value = servico;
  document.getElementById('agendamentoModal').style.display = 'flex';

  const select = document.getElementById('hora');
  select.innerHTML = '<option value="">Selecione o horário</option>';

  horarios.forEach(h=>{
    const opt = document.createElement('option');
    opt.value = h;
    opt.textContent = h;
    select.appendChild(opt);
  });
}

function fecharAgendamento(){
  document.getElementById('agendamentoModal').style.display = 'none';
}

document.getElementById('formAgendamento').addEventListener('submit', function(e){
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const pet = document.getElementById('pet').value;
  const servico = document.getElementById('servico').value;
  const data = document.getElementById('data').value;
  const hora = document.getElementById('hora').value;
  const obs = document.getElementById('obs').value;

  const mensagem = `Olá! Quero agendar:

Nome: ${nome}
Pet: ${pet}
Serviço: ${servico}
Data: ${data}
Hora: ${hora}
Obs: ${obs}`;

  window.open(`https://wa.me/5543996838376?text=${encodeURIComponent(mensagem)}`);
});