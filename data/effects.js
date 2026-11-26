// Combat codex. Shared definitions are summaries; character-specific entries retain skill-text evidence.
const COMMON_EFFECTS=[
 ['Punishment','Core mechanic','Illusion Veil mechanic: a Punishment-capable skill normally activates its secondary effect against a target whose Overdrive costs 4 Energy or more. The bonus is skill-specific, including control, extra damage, stat theft or dispels. Allies such as Crassus and Ophelia can also react to another unit’s Punishment.'],
 ['Wild','Core mechanic','Wild Spirit combat state entered when eligible units fill their Rage meter. Rage drains while Wild is active; the state ends when the meter empties. Many skills are enhanced during Wild, with bonuses such as extra hits, damage, shields or healing.'],
 ['Rage','Core mechanic','A resource accumulated by many Wild Spirit kits when HP decreases or through skill effects. Reaching the required Rage threshold enables Wild for eligible units.'],
 ['Morale','Core mechanic','For 8s, raises Attack and Damage Reduction by 15% each. Grace doubles these bonuses. Pair Morale sources with Fervor sources to enable Grace in eligible Luminaries.'],
 ['Fervor','Core mechanic','For 8s, adds 15% Physical Defense, Magic Defense and Bonus Damage. These stat increases are twice as strong during Grace. Pair with Morale to enable Grace.'],
 ['Grace','Core mechanic','Sanctum Glory enhancement enabled by holding Morale and Fervor simultaneously. Their benefits become twice as strong. Grace generally persists for the fight, though individual skills may end it early; affected skills often gain extra effects.'],
 ['Blessing Buff','Core mechanic','A category of beneficial statuses. Skills that grant random Blessing Buffs can help supply Morale and Fervor and support Grace-based teams.',['Blessing Buffs']],
 ['Deathrattle','Core mechanic','Otherworld Return stacks remain until battle ends, unless consumed. Each gained stack recovers 2% of maximum HP; the normal limit is 30. Many kits gain stacks from allied defeats or direct skill grants and use them for additional damage, attacks or survival.',['Death Rattle']],
 ['Awakening','Core mechanic','Arcane Wisdom combat stacks built through allied Luminaries’ Overdrives. The usual stack limit is 9; stacks remain for the fight unless spent. Individual abilities consume or use stacks for extra effects.'],
 ['Excitement','Buff','Adds 20% Attack for 8s, plus another 20% Attack while the recipient is in Wild. Particularly useful for Wild-oriented teams.'],
 ['Elemental Debuff','Elemental','The three basic elemental statuses are Ignite, Chill and Shock. Applying compatible elements to an enemy can trigger reactions. Many abilities gain bonuses against targets carrying these statuses.',['Basic Elemental Debuff','Elemental Debuffs','Basic Elemental Debuffs','Ignite','Chill','Shock']],
 ['Elemental Reaction','Elemental','Combining Ignite and Shock produces Detonation; Ignite with Chill produces Evaporation; Shock with Chill produces Flash Freeze. Reactions also activate skill-specific effects.',['Elemental Reactions','Detonation','Evaporation','Flash Freeze']],
 ['Ignite','Elemental','Lasts 10s and deals magic damage every 2s equal to 3% of the target’s max HP (capped by 100% of Attack per tick). Combines with Shock for Detonation and with Chill for Evaporation.'],
 ['Chill','Elemental','Reduces healing by 15% for 10s. Against an Ignited target it produces Evaporation, while combination with Shock produces Flash Freeze.'],
 ['Shock','Elemental','Lowers Crit Resist by 200 for 10s. Pair with Ignite to trigger Detonation or Chill to trigger Flash Freeze.'],
 ['Burn','Elemental','Ongoing fire damage applied by certain skills. It is distinct from the Ignite keyword where the game lists the two separately.'],
 ['Evaporation','Elemental','Ignite plus Chill reaction: immediately deals magic damage based on 10% of target max HP, capped at 300% ATK, then lowers Hit by 1,500 for 8s. Morgana can additionally increase the next Overdrive cost of an affected enemy.'],
 ['Detonation','Elemental','Ignite plus Shock reaction: immediately inflicts magic damage based on 30% of target max HP, with a 900% ATK damage cap. Useful for elemental burst.'],
 ['Flash Freeze','Elemental','Shock plus Chill reaction: immediate magic damage based on 10% target max HP, with a 300% ATK cap; also reduces Attack Speed by 150% for 8s. Morgana can add Heal Block.'],
 ['Stun','Control','Temporarily prevents the target from acting. The length and conditions depend on the applying skill.',['Stunned']],
 ['Silence','Control','Temporarily prevents affected skill use. Often used to interrupt an opponent’s opening sequence.',['Silenced']],
 ['Freeze','Control','Immobilizes or disables an affected target for the skill’s duration. Different from Chill, which is an elemental status.',['Frozen','Icebound']],
 ['Petrify','Control','Turns the target to stone and disables actions temporarily. Some abilities apply it only when Punishment triggers.',['Petrified']],
 ['Paralysis','Control','A temporary control condition associated with lightning and certain other skills. The applying ability specifies duration and conditions.'],
 ['Charm','Control','Temporarily alters a target’s behavior, interfering with its normal attacks. See the specific skill for duration and targeting.',['Charmed']],
 ['Taunt','Control','Forces the affected target to focus its attacks according to the taunt effect, protecting other allies.'],
 ['Sleep','Control','Temporarily disables a target; the exact rules for waking or interruption depend on the ability.'],
 ['Binding','Control','Restricts a target’s movement or actions according to the applying skill.',['Bind','Shackled','Imprisonment']],
 ['Launch','Control','Knocks a target airborne; skills that react to forced movement may benefit.',['Knock airborne','Knocked airborne','Launches','Launched']],
 ['Knockback','Control','Pushes an enemy away from its current position. Can trigger abilities that respond to forced displacement.',['Knock back','Knocks back','Knocked back']],
 ['Drag','Control','Moves a target toward the caster or another location, disrupting its position.',['Drags','Dragged','Pull','Pulls','Pulled']],
 ['Knockdown','Control','Knocks a target down and briefly interrupts its normal actions.',['Knock down','Knocks down','Knocking down']],
 ['Control Immunity','Defense','Prevents applicable crowd-control effects while immunity is active. It does not necessarily prevent damage or all debuffs.'],
 ['Banish','Control','Temporarily removes affected combatants from normal combat interactions. Skills may apply alternative effects if banishment is resisted.',['Banishes','Banished']],
 ['Cocoon','Control','A special status tied to spider-themed abilities; check the associated Luminary’s skill for its precise restriction and release conditions.'],
 ['Heal Block','Debuff','Blocks healing received while active, useful against teams that rely heavily on recovery.'],
 ['Healing Down','Debuff','Standard effect halves healing received for 8s. Does not combine with Heal Block. Separate skill-specific healing reductions may have different values.',['Healing Received Down']],
 ['Attack Down','Debuff','Reduces the affected unit’s Attack stat and therefore can reduce attack-scaled damage.',['ATK Down']],
 ['Attack Speed Down','Debuff','Reduces basic attack frequency while active.'],
 ['Crit Down','Debuff','Reduces the affected unit’s chance of landing critical hits.'],
 ['Crit Damage Down','Debuff','Reduces damage dealt by critical hits.'],
 ['Dodge Down','Debuff','Makes the target less likely to evade incoming attacks.'],
 ['Hit Down','Debuff','Reduces attack accuracy, making attacks more likely to be evaded.',['Accuracy Down','Blind']],
 ['Physical Defense Down','Debuff','Reduces physical defense, benefiting characters that deal physical damage.',['PDEF Down']],
 ['Magic Defense Down','Debuff','Reduces magic defense, benefiting characters that deal magic damage.',['MDEF Down']],
 ['Damage Reduction Down','Debuff','Weakens the target’s damage mitigation. Does not inherently specify damage type.'],
 ['Bonus Damage Down','Debuff','Reduces the affected unit’s damage bonus.'],
 ['Stat Debuff','Debuff','A broad category of negative stat effects, which certain skills randomly apply, react to or remove.',['Stat Debuffs']],
 ['Curse','Debuff','A named harmful status that is applied or consumed by specific abilities. Consult the linked skill for its individual behavior.'],
 ['Rend','Debuff','A harmful named debuff. Its exact damage or stat behavior depends on the source skill; see the linked abilities.'],
 ['Next Overdrive Energy Cost Up','Debuff','Increases the Energy required for the affected unit’s next Overdrive, often by one point, delaying its cast.',['Next Overdrive Energy Cost +1','Next Overdrive Cost Up','Increases the Energy cost of the next Overdrive','Increases the Overdrive Energy cost']],
 ['Next Overdrive Energy Cost Down','Buff','Reduces the Energy required for a future Overdrive; the amount and eligible cast depend on the skill.',['Next Overdrive Cost Down','Reduces the Energy cost of the next Overdrive','Overdrive Energy Consumption reduced by 1']],
 ['Attack Boost','Buff','Increases the recipient’s Attack stat. The magnitude and duration vary by source.',['Attack Up','ATK Up']],
 ['Attack Speed Up','Buff','Increases basic attack frequency. The source determines the magnitude and duration.',['Attack Speed Boost']],
 ['Crit Up','Buff','Increases critical-hit chance or the Crit stat, as specified by the skill.'],
 ['Crit Damage Up','Buff','Increases damage dealt by critical hits.'],
 ['Dodge Up','Buff','Increases the chance of avoiding attacks.',['Significant Boost to Dodge']],
 ['Hit Up','Buff','Increases accuracy against targets with dodge or evasion.',['Accuracy Up']],
 ['Healing Up','Buff','Improves healing effectiveness, subject to the source ability’s exact rules.'],
 ['Physical Defense Up','Buff','Increases resistance to physical damage.',['PDEF Up']],
 ['Magic Defense Up','Buff','Increases resistance to magic damage.',['MDEF Up']],
 ['Damage Reduction Up','Defense','Increases mitigation against damage taken, subject to source and duration.'],
 ['Bonus Damage Up','Buff','Increases damage dealt according to the source skill.'],
 ['Shield','Defense','Absorbs damage before health is depleted. The shield amount, duration, stacking and any extra protection depend on which skill creates it.',['Shielding','Shields']],
 ['Shield Efficiency','Defense','Modifies the effectiveness of shields. Some skills grant or steal this stat, making shield-focused teams stronger or weaker.'],
 ['Untargetable','Defense','Prevents normal targeting while the condition lasts; area effects, damage already in progress and specific skills may behave differently.'],
 ['Damage Immunity','Defense','Prevents applicable incoming damage while the effect is active. Different from Control Immunity.',['Immune to damage','Immunity to damage']],
 ['Lifesteal','Buff','Restores HP based on damage dealt by the Luminary. Helps sustain frequent attackers and damage dealers.',['Life Steal']],
 ['Haste','Buff','Reduces skill cooldowns, allowing eligible skills to be used more often.',['Skill Haste']],
 ['Summon','Summon','Creates allied units such as clones, imps or tentacles. Summon-oriented abilities can buff, copy, heal or react to these units and their deaths.',['Summons','Summoned','Elite Summon','Elite Summons']],
 ['Copy','Summon','Duplicates an eligible unit or summon as described by the source skill. The copied unit’s stats, lifespan and abilities depend on the skill.'],
 ['Link','Special','Connects a Luminary with another ally to share or modify effects. Hitomi’s Bloodbound Link, for example, shares Attack and both defenses and reacts to the linked ally’s active-skill damage.'],
 ['Adaptive Damage','Special','A damage type referenced in certain skill descriptions. The conversion and scaling are determined by the applying ability.'],
 ['Equalize','Special','Adjusts allies’ current HP distribution; Venus uses it before healing the team with Heavensong.',['Equalizes']],
 ['Redemption','Special','A healing-related named effect found in Titania’s kit; the linked skills describe its extra effects and conditions.']
];
const KEY_EFFECTS=['Punishment','Wild','Morale','Fervor','Grace','Deathrattle','Awakening','Elemental Debuff','Elemental Reaction'];
const EFFECT_TOOLTIP_LINKS={Punishment:'https://www.gacha.gg/dragon-traveler/characters/pompey',Morale:'https://www.gacha.gg/dragon-traveler/characters/jormungandr',Fervor:'https://www.gacha.gg/dragon-traveler/characters/jormungandr',Grace:'https://www.gacha.gg/dragon-traveler/characters/jormungandr','Blessing Buff':'https://www.gacha.gg/dragon-traveler/characters/tamamo',Deathrattle:'https://www.gacha.gg/dragon-traveler/characters/gabriell',Awakening:'https://www.gacha.gg/dragon-traveler/characters/talos',Wild:'https://www.gacha.gg/dragon-traveler/characters/jing',Excitement:'https://www.gacha.gg/dragon-traveler/characters/caligula','Elemental Debuff':'https://www.gacha.gg/dragon-traveler/characters/morgana','Elemental Reaction':'https://www.gacha.gg/dragon-traveler/characters/morgana',Ignite:'https://www.gacha.gg/dragon-traveler/characters/morgana',Shock:'https://www.gacha.gg/dragon-traveler/characters/morgana',Chill:'https://www.gacha.gg/dragon-traveler/characters/morgana',Evaporation:'https://www.gacha.gg/dragon-traveler/characters/morgana',Detonation:'https://www.gacha.gg/dragon-traveler/characters/morgana','Flash Freeze':'https://www.gacha.gg/dragon-traveler/characters/morgana','Healing Down':'https://www.gacha.gg/dragon-traveler/characters/lilith'};
const effectWordRE=(text)=>text==='Wild'?/\[Wild\]|\bWild\s+(?:state|status|form)\b|\b(?:enters?|entering|in)\s+Wild\b(?!\s+Spirit)/i:new RegExp('(?:^|[^a-z0-9])'+text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+')+'(?=$|[^a-z0-9])','i');
function bracketedTerms(s){return [...s.matchAll(/\[([^\]\n]{2,65})\]/g)].map(m=>m[1].trim());}
function localEvidence(s,term){const re=effectWordRE(term);return s.split(/(?<=[.!?])\s+|\n+/).filter(part=>re.test(part));}
function tidyEffectText(s){return s.replace(/\{\d+\}%?/g,'[skill-level value]').replace(/\s+/g,' ').trim();}
function buildEffects(){
 const shared=COMMON_EFFECTS.map(([name,category,description,aliases=[]])=>({name,category,description,aliases,source:EFFECT_TOOLTIP_LINKS[name]?'In-game tooltip summary (cross-checked)':'Shared mechanics summary',sourceUrl:EFFECT_TOOLTIP_LINKS[name]}));
 const indexed=new Set(shared.flatMap(x=>[x.name,...x.aliases]).map(x=>x.toLowerCase()));
 const namedSkills=new Set(CHARACTERS.flatMap(c=>c.skills.map(s=>s.name.toLowerCase())));
 const candidates=new Map();
 for(const c of CHARACTERS)for(const skill of c.skills)for(const term of bracketedTerms(skill.description)){
   let key=term.toLowerCase();if(indexed.has(key)||namedSkills.has(key)||/^[\d\s+-]+$|[{}<>=%]|^pdef\b|^mdef\b|^physical damage$|^magic damage$|^actual damage value$/i.test(term))continue;
   const sentences=localEvidence(skill.description,term).filter(x=>/(?:gains?|grants?|appl(?:ies|y)|inflicts?|enters?|stacks? of|status|form|remains?|lasts?|buff|debuff|mark|summons?|creates?|increases?|reduces?|consumes?|immune)/i.test(x));
   if(!sentences.length)continue;
   const chosen=sentences.find(x=>/(?:gains?|grants?|appl(?:ies|y)|inflicts?|enters?|stacks? of|summons?|creates?)/i.test(x))||sentences[0];
   if(!candidates.has(key))candidates.set(key,{name:term,category:'Named effect',description:tidyEffectText(chosen),aliases:[],source:`${c.name} — ${skill.name} (skill excerpt)`});
 }
 return [...shared,...candidates.values()].sort((a,b)=>{const ap=KEY_EFFECTS.indexOf(a.name),bp=KEY_EFFECTS.indexOf(b.name);return (ap<0?999:ap)-(bp<0?999:bp)||a.name.localeCompare(b.name)});
}
function effectMatches(effect){
 const terms=[effect.name,...effect.aliases];const exact=terms.map(effectWordRE);const matchText=text=>exact.some(re=>re.test(text));
 const out=[];
 for(const c of CHARACTERS){
  const skills=[];
  for(const s of c.skills){if(!s.description||/temporarily unavailable/.test(s.description))continue;
   if(!matchText(s.description)&&!matchText(s.name))continue;
   let sentences=s.description.split(/(?<=[.!?])\s+|\n+/).filter(matchText);
   if(!sentences.length&&!matchText(s.name))continue;
   let classification='References';
   const applies=sentences.some(t=>terms.some(term=>{const clean=term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(?:grants?|gains?|appl(?:ies|y)|inflicts?|afflicts?|enters?|creates?|summons?|provides?)\\b[^.;!?]{0,65}?(?:\\[)?'+clean+'(?:\\])?','i').test(t)&&!/^\s*(?:when|if|whenever|while)\s+(?:an?\s+)?(?:enemy|ally|target)/i.test(t)}));
   const triggers=sentences.some(t=>/(?:when(?:ever)?|while|if|each time|can trigger|upon|after|consumes?|per stack|for each|for every|possessing|benefits?)/i.test(t));
   if(applies)classification='Applies / gains';else if(triggers)classification='Triggers / benefits';
   skills.push({name:s.name,classification,evidence:tidyEffectText(sentences.slice(0,3).join(' ')||s.description)});
  }
  if(skills.length)out.push({c,skills});
 }
 return out.sort((a,b)=>a.c.name.localeCompare(b.c.name)||a.c.title.localeCompare(b.c.title));
}
// Cache the text index once so searches and filters stay instant.
let EFFECT_CATALOG=null;
function getEffectCatalog(){if(!EFFECT_CATALOG)EFFECT_CATALOG=buildEffects().map(e=>({...e,matches:effectMatches(e)})).filter(e=>e.category!=='Named effect'||e.matches.length);return EFFECT_CATALOG;}
let effectSearch='',effectCategory='',effectOwned=false;
function filteredEffects(){const q=effectSearch.trim().toLowerCase();return getEffectCatalog().filter(e=>(!effectCategory||e.category===effectCategory)&&(!effectOwned||e.matches.some(m=>state.roster[m.c.id]))&&(!q||[e.name,e.description,...e.aliases,...e.matches.map(m=>m.c.name+' '+m.c.title+' '+m.skills.map(s=>s.name).join(' '))].join(' ').toLowerCase().includes(q)));}
function effectOwnedMatches(e){return e.matches.filter(m=>!!state.roster[m.c.id])}
function effectPreviewGroup(e,matches,scope){const title=scope==='owned'?'Owned Luminaries':'All Luminaries';return `<div class="effect-preview-group ${scope==='owned'?'owned-group':'all-group'}"><button class="effect-group-heading" data-action="effect-open-${scope}:${esc(e.name)}"><span>${title}</span><span class="tag ${scope==='owned'?'gold':'teal'}">${matches.length}</span></button>${matches.length?`<div class="effect-portraits">${matches.slice(0,6).map(m=>`<span class="effect-portrait" title="${esc(m.c.name+' • '+m.c.title)}">${avatar(m.c)}<span>${esc(m.c.name)}</span></span>`).join('')}${matches.length>6?`<span class="effect-more">+${matches.length-6}</span>`:''}</div>`:`<p class="subtle">${scope==='owned'?'None in your collection yet.':'No matching skills found.'}</p>`}</div>`}
function effectCards(){const entries=filteredEffects();return `<div class="metric"><span>${entries.length} effects found</span><span>Open an effect for every matching Luminary and skill</span></div>${entries.length?`<div class="grid effect-grid">${entries.map(e=>`<article class="card effect-card"><div class="section-head"><h3>${esc(e.name)}</h3><span class="tag ${e.category==='Core mechanic'?'gold':e.category==='Debuff'||e.category==='Control'?'red':'teal'}">${esc(e.category)}</span></div><p>${esc(e.description)}</p><div class="effect-preview">${effectPreviewGroup(e,effectOwnedMatches(e),'owned')}${effectPreviewGroup(e,e.matches,'all')}</div><button class="ghost" data-action="effect-open:${esc(e.name)}">View matching skills</button></article>`).join('')}</div>`:'<div class="card empty"><h3>No matching effects</h3><p>Try a different search, category or roster filter.</p></div>'}`;}
function effectsView(){const catalog=getEffectCatalog();const categories=[...new Set(catalog.map(e=>e.category))].sort();return `<div class="section-head"><div><h2>Effects codex</h2><p>Learn how combat mechanics work and find the Luminaries that use them.</p></div><span class="tag gold">${catalog.length} indexed effects</span></div><div class="notice gold"><b>Skill-text index:</b> The codex includes shared mechanic summaries and named character effects from your game snapshot. Matches may apply, consume, benefit from or merely reference an effect; inspect the actual skill before planning a team.</div><div class="filterbar"><input id="effect-search" value="${esc(effectSearch)}" placeholder="Search an effect, Luminary or skill…" aria-label="Search effects"><select id="effect-category" aria-label="Effect category"><option value="">All categories</option>${categories.map(c=>`<option ${c===effectCategory?'selected':''}>${esc(c)}</option>`).join('')}</select><button data-action="effect-owned" class="ghost">${effectOwned?'✓ My roster only':'My roster only'}</button></div><div id="effect-results">${effectCards()}</div>`;}
let activeEffectName='';
function openEffect(name,scope){const e=getEffectCatalog().find(x=>x.name===name);if(!e)return;activeEffectName=name;const owned=effectOwnedMatches(e);scope=scope==='all'||scope==='owned'?scope:owned.length?'owned':'all';const matches=scope==='owned'?owned:e.matches;modal(`${esc(e.name)} · ${esc(e.category)}`,`<p>${esc(e.description)}</p><p class="subtle">${esc(e.source)}${e.sourceUrl?` (<a href="${esc(e.sourceUrl)}" target="_blank" rel="noopener noreferrer">tooltip reference</a>)`:''} · Labels infer the role from skill wording; a conditional trigger is not a guaranteed application.</p><div class="tabs effect-scope-tabs" aria-label="Matching Luminaries"><button class="${scope==='owned'?'active':''}" aria-pressed="${scope==='owned'}" data-action="effect-scope:owned">Owned Luminaries (${owned.length})</button><button class="${scope==='all'?'active':''}" aria-pressed="${scope==='all'}" data-action="effect-scope:all">All Luminaries (${e.matches.length})</button></div><div class="list effect-matches">${matches.length?matches.map(({c,skills})=>`<article class="row effect-match"><div class="effect-unit">${avatar(c)}<div><b>${esc(c.name)}${c.title?' • '+esc(c.title):''}</b><p>${esc(c.role)} · ${esc(c.rarity)}${state.roster[c.id]?' · Owned':''}</p></div></div><div class="effect-skill-list">${skills.map(s=>`<div class="skill"><h3>${esc(s.name)} <span class="tag ${s.classification==='Applies / gains'?'teal':'violet'}">${esc(s.classification)}</span></h3><p>${esc(s.evidence)}</p></div>`).join('')}</div></article>`).join(''):`<div class="notice">${scope==='owned'?'You do not own any matching Luminaries yet. Select All Luminaries to explore candidates.':'No matching Luminaries were found in the skill database.'}</div>`}</div>`,button('Done','close'));}
document.addEventListener('input',e=>{if(e.target.id==='effect-search'){effectSearch=e.target.value;const list=$('#effect-results');if(list)list.innerHTML=effectCards()}});
document.addEventListener('change',e=>{if(e.target.id==='effect-category'){effectCategory=e.target.value;render()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const action=b.dataset.action;if(action==='effect-owned'){effectOwned=!effectOwned;render()}else if(action.startsWith('effect-open:'))openEffect(action.slice('effect-open:'.length));else if(action.startsWith('effect-open-owned:'))openEffect(action.slice('effect-open-owned:'.length),'owned');else if(action.startsWith('effect-open-all:'))openEffect(action.slice('effect-open-all:'.length),'all');else if(action.startsWith('effect-scope:'))openEffect(activeEffectName,action.slice('effect-scope:'.length))});
