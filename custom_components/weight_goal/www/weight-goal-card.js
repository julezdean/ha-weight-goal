/*! weight-goal-card 0.12.0-beta.4 | MIT | https://github.com/julezdean/ha-weight-goal */
const t="weight_goal",e="weight-goal-card",i={no_goal:"var(--disabled-text-color, #9e9e9e)",upcoming:"var(--secondary-text-color, #727272)",on_track:"var(--primary-color, #03a9f4)",ahead:"var(--success-color, #43a047)",behind:"var(--warning-color, #ffa726)",reached:"var(--success-color, #43a047)",ended:"var(--secondary-text-color, #727272)"};function s(t,e="no_goal"){return"ahead"===t.status&&t.hasRange?"var(--purple-color, #926bc7)":i[t.status]??i[e]}const n={no_goal:"mdi:target-variant",upcoming:"mdi:calendar-clock",on_track:"mdi:check-circle-outline",ahead:"mdi:rocket-launch-outline",behind:"mdi:alert-circle-outline",reached:"mdi:flag-checkered",ended:"mdi:calendar-check-outline"},a=new Set(["unavailable","unknown"]),r={"picker.card_name":"Weight goal","picker.card_description":"Weight against the planned trajectory, with the chart, the progress bars and the actions of one Road to Weight Goal entry.","card.fallback_name":"Weight goal","card.no_entities":"No Road to Weight Goal entities found for {anchor}. Point `entity` at one entity of the goal, for example sensor.<name>_status.","card.no_target":"This goal has no sensor entity, so actions and readings cannot be loaded.","card.load_failed":"Could not load the readings.","chart.loading":"Loading…","chart.empty":"No readings and no goal yet","chart.range_no_goal":"No active goal: start and end in the time range are read as today.","chart.range_invalid":"The time range cannot be read; the chart shows the default view.","chart.range_order":"The time range ends before it starts; the chart shows the default view.","chart.readings":"Readings","chart.vs_plan":"{value} {unit} vs plan","chart.summary_readings":"{count} readings","chart.summary_no_weight":"no current weight","chart.summary_current":"currently {value} {unit}","chart.summary_above":"{value} {unit} above plan","chart.summary_below":"{value} {unit} below plan","chart.summary_plan":"plan from {start} to {target} {unit}","header.until":"Until {date}","header.status":"Status: {status}","hero.above_plan":"above plan","hero.below_plan":"below plan","hero.on_plan":"on plan","badges.no_reading":"No reading yet","badge.source.manual":"Entered by hand","badge.source.sensor":"From the scale","badge.source.service":"From an automation","badge.source.import":"Imported","badge.source.statistics":"Daily average","actions.save":"Save reading","actions.enter_number":"Enter a number first.","actions.failed":"That did not work. Check the Home Assistant log for details.","actions.weight_input":"Weight in {unit}","actions.date_input":"Day of the reading","actions.future_date":"A reading can only be from today or an earlier day.","goal.title":"Goal","goal.derived":"calculated","goal.derived_hint":"Calculated values follow from the others. Change how the goal is defined under Change goal on the integration page to set them directly.","goal.unit_kg":"{unit} per week","goal.unit_percent":"% per week","goal.none":"No goal is active. Pick one in the goal list, or add one there with New goal.","goals.title":"Goals","goals.empty":"No goals yet.","goals.manage":"Change or delete goals on the integration page","goals.active":"active","goals.activate":"Activate","goals.reached":"Reached at {value} {unit}","goals.missed":"Ended at {value} {unit}","goals.planned":"Not started","goals.running":"Running","goals.no_reading":"No reading in its period","goals.new":"New goal","goals.form.name":"Name","goals.form.mode":"Define the goal by","goals.form.mode_target":"Target weight and end date","goals.form.mode_rate":"Change per week and end date","goals.form.mode_open_end":"Target weight and change per week","goals.form.unit":"Unit of the change","goals.form.start":"Start","goals.form.start_custom":"Other start…","goals.form.start_date":"Start date","goals.form.start_weight":"Start weight in {unit}","goals.form.end_date":"End date","goals.form.target_weight":"Target weight in {unit}","goals.form.rate":"Change per week in {unit}","goals.form.rate_fast":"Range up to, in {unit} (optional)","goals.form.activate":"Make it the active goal","goals.form.save":"Add goal","goals.form.cancel":"Cancel","goals.form.incomplete":"Fill in every field the goal is defined by, with numbers where it asks for them.","progress.weight":"Weight","progress.time":"Time","progress.aria":"{label} progress","editor.loading":"Loading the editor… if this stays here, edit the card in YAML.","editor.device":"Person","editor.device_help":"The Road to Weight Goal device. The card finds its entities itself.","editor.name":"Name","editor.icon":"Icon","editor.badges":"Badges","editor.badges_help":"The small chips under the weight, in the order you pick them.","editor.sections":"Sections","editor.chart":"Chart","editor.source":"Readings from","editor.source_help":"Integration readings are exactly what the status is based on. Recorder history reaches further back but still contains readings you deleted.","editor.source_measurements":"Integration readings","editor.source_history":"Recorder history","editor.range":"Time range","editor.range_help":"Custom sets both ends yourself.","editor.range_custom":"Custom","editor.range_from":"From","editor.range_to":"Until","editor.range_bound_help":"now, start or end of the goal, or a date such as 2026-01-01, with an optional offset: -30d, start-7d, end+2w. d days, w weeks, M months, y years.","editor.range_error_invalid":"Cannot be read. Examples: -30d, start-7d, end, 2026-01-01","editor.range_error_order":"Must lie after From.","editor.range_goal":"Whole goal period","editor.range_30":"Last 30 days","editor.range_90":"Last 90 days","editor.range_365":"Last year","editor.range_all":"Everything","editor.line":"Line shape","editor.line_smooth":"Smooth","editor.line_linear":"Straight","editor.line_step":"Stepped","editor.average":"Moving average","editor.average_help":"Extra line over the raw readings. 0 turns it off.","editor.height":"Chart height","editor.y_axis":"Vertical axis","editor.mode":"Automatic ends","editor.mode_help":"Rounded gives readable labels. Fit the data uses the smallest and largest value exactly, which leaves more room for the movement.","editor.mode_nice":"Rounded","editor.mode_tight":"Fit the data","editor.include_goal":"Fit the plan line too","editor.include_goal_help":"Off keeps the axis on the readings and clips the plan line if it runs outside.","editor.min":"Lowest value","editor.max":"Highest value","editor.axis_bound_help":"Leave empty to follow the data.","editor.ticks":"Grid lines","editor.layers":"Layers","editor.band":"Tolerance band","editor.plan":"Plan line","editor.projection":"Projection","editor.goals":"Other goals","editor.points":"Reading dots","editor.today":"Today marker","editor.grid":"Grid lines","editor.axis":"Axis labels","editor.show_header":"Header","editor.header":"Header style","editor.header_full":"Full","editor.header_compact":"Compact","editor.show_hero":"Current weight","editor.show_badges":"Badges","editor.show_chart":"Chart","editor.show_progress":"Progress bars","editor.show_record":"Save reading","editor.show_record_date":"Day of the reading","editor.show_goal_editor":"Goal settings","editor.show_goals":"Goal list","editor.interactions":"Interactions","editor.tap_action":"Tap action","editor.tap_action_help":"Once any action is set it covers the whole card, and the weight, the status and the badges no longer open their own dialogs.","editor.hold_action":"Hold action","editor.double_tap_action":"Double tap action"},o={en:r,de:{"picker.card_name":"Gewichtsziel","picker.card_description":"Das Gewicht im Verhältnis zur geplanten Kurve, mit Diagramm, Fortschrittsbalken und den Aktionen eines Ziels aus „Road to Weight Goal“.","card.fallback_name":"Gewichtsziel","card.no_entities":"Keine Entitäten von „Road to Weight Goal“ für {anchor} gefunden. Setze `entity` auf eine Entität des Ziels, zum Beispiel sensor.<name>_status.","card.no_target":"Dieses Ziel hat keine Sensor-Entität, deshalb lassen sich weder Aktionen ausführen noch Messwerte laden.","card.load_failed":"Die Messwerte konnten nicht geladen werden.","chart.loading":"Wird geladen …","chart.empty":"Noch keine Messwerte und kein Ziel","chart.range_no_goal":"Kein aktives Ziel: Start und Ende im Zeitraum stehen für heute.","chart.range_invalid":"Der Zeitraum ist nicht lesbar, das Diagramm zeigt die Standardansicht.","chart.range_order":"Der Zeitraum endet, bevor er beginnt, das Diagramm zeigt die Standardansicht.","chart.readings":"Messwerte","chart.vs_plan":"{value} {unit} zum Plan","chart.summary_readings":"{count} Messwerte","chart.summary_no_weight":"kein aktuelles Gewicht","chart.summary_current":"aktuell {value} {unit}","chart.summary_above":"{value} {unit} über Plan","chart.summary_below":"{value} {unit} unter Plan","chart.summary_plan":"Plan von {start} auf {target} {unit}","header.until":"Bis {date}","header.status":"Status: {status}","hero.above_plan":"über Plan","hero.below_plan":"unter Plan","hero.on_plan":"auf Plan","badges.no_reading":"Noch keine Messung","badge.source.manual":"Von Hand erfasst","badge.source.sensor":"Von der Waage","badge.source.service":"Aus einer Automatisierung","badge.source.import":"Importiert","badge.source.statistics":"Tagesmittel","actions.save":"Messung speichern","actions.enter_number":"Bitte zuerst eine Zahl eingeben.","actions.failed":"Das hat nicht geklappt. Die Einzelheiten stehen im Home-Assistant-Log.","actions.weight_input":"Gewicht in {unit}","actions.date_input":"Tag der Messung","actions.future_date":"Eine Messung kann nur von heute oder einem früheren Tag sein.","goal.title":"Ziel","goal.derived":"berechnet","goal.derived_hint":"Berechnete Werte ergeben sich aus den anderen. Unter Ziel ändern auf der Seite der Integration legst du fest, welche direkt eingestellt werden.","goal.unit_kg":"{unit} pro Woche","goal.unit_percent":"% pro Woche","goal.none":"Kein Ziel ist aktiv. Wähle eins in der Zielliste oder lege dort mit Neues Ziel eins an.","goals.title":"Ziele","goals.empty":"Noch keine Ziele.","goals.manage":"Ziele auf der Seite der Integration ändern oder löschen","goals.active":"aktiv","goals.activate":"Aktivieren","goals.reached":"Erreicht mit {value} {unit}","goals.missed":"Beendet mit {value} {unit}","goals.planned":"Noch nicht begonnen","goals.running":"Läuft","goals.no_reading":"Keine Messung im Zeitraum","goals.new":"Neues Ziel","goals.form.name":"Name","goals.form.mode":"Ziel festlegen über","goals.form.mode_target":"Zielgewicht und Enddatum","goals.form.mode_rate":"Änderung pro Woche und Enddatum","goals.form.mode_open_end":"Zielgewicht und Änderung pro Woche","goals.form.unit":"Einheit der Änderung","goals.form.start":"Start","goals.form.start_custom":"Eigener Wert…","goals.form.start_date":"Startdatum","goals.form.start_weight":"Startgewicht in {unit}","goals.form.end_date":"Enddatum","goals.form.target_weight":"Zielgewicht in {unit}","goals.form.rate":"Änderung pro Woche in {unit}","goals.form.rate_fast":"Spanne bis, in {unit} (optional)","goals.form.activate":"Zum aktiven Ziel machen","goals.form.save":"Ziel anlegen","goals.form.cancel":"Abbrechen","goals.form.incomplete":"Trag alle Werte ein, über die das Ziel festgelegt ist, Zahlen als Zahl.","progress.weight":"Gewicht","progress.time":"Zeit","progress.aria":"Fortschritt {label}","editor.loading":"Der Editor wird geladen … bleibt das stehen, bearbeite die Karte in YAML.","editor.device":"Person","editor.device_help":"Das Road-to-Weight-Goal-Gerät. Seine Entitäten findet die Karte selbst.","editor.name":"Name","editor.icon":"Symbol","editor.badges":"Badges","editor.badges_help":"Die kleinen Chips unter dem Gewicht, in der Reihenfolge der Auswahl.","editor.sections":"Bereiche","editor.chart":"Diagramm","editor.source":"Messwerte aus","editor.source_help":"Die Messwerte der Integration sind genau die, auf denen der Status beruht. Die Recorder-Historie reicht weiter zurück, enthält aber auch gelöschte Messungen.","editor.source_measurements":"Messwerte der Integration","editor.source_history":"Recorder-Historie","editor.range":"Zeitraum","editor.range_help":"Benutzerdefiniert legt beide Enden selbst fest.","editor.range_custom":"Benutzerdefiniert","editor.range_from":"Von","editor.range_to":"Bis","editor.range_bound_help":"now, start oder end des Ziels oder ein Datum wie 2026-01-01, wahlweise mit Abstand: -30d, start-7d, end+2w. d Tage, w Wochen, M Monate, y Jahre.","editor.range_error_invalid":"Nicht lesbar. Beispiele: -30d, start-7d, end, 2026-01-01","editor.range_error_order":"Muss nach „Von“ liegen.","editor.range_goal":"Gesamter Zielzeitraum","editor.range_30":"Letzte 30 Tage","editor.range_90":"Letzte 90 Tage","editor.range_365":"Letztes Jahr","editor.range_all":"Alles","editor.line":"Linienform","editor.line_smooth":"Geglättet","editor.line_linear":"Gerade","editor.line_step":"Stufen","editor.average":"Gleitender Mittelwert","editor.average_help":"Zusätzliche Linie über den Rohwerten. 0 schaltet sie aus.","editor.height":"Höhe des Diagramms","editor.y_axis":"Y-Achse","editor.mode":"Automatische Enden","editor.mode_help":"„Gerundet“ ergibt lesbare Beschriftungen. „An die Daten anpassen“ nimmt kleinsten und größten Wert exakt und lässt damit mehr Platz für die Bewegung.","editor.mode_nice":"Gerundet","editor.mode_tight":"An die Daten anpassen","editor.include_goal":"Planlinie mit einbeziehen","editor.include_goal_help":"Aus hält die Achse bei den Messwerten und schneidet die Planlinie ab, wenn sie darüber hinausläuft.","editor.min":"Kleinster Wert","editor.max":"Größter Wert","editor.axis_bound_help":"Leer lassen, um den Daten zu folgen.","editor.ticks":"Gitterlinien","editor.layers":"Ebenen","editor.band":"Toleranzband","editor.plan":"Planlinie","editor.projection":"Prognose","editor.goals":"Andere Ziele","editor.points":"Messpunkte","editor.today":"Heute-Markierung","editor.grid":"Gitterlinien","editor.axis":"Achsenbeschriftung","editor.show_header":"Kopfzeile","editor.header":"Header-Stil","editor.header_full":"Vollständig","editor.header_compact":"Kompakt","editor.show_hero":"Aktuelles Gewicht","editor.show_badges":"Badges","editor.show_chart":"Diagramm","editor.show_progress":"Fortschrittsbalken","editor.show_record":"Messung speichern","editor.show_record_date":"Tag der Messung","editor.show_goal_editor":"Zieleinstellungen","editor.show_goals":"Zielliste","editor.interactions":"Interaktionen","editor.tap_action":"Aktion beim Tippen","editor.tap_action_help":"Sobald eine Aktion gesetzt ist, gilt sie für die ganze Karte, und Gewicht, Status und Badges öffnen keine eigenen Dialoge mehr.","editor.hold_action":"Aktion beim Halten","editor.double_tap_action":"Aktion beim Doppeltippen"}};function l(t,e,i={}){return d(function(t){return t?.locale?.language||t?.language||"en"}(t),e,i)}function d(t,e,i={}){let s=(o[t]??o[t.split("-")[0].toLowerCase()]??o.en)[e]??r[e]??e;for(const[t,e]of Object.entries(i))s=s.split(`{${t}}`).join(String(e));return s}function c(t){return(e,i)=>l(t,e,i)}function h(t,e,i){if(!t||!e)return"";const s=t.states[e]?.attributes?.friendly_name;return s?i&&s.startsWith(`${i} `)?s.slice(i.length+1):s:e}function u(t,e){if(!t||!e)return"";if("function"==typeof t.formatEntityState)try{return t.formatEntityState(e)}catch{}const i=e.attributes?.unit_of_measurement;return i?`${e.state} ${i}`:e.state}function p(t,e,i,s){var n,a=arguments.length,r=a<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var o=t.length-1;o>=0;o--)(n=t[o])&&(r=(a<3?n(r):a>3?n(e,i,r):n(e,i))||r);return a>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const g=globalThis,m=g.ShadowRoot&&(void 0===g.ShadyCSS||g.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,_=Symbol(),f=new WeakMap;let y=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==_)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(m&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=f.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&f.set(e,t))}return t}toString(){return this.cssText}};const b=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new y(i,t,_)},v=m?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new y("string"==typeof t?t:t+"",void 0,_))(e)})(t):t,{is:$,defineProperty:w,getOwnPropertyDescriptor:x,getOwnPropertyNames:k,getOwnPropertySymbols:A,getPrototypeOf:S}=Object,M=globalThis,E=M.trustedTypes,D=E?E.emptyScript:"",T=M.reactiveElementPolyfillSupport,C=(t,e)=>t,z={toAttribute(t,e){switch(e){case Boolean:t=t?D:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},N=(t,e)=>!$(t,e),P={attribute:!0,type:String,converter:z,reflect:!1,useDefault:!1,hasChanged:N};Symbol.metadata??=Symbol("metadata"),M.litPropertyMetadata??=new WeakMap;let R=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=P){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&w(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=x(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const a=s?.call(this);n?.call(this,e),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??P}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;const t=S(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){const t=this.properties,e=[...k(t),...A(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(v(t))}else void 0!==t&&e.push(v(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(m)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),s=g.litNonce;void 0!==s&&e.setAttribute("nonce",s),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:z).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:z;this._$Em=s;const a=n.fromAttribute(e,t.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const a=this.constructor;if(!1===s&&(n=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??N)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==n||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[C("elementProperties")]=new Map,R[C("finalized")]=new Map,T?.({ReactiveElement:R}),(M.reactiveElementVersions??=[]).push("2.1.2");const W=globalThis,O=t=>t,j=W.trustedTypes,F=j?j.createPolicy("lit-html",{createHTML:t=>t}):void 0,U="$lit$",H=`lit$${Math.random().toFixed(9).slice(2)}$`,I="?"+H,L=`<${I}>`,G=document,B=()=>G.createComment(""),Z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,K=Array.isArray,q="[ \t\n\f\r]",V=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Y=/-->/g,J=/>/g,X=RegExp(`>|${q}(?:([^\\s"'>=/]+)(${q}*=${q}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Q=/'/g,tt=/"/g,et=/^(?:script|style|textarea|title)$/i,it=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),st=it(1),nt=it(2),at=Symbol.for("lit-noChange"),rt=Symbol.for("lit-nothing"),ot=new WeakMap,lt=G.createTreeWalker(G,129);function dt(t,e){if(!K(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==F?F.createHTML(e):e}const ct=(t,e)=>{const i=t.length-1,s=[];let n,a=2===e?"<svg>":3===e?"<math>":"",r=V;for(let e=0;e<i;e++){const i=t[e];let o,l,d=-1,c=0;for(;c<i.length&&(r.lastIndex=c,l=r.exec(i),null!==l);)c=r.lastIndex,r===V?"!--"===l[1]?r=Y:void 0!==l[1]?r=J:void 0!==l[2]?(et.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=X):void 0!==l[3]&&(r=X):r===X?">"===l[0]?(r=n??V,d=-1):void 0===l[1]?d=-2:(d=r.lastIndex-l[2].length,o=l[1],r=void 0===l[3]?X:'"'===l[3]?tt:Q):r===tt||r===Q?r=X:r===Y||r===J?r=V:(r=X,n=void 0);const h=r===X&&t[e+1].startsWith("/>")?" ":"";a+=r===V?i+L:d>=0?(s.push(o),i.slice(0,d)+U+i.slice(d)+H+h):i+H+(-2===d?e:h)}return[dt(t,a+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class ht{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,a=0;const r=t.length-1,o=this.parts,[l,d]=ct(t,e);if(this.el=ht.createElement(l,i),lt.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=lt.nextNode())&&o.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(U)){const e=d[a++],i=s.getAttribute(t).split(H),r=/([.?@])?(.*)/.exec(e);o.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?_t:"?"===r[1]?ft:"@"===r[1]?yt:mt}),s.removeAttribute(t)}else t.startsWith(H)&&(o.push({type:6,index:n}),s.removeAttribute(t));if(et.test(s.tagName)){const t=s.textContent.split(H),e=t.length-1;if(e>0){s.textContent=j?j.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],B()),lt.nextNode(),o.push({type:2,index:++n});s.append(t[e],B())}}}else if(8===s.nodeType)if(s.data===I)o.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(H,t+1));)o.push({type:7,index:n}),t+=H.length-1}n++}}static createElement(t,e){const i=G.createElement("template");return i.innerHTML=t,i}}function ut(t,e,i=t,s){if(e===at)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const a=Z(e)?void 0:e._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),void 0===a?n=void 0:(n=new a(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=ut(t,n._$AS(t,e.values),n,s)),e}class pt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??G).importNode(e,!0);lt.currentNode=s;let n=lt.nextNode(),a=0,r=0,o=i[0];for(;void 0!==o;){if(a===o.index){let e;2===o.type?e=new gt(n,n.nextSibling,this,t):1===o.type?e=new o.ctor(n,o.name,o.strings,this,t):6===o.type&&(e=new bt(n,this,t)),this._$AV.push(e),o=i[++r]}a!==o?.index&&(n=lt.nextNode(),a++)}return lt.currentNode=G,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class gt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=rt,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ut(this,t,e),Z(t)?t===rt||null==t||""===t?(this._$AH!==rt&&this._$AR(),this._$AH=rt):t!==this._$AH&&t!==at&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>K(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==rt&&Z(this._$AH)?this._$AA.nextSibling.data=t:this.T(G.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=ht.createElement(dt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new pt(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=ot.get(t.strings);return void 0===e&&ot.set(t.strings,e=new ht(t)),e}k(t){K(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new gt(this.O(B()),this.O(B()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=O(t).nextSibling;O(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class mt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=rt,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=rt}_$AI(t,e=this,i,s){const n=this.strings;let a=!1;if(void 0===n)t=ut(this,t,e,0),a=!Z(t)||t!==this._$AH&&t!==at,a&&(this._$AH=t);else{const s=t;let r,o;for(t=n[0],r=0;r<n.length-1;r++)o=ut(this,s[i+r],e,r),o===at&&(o=this._$AH[r]),a||=!Z(o)||o!==this._$AH[r],o===rt?t=rt:t!==rt&&(t+=(o??"")+n[r+1]),this._$AH[r]=o}a&&!s&&this.j(t)}j(t){t===rt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class _t extends mt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===rt?void 0:t}}class ft extends mt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==rt)}}class yt extends mt{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=ut(this,t,e,0)??rt)===at)return;const i=this._$AH,s=t===rt&&i!==rt||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==rt&&(i===rt||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class bt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){ut(this,t)}}const vt=W.litHtmlPolyfillSupport;vt?.(ht,gt),(W.litHtmlVersions??=[]).push("3.3.3");const $t=globalThis;let wt=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new gt(e.insertBefore(B(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return at}};wt._$litElement$=!0,wt.finalized=!0,$t.litElementHydrateSupport?.({LitElement:wt});const xt=$t.litElementPolyfillSupport;xt?.({LitElement:wt}),($t.litElementVersions??=[]).push("4.2.2");const kt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},At={attribute:!0,type:String,converter:z,reflect:!1,hasChanged:N},St=(t=At,e,i)=>{const{kind:s,metadata:n}=i;let a=globalThis.litPropertyMetadata.get(n);if(void 0===a&&globalThis.litPropertyMetadata.set(n,a=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),a.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function Mt(t){return(e,i)=>"object"==typeof i?St(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function Et(t){return Mt({...t,state:!0,attribute:!1})}const Dt=b`
  :host {
    display: block;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .muted {
    color: var(--secondary-text-color, #727272);
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    border-radius: 14px;
    background: var(--secondary-background-color, #f2f2f2);
    font-size: 12px;
    line-height: 1.4;
    white-space: nowrap;
  }
  .chip ha-icon {
    --mdc-icon-size: 15px;
  }
  button.control {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 44px;
    padding: 0 14px;
    border: none;
    border-radius: 10px;
    background: var(--secondary-background-color, #f2f2f2);
    color: var(--primary-text-color, #212121);
    font: inherit;
    font-size: 14px;
    cursor: pointer;
  }
  button.control.primary {
    background: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }
  button.control:disabled {
    opacity: 0.5;
    cursor: default;
  }
  button.control:focus-visible,
  input:focus-visible,
  summary:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }
  input {
    min-height: 44px;
    box-sizing: border-box;
    padding: 0 10px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 10px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color, #212121);
    font: inherit;
    font-size: 14px;
  }
  input:disabled {
    opacity: 0.6;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
      animation: none !important;
    }
  }
`,Tt={number:["start_weight","target_weight","rate_per_week","rate_per_week_fast","rate_percent_per_week","rate_percent_per_week_fast","tolerance","overdue_days","manual_weight"],date:["start_date","end_date","manual_date"],button:["record_weight"],select:["active_goal","rate_unit"],sensor:["weight","target_weight_today","deviation","trend","trend_percent","weight_progress","time_progress","remaining","projected_date","status","last_measurement"]},Ct=new Map;for(const[t,e]of Object.entries(Tt))for(const i of e)Ct.set(i,t);const zt=[...Ct.keys()].sort((t,e)=>e.length-t.length),Nt=["status","weight","last_measurement"];function Pt(t){const e=t.indexOf(".");if(e<0)return;const i=t.slice(0,e),s=t.slice(e+1);for(const t of zt)if(Ct.get(t)===i&&(s===t||s.endsWith(`_${t}`)))return t}function Rt(t,e,i){e&&!t[e]&&Ct.get(e)===i.slice(0,i.indexOf("."))&&(t[e]=i)}function Wt(t,e,i){const s=e?t.devices?.[e]:void 0;if(s){const t=s.name_by_user||s.name;if(t)return t}const n=i.status??i.weight,a=n?t.states?.[n]?.attributes?.friendly_name:void 0;if(!a)return l(t,"card.fallback_name");const r=a.lastIndexOf(" ");return r>0?a.slice(0,r):a}function Ot(e,i){const s=i.entity;let n=i.device_id;!n&&s&&(n=e.entities?.[s]?.device_id??void 0);let a,r=n?function(e,i){const s={};for(const n of Object.values(e.entities??{})){if(n.device_id!==i||n.platform!==t)continue;const e=n.translation_key??void 0;e&&Ct.has(e)?Rt(s,e,n.entity_id):Rt(s,Pt(n.entity_id),n.entity_id)}return s}(e,n):{};!Object.keys(r).length&&s&&(r=function(t,e){const i={},s=Pt(e);if(!s)return i;const n=e.slice(e.indexOf(".")+1),a=n.slice(0,n.length-s.length);for(const e of zt){const s=`${Ct.get(e)}.${a}${e}`;t.states?.[s]&&(i[e]=s)}return i}(e,s)),s&&Rt(r,Pt(s),s);for(const[t,e]of Object.entries(i.entities??{}))e&&(r[t]=e);for(const t of Nt){const e=r[t];if(e){a=e;break}}return{entities:r,deviceId:n,name:i.name??Wt(e,n,r),target:a}}function jt(t,e){if(t&&e)return t.states?.[e]}function Ft(t){return!!t&&!a.has(t.state)}function Ut(t,e){const i=jt(t,e);if(!Ft(i))return null;const s=Number(i.state);return Number.isFinite(s)?s:null}const Ht={kg:1,g:.001,mg:1e-6,μg:1e-9,µg:1e-9,lb:.45359237,oz:.028349523125,st:6.35029318};function It(t){return t&&Ht[t]||1}function Lt(t,e){const i=Ut(t,e);return null===i?null:i*It(Zt(t,e,"unit_of_measurement"))}function Gt(t,e){const i=jt(t,e);return Ft(i)?i.state:null}function Bt(t,e){const i=Gt(t,e);if(!i)return null;const s=Date.parse(i);return Number.isFinite(s)?s:null}function Zt(t,e,i){const s=jt(t,e);return s?.attributes?.[i]}function Kt(t){return t?.locale?.language||t?.language||"en"}function qt(t){const e=t.trim();return/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(e)?Number(e.replace(",",".")):null}function Vt(t,e){return new Intl.NumberFormat(Kt(t),{maximumFractionDigits:3,useGrouping:!1}).format(e)}function Yt(t,e,i=1){return null!==e&&Number.isFinite(e)?new Intl.NumberFormat(Kt(t),{minimumFractionDigits:i,maximumFractionDigits:i}).format(e):"–"}function Jt(t,e,i=1){return null!==e&&Number.isFinite(e)?new Intl.NumberFormat(Kt(t),{minimumFractionDigits:i,maximumFractionDigits:i,signDisplay:"exceptZero"}).format(e):"–"}function Xt(t,e,i=!1){return null===e?"–":new Intl.DateTimeFormat(Kt(t),{day:"numeric",month:"short",...i?{year:"numeric"}:{},timeZone:t?.config?.time_zone}).format(new Date(e))}const Qt=[["second",60],["minute",60],["hour",24],["day",7],["week",4.348],["month",12],["year",1/0]];const te=new Map;function ee(e,i){const s="history"===i.source?i.weightEntity:i.target;if(!s)return Promise.resolve([]);const n=`${i.source}|${s}|${i.days??"all"}`,a=te.get(n);if(a&&a.stamp===i.stamp)return a.promise;const r="history"===i.source?async function(t,e,i){const s=new Date,n=new Date(s.getTime()-864e5*i),a=await t.connection.sendMessagePromise({type:"history/history_during_period",start_time:n.toISOString(),end_time:s.toISOString(),entity_ids:[e],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),r=It(Zt(t,e,"unit_of_measurement")),o=a?.[e]??[],l=[];for(const t of o){const e=Number(t.s)*r,i="number"==typeof t.lu?1e3*t.lu:NaN;Number.isFinite(e)&&Number.isFinite(i)&&l.push({t:i,v:e})}return l.sort((t,e)=>t.t-e.t)}(e,s,i.days??365):async function(e,i,s){const n=await e.callService(t,"get_measurements",s?{days:s}:{},{entity_id:i},!1,!0),a=n?.response??{},r=[];for(const t of Object.values(a.entries??{}))for(const e of t.measurements??[]){const t=Date.parse(e.timestamp),i=Number(e.weight);Number.isFinite(t)&&Number.isFinite(i)&&r.push({t,v:i,source:e.source})}return r.sort((t,e)=>t.t-e.t)}(e,s,i.days),o={key:n,stamp:i.stamp,promise:r};return te.set(n,o),r.catch(()=>{te.get(n)===o&&te.delete(n)}),window.setTimeout(()=>{te.get(n)===o&&te.delete(n)},3e5),r}const ie=864e5,se=/^(now|start|end|\d{4}-\d{2}-\d{2})?(?:([+-])(\d+)([dwmy]))?$/i;function ne(t){return"object"==typeof t&&null!==t&&!(t instanceof Date)}function ae(t,e,i){const s=new Date(t,e-1,i);return s.getFullYear()!==t||s.getMonth()!==e-1||s.getDate()!==i?null:s.getTime()}function re(t){if(t instanceof Date){const e=function(t){return Number.isNaN(t.getTime())?null:ae(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate())}(t);return null===e?null:{anchor:{date:e},sign:1,amount:0,unit:"d"}}if("string"!=typeof t)return null;let e=t.replace(/\s+/g,"");const i=/^(\d{4}-\d{2}-\d{2})T00:00:00(?:\.000)?Z/i.exec(e);i&&(e=i[1]+e.slice(i[0].length));const s=se.exec(e);if(!s||!s[1]&&!s[2])return null;let n="now";const a=s[1]?.toLowerCase();if("start"===a||"end"===a||"now"===a)n=a;else if(a){const[t,e,i]=a.split("-").map(Number),s=ae(t,e,i);if(null===s)return null;n={date:s}}return{anchor:n,sign:"-"===s[2]?-1:1,amount:s[3]?Number(s[3]):0,unit:s[4]?.toLowerCase()??"d"}}function oe(t){return"start"===t.anchor||"end"===t.anchor}function le(t,e){const i=new Date(t),s=i.getDate();i.setDate(1),i.setMonth(i.getMonth()+e);const n=new Date(i.getFullYear(),i.getMonth()+1,0).getDate();return i.setDate(Math.min(s,n)),i.getTime()}function de(t,e,i){const s=t.anchor;let n;return n="object"==typeof s?s.date:"start"===s&&e?e.begin:"end"===s&&e?e.finish:i,function(t,e){const i=e.sign*e.amount;switch(e.unit){case"w":return t+7*i*ie;case"m":return le(t,i);case"y":return le(t,12*i);default:return t+i*ie}}(n,t)}function ce(t,e,i){const s=re(t.from);if(!s)return{issue:"invalid",field:"from"};const n=void 0===t.to||null===t.to||""===t.to?re("now"):re(t.to);if(!n)return{issue:"invalid",field:"to"};const a=de(s,e,i),r=de(n,e,i);if(a>=r)return{issue:"order",field:"to"};return!e&&(oe(s)||oe(n))?{from:a,to:r,issue:"no_goal"}:{from:a,to:r}}const he=864e5,ue=3650;function pe(t,e,i,s){const n=t??"goal";if(ne(n)){const t=ce(n,e,s);return"field"in t?{...pe("goal",e,i,s),issue:t.issue}:t}if("goal"===n&&e){const t=i[i.length-1]?.t??s;return{from:e.begin,to:Math.max(e.finish,t,s)}}if("number"==typeof n&&n>0)return{from:s-n*he,to:s};const a=i[0]?.t??s-2592e6,r=Math.max(i[i.length-1]?.t??s,s);return{from:a,to:r>a?r:a+he}}function ge(t,e,i,s){const n=t??"goal",a=Math.max(7,Math.ceil(e??0));if(ne(n)){const t=ce(n,i,s);if(!("field"in t)){const e=Math.ceil((s-t.from)/he);return Math.min(ue,Math.max(0,e)+a)}return ge("goal",e,i,s)}if("number"==typeof n)return Math.min(ue,Math.ceil(n)+a);if("all"===n)return ue;if(!i)return 365;const r=Math.ceil((s-i.begin)/he)+a;return r>0?Math.min(ue,Math.max(30,r)):365}const me=864e5;function _e(t,e){const i=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}),s={};for(const e of i.formatToParts(new Date(t)))"literal"!==e.type&&(s[e.type]=Number(e.value));return Date.UTC(s.year,s.month-1,s.day,s.hour,s.minute,s.second)-1e3*Math.floor(t/1e3)}function fe(t,e){const i=/^(\d{4})-(\d{2})-(\d{2})/.exec(t);if(!i)return null;const s=Date.UTC(Number(i[1]),Number(i[2])-1,Number(i[3]));let n=s-_e(s,e);return n=s-_e(n,e),n}function ye(t){return be(Date.now(),t)}function be(t,e){const i=new Intl.DateTimeFormat("en-US",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(t)),s=t=>i.find(e=>e.type===t)?.value??"";return`${s("year")}-${s("month")}-${s("day")}`}function ve(t,e,i){const s=Math.min(Math.max(i,0),t.weeks);return t.percent?e*(1+t.rate/100)**s:e+t.rate*s}function $e(t,e,i,s){let n;if(s){const s=1+i/100;if(s<=0||e<=0||t<=0)return null;if(Math.abs(Math.log(s))<1e-12)return null;n=Math.log(e/t)/Math.log(s)}else{if(Math.abs(i)<1e-12)return null;n=(e-t)/i}return n>0?n:null}function we(t,e){const{startWeight:i,targetWeight:s,startDate:n,endDate:a}=t;if(!(null!==i&&null!==s&&n&&a&&Number.isFinite(i)&&Number.isFinite(s)))return null;const r=fe(n,e),o=fe(function(t,e){const i=/^(\d{4})-(\d{2})-(\d{2})/.exec(t);return i?new Date(Date.UTC(Number(i[1]),Number(i[2])-1,Number(i[3]))+e*me).toISOString().slice(0,10):t}(a,1),e);if(null===r||null===o||o-r<me)return null;const l=(function(t,e){const i=fe(t,"UTC"),s=fe(e,"UTC");return null===i||null===s?0:Math.round((s-i)/me)}(n,a)+1)/7,d={startWeight:i,targetWeight:s,begin:r,finish:o,weeks:l},c=t.mode??"target",h=t.rate??null;if("target"===c||null===h||!Number.isFinite(h)){const t={rate:(s-i)/l,percent:!1,weeks:l};return{...d,slow:t,fast:t,hasRange:!1}}const u="percent"===t.unit,p=null!==t.rateFast&&void 0!==t.rateFast&&Number.isFinite(t.rateFast)?t.rateFast:h,g=Math.abs(p-h)>1e-9;if("rate"===c)return{...d,slow:{rate:h,percent:u,weeks:l},fast:{rate:p,percent:u,weeks:l},hasRange:g};const m=$e(i,s,h,u),_=$e(i,s,p,u);return null===m||null===_?null:{...d,slow:{rate:h,percent:u,weeks:Math.min(m,l)},fast:{rate:p,percent:u,weeks:Math.min(_,l)},hasRange:g}}function xe(t,e){const i=function(t,e){const i=t.finish-t.begin;return i<=0?t.weeks:Math.min(1,Math.max(0,(e-t.begin)/i))*t.weeks}(t,e);return[ve(t.slow,t.startWeight,i),ve(t.fast,t.startWeight,i)]}function ke(t,e,i){const[s,n]=xe(t,e),a=Math.min(s,n),r=Math.max(s,n);return i>r?i-r:i<a?i-a:0}function Ae(t){const e=ve(t.fast,t.startWeight,t.weeks)-t.startWeight;return e<-.01?"lose":e>.01?"gain":"maintain"}function Se(t){return!!t&&"unavailable"!==t.state}function Me(t,e){const i=e.entities,s=jt(t,i.status),n=Gt(t,i.status)??"no_goal",a=Ut(t,i.start_weight),r=Ut(t,i.target_weight),o=Gt(t,i.start_date),l=Gt(t,i.end_date),d=t.config?.time_zone??"UTC",c=Zt(t,i.status,"goal_mode")??null,h="percent"===Zt(t,i.status,"rate_unit")?"percent":"kg",u=we({startWeight:a,targetWeight:r,startDate:o,endDate:l,mode:c,unit:h,rate:Zt(t,i.status,"rate")??null,rateFast:Zt(t,i.status,"rate_fast")??null},d),p=function(t,e){const i=Zt(t,e,"goals");if(!Array.isArray(i))return[];const s=[];for(const t of i){if(!t||"object"!=typeof t)continue;const e=t,i=e.result,n=Ee(i?.weight),a="string"==typeof i?.timestamp?Date.parse(i.timestamp):NaN,r="rate"===e.goal_mode||"open_end"===e.goal_mode?e.goal_mode:"target",o="percent"===e.rate_unit?"percent":"kg",l="percent"===o;s.push({id:String(e.id??""),name:String(e.name??""),active:!0===e.active,goalMode:r,startWeight:Ee(e.start_weight),targetWeight:Ee(e.target_weight),targetWeightFast:Ee(e.target_weight_fast),rateUnit:o,rate:Ee(l?e.rate_percent_per_week:e.rate_per_week),rateFast:Ee(l?e.rate_percent_per_week_fast:e.rate_per_week_fast),startDate:De(e.start_date),endDate:De(e.end_date),endDateFast:De(e.end_date_fast),result:null!==n&&Number.isFinite(a)?{weight:n,timestamp:a,reached:!0===i?.reached}:null})}return s}(t,i.active_goal),g=[];for(const t of p){if(t.active)continue;const e=we({startWeight:t.startWeight,targetWeight:t.targetWeight,startDate:t.startDate,endDate:t.endDate,mode:t.goalMode,unit:t.rateUnit,rate:t.rate,rateFast:t.rateFast},d);e&&g.push({summary:t,goal:e})}const m=Zt(t,i.status,"direction"),_=jt(t,i.manual_weight),f=Bt(t,i.last_measurement);return{context:e,status:n,direction:m??(u?Ae(u):null),tolerance:Zt(t,i.status,"tolerance")??.5,goalMode:c,rateUnit:h,hasRange:u?.hasRange??!1,trendWindowDays:Zt(t,i.status,"trend_window_days")??null,unit:"kg",currentWeight:Lt(t,i.weight),lastMeasurement:f,measurementSource:Zt(t,i.weight,"source")??null,startWeight:a,targetWeight:r,startDate:o,endDate:l,plannedToday:Lt(t,i.target_weight_today),deviation:Ut(t,i.deviation),trend:Ut(t,i.trend),remaining:Ut(t,i.remaining),weightProgress:Ut(t,i.weight_progress),timeProgress:Ut(t,i.time_progress),projectedDate:Bt(t,i.projected_date),manualWeight:Ut(t,i.manual_weight),manualDate:Gt(t,i.manual_date),manualPending:!0===Zt(t,i.manual_weight,"pending"),manualAvailable:Se(_),recordAvailable:Se(jt(t,i.record_weight)),goal:u,goals:p,otherGoals:g,stamp:[s?.state,f,a,r,o,l].join("|")}}function Ee(t){const e="number"==typeof t?t:Number(t);return null!=t&&Number.isFinite(e)?e:null}function De(t){return"string"==typeof t&&t?t:null}class Te extends wt{constructor(){super(...arguments),this._measurements=[],this._loading=!1,this._fetchError=null,this._tracked=[],this._signature="",this._requestedStamp=null}set hass(t){if(this._hass=t,!t||!this._config)return;var e;this._context=Ot(t,this._config),this._tracked=(e=this._context,Object.values(e.entities).filter(Boolean));const i=this._tracked.map(e=>{const i=t.states[e];return i?`${e}=${i.state}@${i.last_updated}`:`${e}=∅`}).join(",");i!==this._signature&&(this._signature=i,this._model=Me(t,this._context),this._maybeLoad())}get hass(){return this._hass}setConfig(t){if(!t.entity&&!t.device_id&&!t.entities)throw new Error("Set `device_id` to a Road to Weight Goal device, or `entity` to one of its entities, for example sensor.<name>_status.");this._config=t,this._signature="",this._requestedStamp=null,this._hass&&(this.hass=this._hass)}async _maybeLoad(){const t=this._hass,e=this._model;if(!t||!e||!this.needsMeasurements())return;const i=this.chartOptions(),s=ge(i.range,i.average,e.goal,Date.now()),n=`${e.stamp}|${i.source??"measurements"}|${s??"all"}`;if(n!==this._requestedStamp){this._requestedStamp=n,this._loading=!0;try{const a=await ee(t,{source:"history"===i.source?"history":"measurements",days:s,target:e.context.target,weightEntity:e.context.entities.weight,stamp:e.stamp});this._requestedStamp===n&&(this._measurements=a,this._fetchError=null)}catch(e){this._requestedStamp===n&&(this._fetchError=e&&"object"==typeof e&&"message"in e?String(e.message):l(t,"card.load_failed"),this._requestedStamp=null)}finally{(this._requestedStamp===n||this._fetchError)&&(this._loading=!1)}}}shouldUpdate(t){return t.has("_config")||t.has("_model")||t.has("_measurements")||t.has("_loading")||t.has("_fetchError")}renderProblem(t){return st`
      <ha-card>
        <div class="problem" role="alert">
          <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
          <span>${t}</span>
        </div>
      </ha-card>
    `}missingGoalMessage(){const t=this._config,e=this._hass;if(!t||!e)return null;const i=this._context;return i&&Object.keys(i.entities).length?i.target?null:l(e,"card.no_target"):l(e,"card.no_entities",{anchor:t.entity??t.device_id??"?"})}}p([Et()],Te.prototype,"_config",void 0),p([Et()],Te.prototype,"_model",void 0),p([Et()],Te.prototype,"_measurements",void 0),p([Et()],Te.prototype,"_loading",void 0),p([Et()],Te.prototype,"_fetchError",void 0),p([Mt({attribute:!1})],Te.prototype,"hass",null);function Ce(t){return Boolean(t?.tap_action||t?.hold_action||t?.double_tap_action)}function ze(t){return void 0!==t&&"none"!==t.action}const Ne=new Set(["A","BUTTON","INPUT","SELECT","TEXTAREA","LABEL","SUMMARY","DETAILS","FORM","WG-CHART"]);class Pe{constructor(t){this._options=t,this._held=!1,this.down=t=>{this._options.enabled()&&t.isPrimary&&0===t.button&&(!function(t,e){for(const i of t.composedPath()){if(i===e)return!1;if(i instanceof HTMLElement){if(Ne.has(i.tagName)||i.isContentEditable)return!0;const t=i.getAttribute("role");if("button"===t||"link"===t||"textbox"===t)return!0}}return!1}(t,t.currentTarget)?(this._start={id:t.pointerId,x:t.clientX,y:t.clientY},this._held=!1,clearTimeout(this._holdTimer),this._options.hold()&&(this._holdTimer=setTimeout(()=>{this._held=!0},500))):this.cancel())},this.move=t=>{const e=this._start;e&&t.pointerId===e.id&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this.cancel()},this.up=t=>{const e=this._start;if(!e||t.pointerId!==e.id)return;const i=this._held;this.cancel(),i?this._options.fire("hold"):this._tap()},this.cancel=()=>{clearTimeout(this._holdTimer),this._holdTimer=void 0,this._start=void 0,this._held=!1},this.contextMenu=t=>{this._start&&this._options.hold()&&t.preventDefault()},this.key=t=>{this._options.enabled()&&t.composedPath()[0]===t.currentTarget&&("Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._options.fire("tap")))}}reset(){this.cancel(),clearTimeout(this._tapTimer),this._tapTimer=void 0}_tap(){if(this._options.doubleTap())return void 0!==this._tapTimer?(clearTimeout(this._tapTimer),this._tapTimer=void 0,void this._options.fire("double_tap")):void(this._tapTimer=setTimeout(()=>{this._tapTimer=void 0,this._options.fire("tap")},250));this._options.fire("tap")}}let Re=class extends wt{constructor(){super(...arguments),this.showRecord=!0,this.showRecordDate=!0,this._draft=null,this._dayDraft=null,this._error=null,this._busy=!1,this._onInput=t=>{this._draft=t.target.value,this._error=null},this._onDayInput=t=>{this._dayDraft=t.target.value,this._error=null},this._onKeydown=t=>{"Enter"===t.key&&this.model&&(t.preventDefault(),this._save(this.model))}}render(){const t=this.model;if(!t||!this.hass)return rt;const e=c(this.hass),i=t.context.entities,s=this.showRecord&&t.manualAvailable&&!!i.manual_weight;if(!s)return rt;const n=this._draft??(null===t.manualWeight?"":Vt(this.hass,t.manualWeight)),a=ye(this.hass.config?.time_zone),r=this._day(t,a);return st`
      ${this._error?st`<div class="error" role="alert">
            <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
            <span>${this._error}</span>
          </div>`:rt}

      <div class="actions">
        ${s?st`
              ${this.showRecordDate?st`<input
                    class="day ${this.hass.themes?.darkMode?"dark":""}"
                    type="date"
                    max=${a}
                    .value=${r}
                    aria-label=${e("actions.date_input")}
                    ?disabled=${this._busy}
                    @input=${this._onDayInput}
                    @keydown=${this._onKeydown}
                  />`:rt}
              <input
                class="weight"
                type="text"
                inputmode="decimal"
                autocomplete="off"
                .value=${n}
                aria-label=${e("actions.weight_input",{unit:t.unit})}
                placeholder=${t.unit}
                ?disabled=${this._busy}
                @input=${this._onInput}
                @keydown=${this._onKeydown}
              />
              <button
                class="control primary"
                ?disabled=${this._busy||!this._hasDraft(t)}
                @click=${()=>this._save(t)}
              >
                <ha-icon icon="mdi:check"></ha-icon>
                <span>${e("actions.save")}</span>
              </button>
            `:rt}
      </div>
    `}_day(t,e){return this.showRecordDate?this._dayDraft??t.manualDate??e:e}_hasDraft(t){return null!==this._draft?null!==qt(this._draft):t.manualPending}async _save(t){const e=t.context.target;if(!this.hass||!e)return;const i=qt(this._draft??String(t.manualWeight??""));if(null===i)return void(this._error=l(this.hass,"actions.enter_number"));const s=ye(this.hass.config?.time_zone),n=this._day(t,s)||s;if(n>s)this._error=l(this.hass,"actions.future_date");else{this._busy=!0,this._error=null;try{await this.hass.callService("weight_goal","record_weight",n===s?{weight:i}:{weight:i,timestamp:`${n}T12:00:00`},{entity_id:e}),this._draft=null,this._dayDraft=s}catch(t){this._error=await We(this.hass,t)}finally{this._busy=!1}}}};async function We(t,e){const i=e&&"object"==typeof e?e:null,s=i?.translation_domain,n=i?.translation_key;if(s&&n&&t?.loadBackendTranslation)try{const e=(await t.loadBackendTranslation("exceptions",s))(`component.${s}.exceptions.${n}.message`,i?.translation_placeholders??void 0);if(e)return e}catch{}return(i?.message?String(i.message):"")||l(t,"actions.failed")}Re.styles=[Dt,b`
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      input.weight {
        flex: 1 1 90px;
        min-width: 80px;
      }
      input.day {
        flex: 1 1 130px;
        min-width: 120px;
        /* The calendar glyph is drawn by the browser and ignores the CSS
           color; color-scheme is what flips it, and it has to come from the
           Home Assistant theme rather than from the system: a dark theme on a
           light machine would otherwise put a black icon on a dark field. */
        color-scheme: light;
      }
      input.day.dark {
        color-scheme: dark;
      }
      button.control {
        flex: 1 1 auto;
      }
      button.control ha-icon {
        --mdc-icon-size: 18px;
      }
      .error {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--error-color, #db4437);
        color: var(--text-primary-color, #fff);
        font-size: 13px;
      }
      @container (max-width: 320px) {
        button.control span {
          display: none;
        }
        button.control {
          flex: 0 0 44px;
        }
      }
    `],p([Mt({attribute:!1})],Re.prototype,"hass",void 0),p([Mt({attribute:!1})],Re.prototype,"model",void 0),p([Mt({type:Boolean})],Re.prototype,"showRecord",void 0),p([Mt({type:Boolean})],Re.prototype,"showRecordDate",void 0),p([Et()],Re.prototype,"_draft",void 0),p([Et()],Re.prototype,"_dayDraft",void 0),p([Et()],Re.prototype,"_error",void 0),p([Et()],Re.prototype,"_busy",void 0),Re=p([kt("wg-actions")],Re);const Oe={last_measurement:{key:"last_measurement",icon:"mdi:clock-outline",relative:!0},projected_date:{key:"projected_date",icon:"mdi:calendar-clock",relative:!0},trend:{key:"trend",icon:"mdi:chart-line-variant",signed:!0},trend_percent:{key:"trend_percent",icon:"mdi:percent-outline",signed:!0},deviation:{key:"deviation",icon:"mdi:plus-minus-variant",signed:!0},remaining:{key:"remaining",icon:"mdi:flag-checkered"},target_weight_today:{key:"target_weight_today",icon:"mdi:target"},weight_progress:{key:"weight_progress",icon:"mdi:scale-balance"},time_progress:{key:"time_progress",icon:"mdi:calendar-range"},start_weight:{key:"start_weight",icon:"mdi:ray-start"},target_weight:{key:"target_weight",icon:"mdi:ray-end"},rate_per_week:{key:"rate_per_week",icon:"mdi:speedometer",rate:!0},start_date:{key:"start_date",icon:"mdi:calendar-start"},end_date:{key:"end_date",icon:"mdi:calendar-end"}},je=[...Object.keys(Oe),"source"],Fe=["last_measurement","trend","remaining","projected_date"],Ue={manual:"mdi:pencil-outline",sensor:"mdi:scale-bathroom",service:"mdi:cog-outline",import:"mdi:database-import-outline",statistics:"mdi:chart-bell-curve-cumulative"};function He(t,e){const i=e.measurementSource;if(!i)return null;const s=Ue[i]?l(t,`badge.source.${i}`):i;return{key:"source",icon:Ue[i]??"mdi:help-circle-outline",text:s,label:s,entityId:e.context.entities.weight}}function Ie(t,e,i){const s=Oe[i],n=e.context.entities,a=s.rate&&"percent"===e.rateUnit,r=a?n.rate_percent_per_week:n[s.key],o=jt(t,r);if(!r||!Ft(o))return null;let l;if(s.rate&&e.hasRange){const e=jt(t,a?n.rate_percent_per_week_fast:n.rate_per_week_fast),i=o.attributes.unit_of_measurement??"",s=Number(o.state),r=Number(e?.state);l=Ft(e)&&Number.isFinite(s)&&Number.isFinite(r)?`${Jt(t,s,2)} … ${Jt(t,r,2)}${i?` ${i}`:""}`:u(t,o)}else if(s.relative){const e=Date.parse(o.state);if(!Number.isFinite(e))return null;l=function(t,e){if(null===e)return"–";const i=new Intl.RelativeTimeFormat(Kt(t),{numeric:"auto"});let s=(e-Date.now())/1e3;for(const[t,e]of Qt){if(Math.abs(s)<e||e===1/0)return i.format(Math.round(s),t);s/=e}return i.format(Math.round(s),"year")}(t,e)}else if(s.signed){const e=Number(o.state);if(!Number.isFinite(e))return null;const i=o.attributes.unit_of_measurement??"";l=`${Jt(t,e,1)}${i?` ${i}`:""}`}else l=void 0!==(d=o.attributes.unit_of_measurement)&&"kg"!==d&&d in Ht?`${Yt(t,Lt(t,r),1)} kg`:u(t,o);var d;return{key:i,icon:s.icon,text:l,label:h(t,r,e.context.name),entityId:r}}function Le(t,e,i){const s=jt(t,i.entity);return Ft(s)?{key:i.entity,icon:i.icon??s.attributes.icon??"mdi:information-outline",text:u(t,s),label:i.name??h(t,i.entity,e.context.name),entityId:i.entity}:null}let Ge=class extends wt{constructor(){super(...arguments),this.passive=!1}render(){const t=this.model;if(!t||!this.hass)return rt;const e=c(this.hass),i=function(t,e,i){const s=i??Fe,n=[];for(const i of s){if("object"==typeof i&&i?.entity){const s=Le(t,e,i);s&&n.push(s);continue}if("source"===i){const i=He(t,e);i&&n.push(i);continue}if("string"==typeof i&&i in Oe){const s=Ie(t,e,i);s&&n.push(s)}}return n}(this.hass,t,this.badges);return 0===i.length?null===t.currentWeight?st`<div class="chips">
            <span class="chip">
              <ha-icon icon="mdi:scale-bathroom"></ha-icon>
              ${e("badges.no_reading")}
            </span>
          </div>`:rt:st`<div class="chips">
      ${i.map(t=>this._renderBadge(t))}
    </div>`}_renderBadge(t){const e=t.label?`${t.label}: ${t.text}`:t.text;return this.passive?st`<span class="chip" title=${t.label} aria-label=${e}>
        <ha-icon icon=${t.icon}></ha-icon>
        <span>${t.text}</span>
      </span>`:st`<button
      class="chip"
      title=${t.label}
      aria-label=${e}
      ?disabled=${!t.entityId}
      @click=${()=>this._more(t.entityId)}
    >
      <ha-icon icon=${t.icon}></ha-icon>
      <span>${t.text}</span>
    </button>`}_more(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};Ge.styles=[Dt,b`
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      button.chip {
        border: none;
        font: inherit;
        font-size: 12px;
        color: inherit;
        cursor: pointer;
      }
      button.chip:disabled {
        cursor: default;
      }
    `],p([Mt({attribute:!1})],Ge.prototype,"hass",void 0),p([Mt({attribute:!1})],Ge.prototype,"model",void 0),p([Mt({attribute:!1})],Ge.prototype,"badges",void 0),p([Mt({type:Boolean})],Ge.prototype,"passive",void 0),Ge=p([kt("wg-badges")],Ge);const Be=1;class Ze{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}const Ke=(t=>(...e)=>({_$litDirective$:t,values:e}))(class extends Ze{constructor(t){if(super(t),t.type!==Be||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const s=!!e[t];s===this.st.has(t)||this.nt?.has(t)||(s?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return at}});function qe(t){return Math.round(100*t)/100}function Ve(t){return t.map((t,e)=>`${0===e?"M":"L"}${qe(t.x)},${qe(t.y)}`).join(" ")}function Ye(t,e){return 0===t.length?"":1===t.length?`M${qe(t[0].x)},${qe(t[0].y)}`:"step"===e?function(t){const e=[`M${qe(t[0].x)},${qe(t[0].y)}`];for(let i=1;i<t.length;i++)e.push(`H${qe(t[i].x)}`,`V${qe(t[i].y)}`);return e.join(" ")}(t):"smooth"===e?function(t){if(t.length<3)return Ve(t);const e=[`M${qe(t[0].x)},${qe(t[0].y)}`];for(let i=0;i<t.length-1;i++){const s=t[0===i?0:i-1],n=t[i],a=t[i+1],r=t[i+2>=t.length?t.length-1:i+2],o=Math.min(n.y,a.y),l=Math.max(n.y,a.y),d=t=>Math.min(l,Math.max(o,t)),c=n.x+(a.x-s.x)/6,h=d(n.y+(a.y-s.y)/6),u=a.x-(r.x-n.x)/6,p=d(a.y-(r.y-n.y)/6);e.push(`C${qe(c)},${qe(h)} ${qe(u)},${qe(p)} ${qe(a.x)},${qe(a.y)}`)}return e.join(" ")}(t):Ve(t)}function Je(t){if(!Number.isFinite(t)||t<=0)return 1;const e=10**Math.floor(Math.log10(t)),i=t/e;return(i>5?10:i>2?5:i>1?2:1)*e}function Xe(t){return Number(t.toFixed(6))}function Qe(t,e={}){const i=t.filter(t=>Number.isFinite(t));let s=i.length?Math.min(...i):0,n=i.length?Math.max(...i):1;if(n-s<1e-9){const t=Math.max(.02*Math.abs(n),.5);s-=t,n+=t}const a=Math.max(1,e.ticks??4);if("tight"!==e.mode){const t=Je((n-s)/a);s=Math.floor(s/t)*t,n=Math.ceil(n/t)*t}"number"==typeof e.min&&Number.isFinite(e.min)&&(s=e.min),"number"==typeof e.max&&Number.isFinite(e.max)&&(n=e.max),n<=s&&(n=s+Math.max(Je(.02*Math.abs(s)),1)),s=Xe(s),n=Xe(n);const r=Je((n-s)/a),o=r>=1?0:r>=.1?1:2,l=[s],d=.4*r;for(let t=Math.ceil((s+d)/r)*r;t<n-d;t+=r){const e=Xe(t);e>s&&e<n&&l.push(e)}n>s&&l.push(n);const c=l.map(t=>function(t,e){for(let i=e;i<2;i++)if(Math.abs(Number(t.toFixed(i))-t)<1e-6)return i;return 2}(t,o));return{min:s,max:n,step:r,ticks:l,decimals:c}}const ti={weight:{color:"auto",width:2,dash:"",opacity:1,point_size:3},average:{color:"var(--primary-color, #03a9f4)",width:2.5,dash:"",opacity:1,point_size:0},plan:{color:"var(--secondary-text-color, #727272)",width:2,dash:"6 4",opacity:1,point_size:0},band:{color:"var(--primary-color, #03a9f4)",width:0,dash:"",opacity:.1,point_size:0},projection:{color:"var(--disabled-text-color, #9e9e9e)",width:2,dash:"2 6",opacity:1,point_size:0},goals:{color:"var(--secondary-text-color, #727272)",width:1.5,dash:"",opacity:.45,point_size:0}};function ei(t,e){return null!==t&&e>=t.begin&&e<=t.finish}let ii=class extends wt{constructor(){super(...arguments),this.measurements=[],this.options={},this.loading=!1,this._width=0,this._hover=null,this._id=Math.random().toString(36).slice(2,9),this._clearHover=()=>{this._hover=null}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{const e=Math.round(t[0]?.contentRect.width??0);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){this._observer?.disconnect(),this._observer=void 0,super.disconnectedCallback()}get _height(){return this.options.height??190}_style(t){const e=(this.options.styles??{})[t];return{...ti[t],...e??{}}}_colour(t){const e=this._style(t).color;return"auto"!==e?e:this.model?s(this.model,"on_track"):i.no_goal}_shown(t,e){const i=this.options.show?.[t];return void 0===i?e:i}_window(t){return pe(this.options.range,this.model?.goal,t,Date.now())}_renderEmpty(t){return st`<div class="empty" style=${`height:${this._height}px`}>
      <ha-icon icon="mdi:chart-line"></ha-icon>
      <span>${t}</span>
    </div>`}render(){const t=this.model;if(!t||!this.hass)return rt;const e=this._width;if(!e)return st`<div class="empty" style=${`height:${this._height}px`}></div>`;const i=this.measurements.filter(t=>Number.isFinite(t.t)&&Number.isFinite(t.v)).slice().sort((t,e)=>t.t-e.t);if(!i.length&&!t.goal)return this._renderEmpty(l(this.hass,this.loading?"chart.loading":"chart.empty"));const{from:s,to:n,issue:a}=this._window(i),r=i.filter(t=>t.t>=s&&t.t<=n),o=this.options.average??0,d=o>0?function(t,e){if(e<=0||0===t.length)return[];const i=864e5*e,s=[];let n=0,a=0;for(let e=0;e<t.length;e++){for(a+=t[e].v;t[e].t-t[n].t>i;)a-=t[n].v,n+=1;s.push({t:t[e].t,v:a/(e-n+1)})}return s}(i,o).filter(t=>t.t>=s&&t.t<=n):[],c=this._height,h=this._shown("axis",!0),u=h?22:8,p=this._verticalScale(t,r,d,s,n),g=h?this._axisWidth(p):6,m=Math.max(10,e-g-8),_=Math.max(10,c-10-u),f=t=>g+(t-s)/Math.max(1,n-s)*m,y=t=>10+_-(t-p.min)/Math.max(1e-9,p.max-p.min)*_,b=this.options.line??"smooth",v=t=>t.map(t=>({x:f(t.t),y:y(t.v)})),$=`wg-plot-${this._id}`;return st`
      <div class="wrap" @pointerleave=${this._clearHover}>
        <svg
          viewBox="0 0 ${e} ${c}"
          width=${e}
          height=${c}
          role="img"
          aria-label=${this._summary(t,r)}
          @pointermove=${t=>this._onPointer(t,r,s,n,g,m)}
          @pointerdown=${t=>this._onPointer(t,r,s,n,g,m)}
        >
          <defs>
            <clipPath id=${$}>
              <rect
                x=${g}
                y=${8}
                width=${m}
                height=${_+4}
              ></rect>
            </clipPath>
          </defs>
          ${this._renderGrid(p,g,8,e,y,h)}
          <g clip-path=${`url(#${$})`}>
            ${this._renderOtherGoals(t,s,n,f,y)}
            ${this._renderBand(t,s,n,f,y)}
            ${this._renderPlan(t,s,n,f,y)}
            ${this._renderProjection(t,r,f,y)}
            ${this._renderSeries(v(r),v(d),b)}
            ${this._renderPoints(r,f,y,t)}
            ${this._renderGoalLabels(t,s,n,f,y)}
          </g>
          ${this._renderToday(s,n,f,10,_)}
          ${h?this._renderTimeAxis(s,n,f,c):rt}
          ${this._renderCursor(r,f,y,10,_)}
        </svg>
        ${this._renderTooltip(r,t)}
        <table class="sr-only">
          <caption>${l(this.hass,"chart.readings")}</caption>
          <tbody>
            ${r.slice(-12).map(e=>st`<tr>
                <td>${Xt(this.hass,e.t,!0)}</td>
                <td>${Yt(this.hass,e.v,1)} ${t.unit}</td>
              </tr>`)}
          </tbody>
        </table>
      </div>
      ${a?st`<div class="note">${l(this.hass,`chart.range_${a}`)}</div>`:rt}
    `}_axisWidth(t){const e=Math.max(...t.ticks.map((e,i)=>Yt(this.hass,e,t.decimals[i]).length),2);return 14+7*e}_verticalScale(t,e,i,s,n){const a=this.options.y_axis??{},r=[];for(const t of e)r.push(t.v);for(const t of i)r.push(t.v);if(t.goal&&!1!==a.include_goal){const e=this._shown("band",!0)?t.tolerance:0;for(const i of this._planPoints(t.goal,s,n))r.push(Math.max(i.slow,i.fast)+e),r.push(Math.min(i.slow,i.fast)-e)}return r.length||r.push(t.currentWeight??75),Qe(r,{min:a.min,max:a.max,mode:"tight"===a.mode?"tight":"nice",ticks:a.ticks??4})}_renderGrid(t,e,i,s,n,a){if(!this._shown("grid",!0))return rt;const r=t.ticks.map((r,o)=>{const l=n(r);return nt`
        <line class="grid" x1=${e} x2=${s-i}
              y1=${l} y2=${l}></line>
        ${a?nt`<text class="axis" x=${e-6} y=${l+3}
                        text-anchor="end">${Yt(this.hass,r,t.decimals[o])}</text>`:rt}
      `});return nt`<g>${r}</g>`}_renderBand(t,e,i,s,n){if(!t.goal||!this._shown("band",!0)||t.tolerance<=0&&!t.goal.hasRange)return rt;const a=this._style("band"),r=Math.max(0,t.tolerance),o=this._planPoints(t.goal,e,i),l=o.map(t=>({x:s(t.t),y:n(Math.max(t.slow,t.fast)+r)})),d=o.map(t=>({x:s(t.t),y:n(Math.min(t.slow,t.fast)-r)})),c=function(t,e){if(t.length<2||e.length<2)return"";const i=Ve(t),s=e.slice().reverse().map(t=>`L${qe(t.x)},${qe(t.y)}`).join(" ");return`${i} ${s} Z`}(l,d);return c?nt`<path d=${c} fill=${this._colour("band")}
                     fill-opacity=${a.opacity} stroke="none"></path>`:rt}_planPoints(t,e,i){return function(t,e,i,s=48){const n=Math.max(e,t.begin),a=Math.min(i,t.finish);if(a<=n)return[];const r=new Set([n,a]);if(t.slow.percent||t.fast.percent)for(let t=1;t<s;t++)r.add(n+(a-n)*t/s);const o=t.finish-t.begin;for(const e of[t.slow,t.fast])if(e.weeks<t.weeks&&o>0){const i=t.begin+e.weeks/t.weeks*o;i>n&&i<a&&r.add(i)}return[...r].sort((t,e)=>t-e)}(t,e,i).map(e=>{const[i,s]=xe(t,e);return{t:e,slow:i,fast:s}})}_renderOtherGoals(t,e,i,s,n){if(!this._shown("goals",!0)||!t.otherGoals.length)return rt;const a=this._style("goals"),r=this._colour("goals"),o=t.otherGoals.map(({summary:t,goal:o})=>{const l=this._planPoints(o,e,i);if(l.length<2)return rt;const d=l[l.length-1],c=d.t===o.finish,h=l.map(t=>({x:s(t.t),y:n(t.slow)}));return nt`
        <path d=${Ye(h,"linear")} fill="none" stroke=${r}
              stroke-width=${a.width} stroke-dasharray=${a.dash||rt}
              stroke-opacity=${a.opacity} stroke-linecap="round"
              data-goal=${t.name}></path>
        ${c?nt`<circle cx=${s(d.t)} cy=${n(d.slow)} r="2.5" fill=${r}
                          fill-opacity=${a.opacity}></circle>`:rt}
      `});return nt`<g>${o}</g>`}_renderGoalLabels(t,e,i,s,n){if(!this._shown("goals",!0)||!t.otherGoals.length)return rt;const a=t.otherGoals.map(({summary:t,goal:a})=>{const r=this._planPoints(a,e,i);if(r.length<2)return rt;const o=r[r.length-1];return nt`<text class="goal-label" x=${s(o.t)-4} y=${n(o.slow)-6}
                       text-anchor="end">${t.name}</text>`});return nt`<g>${a}</g>`}_renderPlan(t,e,i,s,n){if(!t.goal||!this._shown("plan",!0))return rt;const a=t.goal,r=this._style("plan"),o=this._colour("plan"),l=this._planPoints(a,e,i);if(l.length<2)return rt;const d=a.hasRange?[{line:a.slow,key:"slow"},{line:a.fast,key:"fast"}]:[{line:a.slow,key:"slow"}],c=a.finish-a.begin;return nt`${d.map(({line:t,key:e})=>{const i=l.map(t=>({x:s(t.t),y:n(t[e])})),d=a.begin+Math.min(t.weeks,a.weeks)/a.weeks*c,h=ve(t,a.startWeight,t.weeks);return nt`
        <path d=${Ye(i,"linear")} fill="none"
              stroke=${o} stroke-width=${r.width}
              stroke-dasharray=${r.dash||rt}
              stroke-opacity=${r.opacity}
              stroke-linecap="round" data-line=${e}></path>
        <circle cx=${s(d)} cy=${n(h)}
                r=${"slow"===e?3.5:2.5} fill=${o}></circle>
      `})}`}_renderProjection(t,e,i,s){if(!this._shown("projection",!0)||!t.goal||null===t.projectedDate||!e.length)return rt;const n=this._style("projection"),a=e[e.length-1],r=Ye([{x:i(a.t),y:s(a.v)},{x:i(t.projectedDate),y:s(t.goal.targetWeight)}],"linear");return nt`<path d=${r} fill="none" stroke=${this._colour("projection")}
                     stroke-width=${n.width}
                     stroke-dasharray=${n.dash||rt}
                     stroke-linecap="round"></path>`}_renderSeries(t,e,i){const s=this._style("weight"),n=this._style("average"),a=this._shown("average",!0)&&e.length>1;return nt`
      <path d=${Ye(t,i)} fill="none"
            stroke=${this._colour("weight")}
            stroke-width=${s.width}
            stroke-dasharray=${s.dash||rt}
            stroke-opacity=${a?.45*s.opacity:s.opacity}
            stroke-linecap="round" stroke-linejoin="round"></path>
      ${a?nt`<path d=${Ye(e,i)} fill="none"
                      stroke=${this._colour("average")}
                      stroke-width=${n.width}
                      stroke-dasharray=${n.dash||rt}
                      stroke-opacity=${n.opacity}
                      stroke-linecap="round" stroke-linejoin="round"></path>`:rt}
    `}_renderPoints(t,e,i,s){const n=this._style("weight");if(!this._shown("points",!0)||n.point_size<=0)return rt;const a=Math.ceil(t.length/120),r=this._colour("weight"),o=t.filter((e,i)=>i%a===0||i===t.length-1).map(t=>{const a=ei(s.goal,t.t)&&Math.abs(ke(s.goal,t.t,t.v))>s.tolerance;return nt`<circle cx=${e(t.t)} cy=${i(t.v)} r=${n.point_size}
                           fill=${a?"var(--card-background-color, #fff)":r}
                           stroke=${r} stroke-width="1.5"></circle>`});return nt`<g>${o}</g>`}_renderToday(t,e,i,s,n){const a=Date.now();return!this._shown("today",!0)||a<t||a>e?rt:nt`<line class="today" x1=${i(a)} x2=${i(a)}
                     y1=${s} y2=${s+n}></line>`}_renderTimeAxis(t,e,i,s){const n=this._width<260?2:this._width<420?3:5,a=[];for(let r=0;r<=n;r++){const o=t+(e-t)*r/n,l=0===r?"start":r===n?"end":"middle";a.push(nt`<text class="axis" x=${i(o)} y=${s-6}
                  text-anchor=${l}>${Xt(this.hass,o)}</text>`)}return nt`<g>${a}</g>`}_renderCursor(t,e,i,s,n){if(null===this._hover||!t[this._hover])return rt;const a=t[this._hover];return nt`
      <line class="cursor" x1=${e(a.t)} x2=${e(a.t)}
            y1=${s} y2=${s+n}></line>
      <circle cx=${e(a.t)} cy=${i(a.v)} r="5" fill="none"
              stroke=${this._colour("weight")} stroke-width="2"></circle>
    `}_renderTooltip(t,e){if(null===this._hover||!t[this._hover])return rt;const i=t[this._hover],s=ei(e.goal,i.t)?ke(e.goal,i.t,i.v):null;return st`<div
      class=${Ke({tooltip:!0,right:this._hover>t.length/2})}
      role="status"
    >
      <strong>${Yt(this.hass,i.v,1)} ${e.unit}</strong>
      <span>${Xt(this.hass,i.t,!0)}</span>
      ${null===s?rt:st`<span
            >${l(this.hass,"chart.vs_plan",{value:`${s>0?"+":""}${Yt(this.hass,s,1)}`,unit:e.unit})}</span
          >`}
    </div>`}_onPointer(t,e,i,s,n,a){if(!e.length)return;const r=t.currentTarget.getBoundingClientRect(),o=(t.clientX-r.left-n)/Math.max(1,a),l=function(t,e){if(0===t.length)return-1;let i=0,s=1/0;for(let n=0;n<t.length;n++){const a=Math.abs(t[n].t-e);a<s&&(s=a,i=n)}return i}(e,i+Math.min(1,Math.max(0,o))*(s-i));l!==this._hover&&(this._hover=l)}_summary(t,e){const i=c(this.hass),s=t.unit,n=[i("chart.summary_readings",{count:e.length}),null===t.currentWeight?i("chart.summary_no_weight"):i("chart.summary_current",{value:Yt(this.hass,t.currentWeight,1),unit:s})];return null!==t.deviation&&n.push(i(t.deviation>=0?"chart.summary_above":"chart.summary_below",{value:Yt(this.hass,Math.abs(t.deviation),1),unit:s})),t.goal&&n.push(i("chart.summary_plan",{start:Yt(this.hass,t.goal.startWeight,1),target:Yt(this.hass,t.goal.targetWeight,1),unit:s})),n.join(", ")}};ii.styles=b`
    :host {
      display: block;
      position: relative;
    }
    .wrap {
      position: relative;
      width: 100%;
    }
    svg {
      display: block;
      width: 100%;
      touch-action: pan-y;
      overflow: visible;
    }
    .grid {
      stroke: var(--divider-color, #e0e0e0);
      stroke-width: 1;
      opacity: 0.6;
    }
    .axis {
      fill: var(--secondary-text-color, #727272);
      font-size: 11px;
      font-family: inherit;
    }
    .goal-label {
      fill: var(--secondary-text-color, #727272);
      font-size: 10px;
      font-family: inherit;
      paint-order: stroke;
      stroke: var(--card-background-color, #fff);
      stroke-width: 3px;
      stroke-linejoin: round;
    }
    .today {
      stroke: var(--secondary-text-color, #727272);
      stroke-width: 1;
      stroke-dasharray: 3 3;
      opacity: 0.7;
    }
    .cursor {
      stroke: var(--secondary-text-color, #727272);
      stroke-width: 1;
      opacity: 0.5;
    }
    .empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      color: var(--secondary-text-color, #727272);
      font-size: 13px;
    }
    .tooltip {
      position: absolute;
      top: 4px;
      left: 4px;
      display: flex;
      flex-direction: column;
      padding: 6px 8px;
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      box-shadow: var(--ha-card-box-shadow, 0 2px 6px rgba(0, 0, 0, 0.2));
      border: 1px solid var(--divider-color, #e0e0e0);
      font-size: 12px;
      line-height: 1.35;
      pointer-events: none;
      white-space: nowrap;
      z-index: 1;
    }
    .tooltip.right {
      left: auto;
      right: 4px;
    }
    .tooltip span {
      color: var(--secondary-text-color, #727272);
    }
    .note {
      margin-top: 4px;
      color: var(--secondary-text-color, #727272);
      font-size: 12px;
      line-height: 1.35;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
  `,p([Mt({attribute:!1})],ii.prototype,"hass",void 0),p([Mt({attribute:!1})],ii.prototype,"model",void 0),p([Mt({attribute:!1})],ii.prototype,"measurements",void 0),p([Mt({attribute:!1})],ii.prototype,"options",void 0),p([Mt({type:Boolean})],ii.prototype,"loading",void 0),p([Et()],ii.prototype,"_width",void 0),p([Et()],ii.prototype,"_hover",void 0),ii=p([kt("wg-chart")],ii);const si="custom";async function ni(t,e){return function(t,e){const i=new Map,s=[...t].sort((t,e)=>t.t-e.t);for(const t of s){const s=be(t.t,e);i.has(s)||i.set(s,{day:s,weight:t.v})}return[...i.values()].sort((t,e)=>e.day.localeCompare(t.day))}(await ee(t,{source:"measurements",target:e.context.target,stamp:e.stamp}),t.config?.time_zone??"UTC")}function ai(t,e,i){const s=t?.config?.time_zone??"UTC";return`${Kt(t).toLowerCase().startsWith("de")?e.day.split("-").reverse().join("."):Xt(t,fe(e.day,s),!0)} · ${Yt(t,e.weight,1)} ${i}`}let ri=class extends wt{constructor(){super(...arguments),this.open=!1,this._error=null,this._readings=[],this._customStart=!1,this._readingsStamp=null}updated(t){super.updated(t);const e=this.model;this.hass&&e?.context.target&&null!==e.goalMode&&e.stamp!==this._readingsStamp&&(this._readingsStamp=e.stamp,this._loadReadings(this.hass,e))}async _loadReadings(t,e){try{const i=await ni(t,e);this._readingsStamp===e.stamp&&(this._readings=i)}catch{}}render(){const t=this.model;if(!t||!this.hass)return rt;const e=t.context.entities,i=t.goalMode,s="percent"===t.rateUnit,n=s?"%/w":`${t.unit}/w`,a=s?e.rate_percent_per_week:e.rate_per_week,r=s?e.rate_percent_per_week_fast:e.rate_per_week_fast,o=t.goals.find(t=>t.active);return e.active_goal&&!o?st`
        <details ?open=${this.open}>
          <summary>
            <ha-icon icon="mdi:target"></ha-icon>
            <span>${l(this.hass,"goal.title")}</span>
          </summary>
          <p class="hint muted">${l(this.hass,"goal.none")}</p>
        </details>
      `:st`
      <details ?open=${this.open}>
        <summary>
          <ha-icon icon="mdi:target"></ha-icon>
          <span>${l(this.hass,"goal.title")}</span>
          ${o?st`<span class="muted">${o.name}</span>`:rt}
        </summary>
        <div class="grid">
          ${this._startRows()}
          ${this._numberRow(e.target_weight,t.unit,"rate"===i)}
          ${"target"===i?rt:this._unitRow(e.rate_unit)}
          ${this._numberRow(a,n,"target"===i)}
          ${"target"===i?rt:this._numberRow(r,n,!1)}
          ${this._dateRow(e.end_date,"open_end"===i)}
          ${this._numberRow(e.tolerance,t.unit,!1)}
          ${this._numberRow(e.overdue_days,Zt(this.hass,e.overdue_days,"unit_of_measurement")??"d",!1)}
        </div>
        ${null===i?rt:st`<p id="derived" class="hint muted">
              ${l(this.hass,"goal.derived_hint")}
            </p>`}
        ${this._error?st`<div class="error" role="alert">${this._error}</div>`:rt}
      </details>
    `}_numberRow(t,e,i){if(!t||!this.hass)return rt;const s=this.hass.states[t];if(!s)return rt;const n=(Zt(this.hass,t,"min")??0)<0,a=Number(s.state),r=""!==s.state.trim()&&Number.isFinite(a)?Vt(this.hass,a):"";return st`<label class="field">
      <span class="muted">
        ${h(this.hass,t,this.model?.context.name)}
        ${i?st`<span class="tag">${l(this.hass,"goal.derived")}</span>`:rt}
      </span>
      <span class="input">
        <input
          class="number"
          type="text"
          inputmode=${n?"text":"decimal"}
          autocomplete="off"
          .value=${r}
          ?disabled=${i||"unavailable"===s.state}
          aria-describedby=${i?"derived":rt}
          @change=${e=>this._setNumber(t,e.target.value)}
        />
        <span class="unit muted">${e}</span>
      </span>
    </label>`}_dateRow(t,e){if(!t||!this.hass?.states[t])return rt;const i=this.hass.states[t];return st`<label class="field">
      <span class="muted"
        >${h(this.hass,t,this.model?.context.name)}
        ${e?st`<span class="tag">${l(this.hass,"goal.derived")}</span>`:rt}</span
      >
      <span class="input">
        <input
          type="date"
          .value=${"unknown"===i.state||"unavailable"===i.state?"":i.state}
          ?disabled=${e||"unavailable"===i.state}
          aria-describedby=${e?"derived":rt}
          @change=${e=>this._setDate(t,e.target.value)}
        />
      </span>
    </label>`}_startRows(){const t=this.hass,e=this.model;if(!t||!e)return rt;const i=e.context.entities,s=st`${this._numberRow(i.start_weight,e.unit,!1)}
    ${this._dateRow(i.start_date,!1)}`;if(0===this._readings.length||!e.context.target)return s;const n=(a=this._readings,r=e.startDate,o=e.startWeight,r&&null!==o?a.find(t=>t.day===r&&Math.abs(t.weight-o)<1e-6)??null:null);var a,r,o;const d=n&&!this._customStart?n.day:si,c=!i.start_weight||"unavailable"===t.states[i.start_weight]?.state;return st`<label class="field">
        <span class="muted">${l(t,"goals.form.start")}</span>
        <span class="input">
          <select
            name="start"
            .value=${d}
            ?disabled=${c}
            @change=${t=>this._pickStart(t.target.value)}
          >
            ${this._readings.map(i=>st`<option value=${i.day} ?selected=${d===i.day}>
                  ${ai(t,i,e.unit)}
                </option>`)}
            <option value=${si} ?selected=${d===si}>
              ${l(t,"goals.form.start_custom")}
            </option>
          </select>
        </span>
      </label>
      ${d===si?s:rt}`}async _pickStart(e){const i=this.hass,s=this.model?.context.target;if(e===si)return void(this._customStart=!0);const n=this._readings.find(t=>t.day===e);if(i&&s&&n){this._customStart=!1;try{await i.callService(t,"set_goal",{start_date:n.day,start_weight:n.weight},{entity_id:s}),this._error=null}catch(t){this._error=await We(i,t)}}}_unitRow(t){if(!t||!this.hass?.states[t])return rt;const e=this.hass,i=e.states[t],s="percent"===i.state?"percent":"kg";return st`<label class="field">
      <span class="muted">${h(e,t,this.model?.context.name)}</span>
      <span class="input">
        <select
          .value=${s}
          ?disabled=${"unavailable"===i.state}
          @change=${e=>this._setOption(t,e.target.value)}
        >
          <option value="kg" ?selected=${"kg"===s}>
            ${l(e,"goal.unit_kg",{unit:this.model?.unit??"kg"})}
          </option>
          <option value="percent" ?selected=${"percent"===s}>
            ${l(e,"goal.unit_percent")}
          </option>
        </select>
      </span>
    </label>`}async _setOption(t,e){if(this.hass)try{await this.hass.callService("select","select_option",{option:e},{entity_id:t}),this._error=null}catch(t){this._error=await We(this.hass,t)}}async _setNumber(t,e){const i=qt(e);if(this.hass&&null!==i)try{await this.hass.callService("number","set_value",{value:i},{entity_id:t}),this._error=null}catch(t){this._error=await We(this.hass,t)}}async _setDate(t,e){if(this.hass&&e)try{await this.hass.callService("date","set_value",{date:e},{entity_id:t}),this._error=null}catch(t){this._error=await We(this.hass,t)}}};ri.styles=[Dt,b`
      details {
        border-top: 1px solid var(--divider-color, #e0e0e0);
        padding-top: 6px;
      }
      summary {
        display: flex;
        align-items: center;
        gap: 6px;
        min-height: 40px;
        font-size: 14px;
        cursor: pointer;
        list-style: none;
      }
      summary::-webkit-details-marker {
        display: none;
      }
      summary ha-icon {
        --mdc-icon-size: 18px;
        color: var(--secondary-text-color, #727272);
      }
      summary::after {
        content: "";
        margin-left: auto;
        width: 8px;
        height: 8px;
        border-right: 2px solid var(--secondary-text-color, #727272);
        border-bottom: 2px solid var(--secondary-text-color, #727272);
        transform: rotate(45deg) translateY(-2px);
      }
      details[open] summary::after {
        transform: rotate(-135deg) translateY(-2px);
      }
      .grid {
        display: grid;
        gap: 8px;
        padding: 4px 0 8px;
      }
      .field {
        display: grid;
        grid-template-columns: 1fr minmax(120px, 46%);
        align-items: center;
        gap: 10px;
        font-size: 13px;
      }
      .input {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .input input,
      .input select {
        width: 100%;
        min-width: 0;
      }
      select {
        min-height: 44px;
        box-sizing: border-box;
        padding: 0 10px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 10px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #212121);
        font: inherit;
        font-size: 14px;
      }
      .unit {
        font-size: 12px;
        flex: 0 0 auto;
      }
      .tag {
        margin-left: 6px;
        padding: 1px 6px;
        border-radius: 8px;
        background: var(--secondary-background-color, #f2f2f2);
        font-size: 11px;
        white-space: nowrap;
      }
      .hint {
        margin: 0 0 8px;
        font-size: 12px;
        line-height: 1.4;
      }
      .error {
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--error-color, #db4437);
        color: var(--text-primary-color, #fff);
        font-size: 13px;
      }
    `],p([Mt({attribute:!1})],ri.prototype,"hass",void 0),p([Mt({attribute:!1})],ri.prototype,"model",void 0),p([Mt({type:Boolean})],ri.prototype,"open",void 0),p([Et()],ri.prototype,"_error",void 0),p([Et()],ri.prototype,"_readings",void 0),p([Et()],ri.prototype,"_customStart",void 0),ri=p([kt("wg-goal-editor")],ri);let oi=class extends wt{constructor(){super(...arguments),this._draft=null,this._error=null,this._busy=!1,this._readings=null,this._open=()=>{const t=this.hass,e=this.model?.currentWeight??null;this._readings=null,this._loadReadings(),this._draft={name:"",mode:"target",unit:"kg",start:"",startDate:ye(t?.config?.time_zone),startWeight:null===e?"":Vt(t,e),endDate:"",target:"",rate:"",rateFast:"",activate:!0},this._error=null},this._close=()=>{this._draft=null,this._error=null},this._submit=async e=>{e.preventDefault();const i=this.hass,s=this._draft,n=this.model?.context.target;if(!i||!s||!n)return;const a=c(i),r="rate"!==s.mode,o="target"!==s.mode,l="open_end"!==s.mode,d=qt(s.target),h=qt(s.rate),u=s.rateFast.trim()?qt(s.rateFast):null,p=s.startWeight.trim()?qt(s.startWeight):null;if(l&&!s.endDate||r&&null===d||o&&null===h||s.rateFast.trim()&&null===u||s.start===si&&s.startWeight.trim()&&null===p)return void(this._error=a("goals.form.incomplete"));const g={name:s.name,goal_mode:s.mode,activate:s.activate};if(l&&(g.end_date=s.endDate),r&&(g.target_weight=d),o){const t="percent"===s.unit?"rate_percent_per_week":"rate_per_week";g[t]=h,null!==u&&(g[`${t}_fast`]=u)}const m=this._readings?.find(t=>t.day===s.start);m?(g.start_date=m.day,g.start_weight=m.weight):(s.startDate&&(g.start_date=s.startDate),null!==p&&(g.start_weight=p)),this._busy=!0;try{await i.callService(t,"create_goal",g,{entity_id:n}),this._close()}catch(t){this._error=await We(i,t)}finally{this._busy=!1}}}render(){const t=this.hass,e=this.model;if(!t||!e?.context.target)return rt;const i=c(t),s=this._draft;if(!s)return st`<button class="control open" @click=${this._open}>
        <ha-icon icon="mdi:plus"></ha-icon>
        <span>${i("goals.new")}</span>
      </button>`;const n=e.unit,a="rate"!==s.mode,r="target"!==s.mode,o="open_end"!==s.mode,l="percent"===s.unit?"%":n,d=(t,e,i=!1)=>st`<label class="field">
      <span class="muted">${e}</span>
      <input
        type="text"
        name=${t}
        inputmode=${i?"text":"decimal"}
        autocomplete="off"
        .value=${s[t]}
        @input=${e=>this._set(t,e.target.value)}
      />
    </label>`,h=(e,i)=>st`<label class="field">
      <span class="muted">${i}</span>
      <input
        type="date"
        name=${e}
        class=${t.themes?.darkMode?"dark":""}
        .value=${s[e]}
        @input=${t=>this._set(e,t.target.value)}
      />
    </label>`;return st`
      <form class="form" @submit=${this._submit} novalidate>
        <label class="field wide">
          <span class="muted">${i("goals.form.name")}</span>
          <input
            type="text"
            name="name"
            autocomplete="off"
            .value=${s.name}
            @input=${t=>this._set("name",t.target.value)}
          />
        </label>
        <label class="field wide">
          <span class="muted">${i("goals.form.mode")}</span>
          <select
            name="mode"
            .value=${s.mode}
            @change=${t=>this._set("mode",t.target.value)}
          >
            <option value="target" ?selected=${"target"===s.mode}>
              ${i("goals.form.mode_target")}
            </option>
            <option value="rate" ?selected=${"rate"===s.mode}>
              ${i("goals.form.mode_rate")}
            </option>
            <option value="open_end" ?selected=${"open_end"===s.mode}>
              ${i("goals.form.mode_open_end")}
            </option>
          </select>
        </label>
        ${this._startField(s)}
        ${s.start===si?st`${h("startDate",i("goals.form.start_date"))}
            ${d("startWeight",i("goals.form.start_weight",{unit:n}))}`:rt}
        ${o?h("endDate",i("goals.form.end_date")):rt}
        ${a?d("target",i("goals.form.target_weight",{unit:n})):rt}
        ${r?st`<label class="field wide">
                <span class="muted">${i("goals.form.unit")}</span>
                <select
                  name="unit"
                  .value=${s.unit}
                  @change=${t=>this._set("unit",t.target.value)}
                >
                  <option value="kg" ?selected=${"kg"===s.unit}>
                    ${i("goal.unit_kg",{unit:n})}
                  </option>
                  <option value="percent" ?selected=${"percent"===s.unit}>
                    ${i("goal.unit_percent")}
                  </option>
                </select>
              </label>
              ${d("rate",i("goals.form.rate",{unit:l}),!0)}
              ${d("rateFast",i("goals.form.rate_fast",{unit:l}),!0)}`:rt}
        <label class="check wide">
          <input
            type="checkbox"
            name="activate"
            .checked=${s.activate}
            @change=${t=>this._set("activate",t.target.checked)}
          />
          <span>${i("goals.form.activate")}</span>
        </label>
        ${this._error?st`<div class="error wide" role="alert">${this._error}</div>`:rt}
        <div class="buttons wide">
          <button type="button" class="control" ?disabled=${this._busy} @click=${this._close}>
            ${i("goals.form.cancel")}
          </button>
          <button type="submit" class="control primary" ?disabled=${this._busy}>
            <ha-icon icon="mdi:check"></ha-icon>
            <span>${i("goals.form.save")}</span>
          </button>
        </div>
      </form>
    `}_startField(t){const e=this.hass,i=this._readings;if(null!==i&&0===i.length)return rt;const s=c(e),n=this.model?.unit??"kg";return st`<label class="field wide">
      <span class="muted">${s("goals.form.start")}</span>
      <select
        name="start"
        .value=${t.start}
        ?disabled=${null===i}
        @change=${t=>this._set("start",t.target.value)}
      >
        ${(i??[]).map(i=>st`<option value=${i.day} ?selected=${t.start===i.day}>
              ${ai(e,i,n)}
            </option>`)}
        <option value=${si} ?selected=${t.start===si}>
          ${s("goals.form.start_custom")}
        </option>
      </select>
    </label>`}async _loadReadings(){const t=this.hass,e=this.model;if(!t||!e)return;let i=[];try{i=await ni(t,e)}catch{}this._readings=i;const s=this._draft;s&&""===s.start&&(this._draft={...s,start:i[0]?.day??si})}_set(t,e){this._draft&&(this._draft={...this._draft,[t]:e})}};oi.styles=[Dt,b`
      button.control.open {
        width: 100%;
        margin-bottom: 8px;
      }
      button.control ha-icon {
        --mdc-icon-size: 18px;
      }
      .form {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px 10px;
        margin-bottom: 10px;
        padding: 10px;
        border-radius: 10px;
        background: var(--secondary-background-color, #f2f2f2);
      }
      .wide {
        grid-column: 1 / -1;
      }
      .field {
        display: grid;
        gap: 4px;
        min-width: 0;
        font-size: 12px;
      }
      .field input,
      .field select {
        width: 100%;
        min-width: 0;
      }
      select {
        min-height: 44px;
        box-sizing: border-box;
        padding: 0 10px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 10px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #212121);
        font: inherit;
        font-size: 14px;
      }
      input[type="date"] {
        color-scheme: light;
      }
      input[type="date"].dark {
        color-scheme: dark;
      }
      .check {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 36px;
        font-size: 13px;
      }
      .check input {
        min-height: 0;
        width: 18px;
        height: 18px;
        margin: 0;
      }
      .buttons {
        display: flex;
        gap: 8px;
      }
      .buttons button {
        flex: 1 1 0;
      }
      /* The form sits on the colour of a plain button already. */
      .buttons button:not(.primary) {
        background: var(--card-background-color, #fff);
      }
      .error {
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--error-color, #db4437);
        color: var(--text-primary-color, #fff);
        font-size: 13px;
      }
      /* Two columns of date fields do not fit a narrow card. */
      @container (max-width: 300px) {
        .form {
          grid-template-columns: 1fr;
        }
      }
    `],p([Mt({attribute:!1})],oi.prototype,"hass",void 0),p([Mt({attribute:!1})],oi.prototype,"model",void 0),p([Et()],oi.prototype,"_draft",void 0),p([Et()],oi.prototype,"_error",void 0),p([Et()],oi.prototype,"_busy",void 0),p([Et()],oi.prototype,"_readings",void 0),oi=p([kt("wg-new-goal")],oi);const li=`/config/integrations/integration/${t}`;let di=class extends wt{constructor(){super(...arguments),this._error=null,this._navigate=t=>{t.ctrlKey||t.metaKey||t.shiftKey||0!==t.button||(t.preventDefault(),history.pushState(null,"",li),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}}render(){const t=this.model,e=this.hass;if(!t||!e||!t.context.entities.active_goal)return rt;const i=[...t.goals].reverse();return st`
      <details>
        <summary>
          <ha-icon icon="mdi:flag-checkered"></ha-icon>
          <span>${l(e,"goals.title")}</span>
          <span class="count muted">${i.length}</span>
        </summary>
        <wg-new-goal .hass=${e} .model=${t}></wg-new-goal>
        ${i.length?st`<ul>
              ${i.map(t=>this._renderGoal(t))}
            </ul>`:st`<p class="hint muted">${l(e,"goals.empty")}</p>`}
        ${this._error?st`<div class="error" role="alert">${this._error}</div>`:rt}
        <p class="hint muted">
          <a href=${li} @click=${this._navigate}
            >${l(e,"goals.manage")}</a
          >
        </p>
      </details>
    `}_renderGoal(t){const e=this.hass,i=this.model?.unit??"kg";return st`<li class=${t.active?"active":""}>
      <div class="line">
        <span class="name">
          ${t.name}
          ${t.active?st`<span class="tag">${l(e,"goals.active")}</span>`:rt}
        </span>
        ${this._renderOutcome(t)}
      </div>
      <div class="line">
        <span class="muted details">
          <span class="nowrap">${this._period(t)}</span>
          <span class="nowrap"
            >${Yt(e,t.startWeight,1)} →
            ${this._targets(t)} ${i}</span
          >
        </span>
        ${t.active?rt:st`<button class="control small" @click=${()=>this._activate(t)}>
              ${l(e,"goals.activate")}
            </button>`}
      </div>
    </li>`}_targets(t){const e=this.hass,i=Yt(e,t.targetWeight,1);return null===t.targetWeightFast?i:`${i} … ${Yt(e,t.targetWeightFast,1)}`}_period(t){const e=this.hass,i=e?.config?.time_zone??"UTC",s=t=>Xt(e,t?fe(t,i):null,!0),n=null===t.endDateFast?s(t.endDate):`${s(t.endDateFast)} … ${s(t.endDate)}`;return`${s(t.startDate)} – ${n}`}_renderOutcome(t){const e=this.hass,i=t.result;if(i){const t=i.reached?"goals.reached":"goals.missed";return st`<span class="outcome ${i.reached?"reached":""}">
        <ha-icon
          icon=${i.reached?"mdi:check-circle-outline":"mdi:close-circle-outline"}
        ></ha-icon>
        ${l(e,t,{value:Yt(e,i.weight,1),unit:this.model?.unit??"kg"})}
      </span>`}const s=ye(e.config?.time_zone);let n="goals.running";return t.startDate&&s<t.startDate?n="goals.planned":t.endDate&&s>t.endDate&&(n="goals.no_reading"),st`<span class="outcome muted">${l(e,n)}</span>`}async _activate(t){const e=this.model?.context.entities.active_goal;if(this.hass&&e)try{await this.hass.callService("select","select_option",{option:t.name},{entity_id:e}),this._error=null}catch(t){this._error=await We(this.hass,t)}}};di.styles=[Dt,b`
      details {
        border-top: 1px solid var(--divider-color, #e0e0e0);
        padding-top: 6px;
      }
      summary {
        display: flex;
        align-items: center;
        gap: 6px;
        min-height: 40px;
        font-size: 14px;
        cursor: pointer;
        list-style: none;
      }
      summary::-webkit-details-marker {
        display: none;
      }
      summary ha-icon {
        --mdc-icon-size: 18px;
        color: var(--secondary-text-color, #727272);
      }
      summary::after {
        content: "";
        margin-left: auto;
        width: 8px;
        height: 8px;
        border-right: 2px solid var(--secondary-text-color, #727272);
        border-bottom: 2px solid var(--secondary-text-color, #727272);
        transform: rotate(45deg) translateY(-2px);
      }
      details[open] summary::after {
        transform: rotate(-135deg) translateY(-2px);
      }
      .count {
        font-size: 12px;
      }
      ul {
        display: grid;
        gap: 8px;
        margin: 0;
        padding: 4px 0 8px;
        list-style: none;
      }
      li {
        display: grid;
        gap: 2px;
        padding: 8px 10px;
        border-radius: 10px;
        background: var(--secondary-background-color, #f2f2f2);
      }
      li.active {
        box-shadow: inset 3px 0 0 var(--primary-color, #03a9f4);
      }
      .line {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        min-width: 0;
      }
      .name {
        font-size: 14px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .details {
        display: flex;
        flex-wrap: wrap;
        column-gap: 10px;
        font-size: 12px;
        min-width: 0;
      }
      /* Wraps between the period and the weights, never inside either. */
      .nowrap {
        white-space: nowrap;
      }
      .outcome {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex: 0 0 auto;
        font-size: 12px;
        white-space: nowrap;
      }
      .outcome ha-icon {
        --mdc-icon-size: 16px;
        color: var(--secondary-text-color, #727272);
      }
      .outcome.reached ha-icon {
        color: var(--success-color, #43a047);
      }
      .tag {
        margin-left: 6px;
        padding: 1px 6px;
        border-radius: 8px;
        background: var(--card-background-color, #fff);
        font-size: 11px;
        white-space: nowrap;
      }
      button.control.small {
        flex: 0 0 auto;
        min-height: 36px;
        padding: 0 12px;
        background: var(--card-background-color, #fff);
        font-size: 13px;
      }
      .hint {
        margin: 0 0 8px;
        font-size: 12px;
        line-height: 1.4;
      }
      .hint a {
        color: var(--primary-color, #03a9f4);
      }
      .error {
        margin-bottom: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--error-color, #db4437);
        color: var(--text-primary-color, #fff);
        font-size: 13px;
      }
    `],p([Mt({attribute:!1})],di.prototype,"hass",void 0),p([Mt({attribute:!1})],di.prototype,"model",void 0),p([Et()],di.prototype,"_error",void 0),di=p([kt("wg-goals")],di);let ci=class extends wt{constructor(){super(...arguments),this.name="",this.compact=!1,this.passive=!1,this._openStatus=()=>{const t=this.model?.context.entities.status;t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}}render(){const t=this.model;if(!t)return rt;const e=t.status,i=s(t);if(this.compact)return st`
        <div class="compact">
          <span class="name" title=${this.name}>${this.name}</span>
          ${null===t.currentWeight?rt:st`<span class="now" style=${`color:${i}`}
                >${Yt(this.hass,t.currentWeight,1)}
                ${t.unit}</span
              >`}
        </div>
      `;const a=u(this.hass,jt(this.hass,t.context.entities.status))||e,r=st`
      <ha-icon icon=${n[e]??"mdi:information-outline"}></ha-icon>
      <span>${a}</span>
    `;return st`
      <div class="header">
        <div class="badge" style=${`background:${i}`}>
          <ha-icon icon=${this.icon??"mdi:scale-bathroom"}></ha-icon>
        </div>
        <div class="titles">
          <span class="name" title=${this.name}>${this.name}</span>
          ${t.endDate?st`<span class="muted sub"
                >${l(this.hass,"header.until",{date:u(this.hass,jt(this.hass,t.context.entities.end_date))||t.endDate})}</span
              >`:rt}
        </div>
        ${this.passive?st`<span class="status" style=${`color:${i}`}>${r}</span>`:st`<button
              class="status"
              style=${`color:${i}`}
              @click=${this._openStatus}
              aria-label=${l(this.hass,"header.status",{status:a})}
            >
              ${r}
            </button>`}
      </div>
    `}};ci.styles=[Dt,b`
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .compact {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }
      .compact .name {
        font-size: 15px;
      }
      .now {
        font-size: 15px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .badge {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        flex: 0 0 auto;
        border-radius: 12px;
        color: var(--text-primary-color, #fff);
      }
      .badge ha-icon {
        --mdc-icon-size: 22px;
      }
      .titles {
        display: flex;
        flex-direction: column;
        min-width: 0;
        flex: 1 1 auto;
      }
      .name {
        font-size: 16px;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .sub {
        font-size: 12px;
      }
      .status {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        flex: 0 0 auto;
        min-height: 36px;
        padding: 0 4px;
        border: none;
        background: none;
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .status ha-icon {
        --mdc-icon-size: 18px;
      }
      @container (max-width: 300px) {
        .status span {
          display: none;
        }
      }
    `],p([Mt({attribute:!1})],ci.prototype,"hass",void 0),p([Mt({attribute:!1})],ci.prototype,"model",void 0),p([Mt()],ci.prototype,"name",void 0),p([Mt()],ci.prototype,"icon",void 0),p([Mt({type:Boolean})],ci.prototype,"compact",void 0),p([Mt({type:Boolean})],ci.prototype,"passive",void 0),ci=p([kt("wg-header")],ci);let hi=class extends wt{constructor(){super(...arguments),this.passive=!1}render(){const t=this.model;if(!t||!this.hass)return rt;const e=c(this.hass),i=s(t),n=st`
      <span class="number"
        >${Yt(this.hass,t.currentWeight,1)}</span
      >
      <span class="unit muted">${t.unit}</span>
    `;return st`
      <div class="hero">
        ${this.passive?st`<span class="value">${n}</span>`:st`<button
              class="value"
              @click=${()=>this._more(t.context.entities.weight)}
            >
              ${n}
            </button>`}
        ${null===t.deviation?rt:st`<div class="deviation" style=${`color:${i}`}>
              <ha-icon
                icon=${t.deviation>0?"mdi:arrow-up":t.deviation<0?"mdi:arrow-down":"mdi:equal"}
              ></ha-icon>
              <span>
                ${0===t.deviation?e("hero.on_plan"):`${Yt(this.hass,Math.abs(t.deviation),1)} ${t.unit} ${t.deviation>0?e("hero.above_plan"):e("hero.below_plan")}`}
              </span>
            </div>`}
      </div>
    `}_more(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};hi.styles=[Dt,b`
      .hero {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 4px 14px;
      }
      .value {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
        padding: 0;
        border: none;
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .number {
        font-size: 34px;
        font-weight: 400;
        line-height: 1.1;
        letter-spacing: -0.5px;
      }
      .unit {
        font-size: 16px;
      }
      .deviation {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        font-size: 14px;
      }
      .deviation ha-icon {
        --mdc-icon-size: 17px;
      }
    `],p([Mt({attribute:!1})],hi.prototype,"hass",void 0),p([Mt({attribute:!1})],hi.prototype,"model",void 0),p([Mt({type:Boolean})],hi.prototype,"passive",void 0),hi=p([kt("wg-hero")],hi);let ui=class extends wt{render(){const t=this.model;if(!t||null===t.weightProgress&&null===t.timeProgress)return rt;const e=s(t,"on_track");return st`
      ${this._bar(l(this.hass,"progress.weight"),t.weightProgress,e)}
      ${this._bar(l(this.hass,"progress.time"),t.timeProgress,"var(--secondary-text-color, #727272)")}
    `}_bar(t,e,i){if(null===e)return st`<div class="line">
        <span class="label muted">${t}</span>
        <span class="track"></span>
        <span class="value muted">–</span>
      </div>`;const s=Math.min(100,Math.max(0,e));return st`<div class="line">
      <span class="label muted">${t}</span>
      <span
        class="track"
        role="progressbar"
        aria-label=${l(this.hass,"progress.aria",{label:t})}
        aria-valuenow=${Math.round(s)}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <span class="fill" style=${`width:${s}%;background:${i}`}></span>
      </span>
      <span class="value">${Yt(this.hass,s,0)}%</span>
    </div>`}};ui.styles=[Dt,b`
      .line {
        display: grid;
        grid-template-columns: 52px 1fr 42px;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        padding: 3px 0;
      }
      .track {
        height: 8px;
        border-radius: 4px;
        background: var(--divider-color, #e0e0e0);
        overflow: hidden;
      }
      .fill {
        display: block;
        height: 100%;
        border-radius: 4px;
      }
      .value {
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
    `],p([Mt({attribute:!1})],ui.prototype,"hass",void 0),p([Mt({attribute:!1})],ui.prototype,"model",void 0),ui=p([kt("wg-progress")],ui);let pi=class extends Te{constructor(){super(...arguments),this._gestures=new Pe({enabled:()=>Ce(this._config),hold:()=>ze(this._config?.hold_action),doubleTap:()=>ze(this._config?.double_tap_action),fire:t=>this._fireAction(t)})}static getStubConfig(t,i){const s=i.find(t=>t.endsWith("_status"));return{type:`custom:${e}`,entity:s??i[0]}}static async getConfigElement(){return await Promise.resolve().then(function(){return Si}),document.createElement(`${e}-editor`)}chartOptions(){const t=this._config??{},e={source:t.source,range:t.range,average:t.average,line:t.line,height:t.height,y_axis:t.y_axis,show:t.show,styles:t.styles},i=t.chart??{};return{...e,...i,y_axis:{...e.y_axis??{},...i.y_axis??{}},show:{...e.show??{},...i.show??{}},styles:{...e.styles??{},...i.styles??{}}}}needsMeasurements(){return!1!==this._config?.show_chart}disconnectedCallback(){super.disconnectedCallback(),this._gestures.reset()}_fireAction(t){if(!this._config)return;const e=this._config.entity??this._model?.context.target;this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{...this._config,entity:e},action:t},bubbles:!0,composed:!0}))}getCardSize(){let t=2;return!1!==this._config?.show_chart&&(t+=3),!1!==this._config?.show_progress&&(t+=1),!1!==this._config?.show_record&&(t+=1),!1!==this._config?.show_goals&&(t+=1),t}render(){const t=this.missingGoalMessage();if(t)return this.renderProblem(t);const e=this._model,i=this._config;if(!e||!i||!this.hass)return st`<ha-card></ha-card>`;const s=!1!==i.show_chart,n=!1!==i.show_record,a=Ce(i),r=function(t){return!!Ce(t)&&(void 0===t.tap_action||ze(t.tap_action)||ze(t.hold_action)||ze(t.double_tap_action))}(i),o=this._gestures;return st`
      <ha-card
        class=${r?"actionable":""}
        role=${r?"button":rt}
        tabindex=${r?"0":rt}
        aria-label=${r?i.name??e.context.name:rt}
        @pointerdown=${o.down}
        @pointermove=${o.move}
        @pointerup=${o.up}
        @pointercancel=${o.cancel}
        @contextmenu=${o.contextMenu}
        @keydown=${o.key}
      >
        <div class="content">
          ${!1===i.show_header?rt:st`<wg-header
                .hass=${this.hass}
                .model=${e}
                .name=${i.name??e.context.name}
                .icon=${i.icon}
                ?compact=${"compact"===i.header}
                ?passive=${a}
              ></wg-header>`}

          ${!1===i.show_hero?rt:st`<wg-hero
                .hass=${this.hass}
                .model=${e}
                ?passive=${a}
              ></wg-hero>`}

          ${!1===i.show_badges?rt:st`<wg-badges
                .hass=${this.hass}
                .model=${e}
                .badges=${i.badges}
                ?passive=${a}
              ></wg-badges>`}

          ${s?st`
                ${this._fetchError?st`<div class="notice" role="alert">${this._fetchError}</div>`:rt}
                <wg-chart
                  .hass=${this.hass}
                  .model=${e}
                  .measurements=${this._measurements}
                  .options=${this.chartOptions()}
                  .loading=${this._loading}
                ></wg-chart>
              `:rt}

          ${!1===i.show_progress?rt:st`<wg-progress .hass=${this.hass} .model=${e}></wg-progress>`}

          ${n?st`<wg-actions
                .hass=${this.hass}
                .model=${e}
                .showRecord=${!1!==i.show_record}
                .showRecordDate=${!1!==i.show_record_date}
              ></wg-actions>`:rt}

          ${!1===i.show_goal_editor?rt:st`<wg-goal-editor
                .hass=${this.hass}
                .model=${e}
                .open=${"no_goal"===e.status}
              ></wg-goal-editor>`}

          ${!1===i.show_goals?rt:st`<wg-goals .hass=${this.hass} .model=${e}></wg-goals>`}
        </div>
      </ha-card>
    `}};pi.styles=[Dt,b`
      ha-card {
        container-type: inline-size;
        overflow: hidden;
      }
      ha-card.actionable {
        cursor: pointer;
      }
      ha-card.actionable:focus-visible {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: 2px;
      }
      .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 16px;
      }
      .notice {
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--secondary-background-color, #f2f2f2);
        color: var(--secondary-text-color, #727272);
        font-size: 12px;
      }
      .problem {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 16px;
        color: var(--secondary-text-color, #727272);
        font-size: 14px;
        line-height: 1.45;
      }
      .problem ha-icon {
        flex: 0 0 auto;
        color: var(--warning-color, #ffa726);
      }
    `],pi=p([kt(e)],pi),window.customCards=window.customCards??[];const gi=navigator.language||"en",mi=[{type:e,name:d(gi,"picker.card_name"),description:d(gi,"picker.card_description"),preview:!0,documentationURL:"https://github.com/julezdean/ha-weight-goal"}];for(const t of mi)window.customCards.some(e=>e.type===t.type)||window.customCards.push(t);console.info("%c WEIGHT-GOAL-CARD %c 0.12.0-beta.4 ","color:#fff;background:#03a9f4;font-weight:700","color:#03a9f4;background:#fff;font-weight:700");const _i=[30,90,365];function fi(t){return t instanceof Date?Number.isNaN(t.getTime())?"":t.toISOString().slice(0,10):"string"!=typeof t?"":t.replace(/^(\d{4}-\d{2}-\d{2})T00:00:00(?:\.000)?Z/i,"$1")}function yi(t){if(ne(t)){const e=void 0===t.to||null===t.to?"now":fi(t.to);return{range:"custom",range_from:fi(t.from),range_to:e}}const e="string"==typeof t&&/^\d+$/.test(t)?Number(t):t;if("number"==typeof e&&e>0){return{range:_i.includes(e)?String(e):"custom",range_from:`-${e}d`,range_to:"now"}}return"all"===e?{range:"all",range_from:"-1y",range_to:"now"}:{range:"goal",range_from:"start",range_to:"end"}}let bi;function vi(e,i){if("source"===i)return l(e,"badge.source.sensor");const s=`component.${t}.entity.sensor.${i}.name`,n=e?.localize?.(s);if("string"==typeof n&&n)return n;for(const s of["number","date"]){const n=e?.localize?.(`component.${t}.entity.${s}.${i}.name`);if("string"==typeof n&&n)return n}return i}function $i(t,e){return[{name:"",type:"grid",schema:["show_header","show_hero","show_badges","show_chart","show_progress",...e.manual?["show_record"]:[],...e.manual&&e.record?["show_record_date"]:[],"show_goal_editor","show_goals"].map(t=>({name:t,selector:{boolean:{}}}))},{name:"header",selector:{select:{mode:"dropdown",options:[{value:"full",label:t("editor.header_full")},{value:"compact",label:t("editor.header_compact")}]}}}]}function wi(t,e){return[{name:"",type:"grid",schema:[{name:"source",selector:{select:{mode:"dropdown",options:[{value:"measurements",label:t("editor.source_measurements")},{value:"history",label:t("editor.source_history")}]}}},{name:"range",selector:{select:{mode:"dropdown",options:[{value:"goal",label:t("editor.range_goal")},{value:"30",label:t("editor.range_30")},{value:"90",label:t("editor.range_90")},{value:"365",label:t("editor.range_365")},{value:"all",label:t("editor.range_all")},{value:"custom",label:t("editor.range_custom")}]}}},{name:"line",selector:{select:{mode:"dropdown",options:[{value:"smooth",label:t("editor.line_smooth")},{value:"linear",label:t("editor.line_linear")},{value:"step",label:t("editor.line_step")}]}}},{name:"average",selector:{number:{min:0,max:60,step:1,mode:"box",unit_of_measurement:"d"}}},{name:"height",selector:{number:{min:100,max:500,step:10,mode:"box",unit_of_measurement:"px"}}}]},...e.customRange?[{name:"",type:"grid",schema:[{name:"range_from",selector:{text:{}}},{name:"range_to",selector:{text:{}}}]}]:[],{name:"y_axis",type:"expandable",title:t("editor.y_axis"),schema:[{name:"",type:"grid",schema:[{name:"mode",selector:{select:{mode:"dropdown",options:[{value:"nice",label:t("editor.mode_nice")},{value:"tight",label:t("editor.mode_tight")}]}}},{name:"include_goal",selector:{boolean:{}}},{name:"min",selector:{number:{min:0,max:500,step:.5,mode:"box"}}},{name:"max",selector:{number:{min:0,max:500,step:.5,mode:"box"}}},{name:"ticks",selector:{number:{min:2,max:10,step:1,mode:"box"}}}]}]},{name:"show",type:"expandable",title:t("editor.layers"),schema:[{name:"",type:"grid",schema:[{name:"band",selector:{boolean:{}}},{name:"plan",selector:{boolean:{}}},{name:"goals",selector:{boolean:{}}},{name:"average",selector:{boolean:{}}},{name:"projection",selector:{boolean:{}}},{name:"points",selector:{boolean:{}}},{name:"today",selector:{boolean:{}}},{name:"grid",selector:{boolean:{}}},{name:"axis",selector:{boolean:{}}}]}]}]}const xi={device_id:"editor.device",name:"editor.name",icon:"editor.icon",badges:"editor.badges",source:"editor.source",range:"editor.range",range_from:"editor.range_from",range_to:"editor.range_to",line:"editor.line",average:"editor.average",height:"editor.height",mode:"editor.mode",include_goal:"editor.include_goal",min:"editor.min",max:"editor.max",ticks:"editor.ticks",band:"editor.band",plan:"editor.plan",projection:"editor.projection",goals:"editor.goals",points:"editor.points",today:"editor.today",grid:"editor.grid",axis:"editor.axis",show_header:"editor.show_header",header:"editor.header",show_hero:"editor.show_hero",show_badges:"editor.show_badges",show_chart:"editor.show_chart",show_progress:"editor.show_progress",show_record:"editor.show_record",show_record_date:"editor.show_record_date",show_goal_editor:"editor.show_goal_editor",show_goals:"editor.show_goals",tap_action:"editor.tap_action",hold_action:"editor.hold_action",double_tap_action:"editor.double_tap_action"},ki={device_id:"editor.device_help",badges:"editor.badges_help",source:"editor.source_help",average:"editor.average_help",range:"editor.range_help",range_from:"editor.range_bound_help",range_to:"editor.range_bound_help",mode:"editor.mode_help",include_goal:"editor.include_goal_help",min:"editor.axis_bound_help",max:"editor.axis_bound_help",tap_action:"editor.tap_action_help"};let Ai=class extends wt{constructor(){super(...arguments),this._ready=!1,this._changed=t=>{t.stopPropagation();const e={...t.detail.value},i=e.device_id;if(delete e.device_id,i&&i!==this._entityDevice()){const t=this.hass?Ot(this.hass,{device_id:i}).target:void 0;t?e.entity=t:e.device_id=i}const s=e,n=function(t,e){const i=t.range;if("custom"!==i)return"string"==typeof i&&/^\d+$/.test(i)?Number(i):i;const s=yi(e),n="string"==typeof t.range_from?t.range_from.trim():s.range_from,a="string"==typeof t.range_to?t.range_to.trim():s.range_to;return"custom"===s.range&&n===s.range_from&&a===s.range_to?e:{from:n,to:a||"now"}}(e,this._config?.range);delete s.range_from,delete s.range_to,void 0===n?delete e.range:e.range=n;const a=(this._config?.badges??[]).filter(t=>"object"==typeof t);a.length&&(e.badges=[...e.badges??[],...a]),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}}setConfig(t){this._config=t}connectedCallback(){super.connectedCallback(),(bi||(bi=(async()=>{if(customElements.get("ha-form"))return;const t=await(window.loadCardHelpers?.());if(!t)return;const e=t.createCardElement({type:"entities",entities:[]}).constructor.getConfigElement;e&&await e()})().catch(()=>{})),bi).then(()=>{this._ready=!0})}_schema(){const e=c(this.hass);return[{name:"device_id",required:!0,selector:{device:{integration:t}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},(i=this.hass,{name:"badges",selector:{select:{multiple:!0,mode:"list",options:je.map(t=>({value:t,label:vi(i,t)}))}}}),{name:"",type:"expandable",title:e("editor.sections"),schema:$i(e,{manual:this._manualOffered(),record:!1!==this._config?.show_record})},{name:"",type:"expandable",title:e("editor.chart"),schema:wi(e,{customRange:"custom"===this._form().range})},{name:"",type:"expandable",title:e("editor.interactions"),schema:[{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}]}];var i}_manualOffered(){if(!this.hass||!this._config)return!1;const t=Ot(this.hass,this._config).entities.manual_weight,e=t?this.hass.states[t]:void 0;return!!e&&"unavailable"!==e.state}render(){return this.hass&&this._config?this._ready||customElements.get("ha-form")?st`
      <ha-form
        .hass=${this.hass}
        .data=${this._defaults()}
        .schema=${this._schema()}
        .computeLabel=${t=>function(t,e){const i=xi[e.name];return i?l(t,i):e.title??e.name}(this.hass,t)}
        .computeHelper=${t=>this._rangeError(t.name)??function(t,e){const i=ki[e.name];return i?l(t,i):void 0}(this.hass,t)}
        @value-changed=${this._changed}
      ></ha-form>
    `:st`<p class="fallback">
        ${l(this.hass,"editor.loading")}
      </p>`:rt}_form(){return yi(this._config?.range)}_rangeError(t){const e=this._config?.range;if("range_from"!==t&&"range_to"!==t||!ne(e))return;const i=function(t){const e=re(t.from),i=void 0===t.to||null===t.to||""===t.to?re("now"):re(t.to),s={};if(e||(s.from="invalid"),i||(s.to="invalid"),e&&i&&!oe(e)&&!oe(i)){const t=Date.now();de(e,null,t)>=de(i,null,t)&&(s.to="order")}return s}(e)["range_from"===t?"from":"to"];return i?l(this.hass,"editor.range_error_"+("order"===i?"order":"invalid")):void 0}_defaults(){const t=this._config;return{show_header:!0,header:"full",show_hero:!0,show_badges:!0,show_chart:!0,show_progress:!0,show_record:!0,show_record_date:!0,show_goal_editor:!0,show_goals:!0,source:"measurements",line:"smooth",average:7,...t,...this._form(),device_id:t.device_id??this._entityDevice(),badges:(t.badges??Fe).filter(t=>"string"==typeof t),y_axis:{mode:"nice",include_goal:!0,...t.y_axis??{}},show:{band:!0,plan:!0,goals:!0,average:!0,projection:!0,points:!0,today:!0,grid:!0,axis:!0,...t.show??{}}}}_entityDevice(){const t=this._config?.entity;return t&&this.hass?.entities?.[t]?.device_id||void 0}};Ai.styles=b`
    .fallback {
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }
  `,p([Mt({attribute:!1})],Ai.prototype,"hass",void 0),p([Et()],Ai.prototype,"_config",void 0),p([Et()],Ai.prototype,"_ready",void 0),Ai=p([kt(`${e}-editor`)],Ai);var Si=Object.freeze({__proto__:null,get WeightGoalCardEditor(){return Ai}});
