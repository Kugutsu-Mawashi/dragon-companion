'use strict';
const $=s=>document.querySelector(s), byId=id=>CHARACTERS.find(c=>c.id===Number(id));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={overview:'Command overview',roster:'My roster',pvp:'PvP formations',pve:'PvE progression',database:'Luminary database',effects:'Effects codex'};
const modes={pvp:['Arena attack','Arena defense','Guild PvP'],pve:['Campaign','Boss battles','Faction tower','Expedition']};
const roleIcons={Guardian:'⬡',Priest:'✚',Assassin:'✧',Warrior:'⚔',Archer:'⌖',Mage:'✦'};
const factions=['Unknown','Sanctum Glory','Wild Spirit','Arcane Wisdom','Illusion Veil','Elemental Echo','Otherworld Return'];
const emptyState=()=>({version:1,roster:{},teams:{},dreamTeams:{firstTeam:Array(TEAM_SIZE+3).fill(0),secondTeam:Array(TEAM_SIZE+3).fill(0),main:Array(TEAM_SIZE+3).fill(0),second:Array(TEAM_SIZE+3).fill(0)},collapsedTeams:{},tasks:[],progress:{campaign:'',tower:'',boss:'',notes:''},resources:{diamonds:0,gold:0,shards:0,tickets:0}});
let state=emptyState(),view='overview',mode='Arena attack',search='',role='',rarity='',ownedFilter=false,sortMode='name-asc';
try{let v=JSON.parse(localStorage.getItem('luminary-command-v1')||'null');if(v)state=normalize(v)}catch(e){console.warn(e)}
function normalize(v, importing=false){let s=emptyState();if(!v||Array.isArray(v)||typeof v.roster!=='object'||!v.roster||Array.isArray(v.roster))throw Error('Invalid backup');for(const [key,val] of Object.entries(v.roster||{})){if(byId(key)&&(!importing||byId(key).visible||state.roster[key])&&val&&typeof val==='object')s.roster[key]={star:String(val.star||''),level:Number(val.level)||1,gear:String(val.gear||''),set:String(val.set||''),relic:String(val.relic||''),divinity:String(val.divinity||''),faction:[...factions,'None'].includes(val.faction)?val.faction:'Unknown',secondaryFaction:[...factions,'None'].includes(val.secondaryFaction)?val.secondaryFaction:'Unknown',notes:String(val.notes||'')}}for(const [k,vv] of Object.entries(v.teams||{})){if(!Object.values(modes).flat().includes(k)||!vv)continue;s.teams[k]={slots:Array.from({length:TEAM_SIZE},(_,i)=>byId(vv.slots?.[i])&&s.roster[vv.slots[i]]?Number(vv.slots[i]):0),wyrm:String(vv.wyrm||''),notes:String(vv.notes||''),goal:String(vv.goal||'')}}for(const key of ['firstTeam','secondTeam','main','second']){const seen=new Set();s.dreamTeams[key]=Array.from({length:TEAM_SIZE+3},(_,i)=>{const id=Number(v.dreamTeams?.[key]?.[i])||0;if(!byId(id)||seen.has(id)||((key==='firstTeam'||key==='secondTeam')&&!s.roster[id]))return 0;seen.add(id);return id})}for(const key of ['firstTeam','secondTeam','main','second'])if(v.collapsedTeams?.[key]===true)s.collapsedTeams[key]=true;s.tasks=Array.isArray(v.tasks)?v.tasks.filter(x=>x&&typeof x.text==='string').map(x=>({id:String(x.id||Date.now()),text:x.text,done:!!x.done,priority:['High','Medium','Low'].includes(x.priority)?x.priority:'Medium'})):[];for(const k of Object.keys(s.progress))s.progress[k]=String(v.progress?.[k]||'');for(const k of Object.keys(s.resources))s.resources[k]=Math.max(0,Number(v.resources?.[k])||0);return s}
const byName=(a,b)=>a.name.localeCompare(b.name,undefined,{sensitivity:'base'})||a.title.localeCompare(b.title)||a.id-b.id;
const DREAM_TEAMS={firstTeam:'First Team',secondTeam:'Second Team',main:'Dream First Team',second:'Dream Second Team'};
const isDreamTeam=key=>key==='main'||key==='second';
function lineupTile(key,id,i,slots,candidates){const c=byId(id),owned=!!state.roster[id],title=DREAM_TEAMS[key],kind=i<TEAM_SIZE?'starter':'substitute',position=i<TEAM_SIZE?i+1:i-TEAM_SIZE+1;return `<div data-lineup-key="${key}" data-lineup-index="${i}" class="dream-slot lineup-tile ${c?(owned?'dream-owned':'dream-unowned'):'dream-empty'}"><div class="dream-portrait" ${c?'style="cursor:grab;touch-action:none;user-select:none"':''}>${c?avatar(c):'<span class="avatar">＋</span>'}</div><span class="dream-class">${c?esc(c.role):'Unassigned'}</span><b title="${c?esc(c.name+' • '+c.title):''}">${c?esc(c.name):'Empty'}</b>${c?`<span class="dream-title" title="${esc(c.title||'Luminary')}">${esc(c.title||'Luminary')}</span>${isDreamTeam(key)?`<span class="tag ${owned?'gold':'dream-missing-tag'}">${owned?'Owned':'Not owned'}</span>`:starsHtml(state.roster[id]?.star)}`:'<span class="dream-title">Choose Luminary</span>'}<select data-dream-team="${key}" data-dream-slot="${i}" aria-label="${title}, ${kind} ${position}"><option value="0">Select</option>${candidates.map(x=>`<option value="${x.id}" ${id===x.id?'selected':''} ${slots.includes(x.id)&&id!==x.id?'disabled':''}>${esc(x.name)}${x.title?' • '+esc(x.title):''}</option>`).join('')}</select></div>`}
function dreamTeamSection(){const all=CHARACTERS.slice().sort(byName),owned=all.filter(c=>state.roster[c.id]);return `<section class="dream-section roster-teams-section" aria-label="Teams"><div class="section-head"><div><h2>Teams</h2><p>Build your two current lineups and two dream lineups. Drag a portrait to another slot in the same team to move or swap starters and substitutes. Grey dream portraits indicate Luminaries you haven't collected.</p></div><span class="tag gold">Team planner</span></div><div class="lineup-scroll"><div class="lineup-rows">${Object.entries(DREAM_TEAMS).map(([key,title])=>{const slots=state.dreamTeams[key],dream=isDreamTeam(key),candidates=dream?all:owned,starting=slots.slice(0,TEAM_SIZE),subs=slots.slice(TEAM_SIZE),ownedCount=slots.filter(id=>id&&state.roster[id]).length,picked=slots.filter(Boolean).length,collapsed=!!state.collapsedTeams[key];return `<article class="card lineup-row ${collapsed?'lineup-collapsed':''}"><button type="button" class="lineup-toggle" data-lineup-toggle="${key}" aria-expanded="${!collapsed}" aria-controls="lineup-content-${key}"><span class="lineup-toggle-icon" aria-hidden="true">${collapsed?'＋':'−'}</span><span class="lineup-toggle-title">${title}</span><span class="lineup-summary">${starting.filter(Boolean).length}/6 starters · ${subs.filter(Boolean).length}/3 substitutes</span>${dream?`<span class="tag ${ownedCount===picked&&picked===TEAM_SIZE+3?'teal':'gold'}">${ownedCount}/${picked||9} owned</span>`:''}<span class="lineup-toggle-label">${collapsed?'Expand':'Collapse'}</span></button><div id="lineup-content-${key}" class="lineup-row-content" ${collapsed?'hidden':''}><section class="lineup-group lineup-starters"><div class="lineup-heading"><h3>Starters</h3><span class="subtle">${starting.filter(Boolean).length}/6</span></div><div class="lineup-starter-slots">${starting.map((id,i)=>lineupTile(key,id,i,slots,candidates)).join('')}</div></section><section class="lineup-group lineup-subs"><div class="lineup-heading"><h3>Substitutes</h3><span class="subtle">${subs.filter(Boolean).length}/3</span></div><div class="lineup-sub-slots">${subs.map((id,i)=>lineupTile(key,id,i+TEAM_SIZE,slots,candidates)).join('')}</div></section></div></article>`}).join('')}</div></div></section>`}
function toggleLineup(key){if(!Object.hasOwn(DREAM_TEAMS,key))return false;if(state.collapsedTeams[key])delete state.collapsedTeams[key];else state.collapsedTeams[key]=true;save();return true}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lineup-toggle]');if(!b)return;const key=b.dataset.lineupToggle;if(toggleLineup(key)){render();document.querySelector(`[data-lineup-toggle="${key}"]`)?.focus()}});
function swapLineupSlots(key, from, to) {
  if (!Object.hasOwn(DREAM_TEAMS, key)) return false;
  const slots = state.dreamTeams[key];
  if (![from,to].every(i => Number.isInteger(i) && i >= 0 && i < slots.length) ||
      from === to || !slots[from]) return false;
  [slots[from], slots[to]] = [slots[to], slots[from]];
  save();
  return true;
}

