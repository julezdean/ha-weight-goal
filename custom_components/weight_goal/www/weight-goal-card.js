/*! weight-goal-card 0.12.0-beta.3 | MIT | https://github.com/julezdean/ha-weight-goal */
const t="weight_goal",e="weight-goal-card",i={no_goal:"var(--disabled-text-color, #9e9e9e)",upcoming:"var(--secondary-text-color, #727272)",on_track:"var(--primary-color, #03a9f4)",ahead:"var(--success-color, #43a047)",behind:"var(--warning-color, #ffa726)",reached:"var(--success-color, #43a047)",ended:"var(--secondary-text-color, #727272)"};function s(t,e="no_goal"){return"ahead"===t.status&&t.hasRange?"var(--purple-color, #926bc7)":i[t.status]??i[e]}const a={no_goal:"mdi:target-variant",upcoming:"mdi:calendar-clock",on_track:"mdi:check-circle-outline",ahead:"mdi:rocket-launch-outline",behind:"mdi:alert-circle-outline",reached:"mdi:flag-checkered",ended:"mdi:calendar-check-outline"},o=new Set(["unavailable","unknown"]),n={"picker.card_name":"Weight goal","picker.card_description":"Weight against the planned trajectory, with the chart, the progress bars and the actions of one Road to Weight Goal entry.","card.fallback_name":"Weight goal","card.no_entities":"No Road to Weight Goal entities found for {anchor}. Point `entity` at one entity of the goal, for example sensor.<name>_status.","card.no_target":"This goal has no sensor entity, so actions and readings cannot be loaded.","card.load_failed":"Could not load the readings.","chart.loading":"Loading…","chart.empty":"No readings and no goal yet","chart.readings":"Readings","chart.vs_plan":"{value} {unit} vs plan","chart.summary_readings":"{count} readings","chart.summary_no_weight":"no current weight","chart.summary_current":"currently {value} {unit}","chart.summary_above":"{value} {unit} above plan","chart.summary_below":"{value} {unit} below plan","chart.summary_plan":"plan from {start} to {target} {unit}","header.until":"Until {date}","header.status":"Status: {status}","hero.above_plan":"above plan","hero.below_plan":"below plan","hero.on_plan":"on plan","badges.no_reading":"No reading yet","badge.source.manual":"Entered by hand","badge.source.sensor":"From the scale","badge.source.service":"From an automation","badge.source.import":"Imported","badge.source.statistics":"Daily average","actions.save":"Save reading","actions.enter_number":"Enter a number first.","actions.failed":"That did not work. Check the Home Assistant log for details.","actions.weight_input":"Weight in {unit}","actions.date_input":"Day of the reading","actions.future_date":"A reading can only be from today or an earlier day.","goal.title":"Goal","goal.derived":"calculated","goal.derived_hint":"Calculated values follow from the others. Change how the goal is defined under Change goal on the integration page to set them directly.","goal.unit_kg":"{unit} per week","goal.unit_percent":"% per week","goal.none":"No goal is active. Pick one in the goal list, or add one there with New goal.","goals.title":"Goals","goals.empty":"No goals yet.","goals.manage":"Change or delete goals on the integration page","goals.active":"active","goals.activate":"Activate","goals.reached":"Reached at {value} {unit}","goals.missed":"Ended at {value} {unit}","goals.planned":"Not started","goals.running":"Running","goals.no_reading":"No reading in its period","goals.new":"New goal","goals.form.name":"Name","goals.form.mode":"Define the goal by","goals.form.mode_target":"Target weight and end date","goals.form.mode_rate":"Change per week and end date","goals.form.mode_open_end":"Target weight and change per week","goals.form.unit":"Unit of the change","goals.form.start":"Start","goals.form.start_custom":"Other start…","goals.form.start_date":"Start date","goals.form.start_weight":"Start weight in {unit}","goals.form.end_date":"End date","goals.form.target_weight":"Target weight in {unit}","goals.form.rate":"Change per week in {unit}","goals.form.rate_fast":"Range up to, in {unit} (optional)","goals.form.activate":"Make it the active goal","goals.form.save":"Add goal","goals.form.cancel":"Cancel","goals.form.incomplete":"Fill in every field the goal is defined by, with numbers where it asks for them.","progress.weight":"Weight","progress.time":"Time","progress.aria":"{label} progress","editor.loading":"Loading the editor… if this stays here, edit the card in YAML.","editor.device":"Person","editor.device_help":"The Road to Weight Goal device. The card finds its entities itself.","editor.name":"Name","editor.icon":"Icon","editor.badges":"Badges","editor.badges_help":"The small chips under the weight, in the order you pick them.","editor.sections":"Sections","editor.chart":"Chart","editor.source":"Readings from","editor.source_help":"Integration readings are exactly what the status is based on. Recorder history reaches further back but still contains readings you deleted.","editor.source_measurements":"Integration readings","editor.source_history":"Recorder history","editor.range":"Time range","editor.range_help":"A number is read as days.","editor.range_goal":"Whole goal period","editor.range_30":"Last 30 days","editor.range_90":"Last 90 days","editor.range_365":"Last year","editor.range_all":"Everything","editor.line":"Line shape","editor.line_smooth":"Smooth","editor.line_linear":"Straight","editor.line_step":"Stepped","editor.average":"Moving average","editor.average_help":"Extra line over the raw readings. 0 turns it off.","editor.height":"Chart height","editor.y_axis":"Vertical axis","editor.mode":"Automatic ends","editor.mode_help":"Rounded gives readable labels. Fit the data uses the smallest and largest value exactly, which leaves more room for the movement.","editor.mode_nice":"Rounded","editor.mode_tight":"Fit the data","editor.include_goal":"Fit the plan line too","editor.include_goal_help":"Off keeps the axis on the readings and clips the plan line if it runs outside.","editor.min":"Lowest value","editor.max":"Highest value","editor.axis_bound_help":"Leave empty to follow the data.","editor.ticks":"Grid lines","editor.layers":"Layers","editor.band":"Tolerance band","editor.plan":"Plan line","editor.projection":"Projection","editor.goals":"Other goals","editor.points":"Reading dots","editor.today":"Today marker","editor.grid":"Grid lines","editor.axis":"Axis labels","editor.show_header":"Header","editor.header":"Header style","editor.header_full":"Full","editor.header_compact":"Compact","editor.show_hero":"Current weight","editor.show_badges":"Badges","editor.show_chart":"Chart","editor.show_progress":"Progress bars","editor.show_record":"Save reading","editor.show_record_date":"Day of the reading","editor.show_goal_editor":"Goal settings","editor.show_goals":"Goal list","editor.interactions":"Interactions","editor.tap_action":"Tap action","editor.tap_action_help":"Once any action is set it covers the whole card, and the weight, the status and the badges no longer open their own dialogs.","editor.hold_action":"Hold action","editor.double_tap_action":"Double tap action"},r={en:n,de:{"picker.card_name":"Gewichtsziel","picker.card_description":"Das Gewicht im Verhältnis zur geplanten Kurve, mit Diagramm, Fortschrittsbalken und den Aktionen eines Ziels aus „Road to Weight Goal“.","card.fallback_name":"Gewichtsziel","card.no_entities":"Keine Entitäten von „Road to Weight Goal“ für {anchor} gefunden. Setze `entity` auf eine Entität des Ziels, zum Beispiel sensor.<name>_status.","card.no_target":"Dieses Ziel hat keine Sensor-Entität, deshalb lassen sich weder Aktionen ausführen noch Messwerte laden.","card.load_failed":"Die Messwerte konnten nicht geladen werden.","chart.loading":"Wird geladen …","chart.empty":"Noch keine Messwerte und kein Ziel","chart.readings":"Messwerte","chart.vs_plan":"{value} {unit} zum Plan","chart.summary_readings":"{count} Messwerte","chart.summary_no_weight":"kein aktuelles Gewicht","chart.summary_current":"aktuell {value} {unit}","chart.summary_above":"{value} {unit} über Plan","chart.summary_below":"{value} {unit} unter Plan","chart.summary_plan":"Plan von {start} auf {target} {unit}","header.until":"Bis {date}","header.status":"Status: {status}","hero.above_plan":"über Plan","hero.below_plan":"unter Plan","hero.on_plan":"auf Plan","badges.no_reading":"Noch keine Messung","badge.source.manual":"Von Hand erfasst","badge.source.sensor":"Von der Waage","badge.source.service":"Aus einer Automatisierung","badge.source.import":"Importiert","badge.source.statistics":"Tagesmittel","actions.save":"Messung speichern","actions.enter_number":"Bitte zuerst eine Zahl eingeben.","actions.failed":"Das hat nicht geklappt. Die Einzelheiten stehen im Home-Assistant-Log.","actions.weight_input":"Gewicht in {unit}","actions.date_input":"Tag der Messung","actions.future_date":"Eine Messung kann nur von heute oder einem früheren Tag sein.","goal.title":"Ziel","goal.derived":"berechnet","goal.derived_hint":"Berechnete Werte ergeben sich aus den anderen. Unter Ziel ändern auf der Seite der Integration legst du fest, welche direkt eingestellt werden.","goal.unit_kg":"{unit} pro Woche","goal.unit_percent":"% pro Woche","goal.none":"Kein Ziel ist aktiv. Wähle eins in der Zielliste oder lege dort mit Neues Ziel eins an.","goals.title":"Ziele","goals.empty":"Noch keine Ziele.","goals.manage":"Ziele auf der Seite der Integration ändern oder löschen","goals.active":"aktiv","goals.activate":"Aktivieren","goals.reached":"Erreicht mit {value} {unit}","goals.missed":"Beendet mit {value} {unit}","goals.planned":"Noch nicht begonnen","goals.running":"Läuft","goals.no_reading":"Keine Messung im Zeitraum","goals.new":"Neues Ziel","goals.form.name":"Name","goals.form.mode":"Ziel festlegen über","goals.form.mode_target":"Zielgewicht und Enddatum","goals.form.mode_rate":"Änderung pro Woche und Enddatum","goals.form.mode_open_end":"Zielgewicht und Änderung pro Woche","goals.form.unit":"Einheit der Änderung","goals.form.start":"Start","goals.form.start_custom":"Eigener Wert…","goals.form.start_date":"Startdatum","goals.form.start_weight":"Startgewicht in {unit}","goals.form.end_date":"Enddatum","goals.form.target_weight":"Zielgewicht in {unit}","goals.form.rate":"Änderung pro Woche in {unit}","goals.form.rate_fast":"Spanne bis, in {unit} (optional)","goals.form.activate":"Zum aktiven Ziel machen","goals.form.save":"Ziel anlegen","goals.form.cancel":"Abbrechen","goals.form.incomplete":"Trag alle Werte ein, über die das Ziel festgelegt ist, Zahlen als Zahl.","progress.weight":"Gewicht","progress.time":"Zeit","progress.aria":"Fortschritt {label}","editor.loading":"Der Editor wird geladen … bleibt das stehen, bearbeite die Karte in YAML.","editor.device":"Person","editor.device_help":"Das Road-to-Weight-Goal-Gerät. Seine Entitäten findet die Karte selbst.","editor.name":"Name","editor.icon":"Symbol","editor.badges":"Badges","editor.badges_help":"Die kleinen Chips unter dem Gewicht, in der Reihenfolge der Auswahl.","editor.sections":"Bereiche","editor.chart":"Diagramm","editor.source":"Messwerte aus","editor.source_help":"Die Messwerte der Integration sind genau die, auf denen der Status beruht. Die Recorder-Historie reicht weiter zurück, enthält aber auch gelöschte Messungen.","editor.source_measurements":"Messwerte der Integration","editor.source_history":"Recorder-Historie","editor.range":"Zeitraum","editor.range_help":"Eine Zahl wird als Tage gelesen.","editor.range_goal":"Gesamter Zielzeitraum","editor.range_30":"Letzte 30 Tage","editor.range_90":"Letzte 90 Tage","editor.range_365":"Letztes Jahr","editor.range_all":"Alles","editor.line":"Linienform","editor.line_smooth":"Geglättet","editor.line_linear":"Gerade","editor.line_step":"Stufen","editor.average":"Gleitender Mittelwert","editor.average_help":"Zusätzliche Linie über den Rohwerten. 0 schaltet sie aus.","editor.height":"Höhe des Diagramms","editor.y_axis":"Y-Achse","editor.mode":"Automatische Enden","editor.mode_help":"„Gerundet“ ergibt lesbare Beschriftungen. „An die Daten anpassen“ nimmt kleinsten und größten Wert exakt und lässt damit mehr Platz für die Bewegung.","editor.mode_nice":"Gerundet","editor.mode_tight":"An die Daten anpassen","editor.include_goal":"Planlinie mit einbeziehen","editor.include_goal_help":"Aus hält die Achse bei den Messwerten und schneidet die Planlinie ab, wenn sie darüber hinausläuft.","editor.min":"Kleinster Wert","editor.max":"Größter Wert","editor.axis_bound_help":"Leer lassen, um den Daten zu folgen.","editor.ticks":"Gitterlinien","editor.layers":"Ebenen","editor.band":"Toleranzband","editor.plan":"Planlinie","editor.projection":"Prognose","editor.goals":"Andere Ziele","editor.points":"Messpunkte","editor.today":"Heute-Markierung","editor.grid":"Gitterlinien","editor.axis":"Achsenbeschriftung","editor.show_header":"Kopfzeile","editor.header":"Header-Stil","editor.header_full":"Vollständig","editor.header_compact":"Kompakt","editor.show_hero":"Aktuelles Gewicht","editor.show_badges":"Badges","editor.show_chart":"Diagramm","editor.show_progress":"Fortschrittsbalken","editor.show_record":"Messung speichern","editor.show_record_date":"Tag der Messung","editor.show_goal_editor":"Zieleinstellungen","editor.show_goals":"Zielliste","editor.interactions":"Interaktionen","editor.tap_action":"Aktion beim Tippen","editor.tap_action_help":"Sobald eine Aktion gesetzt ist, gilt sie für die ganze Karte, und Gewicht, Status und Badges öffnen keine eigenen Dialoge mehr.","editor.hold_action":"Aktion beim Halten","editor.double_tap_action":"Aktion beim Doppeltippen"}};function l(t,e,i={}){return d(function(t){return t?.locale?.language||t?.language||"en"}(t),e,i)}function d(t,e,i={}){let s=(r[t]??r[t.split("-")[0].toLowerCase()]??r.en)[e]??n[e]??e;for(const[t,e]of Object.entries(i))s=s.split(`{${t}}`).join(String(e));return s}function c(t){return(e,i)=>l(t,e,i)}function h(t,e,i){if(!t||!e)return"";const s=t.states[e]?.attributes?.friendly_name;return s?i&&s.startsWith(`${i} `)?s.slice(i.length+1):s:e}function u(t,e){if(!t||!e)return"";if("function"==typeof t.formatEntityState)try{return t.formatEntityState(e)}catch{}const i=e.attributes?.unit_of_measurement;return i?`${e.state} ${i}`:e.state}function p(t,e,i,s){var a,o=arguments.length,n=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,s);else for(var r=t.length-1;r>=0;r--)(a=t[r])&&(n=(o<3?a(n):o>3?a(e,i,n):a(e,i))||n);return o>3&&n&&Object.defineProperty(e,i,n),n}"function"==typeof SuppressedError&&SuppressedError;const g=globalThis,m=g.ShadowRoot&&(void 0===g.ShadyCSS||g.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,_=Symbol(),f=new WeakMap;let y=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==_)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(m&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=f.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&f.set(e,t))}return t}toString(){return this.cssText}};const b=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new y(i,t,_)},v=m?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new y("string"==typeof t?t:t+"",void 0,_))(e)})(t):t,{is:$,defineProperty:w,getOwnPropertyDescriptor:x,getOwnPropertyNames:k,getOwnPropertySymbols:A,getPrototypeOf:S}=Object,M=globalThis,E=M.trustedTypes,D=E?E.emptyScript:"",C=M.reactiveElementPolyfillSupport,T=(t,e)=>t,z={toAttribute(t,e){switch(e){case Boolean:t=t?D:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},P=(t,e)=>!$(t,e),N={attribute:!0,type:String,converter:z,reflect:!1,useDefault:!1,hasChanged:P};Symbol.metadata??=Symbol("metadata"),M.litPropertyMetadata??=new WeakMap;let R=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=N){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&w(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:a}=x(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);a?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??N}static _$Ei(){if(this.hasOwnProperty(T("elementProperties")))return;const t=S(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(T("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(T("properties"))){const t=this.properties,e=[...k(t),...A(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(v(t))}else void 0!==t&&e.push(v(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(m)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),s=g.litNonce;void 0!==s&&e.setAttribute("nonce",s),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:z).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:z;this._$Em=s;const o=a.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,a){if(void 0!==t){const o=this.constructor;if(!1===s&&(a=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??P)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:a},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==a||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[T("elementProperties")]=new Map,R[T("finalized")]=new Map,C?.({ReactiveElement:R}),(M.reactiveElementVersions??=[]).push("2.1.2");const W=globalThis,O=t=>t,j=W.trustedTypes,F=j?j.createPolicy("lit-html",{createHTML:t=>t}):void 0,U="$lit$",H=`lit$${Math.random().toFixed(9).slice(2)}$`,I="?"+H,G=`<${I}>`,L=document,B=()=>L.createComment(""),Z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,q=Array.isArray,K="[ \t\n\f\r]",V=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Y=/-->/g,X=/>/g,J=RegExp(`>|${K}(?:([^\\s"'>=/]+)(${K}*=${K}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Q=/'/g,tt=/"/g,et=/^(?:script|style|textarea|title)$/i,it=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),st=it(1),at=it(2),ot=Symbol.for("lit-noChange"),nt=Symbol.for("lit-nothing"),rt=new WeakMap,lt=L.createTreeWalker(L,129);function dt(t,e){if(!q(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==F?F.createHTML(e):e}const ct=(t,e)=>{const i=t.length-1,s=[];let a,o=2===e?"<svg>":3===e?"<math>":"",n=V;for(let e=0;e<i;e++){const i=t[e];let r,l,d=-1,c=0;for(;c<i.length&&(n.lastIndex=c,l=n.exec(i),null!==l);)c=n.lastIndex,n===V?"!--"===l[1]?n=Y:void 0!==l[1]?n=X:void 0!==l[2]?(et.test(l[2])&&(a=RegExp("</"+l[2],"g")),n=J):void 0!==l[3]&&(n=J):n===J?">"===l[0]?(n=a??V,d=-1):void 0===l[1]?d=-2:(d=n.lastIndex-l[2].length,r=l[1],n=void 0===l[3]?J:'"'===l[3]?tt:Q):n===tt||n===Q?n=J:n===Y||n===X?n=V:(n=J,a=void 0);const h=n===J&&t[e+1].startsWith("/>")?" ":"";o+=n===V?i+G:d>=0?(s.push(r),i.slice(0,d)+U+i.slice(d)+H+h):i+H+(-2===d?e:h)}return[dt(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class ht{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let a=0,o=0;const n=t.length-1,r=this.parts,[l,d]=ct(t,e);if(this.el=ht.createElement(l,i),lt.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=lt.nextNode())&&r.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(U)){const e=d[o++],i=s.getAttribute(t).split(H),n=/([.?@])?(.*)/.exec(e);r.push({type:1,index:a,name:n[2],strings:i,ctor:"."===n[1]?_t:"?"===n[1]?ft:"@"===n[1]?yt:mt}),s.removeAttribute(t)}else t.startsWith(H)&&(r.push({type:6,index:a}),s.removeAttribute(t));if(et.test(s.tagName)){const t=s.textContent.split(H),e=t.length-1;if(e>0){s.textContent=j?j.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],B()),lt.nextNode(),r.push({type:2,index:++a});s.append(t[e],B())}}}else if(8===s.nodeType)if(s.data===I)r.push({type:2,index:a});else{let t=-1;for(;-1!==(t=s.data.indexOf(H,t+1));)r.push({type:7,index:a}),t+=H.length-1}a++}}static createElement(t,e){const i=L.createElement("template");return i.innerHTML=t,i}}function ut(t,e,i=t,s){if(e===ot)return e;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const o=Z(e)?void 0:e._$litDirective$;return a?.constructor!==o&&(a?._$AO?.(!1),void 0===o?a=void 0:(a=new o(t),a._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(e=ut(t,a._$AS(t,e.values),a,s)),e}class pt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??L).importNode(e,!0);lt.currentNode=s;let a=lt.nextNode(),o=0,n=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new gt(a,a.nextSibling,this,t):1===r.type?e=new r.ctor(a,r.name,r.strings,this,t):6===r.type&&(e=new bt(a,this,t)),this._$AV.push(e),r=i[++n]}o!==r?.index&&(a=lt.nextNode(),o++)}return lt.currentNode=L,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class gt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=nt,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ut(this,t,e),Z(t)?t===nt||null==t||""===t?(this._$AH!==nt&&this._$AR(),this._$AH=nt):t!==this._$AH&&t!==ot&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>q(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==nt&&Z(this._$AH)?this._$AA.nextSibling.data=t:this.T(L.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=ht.createElement(dt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new pt(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=rt.get(t.strings);return void 0===e&&rt.set(t.strings,e=new ht(t)),e}k(t){q(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const a of t)s===e.length?e.push(i=new gt(this.O(B()),this.O(B()),this,this.options)):i=e[s],i._$AI(a),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=O(t).nextSibling;O(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class mt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,a){this.type=1,this._$AH=nt,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=nt}_$AI(t,e=this,i,s){const a=this.strings;let o=!1;if(void 0===a)t=ut(this,t,e,0),o=!Z(t)||t!==this._$AH&&t!==ot,o&&(this._$AH=t);else{const s=t;let n,r;for(t=a[0],n=0;n<a.length-1;n++)r=ut(this,s[i+n],e,n),r===ot&&(r=this._$AH[n]),o||=!Z(r)||r!==this._$AH[n],r===nt?t=nt:t!==nt&&(t+=(r??"")+a[n+1]),this._$AH[n]=r}o&&!s&&this.j(t)}j(t){t===nt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class _t extends mt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===nt?void 0:t}}class ft extends mt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==nt)}}class yt extends mt{constructor(t,e,i,s,a){super(t,e,i,s,a),this.type=5}_$AI(t,e=this){if((t=ut(this,t,e,0)??nt)===ot)return;const i=this._$AH,s=t===nt&&i!==nt||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==nt&&(i===nt||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class bt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){ut(this,t)}}const vt=W.litHtmlPolyfillSupport;vt?.(ht,gt),(W.litHtmlVersions??=[]).push("3.3.3");const $t=globalThis;let wt=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let a=s._$litPart$;if(void 0===a){const t=i?.renderBefore??null;s._$litPart$=a=new gt(e.insertBefore(B(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ot}};wt._$litElement$=!0,wt.finalized=!0,$t.litElementHydrateSupport?.({LitElement:wt});const xt=$t.litElementPolyfillSupport;xt?.({LitElement:wt}),($t.litElementVersions??=[]).push("4.2.2");const kt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},At={attribute:!0,type:String,converter:z,reflect:!1,hasChanged:P},St=(t=At,e,i)=>{const{kind:s,metadata:a}=i;let o=globalThis.litPropertyMetadata.get(a);if(void 0===o&&globalThis.litPropertyMetadata.set(a,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,a,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const a=this[s];e.call(this,i),this.requestUpdate(s,a,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function Mt(t){return(e,i)=>"object"==typeof i?St(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function Et(t){return Mt({...t,state:!0,attribute:!1})}const Dt=b`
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
`,Ct={number:["start_weight","target_weight","rate_per_week","rate_per_week_fast","rate_percent_per_week","rate_percent_per_week_fast","tolerance","overdue_days","manual_weight"],date:["start_date","end_date","manual_date"],button:["record_weight"],select:["active_goal","rate_unit"],sensor:["weight","target_weight_today","deviation","trend","trend_percent","weight_progress","time_progress","remaining","projected_date","status","last_measurement"]},Tt=new Map;for(const[t,e]of Object.entries(Ct))for(const i of e)Tt.set(i,t);const zt=[...Tt.keys()].sort((t,e)=>e.length-t.length),Pt=["status","weight","last_measurement"];function Nt(t){const e=t.indexOf(".");if(e<0)return;const i=t.slice(0,e),s=t.slice(e+1);for(const t of zt)if(Tt.get(t)===i&&(s===t||s.endsWith(`_${t}`)))return t}function Rt(t,e,i){e&&!t[e]&&Tt.get(e)===i.slice(0,i.indexOf("."))&&(t[e]=i)}function Wt(t,e,i){const s=e?t.devices?.[e]:void 0;if(s){const t=s.name_by_user||s.name;if(t)return t}const a=i.status??i.weight,o=a?t.states?.[a]?.attributes?.friendly_name:void 0;if(!o)return l(t,"card.fallback_name");const n=o.lastIndexOf(" ");return n>0?o.slice(0,n):o}function Ot(e,i){const s=i.entity;let a=i.device_id;!a&&s&&(a=e.entities?.[s]?.device_id??void 0);let o,n=a?function(e,i){const s={};for(const a of Object.values(e.entities??{})){if(a.device_id!==i||a.platform!==t)continue;const e=a.translation_key??void 0;e&&Tt.has(e)?Rt(s,e,a.entity_id):Rt(s,Nt(a.entity_id),a.entity_id)}return s}(e,a):{};!Object.keys(n).length&&s&&(n=function(t,e){const i={},s=Nt(e);if(!s)return i;const a=e.slice(e.indexOf(".")+1),o=a.slice(0,a.length-s.length);for(const e of zt){const s=`${Tt.get(e)}.${o}${e}`;t.states?.[s]&&(i[e]=s)}return i}(e,s)),s&&Rt(n,Nt(s),s);for(const[t,e]of Object.entries(i.entities??{}))e&&(n[t]=e);for(const t of Pt){const e=n[t];if(e){o=e;break}}return{entities:n,deviceId:a,name:i.name??Wt(e,a,n),target:o}}function jt(t,e){if(t&&e)return t.states?.[e]}function Ft(t){return!!t&&!o.has(t.state)}function Ut(t,e){const i=jt(t,e);if(!Ft(i))return null;const s=Number(i.state);return Number.isFinite(s)?s:null}const Ht={kg:1,g:.001,mg:1e-6,μg:1e-9,µg:1e-9,lb:.45359237,oz:.028349523125,st:6.35029318};function It(t){return t&&Ht[t]||1}function Gt(t,e){const i=Ut(t,e);return null===i?null:i*It(Zt(t,e,"unit_of_measurement"))}function Lt(t,e){const i=jt(t,e);return Ft(i)?i.state:null}function Bt(t,e){const i=Lt(t,e);if(!i)return null;const s=Date.parse(i);return Number.isFinite(s)?s:null}function Zt(t,e,i){const s=jt(t,e);return s?.attributes?.[i]}function qt(t){return t?.locale?.language||t?.language||"en"}function Kt(t){const e=t.trim();return/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(e)?Number(e.replace(",",".")):null}function Vt(t,e){return new Intl.NumberFormat(qt(t),{maximumFractionDigits:3,useGrouping:!1}).format(e)}function Yt(t,e,i=1){return null!==e&&Number.isFinite(e)?new Intl.NumberFormat(qt(t),{minimumFractionDigits:i,maximumFractionDigits:i}).format(e):"–"}function Xt(t,e,i=1){return null!==e&&Number.isFinite(e)?new Intl.NumberFormat(qt(t),{minimumFractionDigits:i,maximumFractionDigits:i,signDisplay:"exceptZero"}).format(e):"–"}function Jt(t,e,i=!1){return null===e?"–":new Intl.DateTimeFormat(qt(t),{day:"numeric",month:"short",...i?{year:"numeric"}:{},timeZone:t?.config?.time_zone}).format(new Date(e))}const Qt=[["second",60],["minute",60],["hour",24],["day",7],["week",4.348],["month",12],["year",1/0]];const te=new Map;function ee(e,i){const s="history"===i.source?i.weightEntity:i.target;if(!s)return Promise.resolve([]);const a=`${i.source}|${s}|${i.days??"all"}`,o=te.get(a);if(o&&o.stamp===i.stamp)return o.promise;const n="history"===i.source?async function(t,e,i){const s=new Date,a=new Date(s.getTime()-864e5*i),o=await t.connection.sendMessagePromise({type:"history/history_during_period",start_time:a.toISOString(),end_time:s.toISOString(),entity_ids:[e],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),n=It(Zt(t,e,"unit_of_measurement")),r=o?.[e]??[],l=[];for(const t of r){const e=Number(t.s)*n,i="number"==typeof t.lu?1e3*t.lu:NaN;Number.isFinite(e)&&Number.isFinite(i)&&l.push({t:i,v:e})}return l.sort((t,e)=>t.t-e.t)}(e,s,i.days??365):async function(e,i,s){const a=await e.callService(t,"get_measurements",s?{days:s}:{},{entity_id:i},!1,!0),o=a?.response??{},n=[];for(const t of Object.values(o.entries??{}))for(const e of t.measurements??[]){const t=Date.parse(e.timestamp),i=Number(e.weight);Number.isFinite(t)&&Number.isFinite(i)&&n.push({t,v:i,source:e.source})}return n.sort((t,e)=>t.t-e.t)}(e,s,i.days),r={key:a,stamp:i.stamp,promise:n};return te.set(a,r),n.catch(()=>{te.get(a)===r&&te.delete(a)}),window.setTimeout(()=>{te.get(a)===r&&te.delete(a)},3e5),n}const ie=864e5;const se=864e5;function ae(t,e){const i=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}),s={};for(const e of i.formatToParts(new Date(t)))"literal"!==e.type&&(s[e.type]=Number(e.value));return Date.UTC(s.year,s.month-1,s.day,s.hour,s.minute,s.second)-1e3*Math.floor(t/1e3)}function oe(t,e){const i=/^(\d{4})-(\d{2})-(\d{2})/.exec(t);if(!i)return null;const s=Date.UTC(Number(i[1]),Number(i[2])-1,Number(i[3]));let a=s-ae(s,e);return a=s-ae(a,e),a}function ne(t){return re(Date.now(),t)}function re(t,e){const i=new Intl.DateTimeFormat("en-US",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(t)),s=t=>i.find(e=>e.type===t)?.value??"";return`${s("year")}-${s("month")}-${s("day")}`}function le(t,e,i){const s=Math.min(Math.max(i,0),t.weeks);return t.percent?e*(1+t.rate/100)**s:e+t.rate*s}function de(t,e,i,s){let a;if(s){const s=1+i/100;if(s<=0||e<=0||t<=0)return null;if(Math.abs(Math.log(s))<1e-12)return null;a=Math.log(e/t)/Math.log(s)}else{if(Math.abs(i)<1e-12)return null;a=(e-t)/i}return a>0?a:null}function ce(t,e){const{startWeight:i,targetWeight:s,startDate:a,endDate:o}=t;if(!(null!==i&&null!==s&&a&&o&&Number.isFinite(i)&&Number.isFinite(s)))return null;const n=oe(a,e),r=oe(function(t,e){const i=/^(\d{4})-(\d{2})-(\d{2})/.exec(t);return i?new Date(Date.UTC(Number(i[1]),Number(i[2])-1,Number(i[3]))+e*se).toISOString().slice(0,10):t}(o,1),e);if(null===n||null===r||r-n<se)return null;const l=(function(t,e){const i=oe(t,"UTC"),s=oe(e,"UTC");return null===i||null===s?0:Math.round((s-i)/se)}(a,o)+1)/7,d={startWeight:i,targetWeight:s,begin:n,finish:r,weeks:l},c=t.mode??"target",h=t.rate??null;if("target"===c||null===h||!Number.isFinite(h)){const t={rate:(s-i)/l,percent:!1,weeks:l};return{...d,slow:t,fast:t,hasRange:!1}}const u="percent"===t.unit,p=null!==t.rateFast&&void 0!==t.rateFast&&Number.isFinite(t.rateFast)?t.rateFast:h,g=Math.abs(p-h)>1e-9;if("rate"===c)return{...d,slow:{rate:h,percent:u,weeks:l},fast:{rate:p,percent:u,weeks:l},hasRange:g};const m=de(i,s,h,u),_=de(i,s,p,u);return null===m||null===_?null:{...d,slow:{rate:h,percent:u,weeks:Math.min(m,l)},fast:{rate:p,percent:u,weeks:Math.min(_,l)},hasRange:g}}function he(t,e){const i=function(t,e){const i=t.finish-t.begin;return i<=0?t.weeks:Math.min(1,Math.max(0,(e-t.begin)/i))*t.weeks}(t,e);return[le(t.slow,t.startWeight,i),le(t.fast,t.startWeight,i)]}function ue(t,e,i){const[s,a]=he(t,e),o=Math.min(s,a),n=Math.max(s,a);return i>n?i-n:i<o?i-o:0}function pe(t){const e=le(t.fast,t.startWeight,t.weeks)-t.startWeight;return e<-.01?"lose":e>.01?"gain":"maintain"}function ge(t){return!!t&&"unavailable"!==t.state}function me(t,e){const i=e.entities,s=jt(t,i.status),a=Lt(t,i.status)??"no_goal",o=Ut(t,i.start_weight),n=Ut(t,i.target_weight),r=Lt(t,i.start_date),l=Lt(t,i.end_date),d=t.config?.time_zone??"UTC",c=Zt(t,i.status,"goal_mode")??null,h="percent"===Zt(t,i.status,"rate_unit")?"percent":"kg",u=ce({startWeight:o,targetWeight:n,startDate:r,endDate:l,mode:c,unit:h,rate:Zt(t,i.status,"rate")??null,rateFast:Zt(t,i.status,"rate_fast")??null},d),p=function(t,e){const i=Zt(t,e,"goals");if(!Array.isArray(i))return[];const s=[];for(const t of i){if(!t||"object"!=typeof t)continue;const e=t,i=e.result,a=_e(i?.weight),o="string"==typeof i?.timestamp?Date.parse(i.timestamp):NaN,n="rate"===e.goal_mode||"open_end"===e.goal_mode?e.goal_mode:"target",r="percent"===e.rate_unit?"percent":"kg",l="percent"===r;s.push({id:String(e.id??""),name:String(e.name??""),active:!0===e.active,goalMode:n,startWeight:_e(e.start_weight),targetWeight:_e(e.target_weight),targetWeightFast:_e(e.target_weight_fast),rateUnit:r,rate:_e(l?e.rate_percent_per_week:e.rate_per_week),rateFast:_e(l?e.rate_percent_per_week_fast:e.rate_per_week_fast),startDate:fe(e.start_date),endDate:fe(e.end_date),endDateFast:fe(e.end_date_fast),result:null!==a&&Number.isFinite(o)?{weight:a,timestamp:o,reached:!0===i?.reached}:null})}return s}(t,i.active_goal),g=[];for(const t of p){if(t.active)continue;const e=ce({startWeight:t.startWeight,targetWeight:t.targetWeight,startDate:t.startDate,endDate:t.endDate,mode:t.goalMode,unit:t.rateUnit,rate:t.rate,rateFast:t.rateFast},d);e&&g.push({summary:t,goal:e})}const m=Zt(t,i.status,"direction"),_=jt(t,i.manual_weight),f=Bt(t,i.last_measurement);return{context:e,status:a,direction:m??(u?pe(u):null),tolerance:Zt(t,i.status,"tolerance")??.5,goalMode:c,rateUnit:h,hasRange:u?.hasRange??!1,trendWindowDays:Zt(t,i.status,"trend_window_days")??null,unit:"kg",currentWeight:Gt(t,i.weight),lastMeasurement:f,measurementSource:Zt(t,i.weight,"source")??null,startWeight:o,targetWeight:n,startDate:r,endDate:l,plannedToday:Gt(t,i.target_weight_today),deviation:Ut(t,i.deviation),trend:Ut(t,i.trend),remaining:Ut(t,i.remaining),weightProgress:Ut(t,i.weight_progress),timeProgress:Ut(t,i.time_progress),projectedDate:Bt(t,i.projected_date),manualWeight:Ut(t,i.manual_weight),manualDate:Lt(t,i.manual_date),manualPending:!0===Zt(t,i.manual_weight,"pending"),manualAvailable:ge(_),recordAvailable:ge(jt(t,i.record_weight)),goal:u,goals:p,otherGoals:g,stamp:[s?.state,f,o,n,r,l].join("|")}}function _e(t){const e="number"==typeof t?t:Number(t);return null!=t&&Number.isFinite(e)?e:null}function fe(t){return"string"==typeof t&&t?t:null}class ye extends wt{constructor(){super(...arguments),this._measurements=[],this._loading=!1,this._fetchError=null,this._tracked=[],this._signature="",this._requestedStamp=null}set hass(t){if(this._hass=t,!t||!this._config)return;var e;this._context=Ot(t,this._config),this._tracked=(e=this._context,Object.values(e.entities).filter(Boolean));const i=this._tracked.map(e=>{const i=t.states[e];return i?`${e}=${i.state}@${i.last_updated}`:`${e}=∅`}).join(",");i!==this._signature&&(this._signature=i,this._model=me(t,this._context),this._maybeLoad())}get hass(){return this._hass}setConfig(t){if(!t.entity&&!t.device_id&&!t.entities)throw new Error("Set `device_id` to a Road to Weight Goal device, or `entity` to one of its entities, for example sensor.<name>_status.");this._config=t,this._signature="",this._requestedStamp=null,this._hass&&(this.hass=this._hass)}async _maybeLoad(){const t=this._hass,e=this._model;if(!t||!e||!this.needsMeasurements())return;const i=this.chartOptions(),s=function(t,e,i,s){const a=t??"goal";if("number"==typeof a)return Math.ceil(a)+1;if("all"===a)return 3650;if(!i)return 365;const o=Math.max(7,Math.ceil(e??0)),n=Math.ceil((s-i.begin)/ie)+o;return n>0?Math.min(3650,Math.max(30,n)):365}(i.range,i.average,e.goal,Date.now()),a=`${e.stamp}|${i.source??"measurements"}|${s??"all"}`;if(a!==this._requestedStamp){this._requestedStamp=a,this._loading=!0;try{const o=await ee(t,{source:"history"===i.source?"history":"measurements",days:s,target:e.context.target,weightEntity:e.context.entities.weight,stamp:e.stamp});this._requestedStamp===a&&(this._measurements=o,this._fetchError=null)}catch(e){this._requestedStamp===a&&(this._fetchError=e&&"object"==typeof e&&"message"in e?String(e.message):l(t,"card.load_failed"),this._requestedStamp=null)}finally{(this._requestedStamp===a||this._fetchError)&&(this._loading=!1)}}}shouldUpdate(t){return t.has("_config")||t.has("_model")||t.has("_measurements")||t.has("_loading")||t.has("_fetchError")}renderProblem(t){return st`
      <ha-card>
        <div class="problem" role="alert">
          <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
          <span>${t}</span>
        </div>
      </ha-card>
    `}missingGoalMessage(){const t=this._config,e=this._hass;if(!t||!e)return null;const i=this._context;return i&&Object.keys(i.entities).length?i.target?null:l(e,"card.no_target"):l(e,"card.no_entities",{anchor:t.entity??t.device_id??"?"})}}p([Et()],ye.prototype,"_config",void 0),p([Et()],ye.prototype,"_model",void 0),p([Et()],ye.prototype,"_measurements",void 0),p([Et()],ye.prototype,"_loading",void 0),p([Et()],ye.prototype,"_fetchError",void 0),p([Mt({attribute:!1})],ye.prototype,"hass",null);function be(t){return Boolean(t?.tap_action||t?.hold_action||t?.double_tap_action)}function ve(t){return void 0!==t&&"none"!==t.action}const $e=new Set(["A","BUTTON","INPUT","SELECT","TEXTAREA","LABEL","SUMMARY","DETAILS","FORM","WG-CHART"]);class we{constructor(t){this._options=t,this._held=!1,this.down=t=>{this._options.enabled()&&t.isPrimary&&0===t.button&&(!function(t,e){for(const i of t.composedPath()){if(i===e)return!1;if(i instanceof HTMLElement){if($e.has(i.tagName)||i.isContentEditable)return!0;const t=i.getAttribute("role");if("button"===t||"link"===t||"textbox"===t)return!0}}return!1}(t,t.currentTarget)?(this._start={id:t.pointerId,x:t.clientX,y:t.clientY},this._held=!1,clearTimeout(this._holdTimer),this._options.hold()&&(this._holdTimer=setTimeout(()=>{this._held=!0},500))):this.cancel())},this.move=t=>{const e=this._start;e&&t.pointerId===e.id&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this.cancel()},this.up=t=>{const e=this._start;if(!e||t.pointerId!==e.id)return;const i=this._held;this.cancel(),i?this._options.fire("hold"):this._tap()},this.cancel=()=>{clearTimeout(this._holdTimer),this._holdTimer=void 0,this._start=void 0,this._held=!1},this.contextMenu=t=>{this._start&&this._options.hold()&&t.preventDefault()},this.key=t=>{this._options.enabled()&&t.composedPath()[0]===t.currentTarget&&("Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._options.fire("tap")))}}reset(){this.cancel(),clearTimeout(this._tapTimer),this._tapTimer=void 0}_tap(){if(this._options.doubleTap())return void 0!==this._tapTimer?(clearTimeout(this._tapTimer),this._tapTimer=void 0,void this._options.fire("double_tap")):void(this._tapTimer=setTimeout(()=>{this._tapTimer=void 0,this._options.fire("tap")},250));this._options.fire("tap")}}let xe=class extends wt{constructor(){super(...arguments),this.showRecord=!0,this.showRecordDate=!0,this._draft=null,this._dayDraft=null,this._error=null,this._busy=!1,this._onInput=t=>{this._draft=t.target.value,this._error=null},this._onDayInput=t=>{this._dayDraft=t.target.value,this._error=null},this._onKeydown=t=>{"Enter"===t.key&&this.model&&(t.preventDefault(),this._save(this.model))}}render(){const t=this.model;if(!t||!this.hass)return nt;const e=c(this.hass),i=t.context.entities,s=this.showRecord&&t.manualAvailable&&!!i.manual_weight;if(!s)return nt;const a=this._draft??(null===t.manualWeight?"":Vt(this.hass,t.manualWeight)),o=ne(this.hass.config?.time_zone),n=this._day(t,o);return st`
      ${this._error?st`<div class="error" role="alert">
            <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
            <span>${this._error}</span>
          </div>`:nt}

      <div class="actions">
        ${s?st`
              ${this.showRecordDate?st`<input
                    class="day ${this.hass.themes?.darkMode?"dark":""}"
                    type="date"
                    max=${o}
                    .value=${n}
                    aria-label=${e("actions.date_input")}
                    ?disabled=${this._busy}
                    @input=${this._onDayInput}
                    @keydown=${this._onKeydown}
                  />`:nt}
              <input
                class="weight"
                type="text"
                inputmode="decimal"
                autocomplete="off"
                .value=${a}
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
            `:nt}
      </div>
    `}_day(t,e){return this.showRecordDate?this._dayDraft??t.manualDate??e:e}_hasDraft(t){return null!==this._draft?null!==Kt(this._draft):t.manualPending}async _save(t){const e=t.context.target;if(!this.hass||!e)return;const i=Kt(this._draft??String(t.manualWeight??""));if(null===i)return void(this._error=l(this.hass,"actions.enter_number"));const s=ne(this.hass.config?.time_zone),a=this._day(t,s)||s;if(a>s)this._error=l(this.hass,"actions.future_date");else{this._busy=!0,this._error=null;try{await this.hass.callService("weight_goal","record_weight",a===s?{weight:i}:{weight:i,timestamp:`${a}T12:00:00`},{entity_id:e}),this._draft=null,this._dayDraft=s}catch(t){this._error=await ke(this.hass,t)}finally{this._busy=!1}}}};async function ke(t,e){const i=e&&"object"==typeof e?e:null,s=i?.translation_domain,a=i?.translation_key;if(s&&a&&t?.loadBackendTranslation)try{const e=(await t.loadBackendTranslation("exceptions",s))(`component.${s}.exceptions.${a}.message`,i?.translation_placeholders??void 0);if(e)return e}catch{}return(i?.message?String(i.message):"")||l(t,"actions.failed")}xe.styles=[Dt,b`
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
    `],p([Mt({attribute:!1})],xe.prototype,"hass",void 0),p([Mt({attribute:!1})],xe.prototype,"model",void 0),p([Mt({type:Boolean})],xe.prototype,"showRecord",void 0),p([Mt({type:Boolean})],xe.prototype,"showRecordDate",void 0),p([Et()],xe.prototype,"_draft",void 0),p([Et()],xe.prototype,"_dayDraft",void 0),p([Et()],xe.prototype,"_error",void 0),p([Et()],xe.prototype,"_busy",void 0),xe=p([kt("wg-actions")],xe);const Ae={last_measurement:{key:"last_measurement",icon:"mdi:clock-outline",relative:!0},projected_date:{key:"projected_date",icon:"mdi:calendar-clock",relative:!0},trend:{key:"trend",icon:"mdi:chart-line-variant",signed:!0},trend_percent:{key:"trend_percent",icon:"mdi:percent-outline",signed:!0},deviation:{key:"deviation",icon:"mdi:plus-minus-variant",signed:!0},remaining:{key:"remaining",icon:"mdi:flag-checkered"},target_weight_today:{key:"target_weight_today",icon:"mdi:target"},weight_progress:{key:"weight_progress",icon:"mdi:scale-balance"},time_progress:{key:"time_progress",icon:"mdi:calendar-range"},start_weight:{key:"start_weight",icon:"mdi:ray-start"},target_weight:{key:"target_weight",icon:"mdi:ray-end"},rate_per_week:{key:"rate_per_week",icon:"mdi:speedometer",rate:!0},start_date:{key:"start_date",icon:"mdi:calendar-start"},end_date:{key:"end_date",icon:"mdi:calendar-end"}},Se=[...Object.keys(Ae),"source"],Me=["last_measurement","trend","remaining","projected_date"],Ee={manual:"mdi:pencil-outline",sensor:"mdi:scale-bathroom",service:"mdi:cog-outline",import:"mdi:database-import-outline",statistics:"mdi:chart-bell-curve-cumulative"};function De(t,e){const i=e.measurementSource;if(!i)return null;const s=Ee[i]?l(t,`badge.source.${i}`):i;return{key:"source",icon:Ee[i]??"mdi:help-circle-outline",text:s,label:s,entityId:e.context.entities.weight}}function Ce(t,e,i){const s=Ae[i],a=e.context.entities,o=s.rate&&"percent"===e.rateUnit,n=o?a.rate_percent_per_week:a[s.key],r=jt(t,n);if(!n||!Ft(r))return null;let l;if(s.rate&&e.hasRange){const e=jt(t,o?a.rate_percent_per_week_fast:a.rate_per_week_fast),i=r.attributes.unit_of_measurement??"",s=Number(r.state),n=Number(e?.state);l=Ft(e)&&Number.isFinite(s)&&Number.isFinite(n)?`${Xt(t,s,2)} … ${Xt(t,n,2)}${i?` ${i}`:""}`:u(t,r)}else if(s.relative){const e=Date.parse(r.state);if(!Number.isFinite(e))return null;l=function(t,e){if(null===e)return"–";const i=new Intl.RelativeTimeFormat(qt(t),{numeric:"auto"});let s=(e-Date.now())/1e3;for(const[t,e]of Qt){if(Math.abs(s)<e||e===1/0)return i.format(Math.round(s),t);s/=e}return i.format(Math.round(s),"year")}(t,e)}else if(s.signed){const e=Number(r.state);if(!Number.isFinite(e))return null;const i=r.attributes.unit_of_measurement??"";l=`${Xt(t,e,1)}${i?` ${i}`:""}`}else l=void 0!==(d=r.attributes.unit_of_measurement)&&"kg"!==d&&d in Ht?`${Yt(t,Gt(t,n),1)} kg`:u(t,r);var d;return{key:i,icon:s.icon,text:l,label:h(t,n,e.context.name),entityId:n}}function Te(t,e,i){const s=jt(t,i.entity);return Ft(s)?{key:i.entity,icon:i.icon??s.attributes.icon??"mdi:information-outline",text:u(t,s),label:i.name??h(t,i.entity,e.context.name),entityId:i.entity}:null}let ze=class extends wt{constructor(){super(...arguments),this.passive=!1}render(){const t=this.model;if(!t||!this.hass)return nt;const e=c(this.hass),i=function(t,e,i){const s=i??Me,a=[];for(const i of s){if("object"==typeof i&&i?.entity){const s=Te(t,e,i);s&&a.push(s);continue}if("source"===i){const i=De(t,e);i&&a.push(i);continue}if("string"==typeof i&&i in Ae){const s=Ce(t,e,i);s&&a.push(s)}}return a}(this.hass,t,this.badges);return 0===i.length?null===t.currentWeight?st`<div class="chips">
            <span class="chip">
              <ha-icon icon="mdi:scale-bathroom"></ha-icon>
              ${e("badges.no_reading")}
            </span>
          </div>`:nt:st`<div class="chips">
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
    </button>`}_more(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};ze.styles=[Dt,b`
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
    `],p([Mt({attribute:!1})],ze.prototype,"hass",void 0),p([Mt({attribute:!1})],ze.prototype,"model",void 0),p([Mt({attribute:!1})],ze.prototype,"badges",void 0),p([Mt({type:Boolean})],ze.prototype,"passive",void 0),ze=p([kt("wg-badges")],ze);const Pe=1;class Ne{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}const Re=(t=>(...e)=>({_$litDirective$:t,values:e}))(class extends Ne{constructor(t){if(super(t),t.type!==Pe||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const s=!!e[t];s===this.st.has(t)||this.nt?.has(t)||(s?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return ot}});function We(t){return Math.round(100*t)/100}function Oe(t){return t.map((t,e)=>`${0===e?"M":"L"}${We(t.x)},${We(t.y)}`).join(" ")}function je(t,e){return 0===t.length?"":1===t.length?`M${We(t[0].x)},${We(t[0].y)}`:"step"===e?function(t){const e=[`M${We(t[0].x)},${We(t[0].y)}`];for(let i=1;i<t.length;i++)e.push(`H${We(t[i].x)}`,`V${We(t[i].y)}`);return e.join(" ")}(t):"smooth"===e?function(t){if(t.length<3)return Oe(t);const e=[`M${We(t[0].x)},${We(t[0].y)}`];for(let i=0;i<t.length-1;i++){const s=t[0===i?0:i-1],a=t[i],o=t[i+1],n=t[i+2>=t.length?t.length-1:i+2],r=Math.min(a.y,o.y),l=Math.max(a.y,o.y),d=t=>Math.min(l,Math.max(r,t)),c=a.x+(o.x-s.x)/6,h=d(a.y+(o.y-s.y)/6),u=o.x-(n.x-a.x)/6,p=d(o.y-(n.y-a.y)/6);e.push(`C${We(c)},${We(h)} ${We(u)},${We(p)} ${We(o.x)},${We(o.y)}`)}return e.join(" ")}(t):Oe(t)}function Fe(t){if(!Number.isFinite(t)||t<=0)return 1;const e=10**Math.floor(Math.log10(t)),i=t/e;return(i>5?10:i>2?5:i>1?2:1)*e}function Ue(t){return Number(t.toFixed(6))}function He(t,e={}){const i=t.filter(t=>Number.isFinite(t));let s=i.length?Math.min(...i):0,a=i.length?Math.max(...i):1;if(a-s<1e-9){const t=Math.max(.02*Math.abs(a),.5);s-=t,a+=t}const o=Math.max(1,e.ticks??4);if("tight"!==e.mode){const t=Fe((a-s)/o);s=Math.floor(s/t)*t,a=Math.ceil(a/t)*t}"number"==typeof e.min&&Number.isFinite(e.min)&&(s=e.min),"number"==typeof e.max&&Number.isFinite(e.max)&&(a=e.max),a<=s&&(a=s+Math.max(Fe(.02*Math.abs(s)),1)),s=Ue(s),a=Ue(a);const n=Fe((a-s)/o),r=n>=1?0:n>=.1?1:2,l=[s],d=.4*n;for(let t=Math.ceil((s+d)/n)*n;t<a-d;t+=n){const e=Ue(t);e>s&&e<a&&l.push(e)}a>s&&l.push(a);const c=l.map(t=>function(t,e){for(let i=e;i<2;i++)if(Math.abs(Number(t.toFixed(i))-t)<1e-6)return i;return 2}(t,r));return{min:s,max:a,step:n,ticks:l,decimals:c}}const Ie={weight:{color:"auto",width:2,dash:"",opacity:1,point_size:3},average:{color:"var(--primary-color, #03a9f4)",width:2.5,dash:"",opacity:1,point_size:0},plan:{color:"var(--secondary-text-color, #727272)",width:2,dash:"6 4",opacity:1,point_size:0},band:{color:"var(--primary-color, #03a9f4)",width:0,dash:"",opacity:.1,point_size:0},projection:{color:"var(--disabled-text-color, #9e9e9e)",width:2,dash:"2 6",opacity:1,point_size:0},goals:{color:"var(--secondary-text-color, #727272)",width:1.5,dash:"",opacity:.45,point_size:0}};function Ge(t,e){return null!==t&&e>=t.begin&&e<=t.finish}let Le=class extends wt{constructor(){super(...arguments),this.measurements=[],this.options={},this.loading=!1,this._width=0,this._hover=null,this._id=Math.random().toString(36).slice(2,9),this._clearHover=()=>{this._hover=null}}connectedCallback(){super.connectedCallback(),this._observer=new ResizeObserver(t=>{const e=Math.round(t[0]?.contentRect.width??0);e&&e!==this._width&&(this._width=e)}),this._observer.observe(this)}disconnectedCallback(){this._observer?.disconnect(),this._observer=void 0,super.disconnectedCallback()}get _height(){return this.options.height??190}_style(t){const e=(this.options.styles??{})[t];return{...Ie[t],...e??{}}}_colour(t){const e=this._style(t).color;return"auto"!==e?e:this.model?s(this.model,"on_track"):i.no_goal}_shown(t,e){const i=this.options.show?.[t];return void 0===i?e:i}_window(t){return function(t,e,i,s){const a=t??"goal";if("goal"===a&&e){const t=i[i.length-1]?.t??s;return{from:e.begin,to:Math.max(e.finish,t,s)}}if("number"==typeof a&&a>0)return{from:s-a*ie,to:s};const o=i[0]?.t??s-2592e6,n=Math.max(i[i.length-1]?.t??s,s);return{from:o,to:n>o?n:o+ie}}(this.options.range,this.model?.goal,t,Date.now())}_renderEmpty(t){return st`<div class="empty" style=${`height:${this._height}px`}>
      <ha-icon icon="mdi:chart-line"></ha-icon>
      <span>${t}</span>
    </div>`}render(){const t=this.model;if(!t||!this.hass)return nt;const e=this._width;if(!e)return st`<div class="empty" style=${`height:${this._height}px`}></div>`;const i=this.measurements.filter(t=>Number.isFinite(t.t)&&Number.isFinite(t.v)).slice().sort((t,e)=>t.t-e.t);if(!i.length&&!t.goal)return this._renderEmpty(l(this.hass,this.loading?"chart.loading":"chart.empty"));const{from:s,to:a}=this._window(i),o=i.filter(t=>t.t>=s&&t.t<=a),n=this.options.average??0,r=n>0?function(t,e){if(e<=0||0===t.length)return[];const i=864e5*e,s=[];let a=0,o=0;for(let e=0;e<t.length;e++){for(o+=t[e].v;t[e].t-t[a].t>i;)o-=t[a].v,a+=1;s.push({t:t[e].t,v:o/(e-a+1)})}return s}(i,n).filter(t=>t.t>=s&&t.t<=a):[],d=this._height,c=this._shown("axis",!0),h=c?22:8,u=this._verticalScale(t,o,r,s,a),p=c?this._axisWidth(u):6,g=Math.max(10,e-p-8),m=Math.max(10,d-10-h),_=t=>p+(t-s)/Math.max(1,a-s)*g,f=t=>10+m-(t-u.min)/Math.max(1e-9,u.max-u.min)*m,y=this.options.line??"smooth",b=t=>t.map(t=>({x:_(t.t),y:f(t.v)})),v=`wg-plot-${this._id}`;return st`
      <div class="wrap" @pointerleave=${this._clearHover}>
        <svg
          viewBox="0 0 ${e} ${d}"
          width=${e}
          height=${d}
          role="img"
          aria-label=${this._summary(t,o)}
          @pointermove=${t=>this._onPointer(t,o,s,a,p,g)}
          @pointerdown=${t=>this._onPointer(t,o,s,a,p,g)}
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
          ${this._renderGrid(u,p,8,e,f,c)}
          <g clip-path=${`url(#${v})`}>
            ${this._renderOtherGoals(t,s,a,_,f)}
            ${this._renderBand(t,s,a,_,f)}
            ${this._renderPlan(t,s,a,_,f)}
            ${this._renderProjection(t,o,_,f)}
            ${this._renderSeries(b(o),b(r),y)}
            ${this._renderPoints(o,_,f,t)}
            ${this._renderGoalLabels(t,s,a,_,f)}
          </g>
          ${this._renderToday(s,a,_,10,m)}
          ${c?this._renderTimeAxis(s,a,_,d):nt}
          ${this._renderCursor(o,_,f,10,m)}
        </svg>
        ${this._renderTooltip(o,t)}
        <table class="sr-only">
          <caption>${l(this.hass,"chart.readings")}</caption>
          <tbody>
            ${o.slice(-12).map(e=>st`<tr>
                <td>${Jt(this.hass,e.t,!0)}</td>
                <td>${Yt(this.hass,e.v,1)} ${t.unit}</td>
              </tr>`)}
          </tbody>
        </table>
      </div>
    `}_axisWidth(t){const e=Math.max(...t.ticks.map((e,i)=>Yt(this.hass,e,t.decimals[i]).length),2);return 14+7*e}_verticalScale(t,e,i,s,a){const o=this.options.y_axis??{},n=[];for(const t of e)n.push(t.v);for(const t of i)n.push(t.v);if(t.goal&&!1!==o.include_goal){const e=this._shown("band",!0)?t.tolerance:0;for(const i of this._planPoints(t.goal,s,a))n.push(Math.max(i.slow,i.fast)+e),n.push(Math.min(i.slow,i.fast)-e)}return n.length||n.push(t.currentWeight??75),He(n,{min:o.min,max:o.max,mode:"tight"===o.mode?"tight":"nice",ticks:o.ticks??4})}_renderGrid(t,e,i,s,a,o){if(!this._shown("grid",!0))return nt;const n=t.ticks.map((n,r)=>{const l=a(n);return at`
        <line class="grid" x1=${e} x2=${s-i}
              y1=${l} y2=${l}></line>
        ${o?at`<text class="axis" x=${e-6} y=${l+3}
                        text-anchor="end">${Yt(this.hass,n,t.decimals[r])}</text>`:nt}
      `});return at`<g>${n}</g>`}_renderBand(t,e,i,s,a){if(!t.goal||!this._shown("band",!0)||t.tolerance<=0&&!t.goal.hasRange)return nt;const o=this._style("band"),n=Math.max(0,t.tolerance),r=this._planPoints(t.goal,e,i),l=r.map(t=>({x:s(t.t),y:a(Math.max(t.slow,t.fast)+n)})),d=r.map(t=>({x:s(t.t),y:a(Math.min(t.slow,t.fast)-n)})),c=function(t,e){if(t.length<2||e.length<2)return"";const i=Oe(t),s=e.slice().reverse().map(t=>`L${We(t.x)},${We(t.y)}`).join(" ");return`${i} ${s} Z`}(l,d);return c?at`<path d=${c} fill=${this._colour("band")}
                     fill-opacity=${o.opacity} stroke="none"></path>`:nt}_planPoints(t,e,i){return function(t,e,i,s=48){const a=Math.max(e,t.begin),o=Math.min(i,t.finish);if(o<=a)return[];const n=new Set([a,o]);if(t.slow.percent||t.fast.percent)for(let t=1;t<s;t++)n.add(a+(o-a)*t/s);const r=t.finish-t.begin;for(const e of[t.slow,t.fast])if(e.weeks<t.weeks&&r>0){const i=t.begin+e.weeks/t.weeks*r;i>a&&i<o&&n.add(i)}return[...n].sort((t,e)=>t-e)}(t,e,i).map(e=>{const[i,s]=he(t,e);return{t:e,slow:i,fast:s}})}_renderOtherGoals(t,e,i,s,a){if(!this._shown("goals",!0)||!t.otherGoals.length)return nt;const o=this._style("goals"),n=this._colour("goals"),r=t.otherGoals.map(({summary:t,goal:r})=>{const l=this._planPoints(r,e,i);if(l.length<2)return nt;const d=l[l.length-1],c=d.t===r.finish,h=l.map(t=>({x:s(t.t),y:a(t.slow)}));return at`
        <path d=${je(h,"linear")} fill="none" stroke=${n}
              stroke-width=${o.width} stroke-dasharray=${o.dash||nt}
              stroke-opacity=${o.opacity} stroke-linecap="round"
              data-goal=${t.name}></path>
        ${c?at`<circle cx=${s(d.t)} cy=${a(d.slow)} r="2.5" fill=${n}
                          fill-opacity=${o.opacity}></circle>`:nt}
      `});return at`<g>${r}</g>`}_renderGoalLabels(t,e,i,s,a){if(!this._shown("goals",!0)||!t.otherGoals.length)return nt;const o=t.otherGoals.map(({summary:t,goal:o})=>{const n=this._planPoints(o,e,i);if(n.length<2)return nt;const r=n[n.length-1];return at`<text class="goal-label" x=${s(r.t)-4} y=${a(r.slow)-6}
                       text-anchor="end">${t.name}</text>`});return at`<g>${o}</g>`}_renderPlan(t,e,i,s,a){if(!t.goal||!this._shown("plan",!0))return nt;const o=t.goal,n=this._style("plan"),r=this._colour("plan"),l=this._planPoints(o,e,i);if(l.length<2)return nt;const d=o.hasRange?[{line:o.slow,key:"slow"},{line:o.fast,key:"fast"}]:[{line:o.slow,key:"slow"}],c=o.finish-o.begin;return at`${d.map(({line:t,key:e})=>{const i=l.map(t=>({x:s(t.t),y:a(t[e])})),d=o.begin+Math.min(t.weeks,o.weeks)/o.weeks*c,h=le(t,o.startWeight,t.weeks);return at`
        <path d=${je(i,"linear")} fill="none"
              stroke=${r} stroke-width=${n.width}
              stroke-dasharray=${n.dash||nt}
              stroke-opacity=${n.opacity}
              stroke-linecap="round" data-line=${e}></path>
        <circle cx=${s(d)} cy=${a(h)}
                r=${"slow"===e?3.5:2.5} fill=${r}></circle>
      `})}`}_renderProjection(t,e,i,s){if(!this._shown("projection",!0)||!t.goal||null===t.projectedDate||!e.length)return nt;const a=this._style("projection"),o=e[e.length-1],n=je([{x:i(o.t),y:s(o.v)},{x:i(t.projectedDate),y:s(t.goal.targetWeight)}],"linear");return at`<path d=${n} fill="none" stroke=${this._colour("projection")}
                     stroke-width=${a.width}
                     stroke-dasharray=${a.dash||nt}
                     stroke-linecap="round"></path>`}_renderSeries(t,e,i){const s=this._style("weight"),a=this._style("average"),o=this._shown("average",!0)&&e.length>1;return at`
      <path d=${je(t,i)} fill="none"
            stroke=${this._colour("weight")}
            stroke-width=${s.width}
            stroke-dasharray=${s.dash||nt}
            stroke-opacity=${o?.45*s.opacity:s.opacity}
            stroke-linecap="round" stroke-linejoin="round"></path>
      ${o?at`<path d=${je(e,i)} fill="none"
                      stroke=${this._colour("average")}
                      stroke-width=${a.width}
                      stroke-dasharray=${a.dash||nt}
                      stroke-opacity=${a.opacity}
                      stroke-linecap="round" stroke-linejoin="round"></path>`:nt}
    `}_renderPoints(t,e,i,s){const a=this._style("weight");if(!this._shown("points",!0)||a.point_size<=0)return nt;const o=Math.ceil(t.length/120),n=this._colour("weight"),r=t.filter((e,i)=>i%o===0||i===t.length-1).map(t=>{const o=Ge(s.goal,t.t)&&Math.abs(ue(s.goal,t.t,t.v))>s.tolerance;return at`<circle cx=${e(t.t)} cy=${i(t.v)} r=${a.point_size}
                           fill=${o?"var(--card-background-color, #fff)":n}
                           stroke=${n} stroke-width="1.5"></circle>`});return at`<g>${r}</g>`}_renderToday(t,e,i,s,a){const o=Date.now();return!this._shown("today",!0)||o<t||o>e?nt:at`<line class="today" x1=${i(o)} x2=${i(o)}
                     y1=${s} y2=${s+a}></line>`}_renderTimeAxis(t,e,i,s){const a=this._width<260?2:this._width<420?3:5,o=[];for(let n=0;n<=a;n++){const r=t+(e-t)*n/a,l=0===n?"start":n===a?"end":"middle";o.push(at`<text class="axis" x=${i(r)} y=${s-6}
                  text-anchor=${l}>${Jt(this.hass,r)}</text>`)}return at`<g>${o}</g>`}_renderCursor(t,e,i,s,a){if(null===this._hover||!t[this._hover])return nt;const o=t[this._hover];return at`
      <line class="cursor" x1=${e(o.t)} x2=${e(o.t)}
            y1=${s} y2=${s+a}></line>
      <circle cx=${e(o.t)} cy=${i(o.v)} r="5" fill="none"
              stroke=${this._colour("weight")} stroke-width="2"></circle>
    `}_renderTooltip(t,e){if(null===this._hover||!t[this._hover])return nt;const i=t[this._hover],s=Ge(e.goal,i.t)?ue(e.goal,i.t,i.v):null;return st`<div
      class=${Re({tooltip:!0,right:this._hover>t.length/2})}
      role="status"
    >
      <strong>${Yt(this.hass,i.v,1)} ${e.unit}</strong>
      <span>${Jt(this.hass,i.t,!0)}</span>
      ${null===s?nt:st`<span
            >${l(this.hass,"chart.vs_plan",{value:`${s>0?"+":""}${Yt(this.hass,s,1)}`,unit:e.unit})}</span
          >`}
    </div>`}_onPointer(t,e,i,s,a,o){if(!e.length)return;const n=t.currentTarget.getBoundingClientRect(),r=(t.clientX-n.left-a)/Math.max(1,o),l=function(t,e){if(0===t.length)return-1;let i=0,s=1/0;for(let a=0;a<t.length;a++){const o=Math.abs(t[a].t-e);o<s&&(s=o,i=a)}return i}(e,i+Math.min(1,Math.max(0,r))*(s-i));l!==this._hover&&(this._hover=l)}_summary(t,e){const i=c(this.hass),s=t.unit,a=[i("chart.summary_readings",{count:e.length}),null===t.currentWeight?i("chart.summary_no_weight"):i("chart.summary_current",{value:Yt(this.hass,t.currentWeight,1),unit:s})];return null!==t.deviation&&a.push(i(t.deviation>=0?"chart.summary_above":"chart.summary_below",{value:Yt(this.hass,Math.abs(t.deviation),1),unit:s})),t.goal&&a.push(i("chart.summary_plan",{start:Yt(this.hass,t.goal.startWeight,1),target:Yt(this.hass,t.goal.targetWeight,1),unit:s})),a.join(", ")}};Le.styles=b`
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
  `,p([Mt({attribute:!1})],Le.prototype,"hass",void 0),p([Mt({attribute:!1})],Le.prototype,"model",void 0),p([Mt({attribute:!1})],Le.prototype,"measurements",void 0),p([Mt({attribute:!1})],Le.prototype,"options",void 0),p([Mt({type:Boolean})],Le.prototype,"loading",void 0),p([Et()],Le.prototype,"_width",void 0),p([Et()],Le.prototype,"_hover",void 0),Le=p([kt("wg-chart")],Le);const Be="custom";async function Ze(t,e){return function(t,e){const i=new Map,s=[...t].sort((t,e)=>t.t-e.t);for(const t of s){const s=re(t.t,e);i.has(s)||i.set(s,{day:s,weight:t.v})}return[...i.values()].sort((t,e)=>e.day.localeCompare(t.day))}(await ee(t,{source:"measurements",target:e.context.target,stamp:e.stamp}),t.config?.time_zone??"UTC")}function qe(t,e,i){const s=t?.config?.time_zone??"UTC";return`${qt(t).toLowerCase().startsWith("de")?e.day.split("-").reverse().join("."):Jt(t,oe(e.day,s),!0)} · ${Yt(t,e.weight,1)} ${i}`}let Ke=class extends wt{constructor(){super(...arguments),this.open=!1,this._error=null,this._readings=[],this._customStart=!1,this._readingsStamp=null}updated(t){super.updated(t);const e=this.model;this.hass&&e?.context.target&&null!==e.goalMode&&e.stamp!==this._readingsStamp&&(this._readingsStamp=e.stamp,this._loadReadings(this.hass,e))}async _loadReadings(t,e){try{const i=await Ze(t,e);this._readingsStamp===e.stamp&&(this._readings=i)}catch{}}render(){const t=this.model;if(!t||!this.hass)return nt;const e=t.context.entities,i=t.goalMode,s="percent"===t.rateUnit,a=s?"%/w":`${t.unit}/w`,o=s?e.rate_percent_per_week:e.rate_per_week,n=s?e.rate_percent_per_week_fast:e.rate_per_week_fast,r=t.goals.find(t=>t.active);return e.active_goal&&!r?st`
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
          ${r?st`<span class="muted">${r.name}</span>`:nt}
        </summary>
        <div class="grid">
          ${this._startRows()}
          ${this._numberRow(e.target_weight,t.unit,"rate"===i)}
          ${"target"===i?nt:this._unitRow(e.rate_unit)}
          ${this._numberRow(o,a,"target"===i)}
          ${"target"===i?nt:this._numberRow(n,a,!1)}
          ${this._dateRow(e.end_date,"open_end"===i)}
          ${this._numberRow(e.tolerance,t.unit,!1)}
          ${this._numberRow(e.overdue_days,Zt(this.hass,e.overdue_days,"unit_of_measurement")??"d",!1)}
        </div>
        ${null===i?nt:st`<p id="derived" class="hint muted">
              ${l(this.hass,"goal.derived_hint")}
            </p>`}
        ${this._error?st`<div class="error" role="alert">${this._error}</div>`:nt}
      </details>
    `}_numberRow(t,e,i){if(!t||!this.hass)return nt;const s=this.hass.states[t];if(!s)return nt;const a=(Zt(this.hass,t,"min")??0)<0,o=Number(s.state),n=""!==s.state.trim()&&Number.isFinite(o)?Vt(this.hass,o):"";return st`<label class="field">
      <span class="muted">
        ${h(this.hass,t,this.model?.context.name)}
        ${i?st`<span class="tag">${l(this.hass,"goal.derived")}</span>`:nt}
      </span>
      <span class="input">
        <input
          class="number"
          type="text"
          inputmode=${a?"text":"decimal"}
          autocomplete="off"
          .value=${n}
          ?disabled=${i||"unavailable"===s.state}
          aria-describedby=${i?"derived":nt}
          @change=${e=>this._setNumber(t,e.target.value)}
        />
        <span class="unit muted">${e}</span>
      </span>
    </label>`}_dateRow(t,e){if(!t||!this.hass?.states[t])return nt;const i=this.hass.states[t];return st`<label class="field">
      <span class="muted"
        >${h(this.hass,t,this.model?.context.name)}
        ${e?st`<span class="tag">${l(this.hass,"goal.derived")}</span>`:nt}</span
      >
      <span class="input">
        <input
          type="date"
          .value=${"unknown"===i.state||"unavailable"===i.state?"":i.state}
          ?disabled=${e||"unavailable"===i.state}
          aria-describedby=${e?"derived":nt}
          @change=${e=>this._setDate(t,e.target.value)}
        />
      </span>
    </label>`}_startRows(){const t=this.hass,e=this.model;if(!t||!e)return nt;const i=e.context.entities,s=st`${this._numberRow(i.start_weight,e.unit,!1)}
    ${this._dateRow(i.start_date,!1)}`;if(0===this._readings.length||!e.context.target)return s;const a=(o=this._readings,n=e.startDate,r=e.startWeight,n&&null!==r?o.find(t=>t.day===n&&Math.abs(t.weight-r)<1e-6)??null:null);var o,n,r;const d=a&&!this._customStart?a.day:Be,c=!i.start_weight||"unavailable"===t.states[i.start_weight]?.state;return st`<label class="field">
        <span class="muted">${l(t,"goals.form.start")}</span>
        <span class="input">
          <select
            name="start"
            .value=${d}
            ?disabled=${c}
            @change=${t=>this._pickStart(t.target.value)}
          >
            ${this._readings.map(i=>st`<option value=${i.day} ?selected=${d===i.day}>
                  ${qe(t,i,e.unit)}
                </option>`)}
            <option value=${Be} ?selected=${d===Be}>
              ${l(t,"goals.form.start_custom")}
            </option>
          </select>
        </span>
      </label>
      ${d===Be?s:nt}`}async _pickStart(e){const i=this.hass,s=this.model?.context.target;if(e===Be)return void(this._customStart=!0);const a=this._readings.find(t=>t.day===e);if(i&&s&&a){this._customStart=!1;try{await i.callService(t,"set_goal",{start_date:a.day,start_weight:a.weight},{entity_id:s}),this._error=null}catch(t){this._error=await ke(i,t)}}}_unitRow(t){if(!t||!this.hass?.states[t])return nt;const e=this.hass,i=e.states[t],s="percent"===i.state?"percent":"kg";return st`<label class="field">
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
    </label>`}async _setOption(t,e){if(this.hass)try{await this.hass.callService("select","select_option",{option:e},{entity_id:t}),this._error=null}catch(t){this._error=await ke(this.hass,t)}}async _setNumber(t,e){const i=Kt(e);if(this.hass&&null!==i)try{await this.hass.callService("number","set_value",{value:i},{entity_id:t}),this._error=null}catch(t){this._error=await ke(this.hass,t)}}async _setDate(t,e){if(this.hass&&e)try{await this.hass.callService("date","set_value",{date:e},{entity_id:t}),this._error=null}catch(t){this._error=await ke(this.hass,t)}}};Ke.styles=[Dt,b`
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
    `],p([Mt({attribute:!1})],Ke.prototype,"hass",void 0),p([Mt({attribute:!1})],Ke.prototype,"model",void 0),p([Mt({type:Boolean})],Ke.prototype,"open",void 0),p([Et()],Ke.prototype,"_error",void 0),p([Et()],Ke.prototype,"_readings",void 0),p([Et()],Ke.prototype,"_customStart",void 0),Ke=p([kt("wg-goal-editor")],Ke);let Ve=class extends wt{constructor(){super(...arguments),this._draft=null,this._error=null,this._busy=!1,this._readings=null,this._open=()=>{const t=this.hass,e=this.model?.currentWeight??null;this._readings=null,this._loadReadings(),this._draft={name:"",mode:"target",unit:"kg",start:"",startDate:ne(t?.config?.time_zone),startWeight:null===e?"":Vt(t,e),endDate:"",target:"",rate:"",rateFast:"",activate:!0},this._error=null},this._close=()=>{this._draft=null,this._error=null},this._submit=async e=>{e.preventDefault();const i=this.hass,s=this._draft,a=this.model?.context.target;if(!i||!s||!a)return;const o=c(i),n="rate"!==s.mode,r="target"!==s.mode,l="open_end"!==s.mode,d=Kt(s.target),h=Kt(s.rate),u=s.rateFast.trim()?Kt(s.rateFast):null,p=s.startWeight.trim()?Kt(s.startWeight):null;if(l&&!s.endDate||n&&null===d||r&&null===h||s.rateFast.trim()&&null===u||s.start===Be&&s.startWeight.trim()&&null===p)return void(this._error=o("goals.form.incomplete"));const g={name:s.name,goal_mode:s.mode,activate:s.activate};if(l&&(g.end_date=s.endDate),n&&(g.target_weight=d),r){const t="percent"===s.unit?"rate_percent_per_week":"rate_per_week";g[t]=h,null!==u&&(g[`${t}_fast`]=u)}const m=this._readings?.find(t=>t.day===s.start);m?(g.start_date=m.day,g.start_weight=m.weight):(s.startDate&&(g.start_date=s.startDate),null!==p&&(g.start_weight=p)),this._busy=!0;try{await i.callService(t,"create_goal",g,{entity_id:a}),this._close()}catch(t){this._error=await ke(i,t)}finally{this._busy=!1}}}render(){const t=this.hass,e=this.model;if(!t||!e?.context.target)return nt;const i=c(t),s=this._draft;if(!s)return st`<button class="control open" @click=${this._open}>
        <ha-icon icon="mdi:plus"></ha-icon>
        <span>${i("goals.new")}</span>
      </button>`;const a=e.unit,o="rate"!==s.mode,n="target"!==s.mode,r="open_end"!==s.mode,l="percent"===s.unit?"%":a,d=(t,e,i=!1)=>st`<label class="field">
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
        ${s.start===Be?st`${h("startDate",i("goals.form.start_date"))}
            ${d("startWeight",i("goals.form.start_weight",{unit:a}))}`:nt}
        ${r?h("endDate",i("goals.form.end_date")):nt}
        ${o?d("target",i("goals.form.target_weight",{unit:a})):nt}
        ${n?st`<label class="field wide">
                <span class="muted">${i("goals.form.unit")}</span>
                <select
                  name="unit"
                  .value=${s.unit}
                  @change=${t=>this._set("unit",t.target.value)}
                >
                  <option value="kg" ?selected=${"kg"===s.unit}>
                    ${i("goal.unit_kg",{unit:a})}
                  </option>
                  <option value="percent" ?selected=${"percent"===s.unit}>
                    ${i("goal.unit_percent")}
                  </option>
                </select>
              </label>
              ${d("rate",i("goals.form.rate",{unit:l}),!0)}
              ${d("rateFast",i("goals.form.rate_fast",{unit:l}),!0)}`:nt}
        <label class="check wide">
          <input
            type="checkbox"
            name="activate"
            .checked=${s.activate}
            @change=${t=>this._set("activate",t.target.checked)}
          />
          <span>${i("goals.form.activate")}</span>
        </label>
        ${this._error?st`<div class="error wide" role="alert">${this._error}</div>`:nt}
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
    `}_startField(t){const e=this.hass,i=this._readings;if(null!==i&&0===i.length)return nt;const s=c(e),a=this.model?.unit??"kg";return st`<label class="field wide">
      <span class="muted">${s("goals.form.start")}</span>
      <select
        name="start"
        .value=${t.start}
        ?disabled=${null===i}
        @change=${t=>this._set("start",t.target.value)}
      >
        ${(i??[]).map(i=>st`<option value=${i.day} ?selected=${t.start===i.day}>
              ${qe(e,i,a)}
            </option>`)}
        <option value=${Be} ?selected=${t.start===Be}>
          ${s("goals.form.start_custom")}
        </option>
      </select>
    </label>`}async _loadReadings(){const t=this.hass,e=this.model;if(!t||!e)return;let i=[];try{i=await Ze(t,e)}catch{}this._readings=i;const s=this._draft;s&&""===s.start&&(this._draft={...s,start:i[0]?.day??Be})}_set(t,e){this._draft&&(this._draft={...this._draft,[t]:e})}};Ve.styles=[Dt,b`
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
    `],p([Mt({attribute:!1})],Ve.prototype,"hass",void 0),p([Mt({attribute:!1})],Ve.prototype,"model",void 0),p([Et()],Ve.prototype,"_draft",void 0),p([Et()],Ve.prototype,"_error",void 0),p([Et()],Ve.prototype,"_busy",void 0),p([Et()],Ve.prototype,"_readings",void 0),Ve=p([kt("wg-new-goal")],Ve);const Ye=`/config/integrations/integration/${t}`;let Xe=class extends wt{constructor(){super(...arguments),this._error=null,this._navigate=t=>{t.ctrlKey||t.metaKey||t.shiftKey||0!==t.button||(t.preventDefault(),history.pushState(null,"",Ye),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}}render(){const t=this.model,e=this.hass;if(!t||!e||!t.context.entities.active_goal)return nt;const i=[...t.goals].reverse();return st`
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
        ${this._error?st`<div class="error" role="alert">${this._error}</div>`:nt}
        <p class="hint muted">
          <a href=${Ye} @click=${this._navigate}
            >${l(e,"goals.manage")}</a
          >
        </p>
      </details>
    `}_renderGoal(t){const e=this.hass,i=this.model?.unit??"kg";return st`<li class=${t.active?"active":""}>
      <div class="line">
        <span class="name">
          ${t.name}
          ${t.active?st`<span class="tag">${l(e,"goals.active")}</span>`:nt}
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
        ${t.active?nt:st`<button class="control small" @click=${()=>this._activate(t)}>
              ${l(e,"goals.activate")}
            </button>`}
      </div>
    </li>`}_targets(t){const e=this.hass,i=Yt(e,t.targetWeight,1);return null===t.targetWeightFast?i:`${i} … ${Yt(e,t.targetWeightFast,1)}`}_period(t){const e=this.hass,i=e?.config?.time_zone??"UTC",s=t=>Jt(e,t?oe(t,i):null,!0),a=null===t.endDateFast?s(t.endDate):`${s(t.endDateFast)} … ${s(t.endDate)}`;return`${s(t.startDate)} – ${a}`}_renderOutcome(t){const e=this.hass,i=t.result;if(i){const t=i.reached?"goals.reached":"goals.missed";return st`<span class="outcome ${i.reached?"reached":""}">
        <ha-icon
          icon=${i.reached?"mdi:check-circle-outline":"mdi:close-circle-outline"}
        ></ha-icon>
        ${l(e,t,{value:Yt(e,i.weight,1),unit:this.model?.unit??"kg"})}
      </span>`}const s=ne(e.config?.time_zone);let a="goals.running";return t.startDate&&s<t.startDate?a="goals.planned":t.endDate&&s>t.endDate&&(a="goals.no_reading"),st`<span class="outcome muted">${l(e,a)}</span>`}async _activate(t){const e=this.model?.context.entities.active_goal;if(this.hass&&e)try{await this.hass.callService("select","select_option",{option:t.name},{entity_id:e}),this._error=null}catch(t){this._error=await ke(this.hass,t)}}};Xe.styles=[Dt,b`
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
    `],p([Mt({attribute:!1})],Xe.prototype,"hass",void 0),p([Mt({attribute:!1})],Xe.prototype,"model",void 0),p([Et()],Xe.prototype,"_error",void 0),Xe=p([kt("wg-goals")],Xe);let Je=class extends wt{constructor(){super(...arguments),this.name="",this.compact=!1,this.passive=!1,this._openStatus=()=>{const t=this.model?.context.entities.status;t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}}render(){const t=this.model;if(!t)return nt;const e=t.status,i=s(t);if(this.compact)return st`
        <div class="compact">
          <span class="name" title=${this.name}>${this.name}</span>
          ${null===t.currentWeight?nt:st`<span class="now" style=${`color:${i}`}
                >${Yt(this.hass,t.currentWeight,1)}
                ${t.unit}</span
              >`}
        </div>
      `;const o=u(this.hass,jt(this.hass,t.context.entities.status))||e,n=st`
      <ha-icon icon=${a[e]??"mdi:information-outline"}></ha-icon>
      <span>${o}</span>
    `;return st`
      <div class="header">
        <div class="badge" style=${`background:${i}`}>
          <ha-icon icon=${this.icon??"mdi:scale-bathroom"}></ha-icon>
        </div>
        <div class="titles">
          <span class="name" title=${this.name}>${this.name}</span>
          ${t.endDate?st`<span class="muted sub"
                >${l(this.hass,"header.until",{date:u(this.hass,jt(this.hass,t.context.entities.end_date))||t.endDate})}</span
              >`:nt}
        </div>
        ${this.passive?st`<span class="status" style=${`color:${i}`}>${n}</span>`:st`<button
              class="status"
              style=${`color:${i}`}
              @click=${this._openStatus}
              aria-label=${l(this.hass,"header.status",{status:o})}
            >
              ${n}
            </button>`}
      </div>
    `}};Je.styles=[Dt,b`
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
    `],p([Mt({attribute:!1})],Je.prototype,"hass",void 0),p([Mt({attribute:!1})],Je.prototype,"model",void 0),p([Mt()],Je.prototype,"name",void 0),p([Mt()],Je.prototype,"icon",void 0),p([Mt({type:Boolean})],Je.prototype,"compact",void 0),p([Mt({type:Boolean})],Je.prototype,"passive",void 0),Je=p([kt("wg-header")],Je);let Qe=class extends wt{constructor(){super(...arguments),this.passive=!1}render(){const t=this.model;if(!t||!this.hass)return nt;const e=c(this.hass),i=s(t),a=st`
      <span class="number"
        >${Yt(this.hass,t.currentWeight,1)}</span
      >
      <span class="unit muted">${t.unit}</span>
    `;return st`
      <div class="hero">
        ${this.passive?st`<span class="value">${a}</span>`:st`<button
              class="value"
              @click=${()=>this._more(t.context.entities.weight)}
            >
              ${a}
            </button>`}
        ${null===t.deviation?nt:st`<div class="deviation" style=${`color:${i}`}>
              <ha-icon
                icon=${t.deviation>0?"mdi:arrow-up":t.deviation<0?"mdi:arrow-down":"mdi:equal"}
              ></ha-icon>
              <span>
                ${0===t.deviation?e("hero.on_plan"):`${Yt(this.hass,Math.abs(t.deviation),1)} ${t.unit} ${t.deviation>0?e("hero.above_plan"):e("hero.below_plan")}`}
              </span>
            </div>`}
      </div>
    `}_more(t){t&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}};Qe.styles=[Dt,b`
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
    `],p([Mt({attribute:!1})],Qe.prototype,"hass",void 0),p([Mt({attribute:!1})],Qe.prototype,"model",void 0),p([Mt({type:Boolean})],Qe.prototype,"passive",void 0),Qe=p([kt("wg-hero")],Qe);let ti=class extends wt{render(){const t=this.model;if(!t||null===t.weightProgress&&null===t.timeProgress)return nt;const e=s(t,"on_track");return st`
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
    </div>`}};ti.styles=[Dt,b`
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
    `],p([Mt({attribute:!1})],ti.prototype,"hass",void 0),p([Mt({attribute:!1})],ti.prototype,"model",void 0),ti=p([kt("wg-progress")],ti);let ei=class extends ye{constructor(){super(...arguments),this._gestures=new we({enabled:()=>be(this._config),hold:()=>ve(this._config?.hold_action),doubleTap:()=>ve(this._config?.double_tap_action),fire:t=>this._fireAction(t)})}static getStubConfig(t,i){const s=i.find(t=>t.endsWith("_status"));return{type:`custom:${e}`,entity:s??i[0]}}static async getConfigElement(){return await Promise.resolve().then(function(){return hi}),document.createElement(`${e}-editor`)}chartOptions(){const t=this._config??{},e={source:t.source,range:t.range,average:t.average,line:t.line,height:t.height,y_axis:t.y_axis,show:t.show,styles:t.styles},i=t.chart??{};return{...e,...i,y_axis:{...e.y_axis??{},...i.y_axis??{}},show:{...e.show??{},...i.show??{}},styles:{...e.styles??{},...i.styles??{}}}}needsMeasurements(){return!1!==this._config?.show_chart}disconnectedCallback(){super.disconnectedCallback(),this._gestures.reset()}_fireAction(t){if(!this._config)return;const e=this._config.entity??this._model?.context.target;this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{...this._config,entity:e},action:t},bubbles:!0,composed:!0}))}getCardSize(){let t=2;return!1!==this._config?.show_chart&&(t+=3),!1!==this._config?.show_progress&&(t+=1),!1!==this._config?.show_record&&(t+=1),!1!==this._config?.show_goals&&(t+=1),t}render(){const t=this.missingGoalMessage();if(t)return this.renderProblem(t);const e=this._model,i=this._config;if(!e||!i||!this.hass)return st`<ha-card></ha-card>`;const s=!1!==i.show_chart,a=!1!==i.show_record,o=be(i),n=function(t){return!!be(t)&&(void 0===t.tap_action||ve(t.tap_action)||ve(t.hold_action)||ve(t.double_tap_action))}(i),r=this._gestures;return st`
      <ha-card
        class=${n?"actionable":""}
        role=${n?"button":nt}
        tabindex=${n?"0":nt}
        aria-label=${n?i.name??e.context.name:nt}
        @pointerdown=${r.down}
        @pointermove=${r.move}
        @pointerup=${r.up}
        @pointercancel=${r.cancel}
        @contextmenu=${r.contextMenu}
        @keydown=${r.key}
      >
        <div class="content">
          ${!1===i.show_header?nt:st`<wg-header
                .hass=${this.hass}
                .model=${e}
                .name=${i.name??e.context.name}
                .icon=${i.icon}
                ?compact=${"compact"===i.header}
                ?passive=${o}
              ></wg-header>`}

          ${!1===i.show_hero?nt:st`<wg-hero
                .hass=${this.hass}
                .model=${e}
                ?passive=${o}
              ></wg-hero>`}

          ${!1===i.show_badges?nt:st`<wg-badges
                .hass=${this.hass}
                .model=${e}
                .badges=${i.badges}
                ?passive=${o}
              ></wg-badges>`}

          ${s?st`
                ${this._fetchError?st`<div class="notice" role="alert">${this._fetchError}</div>`:nt}
                <wg-chart
                  .hass=${this.hass}
                  .model=${e}
                  .measurements=${this._measurements}
                  .options=${this.chartOptions()}
                  .loading=${this._loading}
                ></wg-chart>
              `:nt}

          ${!1===i.show_progress?nt:st`<wg-progress .hass=${this.hass} .model=${e}></wg-progress>`}

          ${a?st`<wg-actions
                .hass=${this.hass}
                .model=${e}
                .showRecord=${!1!==i.show_record}
                .showRecordDate=${!1!==i.show_record_date}
              ></wg-actions>`:nt}

          ${!1===i.show_goal_editor?nt:st`<wg-goal-editor
                .hass=${this.hass}
                .model=${e}
                .open=${"no_goal"===e.status}
              ></wg-goal-editor>`}

          ${!1===i.show_goals?nt:st`<wg-goals .hass=${this.hass} .model=${e}></wg-goals>`}
        </div>
      </ha-card>
    `}};ei.styles=[Dt,b`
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
    `],ei=p([kt(e)],ei),window.customCards=window.customCards??[];const ii=navigator.language||"en",si=[{type:e,name:d(ii,"picker.card_name"),description:d(ii,"picker.card_description"),preview:!0,documentationURL:"https://github.com/julezdean/ha-weight-goal"}];for(const t of si)window.customCards.some(e=>e.type===t.type)||window.customCards.push(t);let ai;function oi(e,i){if("source"===i)return l(e,"badge.source.sensor");const s=`component.${t}.entity.sensor.${i}.name`,a=e?.localize?.(s);if("string"==typeof a&&a)return a;for(const s of["number","date"]){const a=e?.localize?.(`component.${t}.entity.${s}.${i}.name`);if("string"==typeof a&&a)return a}return i}function ni(t,e){return[{name:"",type:"grid",schema:["show_header","show_hero","show_badges","show_chart","show_progress",...e.manual?["show_record"]:[],...e.manual&&e.record?["show_record_date"]:[],"show_goal_editor","show_goals"].map(t=>({name:t,selector:{boolean:{}}}))},{name:"header",selector:{select:{mode:"dropdown",options:[{value:"full",label:t("editor.header_full")},{value:"compact",label:t("editor.header_compact")}]}}}]}function ri(t){return[{name:"",type:"grid",schema:[{name:"source",selector:{select:{mode:"dropdown",options:[{value:"measurements",label:t("editor.source_measurements")},{value:"history",label:t("editor.source_history")}]}}},{name:"range",selector:{select:{mode:"dropdown",custom_value:!0,options:[{value:"goal",label:t("editor.range_goal")},{value:"30",label:t("editor.range_30")},{value:"90",label:t("editor.range_90")},{value:"365",label:t("editor.range_365")},{value:"all",label:t("editor.range_all")}]}}},{name:"line",selector:{select:{mode:"dropdown",options:[{value:"smooth",label:t("editor.line_smooth")},{value:"linear",label:t("editor.line_linear")},{value:"step",label:t("editor.line_step")}]}}},{name:"average",selector:{number:{min:0,max:60,step:1,mode:"box",unit_of_measurement:"d"}}},{name:"height",selector:{number:{min:100,max:500,step:10,mode:"box",unit_of_measurement:"px"}}}]},{name:"y_axis",type:"expandable",title:t("editor.y_axis"),schema:[{name:"",type:"grid",schema:[{name:"mode",selector:{select:{mode:"dropdown",options:[{value:"nice",label:t("editor.mode_nice")},{value:"tight",label:t("editor.mode_tight")}]}}},{name:"include_goal",selector:{boolean:{}}},{name:"min",selector:{number:{min:0,max:500,step:.5,mode:"box"}}},{name:"max",selector:{number:{min:0,max:500,step:.5,mode:"box"}}},{name:"ticks",selector:{number:{min:2,max:10,step:1,mode:"box"}}}]}]},{name:"show",type:"expandable",title:t("editor.layers"),schema:[{name:"",type:"grid",schema:[{name:"band",selector:{boolean:{}}},{name:"plan",selector:{boolean:{}}},{name:"goals",selector:{boolean:{}}},{name:"average",selector:{boolean:{}}},{name:"projection",selector:{boolean:{}}},{name:"points",selector:{boolean:{}}},{name:"today",selector:{boolean:{}}},{name:"grid",selector:{boolean:{}}},{name:"axis",selector:{boolean:{}}}]}]}]}console.info("%c WEIGHT-GOAL-CARD %c 0.12.0-beta.3 ","color:#fff;background:#03a9f4;font-weight:700","color:#03a9f4;background:#fff;font-weight:700");const li={device_id:"editor.device",name:"editor.name",icon:"editor.icon",badges:"editor.badges",source:"editor.source",range:"editor.range",line:"editor.line",average:"editor.average",height:"editor.height",mode:"editor.mode",include_goal:"editor.include_goal",min:"editor.min",max:"editor.max",ticks:"editor.ticks",band:"editor.band",plan:"editor.plan",projection:"editor.projection",goals:"editor.goals",points:"editor.points",today:"editor.today",grid:"editor.grid",axis:"editor.axis",show_header:"editor.show_header",header:"editor.header",show_hero:"editor.show_hero",show_badges:"editor.show_badges",show_chart:"editor.show_chart",show_progress:"editor.show_progress",show_record:"editor.show_record",show_record_date:"editor.show_record_date",show_goal_editor:"editor.show_goal_editor",show_goals:"editor.show_goals",tap_action:"editor.tap_action",hold_action:"editor.hold_action",double_tap_action:"editor.double_tap_action"},di={device_id:"editor.device_help",badges:"editor.badges_help",source:"editor.source_help",average:"editor.average_help",range:"editor.range_help",mode:"editor.mode_help",include_goal:"editor.include_goal_help",min:"editor.axis_bound_help",max:"editor.axis_bound_help",tap_action:"editor.tap_action_help"};let ci=class extends wt{constructor(){super(...arguments),this._ready=!1,this._changed=t=>{t.stopPropagation();const e={...t.detail.value},i=e.device_id;if(delete e.device_id,i&&i!==this._entityDevice()){const t=this.hass?Ot(this.hass,{device_id:i}).target:void 0;t?e.entity=t:e.device_id=i}"string"==typeof e.range&&/^\d+$/.test(e.range)&&(e.range=Number(e.range));const s=(this._config?.badges??[]).filter(t=>"object"==typeof t);s.length&&(e.badges=[...e.badges??[],...s]),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}}setConfig(t){this._config=t}connectedCallback(){super.connectedCallback(),(ai||(ai=(async()=>{if(customElements.get("ha-form"))return;const t=await(window.loadCardHelpers?.());if(!t)return;const e=t.createCardElement({type:"entities",entities:[]}).constructor.getConfigElement;e&&await e()})().catch(()=>{})),ai).then(()=>{this._ready=!0})}_schema(){const e=c(this.hass);return[{name:"device_id",required:!0,selector:{device:{integration:t}}},{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},(i=this.hass,{name:"badges",selector:{select:{multiple:!0,mode:"list",options:Se.map(t=>({value:t,label:oi(i,t)}))}}}),{name:"",type:"expandable",title:e("editor.sections"),schema:ni(e,{manual:this._manualOffered(),record:!1!==this._config?.show_record})},{name:"",type:"expandable",title:e("editor.chart"),schema:ri(e)},{name:"",type:"expandable",title:e("editor.interactions"),schema:[{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}]}];var i}_manualOffered(){if(!this.hass||!this._config)return!1;const t=Ot(this.hass,this._config).entities.manual_weight,e=t?this.hass.states[t]:void 0;return!!e&&"unavailable"!==e.state}render(){return this.hass&&this._config?this._ready||customElements.get("ha-form")?st`
      <ha-form
        .hass=${this.hass}
        .data=${this._defaults()}
        .schema=${this._schema()}
        .computeLabel=${t=>function(t,e){const i=li[e.name];return i?l(t,i):e.title??e.name}(this.hass,t)}
        .computeHelper=${t=>function(t,e){const i=di[e.name];return i?l(t,i):void 0}(this.hass,t)}
        @value-changed=${this._changed}
      ></ha-form>
    `:st`<p class="fallback">
        ${l(this.hass,"editor.loading")}
      </p>`:nt}_defaults(){const t=this._config;return{show_header:!0,header:"full",show_hero:!0,show_badges:!0,show_chart:!0,show_progress:!0,show_record:!0,show_record_date:!0,show_goal_editor:!0,show_goals:!0,source:"measurements",range:"goal",line:"smooth",average:7,...t,device_id:t.device_id??this._entityDevice(),badges:(t.badges??Me).filter(t=>"string"==typeof t),y_axis:{mode:"nice",include_goal:!0,...t.y_axis??{}},show:{band:!0,plan:!0,goals:!0,average:!0,projection:!0,points:!0,today:!0,grid:!0,axis:!0,...t.show??{}}}}_entityDevice(){const t=this._config?.entity;return t&&this.hass?.entities?.[t]?.device_id||void 0}};ci.styles=b`
    .fallback {
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }
  `,p([Mt({attribute:!1})],ci.prototype,"hass",void 0),p([Et()],ci.prototype,"_config",void 0),p([Et()],ci.prototype,"_ready",void 0),ci=p([kt(`${e}-editor`)],ci);var hi=Object.freeze({__proto__:null,get WeightGoalCardEditor(){return ci}});
