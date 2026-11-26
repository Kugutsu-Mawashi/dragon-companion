const TEAM_SIZE=6;
const starOptions=['',...['Yellow','Purple','Red'].flatMap(t=>Array.from({length:6},(_,i)=>`${t} ${i+1}`)),'Diamond 1','Divine Awakening'];
function parseStar(value){
  const raw=String(value||'').trim();
  if(!raw)return null;
  const m=raw.match(/^(yellow|gold|purple|pink|red|diamond|rainbow)\s*(?:★\s*)?(\d+)?\s*(?:★|stars?)?$/i);
  if(!m)return null;
  const color=({gold:'yellow',pink:'purple',rainbow:'diamond'})[m[1].toLowerCase()]||m[1].toLowerCase();
  const rank=Number(m[2]||1);if(rank<1||rank>6)return null;
  // Every colour displays exactly the selected rank's number of stars.
  return {color,rank,count:rank,label:color[0].toUpperCase()+color.slice(1)+' '+rank};
}
function starsHtml(value){
  if(value==='Divine Awakening')return '<img class="divine-rank" src="assets/divine-awakening.png" alt="Divine Awakening" title="Divine Awakening">';
const s=parseStar(value);if(!s)return value?`<span class="star-custom">${esc(value)}</span>`:'<span class="star-empty">Not set</span>';return `<span class="rank-stars ${s.color}" title="${esc(s.label)}" aria-label="${esc(s.label)}"><span aria-hidden="true">${s.color==='diamond'?'◆'.repeat(s.count):'★'.repeat(s.count)}</span></span>`;}
function starPicker(value) {
  const current = parseStar(value)?.label || String(value || '');
  const options = starOptions.includes(current) ? starOptions : [...starOptions, current];
  return `<details class="rank-picker"><summary aria-label="Choose star rank">${starsHtml(current)}</summary>
    <fieldset><legend>Choose star rank</legend>${options.map(rank =>
      `<label title="${esc(rank || 'Not set')}"><input type="radio" name="star" value="${esc(rank)}" aria-label="${esc(rank || 'Not set')}" ${rank === current ? 'checked' : ''}>${starsHtml(rank)}</label>`
    ).join('')}</fieldset></details>`;
}
const skillsMatch=(c,re)=>c.skills.find(s=>s.description&&!/temporarily unavailable/i.test(s.description)&&re.test(s.description));
const skillNamed=(c,name)=>c.skills.find(s=>s.name===name);
const effectSkill=(c,effect)=>skillsMatch(c,new RegExp('(?:appl(?:ies|y)|inflicts?|afflicts?)\\s+(?:an? |the |additional(?:ly)? )?\\['+effect+'\\]','i'));
const directSummon=(c)=>skillsMatch(c,/\b(?:summons?|creates?)\s+(?:\d+\s+)?(?:an?\s+)?(?:\[?(?:Imps?|Tentacles?|Phantoms?|Clones?|Krul|Skeletons?|Slimes?|Swordsmanship Clones?|Mumm(?:y|ies)|Puppets?|Spiders?|Spirits?|Guardians?|Wolves|Wolf|Wyrms?)\b)/i);
const hasDeathrattle=(c)=>skillsMatch(c,/\b(?:each|every|per|for every|for each)\b.{0,55}\[Deathrattle\]|\[Deathrattle\].{0,85}(?:increases|consumes|bonus)/i);
const overdriveTrigger=c=>skillsMatch(c,/(?:each|every) time an (?:allied unit|ally|allied Luminary) (?:uses|unleashes|casts|releases) an Overdrive/i);
const supportsDamage=c=>['Archer','Assassin','Mage','Warrior'].includes(c.role);
function pairSynergies(a,b){
  if(a.id===b.id)return [];
  let out=[];const add=(kind,why,weight=2)=>out.push({kind,why,weight});
  const ignite=effectSkill(b,'Ignite'),shock=effectSkill(b,'Shock'),chill=effectSkill(b,'Chill'),elemental=ignite||shock||chill||skillsMatch(b,/inflicts? the corresponding \[Basic Elemental Debuff\]/i);
  if(a.id===2606&&(ignite||shock)){const p=ignite||shock;add('Elemental reactions',`${b.name}'s ${p.name} applies ${ignite?'Ignite':'Shock'}; while Morgana channels Elemental Symphony, she adds Chill to that target, supporting elemental reactions and Elemental Alchemy.`,4)}
  if(a.id===5603&&elemental)add('Elemental focus',`${b.name}'s ${elemental.name} supplies elemental debuffs; Orion's Hunter’s Focus gains an extra 7% Energy on basic hits against debuffed enemies, helping him enter Full Focus.`,4);
  const summon=directSummon(b);
  if(a.id===2605&&summon)add('Summon damage',`${b.name}'s ${summon.name} creates summoned units. Spimo's Fatal Contract adds adaptive damage to allied summon basic attacks, and Soulshatter Coffin can copy the highest-ATK allied summon.`,5);
  if(a.id===4608&&summon)add('Summon support',`${b.name}'s ${summon.name} contributes summons. Asmodeus's Mischief Unleashed buffs allied elite summons entering the field; check whether these summons count as elite.`,2);
  if(a.id===1608&&summon)add('Summon disruption',`${b.name}'s ${summon.name} adds summons; Heidrun's Purge Edict can strip enemy buffs when allied summons deal damage (higher chance for elite summons).`,4);
  if(a.id===5609&&summon)add('Card activation',`${b.name}'s ${summon.name} creates summons that can activate Arsène Robin's Prismatic Mechanism card marks, causing true damage and a color-dependent control or heal-block effect.`,4);
  const death=hasDeathrattle(b);
  if(a.id===2702&&death)add('Deathrattle',`Hela's Soul Lamp supplies Deathrattle stacks to allies in range; ${b.name}'s ${death.name} benefits from Deathrattle. Keep ${b.name} near the lantern where possible.`,4);
  if(a.id===1608&&death)add('Deathrattle',`Heidrun's Mirror Judicator supplies two Deathrattle stacks to Otherworld Return allies. If ${b.name} qualifies, this supports ${death.name}; verify faction eligibility.`,2);
  const awak=overdriveTrigger(b);
  if(a.id===6604&&awak)add('Overdrive cycling',`Talos's Directive: Recharge can reduce an ally's Overdrive cooldown. More allied Overdrives can feed ${b.name}'s ${awak.name}, which triggers from allied Overdrives.`,3);
  if(a.id===2601&&awak)add('Overdrive cycling',`Scheherazade's Blessed Boon reduces her next Overdrive cost and that of the highest-cost ally. More allied Overdrives can feed ${b.name}'s ${awak.name}.`,3);
  if(a.id===6606){const punish=skillsMatch(b,/can trigger the \[Punishment\] effect/i);if(punish)add('Punishment',`${b.name}'s ${punish.name} can trigger Punishment; Crassus's Erosion Protocol has a chance to steal Overdrive cooldown whenever Punishment triggers, also building Archon’s Authority.`,4)}
  if(a.id===2701){const control=effectSkill(b,'Stun')||effectSkill(b,'Silence');if(control)add('Healing tempo',`${b.name}'s ${control.name} can apply Stun or Silence; Venus's Heavensong reduces her next Overdrive cost when those effects are applied, helping her cycle team healing.`,4)}
  if(a.id===1607){const sh=skillsMatch(b,/(?:gains?|grants?|provides?)\s+(?:a\s+)?(?:\[[^\]]+\][^.;]{0,100})?shield\b|provides a shield/i);if(sh)add('Shield protection',`${b.name}'s ${sh.name} provides shields; Xuanwu's Dance of Duality reduces damage taken by shielded allies, with an extra bonus for shields Xuanwu grants.`,3)}
  if(a.id===4610&&supportsDamage(b)&&skillsMatch(b,/deals?[^.]*damage/i))add('Carry link',`Place Hitomi in ${b.name}'s column if ${b.name} has its highest ATK. Bloodbound Link shares 15% of ATK and both defenses; linked active-skill damage to the same target builds Hitomi's Nether Sight.`,2);
  if(a.id===2604&&supportsDamage(b))add('Carry amplification',`Place Vivienne in ${b.name}'s column if ${b.name} is the highest-ATK ally there. Gleam of Refuge shields and increases the possessee's ATK; active-skill damage benefits from that ATK boost.`,2);
  if(a.id===2604&&elemental)add('Elemental sustain',`If Vivienne possesses ${b.name}, Wellspring of Life heals again each time the possessed unit triggers an Elemental Reaction. ${elemental.name} supplies elemental debuffs; add a complementary element to trigger reactions.`,3);
  const grace=skillsMatch(b,/possessing both \[Morale\] and \[Fervor\]/i);if(grace){const morale=skillNamed(a,'Servant\'s Rally')||skillNamed(a,'Niten Ichi-ryū')||skillNamed(a,'Wish Granted');const fervor=skillNamed(a,'Will of the Sun');if(morale||fervor){const name=(morale||fervor).name;add('Grace setup',`${a.name}'s ${name} can supply ${fervor?'Fervor':'Morale'} to eligible allies; ${b.name}'s ${grace.name} is enhanced in Grace once both Morale and Fervor are present. Confirm targeting and the complementary buff.`,3)}}
  return out;
}
function teamSynergies(chars){let all=[];for(const a of chars)for(const b of chars)if(a!==b)all.push(...pairSynergies(a,b).map(x=>({...x,a:a.id,b:b.id})));const kinds=new Set();return all.sort((a,b)=>b.weight-a.weight).filter(x=>{const key=[x.kind,x.a,x.b].join(':');if(kinds.has(key))return false;kinds.add(key);return true});}
function pairScore(a,b){return [...pairSynergies(a,b),...pairSynergies(b,a)].reduce((n,x)=>n+x.weight,0)}