let lineupDrag = null;
function lineupDestination(x, y) {
  const tile = document.elementFromPoint(x, y)?.closest('[data-lineup-index]');
  return tile && tile !== lineupDrag.tile && tile.dataset.lineupKey === lineupDrag.key ? tile : null;
}
function clearLineupDrag() {
  const drag = lineupDrag;
  if (!drag) return;
  lineupDrag = null;
  drag.tile.style.opacity = '';
  if (drag.over) drag.over.style.outline = '';
  if (drag.tile.hasPointerCapture(drag.pointer)) drag.tile.releasePointerCapture(drag.pointer);
}
document.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0 || e.target.closest('select,button,input,a')) return;
  const tile = e.target.closest('[data-lineup-index]');
  if (!tile || (e.pointerType !== 'mouse' && !e.target.closest('.dream-portrait'))) return;
  const key = tile.dataset.lineupKey, index = Number(tile.dataset.lineupIndex);
  if (!state.dreamTeams[key]?.[index]) return;
  clearLineupDrag();
  lineupDrag = {tile, key, index, pointer:e.pointerId, x:e.clientX, y:e.clientY, active:false, over:null};
  tile.setPointerCapture(e.pointerId);
});
document.addEventListener('pointermove', e => {
  const drag = lineupDrag;
  if (!drag || e.pointerId !== drag.pointer) return;
  if (!drag.active && Math.hypot(e.clientX-drag.x, e.clientY-drag.y) < 6) return;
  drag.active = true;
  drag.tile.style.opacity = '0.55';
  const strip = drag.tile.closest('.lineup-scroll');
  if (strip) {
    const bounds = strip.getBoundingClientRect();
    if (e.clientX > Math.min(innerWidth,bounds.right)-32) strip.scrollLeft += 18;
    else if (e.clientX < Math.max(0,bounds.left)+32) strip.scrollLeft -= 18;
  }
  const next = lineupDestination(e.clientX, e.clientY);
  if (next !== drag.over) {
    if (drag.over) drag.over.style.outline = '';
    if (next) next.style.outline = '2px solid currentColor';
    drag.over = next;
  }
});
document.addEventListener('pointerup', e => {
  const drag = lineupDrag;
  if (!drag || e.pointerId !== drag.pointer) return;
  const target = drag.active && lineupDestination(e.clientX, e.clientY);
  clearLineupDrag();
  if (target && swapLineupSlots(drag.key, drag.index, Number(target.dataset.lineupIndex))) render();
});
for (const event of ['lostpointercapture','pointercancel']) {
  document.addEventListener(event, e => {
    if (lineupDrag?.pointer === e.pointerId) clearLineupDrag();
  });
}
document.addEventListener('dragstart', e => {
  if (e.target.closest('[data-lineup-index]')) e.preventDefault();
});

