// SPDX-License-Identifier: MIT
// Original portable UI. No panel transport, credentials, bypass or alarm actions.
export const available = e => !!e && !['unknown', 'unavailable'].includes(e.state);
const validId = (id, domains) => typeof id === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(id) && domains.includes(id.split('.')[0]);
export function validateConfig(input) {
  if (!input || !validId(input.alarm, ['alarm_control_panel'])) throw Error('Choose an alarm_control_panel entity.');
  const c = {title:'Protection', contacts:[], devices:[], ...input};
  for (const group of ['contacts','devices']) {
    if (!Array.isArray(c[group])) throw Error(`${group} must be a list.`);
    c[group] = c[group].map(row => {
      if (!row || !validId(row.entity, group === 'contacts' ? ['binary_sensor'] : ['binary_sensor','sensor','lock','switch'])) throw Error(`Invalid ${group} entity.`);
      if (row.battery && !validId(row.battery,['sensor','binary_sensor'])) throw Error('Invalid battery entity.');
      if (row.trouble && (!Array.isArray(row.trouble) || row.trouble.some(id=>!validId(id,['binary_sensor'])))) throw Error('trouble must list binary sensors.');
      return {...row};
    });
  }
  return c;
}
export function batteryInfo(e) {
  if (!available(e)) return {text:'Battery not reported', low:false};
  const a=e.attributes || {};
  if (a.device_class==='battery' && e.entity_id.startsWith('binary_sensor.')) return {text:e.state==='on'?'Low battery':'Battery normal',low:e.state==='on'};
  const n=String(e.state).trim() ? Number(e.state) : NaN;
  if (a.unit_of_measurement==='%' && Number.isFinite(n) && n>=0 && n<=100) return {text:`Battery ${n}%`,low:n<=20};
  if (Number.isFinite(n) && ['V','mV'].includes(a.unit_of_measurement)) return {text:`Battery ${n} ${a.unit_of_measurement}`,low:false};
  return {text:'Battery not reported',low:false};
}
export function contactInfo(row, states) {
  const e=states[row.entity], troubles=(row.trouble || []).map(id=>states[id]);
  const fault=troubles.some(x=>available(x)&&x.state==='on');
  const unknown=!available(e) || !['on','off'].includes(e?.state) || troubles.some(x=>!available(x));
  return {entity:e,open:available(e)&&e.state==='on',issue:fault||unknown,
    text:fault?'Trouble reported':unknown?'Check sensor':e.state==='on'?'Open':'Closed',
    battery:batteryInfo(row.battery?states[row.battery]:undefined)};
}
export function summarize(c, states) {
  const rows=c.contacts.map(row=>contactInfo(row,states));
  return {open:rows.filter(x=>x.open).length, issues:rows.filter(x=>x.issue).length,
    low:[...c.contacts,...c.devices].filter(row=>row.battery&&batteryInfo(states[row.battery]).low).length,
    total:rows.length};
}
const style=`
:host{display:block;color:var(--primary-text-color);--qp-accent:var(--qp-brand,#c99b58)}
*{box-sizing:border-box}ha-card{overflow:hidden;border-radius:26px;border:1px solid var(--divider-color);background:radial-gradient(ellipse at top right,color-mix(in srgb,var(--qp-accent) 14%,transparent),transparent 65%),var(--ha-card-background,var(--card-background-color));color:inherit;padding:20px;box-shadow:0 8px 30px #0000000a}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 18px}h1{font-size:26px;letter-spacing:-.035em;margin:0}p{color:var(--secondary-text-color);font-size:13px;line-height:1.5;margin:6px 0}h2{font-size:16px;margin:24px 0 10px}.badge{font-size:13px;padding:8px 12px;border-radius:999px;background:var(--secondary-background-color);overflow-wrap:anywhere}.metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:16px 0}.metric{padding:12px 9px;border-radius:16px;background:var(--secondary-background-color);min-width:0}.metric b{font-size:24px;display:block}.metric small{font-size:12px;color:var(--secondary-text-color)}.list{display:grid;gap:7px}.row{display:flex;align-items:center;gap:12px;width:100%;min-height:62px;border:1px solid var(--divider-color);border-left:4px solid var(--qp-accent);border-radius:15px;background:transparent;color:inherit;text-align:left;padding:12px;cursor:pointer;font:inherit}.row[data-tone=ok]{border-left-color:var(--success-color,#318454)}.row[data-tone=attention]{border-left-color:var(--warning-color,#aa7326)}.row[data-tone=muted]{border-left-color:var(--disabled-text-color)}.row span{flex:1;min-width:0}.row strong,.row small{display:block;overflow-wrap:anywhere}.row small{font-size:12px;color:var(--secondary-text-color);margin-top:4px}.row ha-icon{flex-shrink:0}.row:focus-visible{outline:3px solid var(--qp-accent);outline-offset:2px}#alarm{min-width:0}#alarm>*{display:block}.error{color:var(--error-color)}@media(max-width:370px){ha-card{padding:14px}h1{font-size:23px}.badge{max-width:45%}}`;
const labels={disarmed:'Disarmed',armed_home:'Armed Stay',armed_away:'Armed Away',armed_night:'Armed Night',arming:'Arming',pending:'Entry delay',triggered:'Alarm triggered',disarming:'Disarming'};
const Base=globalThis.HTMLElement || class {};
export class QolsysProtectionCard extends Base {
  constructor(){super();this.attachShadow({mode:'open'});this.generation=0;}
  setConfig(input){this.config=validateConfig(input);this.build();this.loadAlarm();this.paint();}
  set hass(hass){this._hass=hass;if(this.alarmCard)this.alarmCard.hass=hass;this.paint();}
  getCardSize(){return 10;}
  getGridOptions(){return {columns:12,min_columns:6,rows:'auto'};}
  el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
  build(){
    this.alarmCard=null;this.shadowRoot.replaceChildren();const css=this.el('style',style);this.shadowRoot.append(css);
    const card=this.el('ha-card'),head=this.el('header'),intro=this.el('div');intro.append(this.el('h1',this.config.title),this.el('p','Your alarm, openings and sensor health.'));
    this.badge=this.el('span','Connecting','badge');head.append(intro,this.badge);card.append(head);
    this.metrics=this.el('div',undefined,'metrics');card.append(this.metrics);
    this.alarmHost=this.el('div');this.alarmHost.id='alarm';card.append(this.alarmHost);
    this.contactHost=this.el('div');this.deviceHost=this.el('div');card.append(this.contactHost,this.deviceHost);this.shadowRoot.append(card);
  }
  async loadAlarm(){
    const generation=++this.generation;
    try {
      if(typeof window.loadCardHelpers!=='function')throw Error('Home Assistant card helpers are not ready.');
      const helpers=await window.loadCardHelpers();
      if(generation!==this.generation)return;
      const card=helpers.createCardElement({type:'alarm-panel',entity:this.config.alarm,name:'Alarm controls',states:['arm_home','arm_away']});
      if(this._hass)card.hass=this._hass;this.alarmCard=card;this.alarmHost.replaceChildren(card);
    }catch(error){if(generation===this.generation){const p=this.el('p','Alarm controls could not load. Refresh Home Assistant, or use the native dashboard example.','error');this.alarmHost.replaceChildren(p);}}
  }
  moreInfo(id){this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));}
  row(config,e,info,icon){
    const b=this.el('button');b.type='button';b.className='row';b.dataset.tone=info.issue?'muted':info.open?'attention':'ok';
    const glyph=this.el('ha-icon');glyph.setAttribute('icon',icon);const copy=this.el('span');
    copy.append(this.el('strong',config.name||e?.attributes?.friendly_name||config.entity),this.el('small',info.text+(config.battery?' Â· '+info.battery.text:'')));
    b.append(glyph,copy);b.addEventListener('click',()=>this.moreInfo(config.entity));return b;
  }
  paint(){
    if(!this.config||!this._hass||!this.metrics)return;const states=this._hass.states,alarm=states[this.config.alarm];
    this.badge.textContent=this._hass.connection?.connected===false?'Disconnected':labels[alarm?.state]||'Alarm unavailable';
    const summary=summarize(this.config,states);this.metrics.replaceChildren();
    for(const [n,label] of [[summary.open,'Open'],[summary.issues,'Check sensors'],[summary.low,'Low batteries']]){const m=this.el('div',undefined,'metric');m.append(this.el('b',String(n)),this.el('small',label));this.metrics.append(m);}
    this.contactHost.replaceChildren(this.el('h2','Doors & windows'));const list=this.el('div',undefined,'list');
    for(const c of this.config.contacts){const info=contactInfo(c,states);list.append(this.row(c,info.entity,info,c.kind==='window'?'mdi:window-closed-variant':'mdi:door'));}
    if(!this.config.contacts.length)list.append(this.el('p','No opening sensors configured.'));this.contactHost.append(list);
    this.deviceHost.replaceChildren();if(this.config.devices.length){this.deviceHost.append(this.el('h2','Locks & panel devices'));const list=this.el('div',undefined,'list');
      for(const c of this.config.devices){const e=states[c.entity],ok=available(e);const text=ok?(this._hass.formatEntityState?this._hass.formatEntityState(e):e.state):'Unavailable';list.append(this.row(c,e,{text,issue:!ok,open:false,battery:batteryInfo(states[c.battery])},e?.entity_id.startsWith('lock.')?'mdi:lock-outline':'mdi:shield-outline'));}this.deviceHost.append(list);}
  }
}
if(globalThis.customElements&&!customElements.get('qolsys-protection-card'))customElements.define('qolsys-protection-card',QolsysProtectionCard);
if(globalThis.window){window.customCards=window.customCards||[];window.customCards.push({type:'qolsys-protection-card',name:'HomeSignal Protection',description:'Portable alarm controls, openings and battery health.'});}
