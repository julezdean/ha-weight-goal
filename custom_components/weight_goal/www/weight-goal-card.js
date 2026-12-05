/*! weight-goal-card 0.12.0-beta.2 | MIT | https://github.com/julezdean/ha-weight-goal */
const e="weight_goal",t="weight-goal-card",i={no_goal:"var(--disabled-text-color, #9e9e9e)",upcoming:"var(--secondary-text-color, #727272)",on_track:"var(--primary-color, #03a9f4)",ahead:"var(--success-color, #43a047)",behind:"var(--warning-color, #ffa726)",reached:"var(--success-color, #43a047)",ended:"var(--secondary-text-color, #727272)"};function s(e,t="no_goal"){return"ahead"===e.status&&e.hasRange?"var(--purple-color, #926bc7)":i[e.status]??i[t]}const o={no_goal:"mdi:target-variant",upcoming:"mdi:calendar-clock",on_track:"mdi:check-circle-outline",ahead:"mdi:rocket-launch-outline",behind:"mdi:alert-circle-outline",reached:"mdi:flag-checkered",ended:"mdi:calendar-check-outline"},a=new Set(["unavailable","unknown"]),n={"picker.card_name":"Weight goal","picker.card_description":"Weight against the planned trajectory, with the chart, the progress bars and the actions of one Road to Weight Goal entry.","card.fallback_name":"Weight goal","card.no_entities":"No Road to Weight Goal entities found for {anchor}. Point `entity` at one entity of the goal, for example sensor.<name>_status.","card.no_target":"This goal has no sensor entity, so actions and readings cannot be loaded.","card.load_failed":"Could not load the readings.","chart.loading":"Loading…","chart.empty":"No readings and no goal yet","chart.readings":"Readings","chart.vs_plan":"{value} {unit} vs plan","chart.summary_readings":"{count} readings","chart.summary_no_weight":"no current weight","chart.summary_current":"currently {value} {unit}","chart.summary_above":"{value} {unit} above plan","chart.summary_below":"{value} {unit} below plan","chart.summary_plan":"plan from {start} to {target} {unit}","header.until":"Until {date}","header.status":"Status: {status}","hero.above_plan":"above plan","hero.below_plan":"below plan","hero.on_plan":"on plan","badges.no_reading":"No reading yet","badge.source.manual":"Entered by hand","badge.source.sensor":"From the scale","badge.source.service":"From an automation","badge.source.import":"Imported","badge.source.statistics":"Daily average","actions.save":"Save reading","actions.enter_number":"Enter a number first.","actions.failed":"That did not work. Check the Home Assistant log for details.","actions.weight_input":"Weight in {unit}","actions.date_input":"Day of the reading","actions.future_date":"A reading can only be from today or an earlier day.","goal.title":"Goal","goal.derived":"calculated","goal.derived_hint":"Calculated values follow from the others. Change how the goal is defined under Change goal on the integration page to set them directly.","goal.unit_kg":"{unit} per week","goal.unit_percent":"% per week","goal.none":"No goal is active. Pick one in the goal list, or add one there with New goal.","goals.title":"Goals","goals.empty":"No goals yet.","goals.manage":"Change or delete goals on the integration page","goals.active":"active","goals.activate":"Activate","goals.reached":"Reached at {value} {unit}","goals.missed":"Ended at {value} {unit}","goals.planned":"Not started","goals.running":"Running","goals.no_reading":"No reading in its period","goals.new":"New goal","goals.form.name":"Name","goals.form.mode":"Define the goal by","goals.form.mode_target":"Target weight and end date","goals.form.mode_rate":"Change per week and end date","goals.form.mode_open_end":"Target weight and change per week","goals.form.unit":"Unit of the change","goals.form.start_date":"Start date","goals.form.start_weight":"Start weight in {unit}","goals.form.end_date":"End date","goals.form.target_weight":"Target weight in {unit}","goals.form.rate":"Change per week in {unit}","goals.form.rate_fast":"Range up to, in {unit} (optional)","goals.form.activate":"Make it the active goal","goals.form.save":"Add goal","goals.form.cancel":"Cancel","goals.form.incomplete":"Fill in every field the goal is defined by, with numbers where it asks for them.","progress.weight":"Weight","progress.time":"Time","progress.aria":"{label} progress","editor.loading":"Loading the editor… if this stays here, edit the card in YAML.","editor.device":"Person","editor.device_help":"The Road to Weight Goal device. The card finds its entities itself.","editor.name":"Name","editor.icon":"Icon","editor.badges":"Badges","editor.badges_help":"The small chips under the weight, in the order you pick them.","editor.sections":"Sections","editor.chart":"Chart","editor.source":"Readings from","editor.source_help":"Integration readings are exactly what the status is based on. Recorder history reaches further back but still contains readings you deleted.","editor.source_measurements":"Integration readings","editor.source_history":"Recorder history","editor.range":"Time range","editor.range_help":"A number is read as days.","editor.range_goal":"Whole goal period","editor.range_30":"Last 30 days","editor.range_90":"Last 90 days","editor.range_365":"Last year","editor.range_all":"Everything","editor.line":"Line shape","editor.line_smooth":"Smooth","editor.line_linear":"Straight","editor.line_step":"Stepped","editor.average":"Moving average","editor.average_help":"Extra line over the raw readings. 0 turns it off.","editor.height":"Chart height","editor.y_axis":"Vertical axis","editor.mode":"Automatic ends","editor.mode_help":"Rounded gives readable labels. Fit the data uses the smallest and largest value exactly, which leaves more room for the movement.","editor.mode_nice":"Rounded","editor.mode_tight":"Fit the data","editor.include_goal":"Fit the plan line too","editor.include_goal_help":"Off keeps the axis on the readings and clips the plan line if it runs outside.","editor.min":"Lowest value","editor.max":"Highest value","editor.axis_bound_help":"Leave empty to follow the data.","editor.ticks":"Grid lines","editor.layers":"Layers","editor.band":"Tolerance band","editor.plan":"Plan line","editor.projection":"Projection","editor.goals":"Other goals","editor.points":"Reading dots","editor.today":"Today marker","editor.grid":"Grid lines","editor.axis":"Axis labels","editor.show_header":"Header","editor.header":"Header style","editor.header_full":"Full","editor.header_compact":"Compact","editor.show_hero":"Current weight","editor.show_badges":"Badges","editor.show_chart":"Chart","editor.show_progress":"Progress bars","editor.show_record":"Save reading","editor.show_record_date":"Day of the reading","editor.show_goal_editor":"Goal settings","editor.show_goals":"Goal list","editor.interactions":"Interactions","editor.tap_action":"Tap action","editor.tap_action_help":"Once any action is set it covers the whole card, and the weight, the status and the badges no longer open their own dialogs.","editor.hold_action":"Hold action","editor.double_tap_action":"Double tap action"},r={en:n,de:{"picker.card_name":"Gewichtsziel","picker.card_description":"Das Gewicht im Verhältnis zur geplanten Kurve, mit Diagramm, Fortschrittsbalken und den Aktionen eines Ziels aus „Road to Weight Goal“.","card.fallback_name":"Gewichtsziel","card.no_entities":"Keine Entitäten von „Road to Weight Goal“ für {anchor} gefunden. Setze `entity` auf eine Entität des Ziels, zum Beispiel sensor.<name>_status.","card.no_target":"Dieses Ziel hat keine Sensor-Entität, deshalb lassen sich weder Aktionen ausführen noch Messwerte laden.","card.load_failed":"Die Messwerte konnten nicht geladen werden.","chart.loading":"Wird geladen …","chart.empty":"Noch keine Messwerte und kein Ziel","chart.readings":"Messwerte","chart.vs_plan":"{value} {unit} zum Plan","chart.summary_readings":"{count} Messwerte","chart.summary_no_weight":"kein aktuelles Gewicht","chart.summary_current":"aktuell {value} {unit}","chart.summary_above":"{value} {unit} über Plan","chart.summary_below":"{value} {unit} unter Plan","chart.summary_plan":"Plan von {start} auf {target} {unit}","header.until":"Bis {date}","header.status":"Status: {status}","hero.above_plan":"über Plan","hero.below_plan":"unter Plan","hero.on_plan":"auf Plan","badges.no_reading":"Noch keine Messung","badge.source.manual":"Von Hand erfasst","badge.source.sensor":"Von der Waage","badge.source.service":"Aus einer Automatisierung","badge.source.import":"Importiert","badge.source.statistics":"Tagesmittel","actions.save":"Messung speichern","actions.enter_number":"Bitte zuerst eine Zahl eingeben.","actions.failed":"Das hat nicht geklappt. Die Einzelheiten stehen im Home-Assistant-Log.","actions.weight_input":"Gewicht in {unit}","actions.date_input":"Tag der Messung","actions.future_date":"Eine Messung kann nur von heute oder einem früheren Tag sein.","goal.title":"Ziel","goal.derived":"berechnet","goal.derived_hint":"Berechnete Werte ergeben sich aus den anderen. Unter Ziel ändern auf der Seite der Integration legst du fest, welche direkt eingestellt werden.","goal.unit_kg":"{unit} pro Woche","goal.unit_percent":"% pro Woche","goal.none":"Kein Ziel ist aktiv. Wähle eins in der Zielliste oder lege dort mit Neues Ziel eins an.","goals.title":"Ziele","goals.empty":"Noch keine Ziele.","goals.manage":"Ziele auf der Seite der Integration ändern oder löschen","goals.active":"aktiv","goals.activate":"Aktivieren","goals.reached":"Erreicht mit {value} {unit}","goals.missed":"Beendet mit {value} {unit}","goals.planned":"Noch nicht begonnen","goals.running":"Läuft","goals.no_reading":"Keine Messung im Zeitraum","goals.new":"Neues Ziel","goals.form.name":"Name","goals.form.mode":"Ziel festlegen über","goals.form.mode_target":"Zielgewicht und Enddatum","goals.form.mode_rate":"Änderung pro Woche und Enddatum","goals.form.mode_open_end":"Zielgewicht und Änderung pro Woche","goals.form.unit":"Einheit der Änderung","goals.form.start_date":"Startdatum","goals.form.start_weight":"Startgewicht in {unit}","goals.form.end_date":"Enddatum","goals.form.target_weight":"Zielgewicht in {unit}","goals.form.rate":"Änderung pro Woche in {unit}","goals.form.rate_fast":"Spanne bis, in {unit} (optional)","goals.form.activate":"Zum aktiven Ziel machen","goals.form.save":"Ziel anlegen","goals.form.cancel":"Abbrechen","goals.form.incomplete":"Trag alle Werte ein, über die das Ziel festgelegt ist, Zahlen als Zahl.","progress.weight":"Gewicht","progress.time":"Zeit","progress.aria":"Fortschritt {label}","editor.loading":"Der Editor wird geladen … bleibt das stehen, bearbeite die Karte in YAML.","editor.device":"Person","editor.device_help":"Das Road-to-Weight-Goal-Gerät. Seine Entitäten findet die Karte selbst.","editor.name":"Name","editor.icon":"Symbol","editor.badges":"Badges","editor.badges_help":"Die kleinen Chips unter dem Gewicht, in der Reihenfolge der Auswahl.","editor.sections":"Bereiche","editor.chart":"Diagramm","editor.source":"Messwerte aus","editor.source_help":"Die Messwerte der Integration sind genau die, auf denen der Status beruht. Die Recorder-Historie reicht weiter zurück, enthält aber auch gelöschte Messungen.","editor.source_measurements":"Messwerte der Integration","editor.source_history":"Recorder-Historie","editor.range":"Zeitraum","editor.range_help":"Eine Zahl wird als Tage gelesen.","editor.range_goal":"Gesamter Zielzeitraum","editor.range_30":"Letzte 30 Tage","editor.range_90":"Letzte 90 Tage","editor.range_365":"Letztes Jahr","editor.range_all":"Alles","editor.line":"Linienform","editor.line_smooth":"Geglättet","editor.line_linear":"Gerade","editor.line_step":"Stufen","editor.average":"Gleitender Mittelwert","editor.average_help":"Zusätzliche Linie über den Rohwerten. 0 schaltet sie aus.","editor.height":"Höhe des Diagramms","editor.y_axis":"Y-Achse","editor.mode":"Automatische Enden","editor.mode_help":"„Gerundet“ ergibt lesbare Beschriftungen. „An die Daten anpassen“ nimmt kleinsten und größten Wert exakt und lässt damit mehr Platz für die Bewegung.","editor.mode_nice":"Gerundet","editor.mode_tight":"An die Daten anpassen","editor.include_goal":"Planlinie mit einbeziehen","editor.include_goal_help":"Aus hält die Achse bei den Messwerten und schneidet die Planlinie ab, wenn sie darüber hinausläuft.","editor.min":"Kleinster Wert","editor.max":"Größter Wert","editor.axis_bound_help":"Leer lassen, um den Daten zu folgen.","editor.ticks":"Gitterlinien","editor.layers":"Ebenen","editor.band":"Toleranzband","editor.plan":"Planlinie","editor.projection":"Prognose","editor.goals":"Andere Ziele","editor.points":"Messpunkte","editor.today":"Heute-Markierung","editor.grid":"Gitterlinien","editor.axis":"Achsenbeschriftung","editor.show_header":"Kopfzeile","editor.header":"Header-Stil","editor.header_full":"Vollständig","editor.header_compact":"Kompakt","editor.show_hero":"Aktuelles Gewicht","editor.show_badges":"Badges","editor.show_chart":"Diagramm","editor.show_progress":"Fortschrittsbalken","editor.show_record":"Messung speichern","editor.show_record_date":"Tag der Messung","editor.show_goal_editor":"Zieleinstellungen","editor.show_goals":"Zielliste","editor.interactions":"Interaktionen","editor.tap_action":"Aktion beim Tippen","editor.tap_action_help":"Sobald eine Aktion gesetzt ist, gilt sie für die ganze Karte, und Gewicht, Status und Badges öffnen keine eigenen Dialoge mehr.","editor.hold_action":"Aktion beim Halten","editor.double_tap_action":"Aktion beim Doppeltippen"}};function l(e,t,i={}){return c(function(e){return e?.locale?.language||e?.language||"en"}(e),t,i)}function c(e,t,i={}){let s=(r[e]??r[e.split("-")[0].toLowerCase()]??r.en)[t]??n[t]??t;for(const[e,t]of Object.entries(i))s=s.split(`{${e}}`).join(String(t));return s}function d(e){return(t,i)=>l(e,t,i)}function h(e,t,i){if(!e||!t)return"";const s=e.states[t]?.attributes?.friendly_name;return s?i&&s.startsWith(`${i} `)?s.slice(i.length+1):s:t}function u(e,t){if(!e||!t)return"";if("function"==typeof e.formatEntityState)try{return e.formatEntityState(t)}catch{}const i=t.attributes?.unit_of_measurement;return i?`${t.state} ${i}`:t.state}function p(e,t,i,s){var o,a=arguments.length,n=a<3?t:null===s?s=Object.getOwnPropertyDescriptor(t,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,i,s);else for(var r=e.length-1;r>=0;r--)(o=e[r])&&(n=(a<3?o(n):a>3?o(t,i,n):o(t,i))||n);return a>3&&n&&Object.defineProperty(t,i,n),n}"function"==typeof SuppressedError&&SuppressedError;const g=globalThis,m=g.ShadowRoot&&(void 0===g.ShadyCSS||g.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,_=Symbol(),f=new WeakMap;let y=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==_)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(m&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=f.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&f.set(t,e))}return e}toString(){return this.cssText}};const b=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,s)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[s+1],e[0]);return new y(i,e,_)},v=m?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new y("string"==typeof e?e:e+"",void 0,_))(t)})(e):e,{is:$,defineProperty:w,getOwnPropertyDescriptor:x,getOwnPropertyNames:k,getOwnPropertySymbols:A,getPrototypeOf:M}=Object,S=globalThis,E=S.trustedTypes,D=E?E.emptyScript:"",T=S.reactiveElementPolyfillSupport,C=(e,t)=>e,z={toAttribute(e,t){switch(t){case Boolean:e=e?D:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},P=(e,t)=>!$(e,t),N={attribute:!0,type:String,converter:z,reflect:!1,useDefault:!1,hasChanged:P};Symbol.metadata??=Symbol("metadata"),S.litPropertyMetadata??=new WeakMap;let R=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=N){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(e,i,t);void 0!==s&&w(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){const{get:s,set:o}=x(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:s,set(t){const a=s?.call(this);o?.call(this,t),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??N}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;const e=M(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){const e=this.properties,t=[...k(e),...A(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(v(e))}else void 0!==e&&t.push(v(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,t)=>{if(m)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of t){const t=document.createElement("style"),s=g.litNonce;void 0!==s&&t.setAttribute("nonce",s),t.textContent=i.cssText,e.appendChild(t)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:z).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,s=i._$Eh.get(e);if(void 0!==s&&this._$Em!==s){const e=i.getPropertyOptions(s),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:z;this._$Em=s;const a=o.fromAttribute(t,e.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(e,t,i,s=!1,o){if(void 0!==e){const a=this.constructor;if(!1===s&&(o=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??P)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:o},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==o||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===s&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,s=this[t];!0!==e||this._$AL.has(t)||void 0===s||this.C(t,void 0,i,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[C("elementProperties")]=new Map,R[C("finalized")]=new Map,T?.({ReactiveElement:R}),(S.reactiveElementVersions??=[]).push("2.1.2");const W=globalThis,O=e=>e,j=W.trustedTypes,F=j?j.createPolicy("lit-html",{createHTML:e=>e}):void 0,U="$lit$",H=`lit$${Math.random().toFixed(9).slice(2)}$`,I="?"+H,G=`<${I}>`,L=document,B=()=>L.createComment(""),Z=e=>null===e||"object"!=typeof e&&"function"!=typeof e,q=Array.isArray,K="[ \t\n\f\r]",V=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Y=/-->/g,X=/>/g,J=RegExp(`>|${K}(?:([^\\s"'>=/]+)(${K}*=${K}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Q=/'/g,ee=/"/g,te=/^(?:script|style|textarea|title)$/i,ie=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),se=ie(1),oe=ie(2),ae=Symbol.for("lit-noChange"),ne=Symbol.for("lit-nothing"),re=new WeakMap,le=L.createTreeWalker(L,129);function ce(e,t){if(!q(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==F?F.createHTML(t):t}const de=(e,t)=>{const i=e.length-1,s=[];let o,a=2===t?"<svg>":3===t?"<math>":"",n=V;for(let t=0;t<i;t++){const i=e[t];let r,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===V?"!--"===l[1]?n=Y:void 0!==l[1]?n=X:void 0!==l[2]?(te.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=J):void 0!==l[3]&&(n=J):n===J?">"===l[0]?(n=o??V,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,r=l[1],n=void 0===l[3]?J:'"'===l[3]?ee:Q):n===ee||n===Q?n=J:n===Y||n===X?n=V:(n=J,o=void 0);const h=n===J&&e[t+1].startsWith("/>")?" ":"";a+=n===V?i+G:c>=0?(s.push(r),i.slice(0,c)+U+i.slice(c)+H+h):i+H+(-2===c?t:h)}return[ce(e,a+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),s]};class he{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let o=0,a=0;const n=e.length-1,r=this.parts,[l,c]=de(e,t);if(this.el=he.createElement(l,i),le.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(s=le.nextNode())&&r.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const e of s.getAttributeNames())if(e.endsWith(U)){const t=c[a++],i=s.getAttribute(e).split(H),n=/([.?@])?(.*)/.exec(t);r.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?_e:"?"===n[1]?fe:"@"===n[1]?ye:me}),s.removeAttribute(e)}else e.startsWith(H)&&(r.push({type:6,index:o}),s.removeAttribute(e));if(te.test(s.tagName)){const e=s.textContent.split(H),t=e.length-1;if(t>0){s.textContent=j?j.emptyScript:"";for(let i=0;i<t;i++)s.append(e[i],B()),le.nextNode(),r.push({type:2,index:++o});s.append(e[t],B())}}}else if(8===s.nodeType)if(s.data===I)r.push({type:2,index:o});else{let e=-1;for(;-1!==(e=s.data.indexOf(H,e+1));)r.push({type:7,index:o}),e+=H.length-1}o++}}static createElement(e,t){const i=L.createElement("template");return i.innerHTML=e,i}}function ue(e,t,i=e,s){if(t===ae)return t;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const a=Z(t)?void 0:t._$litDirective$;return o?.constructor!==a&&(o?._$AO?.(!1),void 0===a?o=void 0:(o=new a(e),o._$AT(e,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(t=ue(e,o._$AS(e,t.values),o,s)),t}class pe{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??L).importNode(t,!0);le.currentNode=s;let o=le.nextNode(),a=0,n=0,r=i[0];for(;void 0!==r;){if(a===r.index){let t;2===r.type?t=new ge(o,o.nextSibling,this,e):1===r.type?t=new r.ctor(o,r.name,r.strings,this,e):6===r.type&&(t=new be(o,this,e)),this._$AV.push(t),r=i[++n]}a!==r?.index&&(o=le.nextNode(),a++)}return le.currentNode=L,s}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ge{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=ne,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ue(this,e,t),Z(e)?e===ne||null==e||""===e?(this._$AH!==ne&&this._$AR(),this._$AH=ne):e!==this._$AH&&e!==ae&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>q(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==ne&&Z(this._$AH)?this._$AA.nextSibling.data=e:this.T(L.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,s="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=he.createElement(ce(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{const e=new pe(s,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=re.get(e.strings);return void 0===t&&re.set(e.strings,t=new he(e)),t}k(e){q(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,s=0;for(const o of e)s===t.length?t.push(i=new ge(this.O(B()),this.O(B()),this,this.options)):i=t[s],i._$AI(o),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=O(e).nextSibling;O(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class me{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,o){this.type=1,this._$AH=ne,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=ne}_$AI(e,t=this,i,s){const o=this.strings;let a=!1;if(void 0===o)e=ue(this,e,t,0),a=!Z(e)||e!==this._$AH&&e!==ae,a&&(this._$AH=e);else{const s=e;let n,r;for(e=o[0],n=0;n<o.length-1;n++)r=ue(this,s[i+n],t,n),r===ae&&(r=this._$AH[n]),a||=!Z(r)||r!==this._$AH[n],r===ne?e=ne:e!==ne&&(e+=(r??"")+o[n+1]),this._$AH[n]=r}a&&!s&&this.j(e)}j(e){e===ne?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class _e extends me{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===ne?void 0:e}}class fe extends me{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==ne)}}class ye extends me{constructor(e,t,i,s,o){super(e,t,i,s,o),this.type=5}_$AI(e,t=this){if((e=ue(this,e,t,0)??ne)===ae)return;const i=this._$AH,s=e===ne&&i!==ne||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==ne&&(i===ne||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class be{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){ue(this,e)}}const ve=W.litHtmlPolyfillSupport;ve?.(he,ge),(W.litHtmlVersions??=[]).push("3.3.3");const $e=globalThis;let we=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const s=i?.renderBefore??t;let o=s._$litPart$;if(void 0===o){const e=i?.renderBefore??null;s._$litPart$=o=new ge(t.insertBefore(B(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ae}};we._$litElement$=!0,we.finalized=!0,$e.litElementHydrateSupport?.({LitElement:we});const xe=$e.litElementPolyfillSupport;xe?.({LitElement:we}),($e.litElementVersions??=[]).push("4.2.2");const ke=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},Ae={attribute:!0,type:String,converter:z,reflect:!1,hasChanged:P},Me=(e=Ae,t,i)=>{const{kind:s,metadata:o}=i;let a=globalThis.litPropertyMetadata.get(o);if(void 0===a&&globalThis.litPropertyMetadata.set(o,a=new Map),"setter"===s&&((e=Object.create(e)).wrapped=!0),a.set(i.name,e),"accessor"===s){const{name:s}=i;return{set(i){const o=t.get.call(this);t.set.call(this,i),this.requestUpdate(s,o,e,!0,i)},init(t){return void 0!==t&&this.C(s,void 0,e,t),t}}}if("setter"===s){const{name:s}=i;return function(i){const o=this[s];t.call(this,i),this.requestUpdate(s,o,e,!0,i)}}throw Error("Unsupported decorator location: "+s)};function Se(e){return(t,i)=>"object"==typeof i?Me(e,t,i):((e,t,i)=>{const s=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),s?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function Ee(e){return Se({...e,state:!0,attribute:!1})}const De=b`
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
`,Te={number:["start_weight","target_weight","rate_per_week","rate_per_week_fast","rate_percent_per_week","rate_percent_per_week_fast","tolerance","overdue_days","manual_weight"],date:["start_date","end_date","manual_date"],button:["record_weight"],select:["active_goal","rate_unit"],sensor:["weight","target_weight_today","deviation","trend","trend_percent","weight_progress","time_progress","remaining","projected_date","status","last_measurement"]},Ce=new Map;for(const[e,t]of Object.entries(Te))for(const i of t)Ce.set(i,e);const ze=[...Ce.keys()].sort((e,t)=>t.length-e.length),Pe=["status","weight","last_measurement"];function Ne(e){const t=e.indexOf(".");if(t<0)return;const i=e.slice(0,t),s=e.slice(t+1);for(const e of ze)if(Ce.get(e)===i&&(s===e||s.endsWith(`_${e}`)))return e}function Re(e,t,i){t&&!e[t]&&Ce.get(t)===i.slice(0,i.indexOf("."))&&(e[t]=i)}function We(e,t,i){const s=t?e.devices?.[t]:void 0;if(s){const e=s.name_by_user||s.name;if(e)return e}const o=i.status??i.weight,a=o?e.states?.[o]?.attributes?.friendly_name:void 0;if(!a)return l(e,"card.fallback_name");const n=a.lastIndexOf(" ");return n>0?a.slice(0,n):a}function Oe(t,i){const s=i.entity;let o=i.device_id;!o&&s&&(o=t.entities?.[s]?.device_id??void 0);let a,n=o?function(t,i){const s={};for(const o of Object.values(t.entities??{})){if(o.device_id!==i||o.platform!==e)continue;const t=o.translation_key??void 0;t&&Ce.has(t)?Re(s,t,o.entity_id):Re(s,Ne(o.entity_id),o.entity_id)}return s}(t,o):{};!Object.keys(n).length&&s&&(n=function(e,t){const i={},s=Ne(t);if(!s)return i;const o=t.slice(t.indexOf(".")+1),a=o.slice(0,o.length-s.length);for(const t of ze){const s=`${Ce.get(t)}.${a}${t}`;e.states?.[s]&&(i[t]=s)}return i}(t,s)),s&&Re(n,Ne(s),s);for(const[e,t]of Object.entries(i.entities??{}))t&&(n[e]=t);for(const e of Pe){const t=n[e];if(t){a=t;break}}return{entities:n,deviceId:o,name:i.name??We(t,o,n),target:a}}const je=new Map;function Fe(t,i){const s="history"===i.source?i.weightEntity:i.target;if(!s)return Promise.resolve([]);const o=`${i.source}|${s}|${i.days??"all"}`,a=je.get(o);if(a&&a.stamp===i.stamp)return a.promise;const n="history"===i.source?async function(e,t,i){const s=new Date,o=new Date(s.getTime()-864e5*i),a=await e.connection.sendMessagePromise({type:"history/history_during_period",start_time:o.toISOString(),end_time:s.toISOString(),entity_ids:[t],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),n=a?.[t]??[],r=[];for(const e of n){const t=Number(e.s),i="number"==typeof e.lu?1e3*e.lu:NaN;Number.isFinite(t)&&Number.isFinite(i)&&r.push({t:i,v:t})}return r.sort((e,t)=>e.t-t.t)}(t,s,i.days??365):async function(t,i,s){const o=await t.callService(e,"get_measurements",s?{days:s}:{},{entity_id:i},!1,!0),a=o?.response??{},n=[];for(const e of Object.values(a.entries??{}))for(const t of e.measurements??[]){const e=Date.parse(t.timestamp),i=Number(t.weight);Number.isFinite(e)&&Number.isFinite(i)&&n.push({t:e,v:i,source:t.source})}return n.sort((e,t)=>e.t-t.t)}(t,s,i.days),r={key:o,stamp:i.stamp,promise:n};return je.set(o,r),n.catch(()=>{je.get(o)===r&&je.delete(o)}),window.setTimeout(()=>{je.get(o)===r&&je.delete(o)},3e5),n}const Ue=864e5;const He=864e5;function Ie(e,t){const i=new Intl.DateTimeFormat("en-US",{timeZone:t,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}),s={};for(const t of i.formatToParts(new Date(e)))"literal"!==t.type&&(s[t.type]=Number(t.value));return Date.UTC(s.year,s.month-1,s.day,s.hour,s.minute,s.second)-1e3*Math.floor(e/1e3)}function Ge(e,t){const i=/^(\d{4})-(\d{2})-(\d{2})/.exec(e);if(!i)return null;const s=Date.UTC(Number(i[1]),Number(i[2])-1,Number(i[3]));let o=s-Ie(s,t);return o=s-Ie(o,t),o}function Le(e){const t=new Intl.DateTimeFormat("en-US",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date),i=e=>t.find(t=>t.type===e)?.value??"";return`${i("year")}-${i("month")}-${i("day")}`}function Be(e,t,i){const s=Math.min(Math.max(i,0),e.weeks);return e.percent?t*(1+e.rate/100)**s:t+e.rate*s}function Ze(e,t,i,s){let o;if(s){const s=1+i/100;if(s<=0||t<=0||e<=0)return null;if(Math.abs(Math.log(s))<1e-12)return null;o=Math.log(t/e)/Math.log(s)}else{if(Math.abs(i)<1e-12)return null;o=(t-e)/i}return o>0?o:null}function qe(e,t){const{startWeight:i,targetWeight:s,startDate:o,endDate:a}=e;if(!(null!==i&&null!==s&&o&&a&&Number.isFinite(i)&&Number.isFinite(s)))return null;const n=Ge(o,t),r=Ge(function(e,t){const i=/^(\d{4})-(\d{2})-(\d{2})/.exec(e);return i?new Date(Date.UTC(Number(i[1]),Number(i[2])-1,Number(i[3]))+t*He).toISOString().slice(0,10):e}(a,1),t);if(null===n||null===r||r-n<He)return null;const l=(function(e,t){const i=Ge(e,"UTC"),s=Ge(t,"UTC");return null===i||null===s?0:Math.round((s-i)/He)}(o,a)+1)/7,c={startWeight:i,targetWeight:s,begin:n,finish:r,weeks:l},d=e.mode??"target",h=e.rate??null;if("target"===d||null===h||!Number.isFinite(h)){const e={rate:(s-i)/l,percent:!1,weeks:l};return{...c,slow:e,fast:e,hasRange:!1}}const u="percent"===e.unit,p=null!==e.rateFast&&void 0!==e.rateFast&&Number.isFinite(e.rateFast)?e.rateFast:h,g=Math.abs(p-h)>1e-9;if("rate"===d)return{...c,slow:{rate:h,percent:u,weeks:l},fast:{rate:p,percent:u,weeks:l},hasRange:g};const m=Ze(i,s,h,u),_=Ze(i,s,p,u);return null===m||null===_?null:{...c,slow:{rate:h,percent:u,weeks:Math.min(m,l)},fast:{rate:p,percent:u,weeks:Math.min(_,l)},hasRange:g}}function Ke(e,t){const i=function(e,t){const i=e.finish-e.begin;return i<=0?e.weeks:Math.min(1,Math.max(0,(t-e.begin)/i))*e.weeks}(e,t);return[Be(e.slow,e.startWeight,i),Be(e.fast,e.startWeight,i)]}function Ve(e,t,i){const[s,o]=Ke(e,t),a=Math.min(s,o),n=Math.max(s,o);return i>n?i-n:i<a?i-a:0}function Ye(e){const t=Be(e.fast,e.startWeight,e.weeks)-e.startWeight;return t<-.01?"lose":t>.01?"gain":"maintain"}function Xe(e,t){if(e&&t)return e.states?.[t]}function Je(e){return!!e&&!a.has(e.state)}function Qe(e,t){const i=Xe(e,t);if(!Je(i))return null;const s=Number(i.state);return Number.isFinite(s)?s:null}function et(e,t){const i=Xe(e,t);return Je(i)?i.state:null}function tt(e,t){const i=et(e,t);if(!i)return null;const s=Date.parse(i);return Number.isFinite(s)?s:null}function it(e,t,i){const s=Xe(e,t);return s?.attributes?.[i]}function st(e,t,i="kg"){return it(e,t,"unit_of_measurement")??i}function ot(e){return e?.locale?.language||e?.language||"en"}function at(e){const t=e.trim();return/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(t)?Number(t.replace(",",".")):null}function nt(e,t){return new Intl.NumberFormat(ot(e),{maximumFractionDigits:3,useGrouping:!1}).format(t)}function rt(e,t,i=1){return null!==t&&Number.isFinite(t)?new Intl.NumberFormat(ot(e),{minimumFractionDigits:i,maximumFractionDigits:i}).format(t):"–"}function lt(e,t,i=1){return null!==t&&Number.isFinite(t)?new Intl.NumberFormat(ot(e),{minimumFractionDigits:i,maximumFractionDigits:i,signDisplay:"exceptZero"}).format(t):"–"}function ct(e,t,i=!1){return null===t?"–":new Intl.DateTimeFormat(ot(e),{day:"numeric",month:"short",...i?{year:"numeric"}:{},timeZone:e?.config?.time_zone}).format(new Date(t))}const dt=[["second",60],["minute",60],["hour",24],["day",7],["week",4.348],["month",12],["year",1/0]];function ht(e){return!!e&&"unavailable"!==e.state}function ut(e,t){const i=t.entities,s=Xe(e,i.status),o=et(e,i.status)??"no_goal",a=Qe(e,i.start_weight),n=Qe(e,i.target_weight),r=et(e,i.start_date),l=et(e,i.end_date),c=e.config?.time_zone??"UTC",d=it(e,i.status,"goal_mode")??null,h="percent"===it(e,i.status,"rate_unit")?"percent":"kg",u=qe({startWeight:a,targetWeight:n,startDate:r,endDate:l,mode:d,unit:h,rate:it(e,i.status,"rate")??null,rateFast:it(e,i.status,"rate_fast")??null},c),p=function(e,t){const i=it(e,t,"goals");if(!Array.isArray(i))return[];const s=[];for(const e of i){if(!e||"object"!=typeof e)continue;const t=e,i=t.result,o=pt(i?.weight),a="string"==typeof i?.timestamp?Date.parse(i.timestamp):NaN,n="rate"===t.goal_mode||"open_end"===t.goal_mode?t.goal_mode:"target",r="percent"===t.rate_unit?"percent":"kg",l="percent"===r;s.push({id:String(t.id??""),name:String(t.name??""),active:!0===t.active,goalMode:n,startWeight:pt(t.start_weight),targetWeight:pt(t.target_weight),targetWeightFast:pt(t.target_weight_fast),rateUnit:r,rate:pt(l?t.rate_percent_per_week:t.rate_per_week),rateFast:pt(l?t.rate_percent_per_week_fast:t.rate_per_week_fast),startDate:gt(t.start_date),endDate:gt(t.end_date),endDateFast:gt(t.end_date_fast),result:null!==o&&Number.isFinite(a)?{weight:o,timestamp:a,reached:!0===i?.reached}:null})}return s}(e,i.active_goal),g=[];for(const e of p){if(e.active)continue;const t=qe({startWeight:e.startWeight,targetWeight:e.targetWeight,startDate:e.startDate,endDate:e.endDate,mode:e.goalMode,unit:e.rateUnit,rate:e.rate,rateFast:e.rateFast},c);t&&g.push({summary:e,goal:t})}const m=it(e,i.status,"direction"),_=Xe(e,i.manual_weight),f=tt(e,i.last_measurement);return{context:t,status:o,direction:m??(u?Ye(u):null),tolerance:it(e,i.status,"tolerance")??.5,goalMode:d,rateUnit:h,hasRange:u?.hasRange??!1,trendWindowDays:it(e,i.status,"trend_window_days")??null,unit:st(e,i.weight??i.start_weight),currentWeight:Qe(e,i.weight),lastMeasurement:f,measurementSource:it(e,i.weight,"source")??null,startWeight:a,targetWeight:n,startDate:r,endDate:l,plannedToday:Qe(e,i.target_weight_today),deviation:Qe(e,i.deviation),trend:Qe(e,i.trend),remaining:Qe(e,i.remaining),weightProgress:Qe(e,i.weight_progress),timeProgress:Qe(e,i.time_progress),projectedDate:tt(e,i.projected_date),manualWeight:Qe(e,i.manual_weight),manualDate:et(e,i.manual_date),manualPending:!0===it(e,i.manual_weight,"pending"),manualAvailable:ht(_),recordAvailable:ht(Xe(e,i.record_weight)),goal:u,goals:p,otherGoals:g,stamp:[s?.state,f,a,n,r,l].join("|")}}function pt(e){const t="number"==typeof e?e:Number(e);return null!=e&&Number.isFinite(t)?t:null}function gt(e){return"string"==typeof e&&e?e:null}class mt extends we{constructor(){super(...arguments),this._measurements=[],this._loading=!1,this._fetchError=null,this._tracked=[],this._signature="",this._requestedStamp=null}set hass(e){if(this._hass=e,!e||!this._config)return;var t;this._context=Oe(e,this._config),this._tracked=(t=this._context,Object.values(t.entities).filter(Boolean));const i=this._tracked.map(t=>{const i=e.states[t];return i?`${t}=${i.state}@${i.last_updated}`:`${t}=∅`}).join(",");i!==this._signature&&(this._signature=i,this._model=ut(e,this._context),this._maybeLoad())}get hass(){return this._hass}setConfig(e){if(!e.entity&&!e.device_id&&!e.entities)throw new Error("Set `device_id` to a Road to Weight Goal device, or `entity` to one of its entities, for example sensor.<name>_status.");this._config=e,this._signature="",this._requestedStamp=null,this._hass&&(this.hass=this._hass)}async _maybeLoad(){const e=this._hass,t=this._model;if(!e||!t||!this.needsMeasurements())return;const i=this.chartOptions(),s=function(e,t,i,s){const o=e??"goal";if("number"==typeof o)return Math.ceil(o)+1;if("all"===o)return 3650;if(!i)return 365;const a=Math.max(7,Math.ceil(t??0)),n=Math.ceil((s-i.begin)/Ue)+a;return n>0?Math.min(3650,Math.max(30,n)):365}(i.range,i.average,t.goal,Date.now()),o=`${t.stamp}|${i.source??"measurements"}|${s??"all"}`;if(o!==this._requestedStamp){this._requestedStamp=o,this._loading=!0;try{const a=await Fe(e,{source:"history"===i.source?"history":"measurements",days:s,target:t.context.target,weightEntity:t.context.entities.weight,stamp:t.stamp});this._requestedStamp===o&&(this._measurements=a,this._fetchError=null)}catch(t){this._requestedStamp===o&&(this._fetchError=t&&"object"==typeof t&&"message"in t?String(t.message):l(e,"card.load_failed"),this._requestedStamp=null)}finally{(this._requestedStamp===o||this._fetchError)&&(this._loading=!1)}}}shouldUpdate(e){return e.has("_config")||e.has("_model")||e.has("_measurements")||e.has("_loading")||e.has("_fetchError")}renderProblem(e){return se`
      <ha-card>
        <div class="problem" role="alert">
          <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
          <span>${e}</span>
        </div>
      </ha-card>
    `}missingGoalMessage(){const e=this._config,t=this._hass;if(!e||!t)return null;const i=this._context;return i&&Object.keys(i.entities).length?i.target?null:l(t,"card.no_target"):l(t,"card.no_entities",{anchor:e.entity??e.device_id??"?"})}}p([Ee()],mt.prototype,"_config",void 0),p([Ee()],mt.prototype,"_model",void 0),p([Ee()],mt.prototype,"_measurements",void 0),p([Ee()],mt.prototype,"_loading",void 0),p([Ee()],mt.prototype,"_fetchError",void 0),p([Se({attribute:!1})],mt.prototype,"hass",null);function _t(e){return Boolean(e?.tap_action||e?.hold_action||e?.double_tap_action)}function ft(e){return void 0!==e&&"none"!==e.action}const yt=new Set(["A","BUTTON","INPUT","SELECT","TEXTAREA","LABEL","SUMMARY","DETAILS","FORM","WG-CHART"]);class bt{constructor(e){this._options=e,this._held=!1,this.down=e=>{this._options.enabled()&&e.isPrimary&&0===e.button&&(!function(e,t){for(const i of e.composedPath()){if(i===t)return!1;if(i instanceof HTMLElement){if(yt.has(i.tagName)||i.isContentEditable)return!0;const e=i.getAttribute("role");if("button"===e||"link"===e||"textbox"===e)return!0}}return!1}(e,e.currentTarget)?(this._start={id:e.pointerId,x:e.clientX,y:e.clientY},this._held=!1,clearTimeout(this._holdTimer),this._options.hold()&&(this._holdTimer=setTimeout(()=>{this._held=!0},500))):this.cancel())},this.move=e=>{const t=this._start;t&&e.pointerId===t.id&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>10&&this.cancel()},this.up=e=>{const t=this._start;if(!t||e.pointerId!==t.id)return;const i=this._held;this.cancel(),i?this._options.fire("hold"):this._tap()},this.cancel=()=>{clearTimeout(this._holdTimer),this._holdTimer=void 0,this._start=void 0,this._held=!1},this.contextMenu=e=>{this._start&&this._options.hold()&&e.preventDefault()},this.key=e=>{this._options.enabled()&&e.composedPath()[0]===e.currentTarget&&("Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._options.fire("tap")))}}reset(){this.cancel(),clearTimeout(this._tapTimer),this._tapTimer=void 0}_tap(){if(this._options.doubleTap())return void 0!==this._tapTimer?(clearTimeout(this._tapTimer),this._tapTimer=void 0,void this._options.fire("double_tap")):void(this._tapTimer=setTimeout(()=>{this._tapTimer=void 0,this._options.fire("tap")},250));this._options.fire("tap")}}let vt=class extends we{constructor(){super(...arguments),this.showRecord=!0,this.showRecordDate=!0,this._draft=null,this._dayDraft=null,this._error=null,this._busy=!1,this._onInput=e=>{this._draft=e.target.value,this._error=null},this._onDayInput=e=>{this._dayDraft=e.target.value,this._error=null},this._onKeydown=e=>{"Enter"===e.key&&this.model&&(e.preventDefault(),this._save(this.model))}}render(){const e=this.model;if(!e||!this.hass)return ne;const t=d(this.hass),i=e.context.entities,s=this.showRecord&&e.manualAvailable&&!!i.manual_weight;if(!s)return ne;const o=this._draft??(null===e.manualWeight?"":nt(this.hass,e.manualWeight)),a=Le(this.hass.config?.time_zone),n=this._day(e,a);return se`
      ${this._error?se`<div class="error" role="alert">
            <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
            <span>${this._error}</span>
          </div>`:ne}

      <div class="actions">
        ${s?se`
              ${this.showRecordDate?se`<input
                    class="day ${this.hass.themes?.darkMode?"dark":""}"
                    type="date"
                    max=${a}
                    .value=${n}
                    aria-label=${t("actions.date_input")}
                    ?disabled=${this._busy}
                    @input=${this._onDayInput}
                    @keydown=${this._onKeydown}
                  />`:ne}
              <input
                class="weight"
                type="text"
                inputmode="decimal"
                autocomplete="off"
                .value=${o}
                aria-label=${t("actions.weight_input",{unit:e.unit})}
                placeholder=${e.unit}
                ?disabled=${this._busy}
                @input=${this._onInput}
                @keydown=${this._onKeydown}
              />
              <button
                class="control primary"
                ?disabled=${this._busy||!this._hasDraft(e)}
                @click=${()=>this._save(e)}
              >
                <ha-icon icon="mdi:check"></ha-icon>
                <span>${t("actions.save")}</span>
              </button>
            `:ne}
      </div>
    `}_day(e,t){return this.showRecordDate?this._dayDraft??e.manualDate??t:t}_hasDraft(e){return null!==this._draft?null!==at(this._draft):e.manualPending}async _save(e){const t=e.context.target;if(!this.hass||!t)return;const i=at(this._draft??String(e.manualWeight??""));if(null===i)return void(this._error=l(this.hass,"actions.enter_number"));const s=Le(this.hass.config?.time_zone),o=this._day(e,s)||s;if(o>s)this._error=l(this.hass,"actions.future_date");else{this._busy=!0,this._error=null;try{await this.hass.callService("weight_goal","record_weight",o===s?{weight:i}:{weight:i,timestamp:`${o}T12:00:00`},{entity_id:t}),this._draft=null,this._dayDraft=s}catch(e){this._error=await $t(this.hass,e)}finally{this._busy=!1}}}};async function $t(e,t){const i=t&&"object"==typeof t?t:null,s=i?.translation_domain,o=i?.translation_key;if(s&&o&&e?.loadBackendTranslation)try{const t=(await e.loadBackendTranslation("exceptions",s))(`component.${s}.exceptions.${o}.message`,i?.translation_placeholders??void 0);if(t)return t}catch{}return(i?.message?String(i.message):"")||l(e,"actions.failed")}vt.styles=[De,b`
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
    `],p([Se({attribute:!1})],vt.prototype,"hass",void 0),p([Se({attribute:!1})],vt.prototype,"model",void 0),p([Se({type:Boolean})],vt.prototype,"showRecord",void 0),p([Se({type:Boolean})],vt.prototype,"showRecordDate",void 0),p([Ee()],vt.prototype,"_draft",void 0),p([Ee()],vt.prototype,"_dayDraft",void 0),p([Ee()],vt.prototype,"_error",void 0),p([Ee()],vt.prototype,"_busy",void 0),vt=p([ke("wg-actions")],vt);const wt={last_measurement:{key:"last_measurement",icon:"mdi:clock-outline",relative:!0},projected_date:{key:"projected_date",icon:"mdi:calendar-clock",relative:!0},trend:{key:"trend",icon:"mdi:chart-line-variant",signed:!0},trend_percent:{key:"trend_percent",icon:"mdi:percent-outline",signed:!0},deviation:{key:"deviation",icon:"mdi:plus-minus-variant",signed:!0},remaining:{key:"remaining",icon:"mdi:flag-checkered"},target_weight_today:{key:"target_weight_today",icon:"mdi:target"},weight_progress:{key:"weight_progress",icon:"mdi:scale-balance"},time_progress:{key:"time_progress",icon:"mdi:calendar-range"},start_weight:{key:"start_weight",icon:"mdi:ray-start"},target_weight:{key:"target_weight",icon:"mdi:ray-end"},rate_per_week:{key:"rate_per_week",icon:"mdi:speedometer",rate:!0},start_date:{key:"start_date",icon:"mdi:calendar-start"},end_date:{key:"end_date",icon:"mdi:calendar-end"}},xt=[...Object.keys(wt),"source"],kt=["last_measurement","trend","remaining","projected_date"],At={manual:"mdi:pencil-outline",sensor:"mdi:scale-bathroom",service:"mdi:cog-outline",import:"mdi:database-import-outline",statistics:"mdi:chart-bell-curve-cumulative"};function Mt(e,t){const i=t.measurementSource;if(!i)return null;const s=At[i]?l(e,`badge.source.${i}`):i;return{key:"source",icon:At[i]??"mdi:help-circle-outline",text:s,label:s,entityId:t.context.entities.weight}}function St(e,t,i){const s=wt[i],o=t.context.entities,a=s.rate&&"percent"===t.rateUnit,n=a?o.rate_percent_per_week:o[s.key],r=Xe(e,n);if(!n||!Je(r))return null;let l;if(s.rate&&t.hasRange){const t=Xe(e,a?o.rate_percent_per_week_fast:o.rate_per_week_fast),i=r.attributes.unit_of_measurement??"",s=Number(r.state),n=Number(t?.state);l=Je(t)&&Number.isFinite(s)&&Number.isFinite(n)?`${lt(e,s,2)} … ${lt(e,n,2)}${i?` ${i}`:""}`:u(e,r)}else if(s.relative){const t=Date.parse(r.state);if(!Number.isFinite(t))return null;l=function(e,t){if(null===t)return"–";const i=new Intl.RelativeTimeFormat(ot(e),{numeric:"auto"});let s=(t-Date.now())/1e3;for(const[e,t]of dt){if(Math.abs(s)<t||t===1/0)return i.format(Math.round(s),e);s/=t}return i.format(Math.round(s),"year")}(e,t)}else if(s.signed){const t=Number(r.state);if(!Number.isFinite(t))return null;const i=r.attributes.unit_of_measurement??"";l=`${lt(e,t,1)}${i?` ${i}`:""}`}else l=u(e,r);return{key:i,icon:s.icon,text:l,label:h(e,n,t.context.name),entityId:n}}function Et(e,t,i){const s=Xe(e,i.entity);return Je(s)?{key:i.entity,icon:i.icon??s.attributes.icon??"mdi:information-outline",text:u(e,s),label:i.name??h(e,i.entity,t.context.name),entityId:i.entity}:null}let Dt=class extends we{constructor(){super(...arguments),this.passive=!1}render(){const e=this.model;if(!e||!this.hass)return ne;const t=d(this.hass),i=function(e,t,i){const s=i??kt,o=[];for(const i of s){if("object"==typeof i&&i?.entity){const s=Et(e,t,i);s&&o.push(s);continue}if("source"===i){const i=Mt(e,t);i&&o.push(i);continue}if("string"==typeof i&&i in wt){const s=St(e,t,i);s&&o.push(s)}}return o}(this.hass,e,this.badges);return 0===i.length?null===e.currentWeight?se`<div class="chips">
            <span class="chip">
              <ha-icon icon="mdi:scale-bathroom"></ha-icon>
              ${t("badges.no_reading")}
            </span>
          </div>`:ne:se`<div class="chips">
      ${i.map(e=>this._renderBadge(e))}
    </div>`}_renderBadge(e){const t=e.label?`${e.label}: ${e.text}`:e.text;return this.passive?se`<span class="chip" title=${e.label} aria-label=${t}>
        <ha-icon icon=${e.icon}></ha-icon>
        <span>${e.text}</span>
      </span>`:se`<button
      class="chip"
      title=${e.label}
      aria-label=${t}
      ?disabled=${!e.entityId}
      @click=${()=>this._more(e.entityId)}
    >
      <ha-icon icon=${e.icon}></ha-icon>
      <span>${e.text}</span>
    </button>`}_more(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}};Dt.styles=[De,b`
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
    `],p([Se({attribute:!1})],Dt.prototype,"hass",void 0),p([Se({attribute:!1})],Dt.prototype,"model",void 0),p([Se({attribute:!1})],Dt.prototype,"badges",void 0),p([Se({type:Boolean})],Dt.prototype,"passive",void 0),Dt=p([ke("wg-badges")],Dt);const Tt=1;class Ct{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const zt=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends Ct{constructor(e){if(super(e),e.type!==Tt||"class"!==e.name||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(void 0===this.st){this.st=new Set,void 0!==e.strings&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(e=>""!==e)));for(const e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}const i=e.element.classList;for(const e of this.st)e in t||(i.remove(e),this.st.delete(e));for(const e in t){const s=!!t[e];s===this.st.has(e)||this.nt?.has(e)||(s?(i.add(e),this.st.add(e)):(i.remove(e),this.st.delete(e)))}return ae}});function Pt(e){return Math.round(100*e)/100}function Nt(e){return e.map((e,t)=>`${0===t?"M":"L"}${Pt(e.x)},${Pt(e.y)}`).join(" ")}function Rt(e,t){return 0===e.length?"":1===e.length?`M${Pt(e[0].x)},${Pt(e[0].y)}`:"step"===t?function(e){const t=[`M${Pt(e[0].x)},${Pt(e[0].y)}`];for(let i=1;i<e.length;i++)t.push(`H${Pt(e[i].x)}`,`V${Pt(e[i].y)}`);return t.join(" ")}(e):"smooth"===t?function(e){if(e.length<3)return Nt(e);const t=[`M${Pt(e[0].x)},${Pt(e[0].y)}`];for(let i=0;i<e.length-1;i++){const s=e[0===i?0:i-1],o=e[i],a=e[i+1],n=e[i+2>=e.length?e.length-1:i+2],r=Math.min(o.y,a.y),l=Math.max(o.y,a.y),c=e=>Math.min(l,Math.max(r,e)),d=o.x+(a.x-s.x)/6,h=c(o.y+(a.y-s.y)/6),u=a.x-(n.x-o.x)/6,p=c(a.y-(n.y-o.y)/6);t.push(`C${Pt(d)},${Pt(h)} ${Pt(u)},${Pt(p)} ${Pt(a.x)},${Pt(a.y)}`)}return t.join(" ")}(e):Nt(e)}function Wt(e){if(!Number.isFinite(e)||e<=0)return 1;const t=10**Math.floor(Math.log10(e)),i=e/t;return(i>5?10:i>2?5:i>1?2:1)*t}function Ot(e){return Number(e.toFixed(6))}function jt(e,t={}){const i=e.filter(e=>Number.isFinite(e));let s=i.length?Math.min(...i):0,o=i.length?Math.max(...i):1;if(o-s<1e-9){const e=Math.max(.02*Math.abs(o),.5);s-=e,o+=e}const a=Math.max(1,t.ticks??4);if("tight"!==t.mode){const e=Wt((o-s)/a);s=Math.floor(s/e)*e,o=Math.ceil(o/e)*e}"number"==typeof t.min&&Number.isFinite(t.min)&&(s=t.min),"number"==typeof t.max&&Number.isFinite(t.max)&&(o=t.max),o<=s&&(o=s+Math.max(Wt(.02*Math.abs(s)),1)),s=Ot(s),o=Ot(o);const n=Wt((o-s)/a),r=n>=1?0:n>=.1?1:2,l=[s],c=.4*n;for(let e=Math.ceil((s+c)/n)*n;e<o-c;e+=n){const t=Ot(e);t>s&&t<o&&l.push(t)}o>s&&l.push(o);const d=l.map(e=>function(e,t){for(let i=t;i<2;i++)if(Math.abs(Number(e.toFixed(i))-e)<1e-6)return i;return 2}(e,r));return{min:s,max:o,step:n,ticks:l,decimals:d}}const Ft={weight:{color:"auto",width:2,dash:"",opacity:1,point_size:3},average:{color:"var(--primary-color, #03a9f4)",width:2.5,dash:"",opacity:1,point_size:0},plan:{color:"var(--secondary-text-color, #727272)",width:2,dash:"6 4",opacity:1,point_size:0},band:{color:"var(--primary-color, #03a9f4)",width:0,dash:"",opacity:.1,point_size:0},projection:{color:"var(--disabled-text-color, #9e9e9e)",width:2,dash:"2 6",opacity:1,point_size:0},goals:{color:"var(--secondary-text-color, #727272)",width:1.5,dash:"",opacity:.45,point_size:0}};function Ut(e,t){return null!==e&&t>=e.begin&&t<=e.finish}let Ht=class extends we{constructor(){super(...arguments),this.measurements=[],this.options={},this.loading=!1,this._width=0,this._hover=null,this._id=Math.random().toString(36).slice(2,9),this._clearHover=()=>{this._hover=null}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(e=>{const t=Math.round(e[0]?.contentRect.width??0);t&&t!==this._width&&(this._width=t)}),this._observer.observe(this)}disconnectedCallback(){this._observer?.disconnect(),this._observer=void 0,super.disconnectedCallback()}get _height(){return this.options.height??190}_style(e){const t=(this.options.styles??{})[e];return{...Ft[e],...t??{}}}_colour(e){const t=this._style(e).color;return"auto"!==t?t:this.model?s(this.model,"on_track"):i.no_goal}_shown(e,t){const i=this.options.show?.[e];return void 0===i?t:i}_window(e){return function(e,t,i,s){const o=e??"goal";if("goal"===o&&t){const e=i[i.length-1]?.t??s;return{from:t.begin,to:Math.max(t.finish,e,s)}}if("number"==typeof o&&o>0)return{from:s-o*Ue,to:s};const a=i[0]?.t??s-2592e6,n=Math.max(i[i.length-1]?.t??s,s);return{from:a,to:n>a?n:a+Ue}}(this.options.range,this.model?.goal,e,Date.now())}_renderEmpty(e){return se`<div class="empty" style=${`height:${this._height}px`}>
      <ha-icon icon="mdi:chart-line"></ha-icon>
      <span>${e}</span>
    </div>`}render(){const e=this.model;if(!e||!this.hass)return ne;const t=this._width;if(!t)return se`<div class="empty" style=${`height:${this._height}px`}></div>`;const i=this.measurements.filter(e=>Number.isFinite(e.t)&&Number.isFinite(e.v)).slice().sort((e,t)=>e.t-t.t);if(!i.length&&!e.goal)return this._renderEmpty(l(this.hass,this.loading?"chart.loading":"chart.empty"));const{from:s,to:o}=this._window(i),a=i.filter(e=>e.t>=s&&e.t<=o),n=this.options.average??0,r=n>0?function(e,t){if(t<=0||0===e.length)return[];const i=864e5*t,s=[];let o=0,a=0;for(let t=0;t<e.length;t++){for(a+=e[t].v;e[t].t-e[o].t>i;)a-=e[o].v,o+=1;s.push({t:e[t].t,v:a/(t-o+1)})}return s}(i,n).filter(e=>e.t>=s&&e.t<=o):[],c=this._height,d=this._shown("axis",!0),h=d?22:8,u=this._verticalScale(e,a,r,s,o),p=d?this._axisWidth(u):6,g=Math.max(10,t-p-8),m=Math.max(10,c-10-h),_=e=>p+(e-s)/Math.max(1,o-s)*g,f=e=>10+m-(e-u.min)/Math.max(1e-9,u.max-u.min)*m,y=this.options.line??"smooth",b=e=>e.map(e=>({x:_(e.t),y:f(e.v)})),v=`wg-plot-${this._id}`;return se`
      <div class="wrap" @pointerleave=${this._clearHover}>
        <svg
          viewBox="0 0 ${t} ${c}"
          width=${t}
          height=${c}
          role="img"
          aria-label=${this._summary(e,a)}
          @pointermove=${e=>this._onPointer(e,a,s,o,p,g)}
          @pointerdown=${e=>this._onPointer(e,a,s,o,p,g)}
        >
          <defs>
            <clipPath id=${v}>
              <rect
                x=${p}
                y=${8}
                width=${g}
                height=${m+4}
              ></rect>
            </clipPath>
          </defs>
          ${this._renderGrid(u,p,8,t,f,d)}
          <g clip-path=${`url(#${v})`}>
            ${this._renderOtherGoals(e,s,o,_,f)}
            ${this._renderBand(e,s,o,_,f)}
            ${this._renderPlan(e,s,o,_,f)}
            ${this._renderProjection(e,a,_,f)}
            ${this._renderSeries(b(a),b(r),y)}
            ${this._renderPoints(a,_,f,e)}
            ${this._renderGoalLabels(e,s,o,_,f)}
          </g>
          ${this._renderToday(s,o,_,10,m)}
          ${d?this._renderTimeAxis(s,o,_,c):ne}
          ${this._renderCursor(a,_,f,10,m)}
        </svg>
        ${this._renderTooltip(a,e)}
        <table class="sr-only">
          <caption>${l(this.hass,"chart.readings")}</caption>
          <tbody>
            ${a.slice(-12).map(t=>se`<tr>
                <td>${ct(this.hass,t.t,!0)}</td>
                <td>${rt(this.hass,t.v,1)} ${e.unit}</td>
              </tr>`)}
          </tbody>
        </table>
      </div>
    `}_axisWidth(e){const t=Math.max(...e.ticks.map((t,i)=>rt(this.hass,t,e.decimals[i]).length),2);return 14+7*t}_verticalScale(e,t,i,s,o){const a=this.options.y_axis??{},n=[];for(const e of t)n.push(e.v);for(const e of i)n.push(e.v);if(e.goal&&!1!==a.include_goal){const t=this._shown("band",!0)?e.tolerance:0;for(const i of this._planPoints(e.goal,s,o))n.push(Math.max(i.slow,i.fast)+t),n.push(Math.min(i.slow,i.fast)-t)}return n.length||n.push(e.currentWeight??75),jt(n,{min:a.min,max:a.max,mode:"tight"===a.mode?"tight":"nice",ticks:a.ticks??4})}_renderGrid(e,t,i,s,o,a){if(!this._shown("grid",!0))return ne;const n=e.ticks.map((n,r)=>{const l=o(n);return oe`
        <line class="grid" x1=${t} x2=${s-i}
              y1=${l} y2=${l}></line>
        ${a?oe`<text class="axis" x=${t-6} y=${l+3}
                        text-anchor="end">${rt(this.hass,n,e.decimals[r])}</text>`:ne}
      `});return oe`<g>${n}</g>`}_renderBand(e,t,i,s,o){if(!e.goal||!this._shown("band",!0)||e.tolerance<=0&&!e.goal.hasRange)return ne;const a=this._style("band"),n=Math.max(0,e.tolerance),r=this._planPoints(e.goal,t,i),l=r.map(e=>({x:s(e.t),y:o(Math.max(e.slow,e.fast)+n)})),c=r.map(e=>({x:s(e.t),y:o(Math.min(e.slow,e.fast)-n)})),d=function(e,t){if(e.length<2||t.length<2)return"";const i=Nt(e),s=t.slice().reverse().map(e=>`L${Pt(e.x)},${Pt(e.y)}`).join(" ");return`${i} ${s} Z`}(l,c);return d?oe`<path d=${d} fill=${this._colour("band")}
                     fill-opacity=${a.opacity} stroke="none"></path>`:ne}_planPoints(e,t,i){return function(e,t,i,s=48){const o=Math.max(t,e.begin),a=Math.min(i,e.finish);if(a<=o)return[];const n=new Set([o,a]);if(e.slow.percent||e.fast.percent)for(let e=1;e<s;e++)n.add(o+(a-o)*e/s);const r=e.finish-e.begin;for(const t of[e.slow,e.fast])if(t.weeks<e.weeks&&r>0){const i=e.begin+t.weeks/e.weeks*r;i>o&&i<a&&n.add(i)}return[...n].sort((e,t)=>e-t)}(e,t,i).map(t=>{const[i,s]=Ke(e,t);return{t,slow:i,fast:s}})}_renderOtherGoals(e,t,i,s,o){if(!this._shown("goals",!0)||!e.otherGoals.length)return ne;const a=this._style("goals"),n=this._colour("goals"),r=e.otherGoals.map(({summary:e,goal:r})=>{const l=this._planPoints(r,t,i);if(l.length<2)return ne;const c=l[l.length-1],d=c.t===r.finish,h=l.map(e=>({x:s(e.t),y:o(e.slow)}));return oe`
        <path d=${Rt(h,"linear")} fill="none" stroke=${n}
              stroke-width=${a.width} stroke-dasharray=${a.dash||ne}
              stroke-opacity=${a.opacity} stroke-linecap="round"
              data-goal=${e.name}></path>
        ${d?oe`<circle cx=${s(c.t)} cy=${o(c.slow)} r="2.5" fill=${n}
                          fill-opacity=${a.opacity}></circle>`:ne}
      `});return oe`<g>${r}</g>`}_renderGoalLabels(e,t,i,s,o){if(!this._shown("goals",!0)||!e.otherGoals.length)return ne;const a=e.otherGoals.map(({summary:e,goal:a})=>{const n=this._planPoints(a,t,i);if(n.length<2)return ne;const r=n[n.length-1];return oe`<text class="goal-label" x=${s(r.t)-4} y=${o(r.slow)-6}
                       text-anchor="end">${e.name}</text>`});return oe`<g>${a}</g>`}_renderPlan(e,t,i,s,o){if(!e.goal||!this._shown("plan",!0))return ne;const a=e.goal,n=this._style("plan"),r=this._colour("plan"),l=this._planPoints(a,t,i);if(l.length<2)return ne;const c=a.hasRange?[{line:a.slow,key:"slow"},{line:a.fast,key:"fast"}]:[{line:a.slow,key:"slow"}],d=a.finish-a.begin;return oe`${c.map(({line:e,key:t})=>{const i=l.map(e=>({x:s(e.t),y:o(e[t])})),c=a.begin+Math.min(e.weeks,a.weeks)/a.weeks*d,h=Be(e,a.startWeight,e.weeks);return oe`
        <path d=${Rt(i,"linear")} fill="none"
              stroke=${r} stroke-width=${n.width}
              stroke-dasharray=${n.dash||ne}
              stroke-opacity=${n.opacity}
              stroke-linecap="round" data-line=${t}></path>
        <circle cx=${s(c)} cy=${o(h)}
                r=${"slow"===t?3.5:2.5} fill=${r}></circle>
      `})}`}_renderProjection(e,t,i,s){if(!this._shown("projection",!0)||!e.goal||null===e.projectedDate||!t.length)return ne;const o=this._style("projection"),a=t[t.length-1],n=Rt([{x:i(a.t),y:s(a.v)},{x:i(e.projectedDate),y:s(e.goal.targetWeight)}],"linear");return oe`<path d=${n} fill="none" stroke=${this._colour("projection")}
                     stroke-width=${o.width}
                     stroke-dasharray=${o.dash||ne}
                     stroke-linecap="round"></path>`}_renderSeries(e,t,i){const s=this._style("weight"),o=this._style("average"),a=this._shown("average",!0)&&t.length>1;return oe`
      <path d=${Rt(e,i)} fill="none"
            stroke=${this._colour("weight")}
            stroke-width=${s.width}
            stroke-dasharray=${s.dash||ne}
            stroke-opacity=${a?.45*s.opacity:s.opacity}
            stroke-linecap="round" stroke-linejoin="round"></path>
      ${a?oe`<path d=${Rt(t,i)} fill="none"
                      stroke=${this._colour("average")}
                      stroke-width=${o.width}
                      stroke-dasharray=${o.dash||ne}
                      stroke-opacity=${o.opacity}
                      stroke-linecap="round" stroke-linejoin="round"></path>`:ne}
    `}_renderPoints(e,t,i,s){const o=this._style("weight");if(!this._shown("points",!0)||o.point_size<=0)return ne;const a=Math.ceil(e.length/120),n=this._colour("weight"),r=e.filter((t,i)=>i%a===0||i===e.length-1).map(e=>{const a=Ut(s.goal,e.t)&&Math.abs(Ve(s.goal,e.t,e.v))>s.tolerance;return oe`<circle cx=${t(e.t)} cy=${i(e.v)} r=${o.point_size}
                           fill=${a?"var(--card-background-color, #fff)":n}
                           stroke=${n} stroke-width="1.5"></circle>`});return oe`<g>${r}</g>`}_renderToday(e,t,i,s,o){const a=Date.now();return!this._shown("today",!0)||a<e||a>t?ne:oe`<line class="today" x1=${i(a)} x2=${i(a)}
                     y1=${s} y2=${s+o}></line>`}_renderTimeAxis(e,t,i,s){const o=this._width<260?2:this._width<420?3:5,a=[];for(let n=0;n<=o;n++){const r=e+(t-e)*n/o,l=0===n?"start":n===o?"end":"middle";a.push(oe`<text class="axis" x=${i(r)} y=${s-6}
                  text-anchor=${l}>${ct(this.hass,r)}</text>`)}return oe`<g>${a}</g>`}_renderCursor(e,t,i,s,o){if(null===this._hover||!e[this._hover])return ne;const a=e[this._hover];return oe`
      <line class="cursor" x1=${t(a.t)} x2=${t(a.t)}
            y1=${s} y2=${s+o}></line>
      <circle cx=${t(a.t)} cy=${i(a.v)} r="5" fill="none"
              stroke=${this._colour("weight")} stroke-width="2"></circle>
    `}_renderTooltip(e,t){if(null===this._hover||!e[this._hover])return ne;const i=e[this._hover],s=Ut(t.goal,i.t)?Ve(t.goal,i.t,i.v):null;return se`<div
      class=${zt({tooltip:!0,right:this._hover>e.length/2})}
      role="status"
    >
      <strong>${rt(this.hass,i.v,1)} ${t.unit}</strong>
      <span>${ct(this.hass,i.t,!0)}</span>
      ${null===s?ne:se`<span
            >${l(this.hass,"chart.vs_plan",{value:`${s>0?"+":""}${rt(this.hass,s,1)}`,unit:t.unit})}</span
          >`}
    </div>`}_onPointer(e,t,i,s,o,a){if(!t.length)return;const n=e.currentTarget.getBoundingClientRect(),r=(e.clientX-n.left-o)/Math.max(1,a),l=function(e,t){if(0===e.length)return-1;let i=0,s=1/0;for(let o=0;o<e.length;o++){const a=Math.abs(e[o].t-t);a<s&&(s=a,i=o)}return i}(t,i+Math.min(1,Math.max(0,r))*(s-i));l!==this._hover&&(this._hover=l)}_summary(e,t){const i=d(this.hass),s=e.unit,o=[i("chart.summary_readings",{count:t.length}),null===e.currentWeight?i("chart.summary_no_weight"):i("chart.summary_current",{value:rt(this.hass,e.currentWeight,1),unit:s})];return null!==e.deviation&&o.push(i(e.deviation>=0?"chart.summary_above":"chart.summary_below",{value:rt(this.hass,Math.abs(e.deviation),1),unit:s})),e.goal&&o.push(i("chart.summary_plan",{start:rt(this.hass,e.goal.startWeight,1),target:rt(this.hass,e.goal.targetWeight,1),unit:s})),o.join(", ")}};Ht.styles=b`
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
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
  `,p([Se({attribute:!1})],Ht.prototype,"hass",void 0),p([Se({attribute:!1})],Ht.prototype,"model",void 0),p([Se({attribute:!1})],Ht.prototype,"measurements",void 0),p([Se({attribute:!1})],Ht.prototype,"options",void 0),p([Se({type:Boolean})],Ht.prototype,"loading",void 0),p([Ee()],Ht.prototype,"_width",void 0),p([Ee()],Ht.prototype,"_hover",void 0),Ht=p([ke("wg-chart")],Ht);let It=class extends we{constructor(){super(...arguments),this.open=!1,this._error=null}render(){const e=this.model;if(!e||!this.hass)return ne;const t=e.context.entities,i=e.goalMode,s="percent"===e.rateUnit,o=s?"%/w":`${e.unit}/w`,a=s?t.rate_percent_per_week:t.rate_per_week,n=s?t.rate_percent_per_week_fast:t.rate_per_week_fast,r=e.goals.find(e=>e.active);return t.active_goal&&!r?se`
        <details ?open=${this.open}>
          <summary>
            <ha-icon icon="mdi:target"></ha-icon>
            <span>${l(this.hass,"goal.title")}</span>
          </summary>
          <p class="hint muted">${l(this.hass,"goal.none")}</p>
        </details>
      `:se`
      <details ?open=${this.open}>
        <summary>
          <ha-icon icon="mdi:target"></ha-icon>
          <span>${l(this.hass,"goal.title")}</span>
          ${r?se`<span class="muted">${r.name}</span>`:ne}
        </summary>
        <div class="grid">
          ${this._numberRow(t.start_weight,e.unit,!1)}
          ${this._numberRow(t.target_weight,e.unit,"rate"===i)}
          ${"target"===i?ne:this._unitRow(t.rate_unit)}
          ${this._numberRow(a,o,"target"===i)}
          ${"target"===i?ne:this._numberRow(n,o,!1)}
          ${this._dateRow(t.start_date,!1)}
          ${this._dateRow(t.end_date,"open_end"===i)}
          ${this._numberRow(t.tolerance,e.unit,!1)}
          ${this._numberRow(t.overdue_days,it(this.hass,t.overdue_days,"unit_of_measurement")??"d",!1)}
        </div>
        ${null===i?ne:se`<p id="derived" class="hint muted">
              ${l(this.hass,"goal.derived_hint")}
            </p>`}
        ${this._error?se`<div class="error" role="alert">${this._error}</div>`:ne}
      </details>
    `}_numberRow(e,t,i){if(!e||!this.hass)return ne;const s=this.hass.states[e];if(!s)return ne;const o=(it(this.hass,e,"min")??0)<0,a=Number(s.state),n=""!==s.state.trim()&&Number.isFinite(a)?nt(this.hass,a):"";return se`<label class="field">
      <span class="muted">
        ${h(this.hass,e,this.model?.context.name)}
        ${i?se`<span class="tag">${l(this.hass,"goal.derived")}</span>`:ne}
      </span>
      <span class="input">
        <input
          class="number"
          type="text"
          inputmode=${o?"text":"decimal"}
          autocomplete="off"
          .value=${n}
          ?disabled=${i||"unavailable"===s.state}
          aria-describedby=${i?"derived":ne}
          @change=${t=>this._setNumber(e,t.target.value)}
        />
        <span class="unit muted">${t}</span>
      </span>
    </label>`}_dateRow(e,t){if(!e||!this.hass?.states[e])return ne;const i=this.hass.states[e];return se`<label class="field">
      <span class="muted"
        >${h(this.hass,e,this.model?.context.name)}
        ${t?se`<span class="tag">${l(this.hass,"goal.derived")}</span>`:ne}</span
      >
      <span class="input">
        <input
          type="date"
          .value=${"unknown"===i.state||"unavailable"===i.state?"":i.state}
          ?disabled=${t||"unavailable"===i.state}
          aria-describedby=${t?"derived":ne}
          @change=${t=>this._setDate(e,t.target.value)}
        />
      </span>
    </label>`}_unitRow(e){if(!e||!this.hass?.states[e])return ne;const t=this.hass,i=t.states[e],s="percent"===i.state?"percent":"kg";return se`<label class="field">
      <span class="muted">${h(t,e,this.model?.context.name)}</span>
      <span class="input">
        <select
          .value=${s}
          ?disabled=${"unavailable"===i.state}
          @change=${t=>this._setOption(e,t.target.value)}
        >
          <option value="kg" ?selected=${"kg"===s}>
            ${l(t,"goal.unit_kg",{unit:this.model?.unit??"kg"})}
          </option>
          <option value="percent" ?selected=${"percent"===s}>
            ${l(t,"goal.unit_percent")}
          </option>
        </select>
      </span>
    </label>`}async _setOption(e,t){if(this.hass)try{await this.hass.callService("select","select_option",{option:t},{entity_id:e}),this._error=null}catch(e){this._error=await $t(this.hass,e)}}async _setNumber(e,t){const i=at(t);if(this.hass&&null!==i)try{await this.hass.callService("number","set_value",{value:i},{entity_id:e}),this._error=null}catch(e){this._error=await $t(this.hass,e)}}async _setDate(e,t){if(this.hass&&t)try{await this.hass.callService("date","set_value",{date:t},{entity_id:e}),this._error=null}catch(e){this._error=await $t(this.hass,e)}}};It.styles=[De,b`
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
    `],p([Se({attribute:!1})],It.prototype,"hass",void 0),p([Se({attribute:!1})],It.prototype,"model",void 0),p([Se({type:Boolean})],It.prototype,"open",void 0),p([Ee()],It.prototype,"_error",void 0),It=p([ke("wg-goal-editor")],It);let Gt=class extends we{constructor(){super(...arguments),this._draft=null,this._error=null,this._busy=!1,this._open=()=>{const e=this.hass,t=this.model?.currentWeight??null;this._draft={name:"",mode:"target",unit:"kg",startDate:Le(e?.config?.time_zone),startWeight:null===t?"":nt(e,t),endDate:"",target:"",rate:"",rateFast:"",activate:!0},this._error=null},this._close=()=>{this._draft=null,this._error=null},this._submit=async t=>{t.preventDefault();const i=this.hass,s=this._draft,o=this.model?.context.target;if(!i||!s||!o)return;const a=d(i),n="rate"!==s.mode,r="target"!==s.mode,l="open_end"!==s.mode,c=at(s.target),h=at(s.rate),u=s.rateFast.trim()?at(s.rateFast):null,p=s.startWeight.trim()?at(s.startWeight):null;if(l&&!s.endDate||n&&null===c||r&&null===h||s.rateFast.trim()&&null===u||s.startWeight.trim()&&null===p)return void(this._error=a("goals.form.incomplete"));const g={name:s.name,goal_mode:s.mode,activate:s.activate};if(l&&(g.end_date=s.endDate),n&&(g.target_weight=c),r){const e="percent"===s.unit?"rate_percent_per_week":"rate_per_week";g[e]=h,null!==u&&(g[`${e}_fast`]=u)}s.startDate&&(g.start_date=s.startDate),null!==p&&(g.start_weight=p),this._busy=!0;try{await i.callService(e,"create_goal",g,{entity_id:o}),this._close()}catch(e){this._error=await $t(i,e)}finally{this._busy=!1}}}render(){const e=this.hass,t=this.model;if(!e||!t?.context.target)return ne;const i=d(e),s=this._draft;if(!s)return se`<button class="control open" @click=${this._open}>
        <ha-icon icon="mdi:plus"></ha-icon>
        <span>${i("goals.new")}</span>
      </button>`;const o=t.unit,a="rate"!==s.mode,n="target"!==s.mode,r="open_end"!==s.mode,l="percent"===s.unit?"%":o,c=(e,t,i=!1)=>se`<label class="field">
      <span class="muted">${t}</span>
      <input
        type="text"
        inputmode=${i?"text":"decimal"}
        autocomplete="off"
        .value=${s[e]}
        @input=${t=>this._set(e,t.target.value)}
      />
    </label>`,h=(t,i)=>se`<label class="field">
      <span class="muted">${i}</span>
      <input
        type="date"
        class=${e.themes?.darkMode?"dark":""}
        .value=${s[t]}
        @input=${e=>this._set(t,e.target.value)}
      />
    </label>`;return se`
      <form class="form" @submit=${this._submit} novalidate>
        <label class="field wide">
          <span class="muted">${i("goals.form.name")}</span>
          <input
            type="text"
            autocomplete="off"
            .value=${s.name}
            @input=${e=>this._set("name",e.target.value)}
          />
        </label>
        <label class="field wide">
          <span class="muted">${i("goals.form.mode")}</span>
          <select
            .value=${s.mode}
            @change=${e=>this._set("mode",e.target.value)}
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
        ${h("startDate",i("goals.form.start_date"))}
        ${c("startWeight",i("goals.form.start_weight",{unit:o}))}
        ${r?h("endDate",i("goals.form.end_date")):ne}
        ${a?c("target",i("goals.form.target_weight",{unit:o})):ne}
        ${n?se`<label class="field wide">
                <span class="muted">${i("goals.form.unit")}</span>
                <select
                  .value=${s.unit}
                  @change=${e=>this._set("unit",e.target.value)}
                >
                  <option value="kg" ?selected=${"kg"===s.unit}>
                    ${i("goal.unit_kg",{unit:o})}
                  </option>
                  <option value="percent" ?selected=${"percent"===s.unit}>
                    ${i("goal.unit_percent")}
                  </option>
                </select>
              </label>
              ${c("rate",i("goals.form.rate",{unit:l}),!0)}
              ${c("rateFast",i("goals.form.rate_fast",{unit:l}),!0)}`:ne}
        <label class="check wide">
          <input
            type="checkbox"
            .checked=${s.activate}
            @change=${e=>this._set("activate",e.target.checked)}
          />
          <span>${i("goals.form.activate")}</span>
        </label>
        ${this._error?se`<div class="error wide" role="alert">${this._error}</div>`:ne}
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
    `}_set(e,t){this._draft&&(this._draft={...this._draft,[e]:t})}};Gt.styles=[De,b`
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
    `],p([Se({attribute:!1})],Gt.prototype,"hass",void 0),p([Se({attribute:!1})],Gt.prototype,"model",void 0),p([Ee()],Gt.prototype,"_draft",void 0),p([Ee()],Gt.prototype,"_error",void 0),p([Ee()],Gt.prototype,"_busy",void 0),Gt=p([ke("wg-new-goal")],Gt);const Lt=`/config/integrations/integration/${e}`;let Bt=class extends we{constructor(){super(...arguments),this._error=null,this._navigate=e=>{e.ctrlKey||e.metaKey||e.shiftKey||0!==e.button||(e.preventDefault(),history.pushState(null,"",Lt),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}}render(){const e=this.model,t=this.hass;if(!e||!t||!e.context.entities.active_goal)return ne;const i=[...e.goals].reverse();return se`
      <details>
        <summary>
          <ha-icon icon="mdi:flag-checkered"></ha-icon>
          <span>${l(t,"goals.title")}</span>
          <span class="count muted">${i.length}</span>
        </summary>
        <wg-new-goal .hass=${t} .model=${e}></wg-new-goal>
        ${i.length?se`<ul>
              ${i.map(e=>this._renderGoal(e))}
            </ul>`:se`<p class="hint muted">${l(t,"goals.empty")}</p>`}
        ${this._error?se`<div class="error" role="alert">${this._error}</div>`:ne}
        <p class="hint muted">
          <a href=${Lt} @click=${this._navigate}
            >${l(t,"goals.manage")}</a
          >
        </p>
      </details>
    `}_renderGoal(e){const t=this.hass,i=this.model?.unit??"kg";return se`<li class=${e.active?"active":""}>
      <div class="line">
        <span class="name">
          ${e.name}
          ${e.active?se`<span class="tag">${l(t,"goals.active")}</span>`:ne}
        </span>
        ${this._renderOutcome(e)}
      </div>
      <div class="line">
        <span class="muted details">
          <span class="nowrap">${this._period(e)}</span>
          <span class="nowrap"
            >${rt(t,e.startWeight,1)} →
            ${this._targets(e)} ${i}</span
          >
        </span>
        ${e.active?ne:se`<button class="control small" @click=${()=>this._activate(e)}>
              ${l(t,"goals.activate")}
            </button>`}
      </div>
    </li>`}_targets(e){const t=this.hass,i=rt(t,e.targetWeight,1);return null===e.targetWeightFast?i:`${i} … ${rt(t,e.targetWeightFast,1)}`}_period(e){const t=this.hass,i=t?.config?.time_zone??"UTC",s=e=>ct(t,e?Ge(e,i):null,!0),o=null===e.endDateFast?s(e.endDate):`${s(e.endDateFast)} … ${s(e.endDate)}`;return`${s(e.startDate)} – ${o}`}_renderOutcome(e){const t=this.hass,i=e.result;if(i){const e=i.reached?"goals.reached":"goals.missed";return se`<span class="outcome ${i.reached?"reached":""}">
        <ha-icon
          icon=${i.reached?"mdi:check-circle-outline":"mdi:close-circle-outline"}
        ></ha-icon>
        ${l(t,e,{value:rt(t,i.weight,1),unit:this.model?.unit??"kg"})}
      </span>`}const s=Le(t.config?.time_zone);let o="goals.running";return e.startDate&&s<e.startDate?o="goals.planned":e.endDate&&s>e.endDate&&(o="goals.no_reading"),se`<span class="outcome muted">${l(t,o)}</span>`}async _activate(e){const t=this.model?.context.entities.active_goal;if(this.hass&&t)try{await this.hass.callService("select","select_option",{option:e.name},{entity_id:t}),this._error=null}catch(e){this._error=await $t(this.hass,e)}}};Bt.styles=[De,b`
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
    `],p([Se({attribute:!1})],Bt.prototype,"hass",void 0),p([Se({attribute:!1})],Bt.prototype,"model",void 0),p([Ee()],Bt.prototype,"_error",void 0),Bt=p([ke("wg-goals")],Bt);let Zt=class extends we{constructor(){super(...arguments),this.name="",this.compact=!1,this.passive=!1,this._openStatus=()=>{const e=this.model?.context.entities.status;e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}}render(){const e=this.model;if(!e)return ne;const t=e.status,i=s(e);if(this.compact)return se`
        <div class="compact">
          <span class="name" title=${this.name}>${this.name}</span>
          ${null===e.currentWeight?ne:se`<span class="now" style=${`color:${i}`}
                >${rt(this.hass,e.currentWeight,1)}
                ${e.unit}</span
              >`}
        </div>
      `;const a=u(this.hass,Xe(this.hass,e.context.entities.status))||t,n=se`
      <ha-icon icon=${o[t]??"mdi:information-outline"}></ha-icon>
      <span>${a}</span>
    `;return se`
      <div class="header">
        <div class="badge" style=${`background:${i}`}>
          <ha-icon icon=${this.icon??"mdi:scale-bathroom"}></ha-icon>
        </div>
        <div class="titles">
          <span class="name" title=${this.name}>${this.name}</span>
          ${e.endDate?se`<span class="muted sub"
                >${l(this.hass,"header.until",{date:u(this.hass,Xe(this.hass,e.context.entities.end_date))||e.endDate})}</span
              >`:ne}
        </div>
        ${this.passive?se`<span class="status" style=${`color:${i}`}>${n}</span>`:se`<button
              class="status"
              style=${`color:${i}`}
              @click=${this._openStatus}
              aria-label=${l(this.hass,"header.status",{status:a})}
            >
              ${n}
            </button>`}
      </div>
    `}};Zt.styles=[De,b`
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
    `],p([Se({attribute:!1})],Zt.prototype,"hass",void 0),p([Se({attribute:!1})],Zt.prototype,"model",void 0),p([Se()],Zt.prototype,"name",void 0),p([Se()],Zt.prototype,"icon",void 0),p([Se({type:Boolean})],Zt.prototype,"compact",void 0),p([Se({type:Boolean})],Zt.prototype,"passive",void 0),Zt=p([ke("wg-header")],Zt);let qt=class extends we{constructor(){super(...arguments),this.passive=!1}render(){const e=this.model;if(!e||!this.hass)return ne;const t=d(this.hass),i=s(e),o=se`
      <span class="number"
        >${rt(this.hass,e.currentWeight,1)}</span
      >
      <span class="unit muted">${e.unit}</span>
    `;return se`
      <div class="hero">
        ${this.passive?se`<span class="value">${o}</span>`:se`<button
              class="value"
              @click=${()=>this._more(e.context.entities.weight)}
            >
              ${o}
            </button>`}
        ${null===e.deviation?ne:se`<div class="deviation" style=${`color:${i}`}>
              <ha-icon
                icon=${e.deviation>0?"mdi:arrow-up":e.deviation<0?"mdi:arrow-down":"mdi:equal"}
              ></ha-icon>
              <span>
                ${0===e.deviation?t("hero.on_plan"):`${rt(this.hass,Math.abs(e.deviation),1)} ${e.unit} ${e.deviation>0?t("hero.above_plan"):t("hero.below_plan")}`}
              </span>
            </div>`}
      </div>
    `}_more(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}};qt.styles=[De,b`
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
    `],p([Se({attribute:!1})],qt.prototype,"hass",void 0),p([Se({attribute:!1})],qt.prototype,"model",void 0),p([Se({type:Boolean})],qt.prototype,"passive",void 0),qt=p([ke("wg-hero")],qt);let Kt=class extends we{render(){const e=this.model;if(!e||null===e.weightProgress&&null===e.timeProgress)return ne;const t=s(e,"on_track");return se`
      ${this._bar(l(this.hass,"progress.weight"),e.weightProgress,t)}
      ${this._bar(l(this.hass,"progress.time"),e.timeProgress,"var(--secondary-text-color, #727272)")}
    `}_bar(e,t,i){if(null===t)return se`<div class="line">
        <span class="label muted">${e}</span>
        <span class="track"></span>
        <span class="value muted">–</span>
      </div>`;const s=Math.min(100,Math.max(0,t));return se`<div class="line">
      <span class="label muted">${e}</span>
      <span
        class="track"
        role="progressbar"
        aria-label=${l(this.hass,"progress.aria",{label:e})}
        aria-valuenow=${Math.round(s)}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <span class="fill" style=${`width:${s}%;background:${i}`}></span>
      </span>
      <span class="value">${rt(this.hass,s,0)}%</span>
    </div>`}};Kt.styles=[De,b`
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
    `],p([Se({attribute:!1})],Kt.prototype,"hass",void 0),p([Se({attribute:!1})],Kt.prototype,"model",void 0),Kt=p([ke("wg-progress")],Kt);let Vt=class extends mt{constructor(){super(...arguments),this._gestures=new bt({enabled:()=>_t(this._config),hold:()=>ft(this._config?.hold_action),doubleTap:()=>ft(this._config?.double_tap_action),fire:e=>this._fireAction(e)})}static getStubConfig(e,i){const s=i.find(e=>e.endsWith("_status"));return{type:`custom:${t}`,entity:s??i[0]}}static async getConfigElement(){return await Promise.resolve().then(function(){return ai}),document.createElement(`${t}-editor`)}chartOptions(){const e=this._config??{},t={source:e.source,range:e.range,average:e.average,line:e.line,height:e.height,y_axis:e.y_axis,show:e.show,styles:e.styles},i=e.chart??{};return{...t,...i,y_axis:{...t.y_axis??{},...i.y_axis??{}},show:{...t.show??{},...i.show??{}},styles:{...t.styles??{},...i.styles??{}}}}needsMeasurements(){return!1!==this._config?.show_chart}disconnectedCallback(){super.disconnectedCallback(),this._gestures.reset()}_fireAction(e){if(!this._config)return;const t=this._config.entity??this._model?.context.target;this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{...this._config,entity:t},action:e},bubbles:!0,composed:!0}))}getCardSize(){let e=2;return!1!==this._config?.show_chart&&(e+=3),!1!==this._config?.show_progress&&(e+=1),!1!==this._config?.show_record&&(e+=1),!1!==this._config?.show_goals&&(e+=1),e}render(){const e=this.missingGoalMessage();if(e)return this.renderProblem(e);const t=this._model,i=this._config;if(!t||!i||!this.hass)return se`<ha-card></ha-card>`;const s=!1!==i.show_chart,o=!1!==i.show_record,a=_t(i),n=function(e){return!!_t(e)&&(void 0===e.tap_action||ft(e.tap_action)||ft(e.hold_action)||ft(e.double_tap_action))}(i),r=this._gestures;return se`
      <ha-card
        class=${n?"actionable":""}
        role=${n?"button":ne}
        tabindex=${n?"0":ne}
        aria-label=${n?i.name??t.context.name:ne}
        @pointerdown=${r.down}
        @pointermove=${r.move}
        @pointerup=${r.up}
        @pointercancel=${r.cancel}
        @contextmenu=${r.contextMenu}
        @keydown=${r.key}
      >
        <div class="content">
          ${!1===i.show_header?ne:se`<wg-header
                .hass=${this.hass}
                .model=${t}
                .name=${i.name??t.context.name}
                .icon=${i.icon}
                ?compact=${"compact"===i.header}
                ?passive=${a}
              ></wg-header>`}

          ${!1===i.show_hero?ne:se`<wg-hero
                .hass=${this.hass}
                .model=${t}
                ?passive=${a}
              ></wg-hero>`}

          ${!1===i.show_badges?ne:se`<wg-badges
                .hass=${this.hass}
                .model=${t}
                .badges=${i.badges}
                ?passive=${a}
              ></wg-badges>`}

          ${s?se`
                ${this._fetchError?se`<div class="notice" role="alert">${this._fetchError}</div>`:ne}
                <wg-chart
                  .hass=${this.hass}
                  .model=${t}
                  .measurements=${this._measurements}
                  .options=${this.chartOptions()}
                  .loading=${this._loading}
                ></wg-chart>
              `:ne}

          ${!1===i.show_progress?ne:se`<wg-progress .hass=${this.hass} .model=${t}></wg-progress>`}

          ${o?se`<wg-actions
                .hass=${this.hass}
                .model=${t}
                .showRecord=${!1!==i.show_record}
                .showRecordDate=${!1!==i.show_record_date}
              ></wg-actions>`:ne}

          ${!1===i.show_goal_editor?ne:se`<wg-goal-editor
                .hass=${this.hass}
                .model=${t}
                .open=${"no_goal"===t.status}
              ></wg-goal-editor>`}

          ${!1===i.show_goals?ne:se`<wg-goals .hass=${this.hass} .model=${t}></wg-goals>`}
        </div>
      </ha-card>
    `}};Vt.styles=[De,b`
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
    `],Vt=p([ke(t)],Vt),window.customCards=window.customCards??[];const Yt=navigator.language||"en",Xt=[{type:t,name:c(Yt,"picker.card_name"),description:c(Yt,"picker.card_description"),preview:!0,documentationURL:"https://github.com/julezdean/ha-weight-goal"}];for(const e of Xt)window.customCards.some(t=>t.type===e.type)||window.customCards.push(e);let Jt;function Qt(t,i){if("source"===i)return l(t,"badge.source.sensor");const s=`component.${e}.entity.sensor.${i}.name`,o=t?.localize?.(s);if("string"==typeof o&&o)return o;for(const s of["number","date"]){const o=t?.localize?.(`component.${e}.entity.${s}.${i}.name`);if("string"==typeof o&&o)return o}return i}function ei(e,t){return[{name:"",type:"grid",schema:["show_header","show_hero","show_badges","show_chart","show_progress",...t.manual?["show_record"]:[],...t.manual&&t.record?["show_record_date"]:[],"show_goal_editor","show_goals"].map(e=>({name:e,selector:{boolean:{}}}))},{name:"header",selector:{select:{mode:"dropdown",options:[{value:"full",label:e("editor.header_full")},{value:"compact",label:e("editor.header_compact")}]}}}]}function ti(e){return[{name:"",type:"grid",schema:[{name:"source",selector:{select:{mode:"dropdown",options:[{value:"measurements",label:e("editor.source_measurements")},{value:"history",label:e("editor.source_history")}]}}},{name:"range",selector:{select:{mode:"dropdown",custom_value:!0,options:[{value:"goal",label:e("editor.range_goal")},{value:"30",label:e("editor.range_30")},{value:"90",label:e("editor.range_90")},{value:"365",label:e("editor.range_365")},{value:"all",label:e("editor.range_all")}]}}},{name:"line",selector:{select:{mode:"dropdown",options:[{value:"smooth",label:e("editor.line_smooth")},{value:"linear",label:e("editor.line_linear")},{value:"step",label:e("editor.line_step")}]}}},{name:"average",selector:{number:{min:0,max:60,step:1,mode:"box",unit_of_measurement:"d"}}},{name:"height",selector:{number:{min:100,max:500,step:10,mode:"box",unit_of_measurement:"px"}}}]},{name:"y_axis",type:"expandable",title:e("editor.y_axis"),schema:[{name:"",type:"grid",schema:[{name:"mode",selector:{select:{mode:"dropdown",options:[{value:"nice",label:e("editor.mode_nice")},{value:"tight",label:e("editor.mode_tight")}]}}},{name:"include_goal",selector:{boolean:{}}},{name:"min",selector:{number:{min:0,max:500,step:.5,mode:"box"}}},{name:"max",selector:{number:{min:0,max:500,step:.5,mode:"box"}}},{name:"ticks",selector:{number:{min:2,max:10,step:1,mode:"box"}}}]}]},{name:"show",type:"expandable",title:e("editor.layers"),schema:[{name:"",type:"grid",schema:[{name:"band",selector:{boolean:{}}},{name:"plan",selector:{boolean:{}}},{name:"goals",selector:{boolean:{}}},{name:"average",selector:{boolean:{}}},{name:"projection",selector:{boolean:{}}},{name:"points",selector:{boolean:{}}},{name:"today",selector:{boolean:{}}},{name:"grid",selector:{boolean:{}}},{name:"axis",selector:{boolean:{}}}]}]}]}console.info("%c WEIGHT-GOAL-CARD %c 0.12.0-beta.2 ","color:#fff;background:#03a9f4;font-weight:700","color:#03a9f4;background:#fff;font-weight:700");const ii={device_id:"editor.device",name:"editor.name",icon:"editor.icon",badges:"editor.badges",source:"editor.source",range:"editor.range",line:"editor.line",average:"editor.average",height:"editor.height",mode:"editor.mode",include_goal:"editor.include_goal",min:"editor.min",max:"editor.max",ticks:"editor.ticks",band:"editor.band",plan:"editor.plan",projection:"editor.projection",goals:"editor.goals",points:"editor.points",today:"editor.today",grid:"editor.grid",axis:"editor.axis",show_header:"editor.show_header",header:"editor.header",show_hero:"editor.show_hero",show_badges:"editor.show_badges",show_chart:"editor.show_chart",show_progress:"editor.show_progress",show_record:"editor.show_record",show_record_date:"editor.show_record_date",show_goal_editor:"editor.show_goal_editor",show_goals:"editor.show_goals",tap_action:"editor.tap_action",hold_action:"editor.hold_action",double_tap_action:"editor.double_tap_action"},si={device_id:"editor.device_help",badges:"editor.badges_help",source:"editor.source_help",average:"editor.average_help",range:"editor.range_help",mode:"editor.mode_help",include_goal:"editor.include_goal_help",min:"editor.axis_bound_help",max:"editor.axis_bound_help",tap_action:"editor.tap_action_help"};let oi=class extends we{constructor(){super(...arguments),this._ready=!1,this._changed=e=>{e.stopPropagation();const t={...e.detail.value},i=t.device_id;if(delete t.device_id,i&&i!==this._entityDevice()){const e=this.hass?Oe(this.hass,{device_id:i}).target:void 0;e?t.entity=e:t.device_id=i}"string"==typeof t.range&&/^\d+$/.test(t.range)&&(t.range=Number(t.range));const s=(this._config?.badges??[]).filter(e=>"object"==typeof e);s.length&&(t.badges=[...t.badges??[],...s]),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}}setConfig(e){this._config=e}connectedCallback(){super.connectedCallback(),(Jt||(Jt=(async()=>{if(customElements.get("ha-form"))return;const e=await(window.loadCardHelpers?.());if(!e)return;const t=e.createCardElement({type:"entities",entities:[]}).constructor.getConfigElement;t&&await t()})().catch(()=>{})),Jt).then(()=>{this._ready=!0})}_schema(){const t=d(this.hass);return[{name:"device_id",required:!0,selector:{device:{integration:e}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},(i=this.hass,{name:"badges",selector:{select:{multiple:!0,mode:"list",options:xt.map(e=>({value:e,label:Qt(i,e)}))}}}),{name:"",type:"expandable",title:t("editor.sections"),schema:ei(t,{manual:this._manualOffered(),record:!1!==this._config?.show_record})},{name:"",type:"expandable",title:t("editor.chart"),schema:ti(t)},{name:"",type:"expandable",title:t("editor.interactions"),schema:[{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}]}];var i}_manualOffered(){if(!this.hass||!this._config)return!1;const e=Oe(this.hass,this._config).entities.manual_weight,t=e?this.hass.states[e]:void 0;return!!t&&"unavailable"!==t.state}render(){return this.hass&&this._config?this._ready||customElements.get("ha-form")?se`
      <ha-form
        .hass=${this.hass}
        .data=${this._defaults()}
        .schema=${this._schema()}
        .computeLabel=${e=>function(e,t){const i=ii[t.name];return i?l(e,i):t.title??t.name}(this.hass,e)}
        .computeHelper=${e=>function(e,t){const i=si[t.name];return i?l(e,i):void 0}(this.hass,e)}
        @value-changed=${this._changed}
      ></ha-form>
    `:se`<p class="fallback">
        ${l(this.hass,"editor.loading")}
      </p>`:ne}_defaults(){const e=this._config;return{show_header:!0,header:"full",show_hero:!0,show_badges:!0,show_chart:!0,show_progress:!0,show_record:!0,show_record_date:!0,show_goal_editor:!0,show_goals:!0,source:"measurements",range:"goal",line:"smooth",average:7,...e,device_id:e.device_id??this._entityDevice(),badges:(e.badges??kt).filter(e=>"string"==typeof e),y_axis:{mode:"nice",include_goal:!0,...e.y_axis??{}},show:{band:!0,plan:!0,goals:!0,average:!0,projection:!0,points:!0,today:!0,grid:!0,axis:!0,...e.show??{}}}}_entityDevice(){const e=this._config?.entity;return e&&this.hass?.entities?.[e]?.device_id||void 0}};oi.styles=b`
    .fallback {
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }
  `,p([Se({attribute:!1})],oi.prototype,"hass",void 0),p([Ee()],oi.prototype,"_config",void 0),p([Ee()],oi.prototype,"_ready",void 0),oi=p([ke(`${t}-editor`)],oi);var ai=Object.freeze({__proto__:null,get WeightGoalCardEditor(){return oi}});