function setDreamSlot(key,index,id){if(!Object.hasOwn(DREAM_TEAMS,key)||!Number.isInteger(index)||index<0||index>=TEAM_SIZE+3)return false;id=Number(id)||0;const slots=state.dreamTeams[key];if(id&&(!byId(id)||(!isDreamTeam(key)&&!state.roster[id])||slots.some((v,i)=>v===id&&i!==index)))return false;slots[index]=id;save();return true}
document.addEventListener('change',e=>{const {dreamTeam,dreamSlot}=e.target.dataset;if(dreamTeam&&dreamSlot!==undefined){if(setDreamSlot(dreamTeam,Number(dreamSlot),e.target.value))render();}});
const roster=()=>Object.entries(state.roster).map(([id,p])=>({c:byId(id),p})).filter(x=>x.c).sort((a,b)=>byName(a.c,b.c));
const save=()=>{try{localStorage.setItem('luminary-command-v1',JSON.stringify(state))}catch(e){toast('Unable to save locally; export a backup.')}};
let timer;function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('visible'),2800)}
const button=(text,action,cls='ghost')=>`<button class="${cls}" data-action="${action}">${text}</button>`;
const roleTag=c=>`<span class="tag teal">${esc(c.role)}</span>`;
const rarityTag=c=>`<span class="tag ${c.rarity==='SSR EX'?'ex':c.rarity==='SSR+'?'gold':c.rarity==='SSR'?'violet':''}">${esc(c.rarity)}</span>`;
const avatar=c=>`<span class="avatar portrait-${c.rarity.replace('+','plus').replace(/[^a-z]/gi,'').toLowerCase()}" aria-hidden="true"><span>${roleIcons[c.role]||'✦'}</span>${c.portrait?`<img src="${esc(c.portrait)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</span>`;
function navigate(v){if(!labels[v])return;view=v;search=role=rarity='';ownedFilter=false;if(modes[v])mode=modes[v][0];location.hash=v;render();$('.sidebar').classList.remove('open')}
function render(){ $('#page-title').textContent=labels[view];document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));$('#view').innerHTML=({overview,roster:rosterView,database:databaseView,effects:effectsView,pvp:teamView,pve:teamView}[view])() }
function stat(n,l,icon){return `<div class="card stat"><span class="symbol">${icon}</span><strong>${esc(n)}</strong><small>${esc(l)}</small></div>`}
function overview(){const r=roster(),t=Object.values(state.teams).filter(x=>x.slots.some(Boolean)).length,roles=new Set(r.map(x=>x.c.role));return `<section class="hero"><p class="eyebrow">YOUR PERSONAL FIELD COMMAND</p><h2>Prepare your next victory.</h2><p>Know your roster, optimize formations, and invest in upgrades that matter in both Arena and the campaign.</p>${button(r.length?'Review my roster':'Start building your roster',r.length?'nav:roster':'add','primary')}</section><section class="grid stats">${stat(r.length,'Luminaries owned','♙')}${stat(t,'Planned formations','⚔')}${stat(roles.size+'/6','Roles represented','◈')}</section><section class="grid two"><article class="card mode-card"><span class="icon">⚔</span><span class="tag red">COMPETITIVE</span><h2>PvP battle lab</h2><p>Prepare attack and defense squads, identify threat counters, and compare opening tempo.</p>${button('Open PvP planner','nav:pvp')}</article><article class="card mode-card"><span class="icon">✦</span><span class="tag teal">PROGRESSION</span><h2>PvE expedition</h2><p>Save campaign, boss, tower and expedition teams. Track progression and plan your next clear.</p>${button('Open PvE planner','nav:pve')}</article></section><section><div class="card"><div class="section-head"><h2>Roster coverage</h2>${button('View all','nav:roster','mini ghost')}</div>${Object.keys(roleIcons).map(k=>{let n=r.filter(x=>x.c.role===k).length;return `<div class="metric"><span>${k}</span><b>${n}</b></div><div class="progress"><span style="width:${r.length?n/r.length*100:0}%"></span></div>`}).join('')}</div></section>`}
const sortOptions={'name-asc':'Name A–Z','name-desc':'Name Z–A','rarity-desc':'Rarity high–low','rarity-asc':'Rarity low–high','class':'Class grouping','owned':'Owned first','id':'Game ID'};
function filters(isDb){return `<div class="filterbar"><input id="search" placeholder="Search Luminaries…" aria-label="Search" value="${esc(search)}"><select id="role" aria-label="Class"><option value="">All classes</option>${Object.keys(roleIcons).map(x=>`<option ${role===x?'selected':''}>${x}</option>`).join('')}</select><select id="rarity" aria-label="Rarity"><option value="">All rarities</option>${['R','SR','SSR','SSR+','SSR EX'].map(x=>`<option ${rarity===x?'selected':''}>${x}</option>`).join('')}</select>${isDb?`<select id="db-sort" aria-label="Sort database">${Object.entries(sortOptions).map(([v,l])=>`<option value="${v}" ${sortMode===v?'selected':''}>${l}</option>`).join('')}</select><button class="ghost" data-action="filter-owned">${ownedFilter?'✓ Owned only':'Show owned only'}</button>`:button('＋ Add character','add','primary')}</div>`}
function match(c){return (!search||`${c.name} ${c.title} ${c.role}`.toLowerCase().includes(search.toLowerCase()))&&(!role||c.role===role)&&(!rarity||c.rarity===rarity)&&(!ownedFilter||state.roster[c.id])}
function unit(c,p){
  const actions = p
    ? button('Profile','details:'+c.id,'primary') + button('Skills','skills:'+c.id)
    : c.visible ? button('Add to Roster','details:'+c.id,'primary') : button('Skills','skills:'+c.id);
  return `<article class="card unit"><div class="unit-head">${avatar(c)}<div><h3>${esc(c.name)}</h3><div class="subtitle">${esc(c.title||'Luminary')}</div></div></div><div class="tags">${rarityTag(c)}${roleTag(c)}${!c.visible?'<span class="tag red">Hidden record</span>':''}${p?'<span class="tag gold">Owned</span>':''}</div>${p?`<div class="unit-data"><span>Stars<b>${starsHtml(p.star)}</b></span><span>Level<b>${esc(p.level||'—')}</b></span><span>Primary faction<b>${esc(factionValue(c,0))}</b></span><span>Secondary faction<b>${esc(factionValue(c,1))}</b></span></div>`:''}<div class="unit-actions">${actions}</div></article>`}
