const SUPABASE_URL = 'https://bifqmpixcempiambmlft.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_bJxzX3aevjW4Hl_Zcd8Jqg_tSa-q0uZ';
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function bottomNavHTML(active){
  const tabs = [
    { id: 'dashboard', label: 'Panel', href: 'dashboard.html' },
    { id: 'calendario', label: 'Agenda', href: 'calendario.html' },
    { id: 'habitos', label: 'Hábitos', href: 'habitos.html' },
    { id: 'plan', label: 'Plan', href: 'plan.html' },
    { id: 'tonterias', label: 'Tonterías', href: 'tonterias.html' }
  ];
  
  return `<nav class="bottom-nav">
    ${tabs.map((t, i) => `
      <a href="${t.href}" class="${active === t.id ? 'activo' : ''}">
        <span class="tab-num">0${i+1}</span>
        <span class="tab-label">${t.label}</span>
      </a>
    `).join('')}
    <a href="#" onclick="logout()" style="background:#a8563c; color:white;">
      <span class="tab-num">SALIR</span>
    </a>
  </nav>`;
}

async function checkUser(){
  const { data: { session } } = await supabaseClient.auth.getSession();
  if(!session) {
    if(!window.location.pathname.includes('index.html') && window.location.pathname !== '/' && !window.location.pathname.endsWith('/web/')){
      window.location.href = 'index.html';
    }
  }
  return session;
}

async function logout(){
  await supabaseClient.auth.signOut();
  window.location.href = 'index.html';
}

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);
const iso = (d) => { d = new Date(d); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const hoy = () => iso(new Date());
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fechaBonita = (s) => { if(!s) return ''; const [a,m,d] = s.split('-'); return d+'/'+m+'/'+a; };