function rosterView(){const own=roster().filter(x=>match(x.c));return `${dreamTeamSection()}<div class="section-head"><div><h2>Your Luminary collection</h2><p>View stats and manage your owned Luminaries.</p></div><span class="tag gold">${roster().length} owned</span></div>${filters(false)}<div id="results">${own.length?`<div class="grid roster-grid">${own.map(x=>unit(x.c,x.p)).join('')}</div>`:`<div class="card empty"><span>♙</span><h3>${roster().length?'No matching Luminaries':'Your collection awaits'}</h3><p>${roster().length?'Clear the filters to see more characters.':'Select characters from the database and record their stars, levels and build notes.'}</p>${button('Add a Luminary','add','primary')}</div>`}</div>`}
function dbEntries(){const rank={'R':1,'SR':2,'SSR':3,'SSR+':4,'SSR EX':5},sorters={'name-asc':byName,'name-desc':(a,b)=>byName(b,a),'rarity-desc':(a,b)=>(rank[b.rarity]-rank[a.rarity])||byName(a,b),'rarity-asc':(a,b)=>(rank[a.rarity]-rank[b.rarity])||byName(a,b),'class':(a,b)=>a.role.localeCompare(b.role)||byName(a,b),'owned':(a,b)=>Number(!!state.roster[b.id])-Number(!!state.roster[a.id])||byName(a,b),'id':(a,b)=>a.id-b.id};return CHARACTERS.filter(c=>match(c)).sort(sorters[sortMode]||byName)}
function databaseView(){let entries=dbEntries();return `<div class="section-head"><div><h2>Luminary archive</h2><p>${CHARACTERS.length} characters in the shared catalogue.</p></div><span class="tag gold">Game snapshot</span></div><div class="notice gold">Unverified or unreleased characters may lack artwork. Skill values can be level-dependent; consult the game for the final numbers.</div>${filters(true)}<div id="results"><div class="metric"><span>${entries.length} matches</span><span>Open a profile to compare stats</span></div>${entries.length?`<div class="grid roster-grid">${entries.map(c=>unit(c,state.roster[c.id])).join('')}</div>`:'<div class="card empty"><h3>No matching Luminaries</h3><p>Try another name, class or rarity.</p></div>'}</div>`}
function team(){return state.teams[mode]??(state.teams[mode]={slots:Array(TEAM_SIZE).fill(0),wyrm:'',notes:'',goal:''})}
const tips={pvp:[['Win the tempo race','Consider Lilith, Medusa, Atanith or Arcane cost-reduction gear for Overdrive timing. Their effects may not stack.'],['Disrupt the carry','Atanith targets the nearest enemy; Prometheus targets highest ATK. Match formation to the enemy.'],['Counter healing','Hermes can apply strong healing reduction; Grievous Wound is another option.'],['Protect your opener','Hitomi and Vivienne target the highest-ATK ally in their own column. Use placement deliberately.']],pve:[['Campaign','Balance a front-line Guardian, a healer or shielder, and reliable damage. Group enemies for AoE; swap to control when overwhelmed.'],['Boss battles','Prioritize sustained single-target damage, survival, and effects that work on the boss. Check control immunity.'],['Faction tower','Track faction eligibility manually and build a second squad before spreading rare resources.'],['Expedition','Prefer repeatable sustain and balanced coverage over burst-only teams.']]};
function suggest(){const r=roster(),chosen=team().slots.map(byId).filter(Boolean),count=k=>chosen.filter(c=>c.role===k).length;let lines=[];if(!chosen.length)lines.push('Choose owned characters to receive formation checks.');else{if(!count('Guardian'))lines.push('No Guardian selected; verify that your frontline can survive.');if(!count('Priest'))lines.push('No Priest selected; consider healing, shielding, or other sustain.');if(chosen.length<TEAM_SIZE)lines.push('Fill the remaining formation slots.');let c=chosen.map(x=>x.name).join(', ');if(c.includes('Hitomi')||c.includes('Vivienne'))lines.push('Place Hitomi/Vivienne in the same column as the intended highest-ATK ally.');if(view==='pvp'&&!chosen.some(x=>x.skills.some(y=>/Overdrive cooldown|Energy cost|Energy Consumption/i.test(y.description))))lines.push('No obvious Overdrive timing effect detected in the base skill text.');if(view==='pve'&&mode==='Boss battles'&&!chosen.some(x=>x.role==='Archer'||x.role==='Assassin'))lines.push('Check whether your main DPS has strong single-target damage.');if(view==='pve'&&mode==='Faction tower')lines.push('Confirm faction eligibility in-game. Faction entries can be tracked in the roster.');if(!lines.length)lines.push('Basic composition checks pass. Test it in-game and record the result.')}return lines}
function teamView(){let t=team(),own=roster();return `<div class="section-head"><div><h2>${view==='pvp'?'Arena battle lab':'Expedition command'}</h2><p>${view==='pvp'?'Save counter formations and attack or defense plans.':'Track your campaign and boss progression independently.'}</p></div><button class="ghost" data-action="nav:roster">Manage roster</button></div><div class="tabs">${modes[view].map(x=>`<button data-action="mode:${esc(x)}" class="${mode===x?'active':''}">${esc(x)}</button>`).join('')}</div><section class="card"><div class="section-head"><div><h2>${esc(mode)}</h2><p class="muted">Your planned six-Luminary squad</p></div><button data-action="suggest-team" class="primary" ${own.length?'':'disabled'}>Suggest from roster</button></div><div class="team">${t.slots.map((id,i)=>{let c=byId(id);return `<div class="slot">${c?avatar(c):'<span class="avatar">＋</span>'}<small class="slot-class">${c?esc(c.role):'Unassigned'}</small><b>${c?esc(c.name):'Empty'}</b>${c?starsHtml(state.roster[id]?.star):''}<select data-slot="${i}" aria-label="Slot ${i+1}"><option value="0">Select unit</option>${own.map(({c:x,p})=>`<option value="${x.id}" ${id===x.id?'selected':''} ${t.slots.includes(x.id)&&id!==x.id?'disabled':''}>${esc(x.name)}${x.title?' • '+esc(x.title):''}</option>`).join('')}</select></div>`}).join('')}</div><br><div class="form"><label>Wyrm<input id="team-wyrm" value="${esc(t.wyrm)}" placeholder="e.g. Nymph Dragon"></label><label>${view==='pvp'?'Opponent / matchup':'Stage or target'}<input id="team-goal" value="${esc(t.goal)}" placeholder="${view==='pvp'?'e.g. heavy healing':'e.g. Chapter 34-20'}"></label><label class="wide">Battle notes<textarea id="team-notes" placeholder="Ability synergies, enemy carry, wins, losses, positioning adjustments…">${esc(t.notes)}</textarea></label></div><div class="line"><span class="subtle">Changes save automatically.</span><button data-action="clear-team" class="danger mini">Clear formation</button></div></section><section class="grid split"><div class="card"><h2>Formation review</h2><div class="list">${suggest().map(x=>`<div class="row"><span class="tag teal">Check</span><div>${esc(x)}</div></div>`).join('')}</div></div><div class="card"><h2>${view==='pvp'?'Matchup playbook':'Mode playbook'}</h2><div class="list">${tips[view].map(([t,d])=>`<div class="row"><div><b>${t}</b><p>${d}</p></div></div>`).join('')}</div></div></section>${view==='pve'?`<section class="card"><h2>Progress journal</h2><div class="form"><label>Campaign stage<input data-progress="campaign" value="${esc(state.progress.campaign)}" placeholder="Chapter / stage"></label><label>Faction tower<input data-progress="tower" value="${esc(state.progress.tower)}" placeholder="Faction and floor"></label><label>Boss milestone<input data-progress="boss" value="${esc(state.progress.boss)}" placeholder="Best score / tier"></label><label class="wide">Progression notes<textarea data-progress="notes">${esc(state.progress.notes)}</textarea></label></div></section>`:''}`}
function autoTeam(){
  const ranked=roster().sort((a,b)=>(b.p.level-a.p.level)||byName(a.c,b.c));
  const picked=[],investment=new Map(ranked.map((x,i)=>[x.c.id,ranked.length>1?4*(1-i/(ranked.length-1)):4]));
  const score=x=>(investment.get(x.c.id)||0)+picked.reduce((n,y)=>n+Math.min(7,pairScore(x.c,y.c)),0);
  function addBest(test=()=>true){
    const remaining=ranked.filter(x=>!picked.includes(x)&&test(x));
    if(remaining.length&&picked.length<TEAM_SIZE){remaining.sort((a,b)=>score(b)-score(a)||ranked.indexOf(a)-ranked.indexOf(b));picked.push(remaining[0]);}
  }
  addBest(x=>x.c.role==='Guardian');addBest(x=>x.c.role==='Priest');
  if(view==='pvp')addBest(x=>skillsMatch(x.c,/Overdrive cooldown|Overdrive Energy cost|Energy consumption|Control Immunity|cannot be targeted/i));
  else if(mode==='Boss battles')addBest(x=>['Archer','Assassin'].includes(x.c.role)&&skillsMatch(x.c,/single target|current target|basic attack/i));
  while(picked.length<TEAM_SIZE&&picked.length<ranked.length)addBest();
  const t=team();t.slots=Array.from({length:TEAM_SIZE},(_,i)=>picked[i]?.c.id||0);
  const selected=picked.map(x=>x.c), links=teamSynergies(selected);
  const used=new Set(),details=[];
  for(const link of links){const key=[link.kind,...[link.a,link.b].sort((a,b)=>a-b)].join(':');if(used.has(key)||details.length>=8)continue;used.add(key);details.push('• '+link.kind+' — '+link.why);}
  const covered=new Set(links.flatMap(x=>[x.a,x.b]));const rolePatterns={Guardian:/shield|damage reduction|taunt|protect/i,Priest:/heals?|restores HP|shield|ally|allies/i,Assassin:/teleports?|blinks?|single target|damage/i,Warrior:/damage|attack speed|rage/i,Archer:/basic attack|single target|damage/i,Mage:/magic damage|debuff|skill|Overdrive/i};
  const individuals=selected.filter(c=>!covered.has(c.id)).map(c=>{const s=skillsMatch(c,rolePatterns[c.role]||/damage/i)||c.skills.find(x=>x.name!=='Basic Attack'&&!/temporarily unavailable/.test(x.description));if(!s)return '• '+c.name+' — role coverage ('+c.role+'); no reliable skill interaction identified.';let snippet=s.description.replace(/\{\d+\}/g,'[level-dependent]').replace(/\s+/g,' ').trim();if(snippet.length>220)snippet=snippet.slice(0,217).replace(/\s+\S*$/,'')+'…';return '• '+c.name+' — '+s.name+': '+snippet;});
  const clean=t.notes.replace(/(?:\n\n)?\[Suggested formation\][\s\S]*?\[End suggestion\]/g,'').trim();
  const checks=suggest().filter(x=>!x.startsWith('Basic composition'));
  let notes='[Suggested formation]\n'+mode+' — ability-based suggestion from your owned roster; not a combat simulation.\n\nSelected: '+selected.map(c=>c.name).join(', ')+'.';
  notes+='\n\nAbility synergies:\n'+(details.length?details.join('\n'):'• No verified pair interaction found among these available Luminaries. Prioritized role coverage, mode suitability and investment.');
  if(individuals.length)notes+='\n\nAdditional ability contributions:\n'+individuals.join('\n');
  if(checks.length)notes+='\n\nFormation checks:\n• '+checks.join('\n• ');
  t.notes=(clean?clean+'\n\n':'')+notes+'\n\nVerify skill levels, targeting, faction and effects in-game; predicted synergy is conditional.\n[End suggestion]';
  save();render();toast('Suggested squad and ability synergies saved to battle notes');
}
function upgradeView(){const r=roster();const open=state.tasks.filter(t=>!t.done).length;return `<div class="section-head"><div><h2>Upgrade intelligence</h2><p>Set targets, track resources, and prioritize efficient progression.</p></div><span class="tag gold">${open} open tasks</span></div><section class="card"><h2>Resource snapshot</h2><div class="form">${Object.entries(state.resources).map(([k,v])=>`<label>${k[0].toUpperCase()+k.slice(1)}<input type="number" min="0" data-resource="${k}" value="${v}"></label>`).join('')}</div></section><section class="grid split"><div class="card"><h2>Upgrade queue</h2><form id="taskform" class="filterbar"><input name="text" placeholder="e.g. Rank up carry's relic" required><select name="priority"><option>High</option><option selected>Medium</option><option>Low</option></select><button class="primary">＋ Add</button></form><br><div class="list">${state.tasks.length?state.tasks.map(t=>`<div class="row check ${t.done?'done':''}"><input type="checkbox" aria-label="Complete upgrade" data-task="${esc(t.id)}" ${t.done?'checked':''}><div class="task-text">${esc(t.text)}</div><span class="tag ${t.priority==='High'?'gold':''}">${esc(t.priority)}</span><button class="mini danger" data-action="delete-task:${esc(t.id)}" aria-label="Remove task">×</button></div>`).join(''):'<p class="muted">No tasks yet. Add a target to begin.</p>'}</div></div><div class="card"><h2>Priority ideas</h2><div class="list">${(r.length?[['Star ranks',`${r.filter(x=>!x.p.star).length} owned characters have no star rank recorded.`],['Build notes',`${r.filter(x=>!x.p.notes).length} profiles have no build notes yet.`]]:[['Build the collection','Track your characters first for account-specific checks.']]).map(([x,y])=>`<div class="row"><div><b>${x}</b><p>${y}</p></div></div>`).join('')}<div class="row"><div><b>Gear resonance</b><p>Upgrade weakest gear to a shared breakpoint before overinvesting in a single slot.</p></div></div><div class="row"><div><b>PvP gear choices</b><p>Arcane saves 1 Overdrive energy; Energy starts with +1. Judgment boosts Overdrive damage. Verify eligibility in-game.</p></div></div></div></div></section>`}
function modal(title,body,footer=button('Done','close')){
  const dialog = $('#modal');
  $('#modal-content').innerHTML = `<div class="modal-header"><h2>${title}</h2><button class="ghost" data-action="close" aria-label="Close">×</button></div><div class="modal-body">${body}</div>${footer ? `<div class="modal-footer">${footer}</div>` : ''}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function closeOnBackdropClick(e){const dialog=$('#modal');if(!dialog?.open||e.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}
document.addEventListener('click',closeOnBackdropClick);
function addModal(){modal('Add a Luminary',`<input id="add-search" placeholder="Find a character…" aria-label="Filter character list"><br><br><div id="add-results" class="list">${addResults('')}</div>`)}
function addResults(s){let rows=CHARACTERS.filter(c=>c.visible&&!state.roster[c.id]&&`${c.name} ${c.title}`.toLowerCase().includes(s.toLowerCase())).sort(byName).slice(0,35);return rows.length?rows.map(c=>`<div class="row">${avatar(c)}<div><b>${esc(c.name)}</b><p>${esc(c.title)} · ${esc(c.role)} · ${esc(c.rarity)}</p></div>${button('Collect','details:'+c.id,'primary mini')}</div>`).join(''):'<p class="muted">No matching untracked characters.</p>'}
document.addEventListener('change',e=>{if(e.target.id==='db-sort'){sortMode=e.target.value;render()}});
document.addEventListener('click', e => {
  const picker = document.querySelector('.rank-picker[open]');
  if (!picker) return;
  if (!picker.contains(e.target)) {
    picker.open = false;
    return;
  }
  if (!e.target.matches('input[name="star"]')) return;
  const summary = picker.querySelector('summary');
  summary.innerHTML = starsHtml(e.target.value);
  summary.setAttribute('aria-label', 'Star rank: ' + (e.target.value || 'Not set'));
  picker.open = false;
  summary.focus();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const picker = document.querySelector('.rank-picker[open]');
  if (picker) {
    e.preventDefault();
    picker.open = false;
    picker.querySelector('summary').focus();
  }
});
const statLabels = {HP:'HP', ATK:'Attack', PDEF:'Physical defence', MDEF:'Magic defence'};
const numberFormat = new Intl.NumberFormat('en-GB');
function profileLink(profile) {
  if (!profile.sourceUrl) return '';
  return `<a href="${esc(profile.sourceUrl)}" target="_blank" rel="noopener noreferrer">Gacha.gg profile</a>`;
}
function statTable(c) {
  const p = c.profile;
  const rows = Object.entries(statLabels).map(([key,label]) => {
    const maximum = p.maxStats?.[key];
    const base = p.baseStats?.[key];
    return `<tr><th scope="row">${label}</th><td>${Number.isFinite(base) ? numberFormat.format(base) : '—'}</td><td>${Number.isFinite(maximum?.value) ? numberFormat.format(maximum.value) : '—'}</td><td>${maximum?.rank ? '#'+maximum.rank : '—'}</td></tr>`;
  }).join('');
  const notes = [];
  if (p.baseNote) notes.push(esc(p.baseNote));
  else if (!p.baseStats) notes.push('Level 1 values are unverified.');
  if (p.maxStats) notes.push(esc(p.maxNote || 'Max compares level 100 at 19 stars, before equipment, runes, artifacts and myths.'));
  if (p.sourceUrl) notes.push('Ranks from ' + profileLink(p) + '.');
  else notes.push('Ranks compare the 120 tracker records at their respective max benchmarks. Tied values share a rank.');
  return `<section class="wide profile-stats"><h3>Reference stats</h3><table aria-label="Luminary reference stats"><thead><tr><th>Stat</th><th>Base · Lv 1</th><th>Max</th><th>Rank</th></tr></thead><tbody>${rows}</tbody></table><p class="subtle">${notes.join(' ')}</p></section>`;
}
function factionValue(c, index) {
  return c.profile.factions?.[index] || 'Unknown';
}
function skillCard(skill) {
  const meta = [skill.type, ...(skill.tags || [])];
  if (skill.cooldownSeconds != null) meta.push(skill.cooldownSeconds+' s cooldown');
  if (skill.unlockLevel != null) meta.push('Unlocks at level '+skill.unlockLevel);
  if (skill.fromStars != null) meta.push(skill.fromStars+'★ upgrade');
  const levels = Object.entries(skill.levels || {});
  const scaling = levels.length ? `<details><summary>Skill values by level</summary><dl class="skill-levels">${levels.map(([level,value])=>`<div><dt>Lv ${esc(level)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl></details>` : '';
  return `<article class="skill"><h3>${esc(skill.name)}</h3><p class="subtle">${meta.map(esc).join(' · ')}</p><p>${esc(skill.description)}</p>${scaling}</article>`;
}
function skillContent(c) {
  const p = c.profile;
  const source = p.sourceUrl ? `<p class="subtle">${profileLink(p)}</p>` : '';
  const list = p.skills || c.skills;
  return `${source}${list.length ? list.map(skillCard).join('') : '<p>Skill data unavailable.</p>'}`;
}
function details(id) {
  const c = byId(id);
  if (!c) return;
  if (!c.visible && !state.roster[id]) {
    modal(esc(c.name) + ' · Profile', statTable(c) + skillContent(c));
    return;
  }
  const p = state.roster[id] || {star:'', level:1, notes:''};
  modal(`${esc(c.name)} · Profile`, `
    <div class="unit-actions profile-actions">
      <button class="primary" type="submit" form="charform">${state.roster[id]?'Save profile':'Add to Roster'}</button>
      ${state.roster[id]?button('Remove from my roster','remove:'+id,'danger'):''}
    </div>
    <div class="unit-head">${avatar(c)}<div><b>${esc(c.title)}</b><div class="tags">${rarityTag(c)} ${roleTag(c)}</div></div></div>
    <form class="form profile-form" id="charform" data-id="${id}">
      <div class="profile-field"><span>Star rank</span>${starPicker(p.star)}</div>
      <label class="profile-field">Level<input type="number" min="1" name="level" value="${esc(p.level)}"></label>
      <div>Primary faction<strong class="faction-value">${esc(factionValue(c,0))}</strong></div>
      <div>Secondary faction<strong class="faction-value">${esc(factionValue(c,1))}</strong></div>
      ${statTable(c)}
      <label class="wide">Build notes<textarea name="notes" placeholder="Talent nodes, team roles, planned upgrades…">${esc(p.notes)}</textarea></label>
      <details class="wide profile-skills"><summary>View skills</summary>${skillContent(c)}</details>
    </form>`, null);
}
function skills(id) {
  const c = byId(id);
  if (!c) return;
  modal(`${esc(c.name)} · Skills`, skillContent(c), `${button('Profile','details:'+id,'primary')}${button('Close','close')}`);
}
document.addEventListener('click',e=>{let nav=e.target.closest('[data-view]');if(nav){navigate(nav.dataset.view);return}let b=e.target.closest('[data-action]');if(!b)return;let [a,...rest]=b.dataset.action.split(':'),id=rest.join(':');if(a==='nav')navigate(id);else if(a==='add')addModal();else if(a==='close')$('#modal').close();else if(a==='details')details(Number(id));else if(a==='skills')skills(Number(id));else if(a==='remove'){if(confirm('Remove this Luminary from your roster and planned teams?')){delete state.roster[id];for(const k of ['firstTeam','secondTeam'])state.dreamTeams[k]=state.dreamTeams[k].map(x=>x===Number(id)?0:x);for(const t of Object.values(state.teams))t.slots=t.slots.map(x=>x===Number(id)?0:x);save();$('#modal').close();render();toast('Character removed')}}else if(a==='mode'){mode=id;render()}else if(a==='suggest-team')autoTeam();else if(a==='clear-team'){if(confirm('Clear the characters in this formation?')){team().slots=Array(TEAM_SIZE).fill(0);save();render()}}else if(a==='filter-owned'){ownedFilter=!ownedFilter;render()}else if(a==='delete-task'){state.tasks=state.tasks.filter(x=>x.id!==id);save();render()}});
document.addEventListener('input',e=>{let x=e.target;if(x.id==='search'){search=x.value;const pos=x.selectionStart;const html=view==='roster'?rosterView():databaseView();const tmp=document.createElement('div');tmp.innerHTML=html;$('#results').innerHTML=tmp.querySelector('#results').innerHTML;x.setSelectionRange(pos,pos)}else if(x.id==='add-search')$('#add-results').innerHTML=addResults(x.value);else if(x.id==='team-wyrm'||x.id==='team-goal'||x.id==='team-notes'){team()[x.id.slice(5)]=x.value;save()}else if(x.dataset.progress){state.progress[x.dataset.progress]=x.value;save()}else if(x.dataset.resource){state.resources[x.dataset.resource]=Math.max(0,Number(x.value)||0);save()}});
document.addEventListener('change',e=>{let x=e.target;if(x.id==='role'||x.id==='rarity'){if(x.id==='role')role=x.value;else rarity=x.value;render()}else if(x.dataset.slot!==undefined){team().slots[Number(x.dataset.slot)]=Number(x.value);save();render()}else if(x.dataset.task){let t=state.tasks.find(t=>t.id===x.dataset.task);if(t){t.done=x.checked;save();render()}}});
document.addEventListener('submit',e=>{if(e.target.id==='charform'){e.preventDefault();let f=e.target,d=Object.fromEntries(new FormData(f)),id=f.dataset.id;if(!byId(id)?.visible&&!state.roster[id])return;state.roster[id]={...state.roster[id],...d,level:Math.max(1,Number(d.level)||1)};save();$('#modal').close();render();toast('Luminary profile saved')}else if(e.target.id==='taskform'){e.preventDefault();let d=Object.fromEntries(new FormData(e.target));state.tasks.push({id:String(Date.now())+'-'+Math.random().toString(36).slice(2),text:d.text.trim(),priority:d.priority,done:false});save();render();toast('Upgrade added')}});
$('#quick-add').onclick=addModal;$('#menu').onclick=()=>$('.sidebar').classList.toggle('open');$('#export').onclick=()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='luminary-command-backup.json';a.click();URL.revokeObjectURL(u);toast('Backup exported')};$('#import').onclick=()=>$('#importfile').click();$('#importfile').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;let updated=normalize(JSON.parse(await f.text()),true);if(confirm('Replace your saved roster and plans with this backup?')){state=updated;save();render();toast('Backup imported')}}catch(err){toast('Invalid backup file')}finally{e.target.value=''}};
window.addEventListener('hashchange',()=>{let v=location.hash.slice(1);if(labels[v]&&v!==view){navigate(v)}});navigate(labels[location.hash.slice(1)]?location.hash.slice(1):'overview');

