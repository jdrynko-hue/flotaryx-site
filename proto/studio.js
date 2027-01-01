const byId = id => document.getElementById(id);
const add = values => values.reduce((total, value) => total + value, 0);
const SUPPORTED = ['en','pl','de','sk','cs','hu','ro','es','fr','it','uk','pt'];
const canonical = value => {
  const code = (value || '').trim().toLowerCase().split('-')[0];
  return SUPPORTED.includes(code) ? code : null;
};
let storedLanguage = null;
try { storedLanguage = localStorage.getItem('flotaryx-language'); } catch {}
const params = new URLSearchParams(location.search);
const lang = canonical(params.get('lang')) || canonical(storedLanguage) ||
  (navigator.languages || [navigator.language]).map(canonical).find(Boolean) || 'en';
const I18N = window.FLOTARYX_STUDIO_I18N;
const us = lang === 'en' && params.get('currency') === 'usd';
const T = us ? {...I18N.en, locale: 'en-US', currency: 'USD'} : I18N[lang];
const t = (key, values = {}) => Object.entries(values)
  .reduce((text, [name, value]) => text.replaceAll('{' + name + '}', value), T[key]);
// Demo amounts only. Both English previews use the same illustrative values.
const factor = {PLN: 1, GBP: 0.2, USD: 0.2, EUR: 0.235}[T.currency];
const amount = new Intl.NumberFormat(T.locale, {
  style: 'currency', currency: T.currency, maximumFractionDigits: 0,
});
const money = value => amount.format(Math.round(value * factor));
const perKmFormat = new Intl.NumberFormat(T.locale, {
  style: 'currency', currency: T.currency, minimumFractionDigits: 2, maximumFractionDigits: 3,
});
const rateLabel = value => perKmFormat.format(value * factor) + '/km';
const integer = new Intl.NumberFormat(T.locale);
const monthFormat = new Intl.DateTimeFormat(T.locale, {month: 'short', timeZone: 'UTC'});
const months = [6, 7, 8, 9, 10, 11].map(m => monthFormat.format(Date.UTC(2026, m, 15)));
const categories = [
  [t('catService'), 'var(--forest)'], [t('catLeasing'), 'var(--mint)'], [t('catOther'), 'var(--blue)'],
];
const states = {
  ready: [t('ready'), '#0e4133', 'green'],
  service: [t('inService'), '#3c9073', 'green'],
  stopped: [t('stopped'), 'var(--red)', 'red'],
};
const deadlineStates = {
  overdue: [t('overdue'), 'var(--red)', 'red'],
  soon: [t('soon'), 'var(--amber)', 'amber'],
  scheduled: [t('later'), 'var(--forest)', 'green'],
  unknown: [t('noDate'), 'var(--blue)', 'blue'],
};
const reference = new Date('2026-12-13T00:00:00Z');
const dateFormat = new Intl.DateTimeFormat(T.locale, {dateStyle:'medium',timeZone:'UTC'});
const dailyRate = 320;
const models = ['Ford Transit', 'Renault Master', 'Mercedes Sprinter', 'Toyota Proace'];
const vehicles = Array.from({length:24}, (_, i) => ({
  id: 'FX '+(2424+i), model:models[i%4],
  state:i<18?'ready':i<23?'service':'stopped',
  reports:months.map((_,m)=>({
    expenses:[
      100+(i*163+m*185)%900+(m===4&&i%3===0?700:0),
      1280+i%4*130,
      80+(i*91+m*42)%490,
    ],
    days:(i+m*3)%7===0?3:(i*3+m)%9===0?1:0,
    verifiedKm:i%8===0&&m>1?null:1550+(i*409+m*233)%2500,
  })),
  due:[
    {kind:t('kindInspection'),offset:i===15?null:i<3?-i-2:i*3+2},
    {kind:t('kindInsurance'),offset:i===20?null:i<6?i+3:i*4+20},
  ],
}));
const priorities = {
  'FX 2447': t('prioBrake'),
  'FX 2442': t('prioApproval'),
  'FX 2443': t('prioSuspension'),
};
const views={
  overview:[t('overview'),t('overviewDesc')],
  costs:[t('costs'),t('costsDesc')],
  deadlines:[t('deadlines'),t('deadlinesDesc')],
  efficiency:[t('efficiency'),t('efficiencyDesc')],
};
const requestedView = params.get('view');
let view = Object.hasOwn(views, requestedView) ? requestedView : 'overview';
const detailActions = [];
const format = data => typeof data==='number'?integer.format(data):data;
function action(callback) { return detailActions.push(callback)-1; }
function table(headings, rows) {
  return '<table><thead><tr>'+headings.map(x=>'<th>'+x+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+format(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function openDetail(title, note, rows, headings=[t('item'),t('value')]) {
  byId('detail-title').textContent=title;
  byId('detail-note').textContent=note;
  byId('detail-body').innerHTML=table(headings,rows);
  byId('detail').showModal();
}
function card(title,sub,content,wide=false) {
  return '<article class="card'+(wide?' wide':'')+'"><header><h2>'+title+'</h2><p>'+sub+'</p></header>'+content+'</article>';
}
function kpis(items) {
  return '<div class="kpis">'+items.map(([label,value,note,tone])=>
    '<div class="kpi '+tone+'"><span>'+label+'</span><strong>'+value+'</strong><small>'+note+'</small></div>').join('')+'</div>';
}
function legend(entries) {
  return '<div class="legend">'+entries.map(([name,color])=>'<span><i style="--tone:'+color+'"></i>'+name+'</span>').join('')+'</div>';
}
function plot(rows,labels,callback) {
  // Axis ticks are rounded in the displayed currency.
  const peak=Math.max(1,...rows.map(row=>add(row.values)*factor));
  const unit=10**Math.floor(Math.log10(peak / 4));
  const tick=Math.ceil(peak / (4*unit))*unit;
  const max=4*tick/factor;
  const axis=Array.from({length:5},(_,i)=>'<span>'+amount.format((4-i)*tick)+'</span>').join('');
  const bars=rows.map(row=>'<div class="column"><button data-act="'+action(()=>callback(row))+
    '" aria-label="'+row.label+': '+money(add(row.values))+'" style="height:'+Math.max(1,add(row.values)/max*100)+'%">'+
    row.values.map((v,i)=>'<span aria-hidden="true" style="flex:'+v+';background:'+labels[i][1]+'"></span>').join('')+
    '</button><span class="month">'+row.label+'</span></div>').join('');
  return '<figure class="figure"><div class="chart-frame"><div class="chart-axis" aria-hidden="true">'+axis+'</div><div class="plot">'+bars+'</div></div>'+legend(labels)+
    '<details><summary>'+t('showTable')+'</summary>'+table([t('month'),...labels.map(([l])=>l)],
      rows.map(row=>[row.label,...row.values.map(money)]))+'</details></figure>';
}
function bars(rows,max) {
  return '<div class="bar-list">'+rows.map(({label,value,text,color,click})=>
    '<button class="bar-button" data-act="'+action(click)+'"><span class="bar-title"><span>'+label+'</span><b>'+text+
    '</b></span><span class="bar-track" aria-hidden="true"><i style="--pct:'+100*value/Math.max(1,max)+'%;--tone:'+color+
    '"></i></span></button>').join('')+'</div>';
}
function list(rows) {
  return '<div class="list">'+rows.map(({label,sub,badge,tone,click})=>
    '<button data-act="'+action(click)+'"><span><strong>'+label+'</strong><small>'+sub+
    '</small></span><span class="badge '+tone+'">'+badge+'</span></button>').join('')+'</div>';
}
function current() {
  return vehicles.filter(v=>byId('vehicle').value==='all'||v.id===byId('vehicle').value);
}
function deadlines(active) {
  return active.flatMap(vehicle=>vehicle.due.map(({kind,offset})=>{
    const state=offset===null?'unknown':offset<0?'overdue':offset<=14?'soon':'scheduled';
    const date=offset===null?t('noDate'):dateFormat.format(reference.getTime()+offset*86400000);
    return {vehicle:vehicle.id,kind,offset,state,date};
  })).sort((a,b)=>(a.offset??Infinity)-(b.offset??Infinity));
}
function deadlineDetail(row) {
  openDetail(row.vehicle,t('asOf',{date:dateFormat.format(reference)}),[
    [t('kind'),row.kind],[t('due'),row.date],[t('status'),deadlineStates[row.state][0]],
  ]);
}
function overview(active) {
  const counts=Object.keys(states).map(state=>[state,active.filter(v=>v.state===state)]);
  const due=deadlines(active);
  const readiness=counts.map(([state,items])=>({label:states[state][0],value:items.length,
    text:t('of',{a:integer.format(items.length),b:integer.format(active.length)}),color:states[state][1],
    click:()=>openDetail(states[state][0],t('currentState'),items.map(v=>[v.id,v.model]),[t('vehicle'),t('model')])}));
  const attention=[
    ...active.filter(v=>v.id in priorities).map(v=>({label:v.id,sub:priorities[v.id],badge:states[v.state][0],tone:states[v.state][2],
      click:()=>openDetail(v.id,t('eventDetails'),[[t('task'),priorities[v.id]],[t('state'),states[v.state][0]]])})),
    ...due.filter(r=>r.state==='overdue'||r.state==='soon').slice(0,4).map(r=>({label:r.vehicle+' · '+r.kind,
      sub:r.date,badge:deadlineStates[r.state][0],tone:deadlineStates[r.state][2],click:()=>deadlineDetail(r)})),
  ];
  return kpis([
    [t('kpiReady'),counts[0][1].length,t('ofVehicles',{n:active.length}),'green'],
    [t('inService'),counts[1][1].length,t('kpiServiceSub'),''],
    [t('overdue'),due.filter(r=>r.state==='overdue').length,t('kpiOverdueSub'),'alert'],
  ])+'<div class="grid">'+card(t('today'),t('todaySub'),attention.length?list(attention):'<p>'+t('noIssues')+'</p>')+
    card(t('readiness'),t('readinessSub',{date:dateFormat.format(reference)}),
      '<div class="status-track" aria-hidden="true">'+counts.filter(([,items])=>items.length).map(([state,items])=>
        '<span style="flex:'+items.length+';--tone:'+states[state][1]+'">'+items.length+'</span>').join('')+
      '</div>'+bars(readiness,active.length))+'</div>';
}
function costs(active) {
  const period=Number(byId('range').value);
  const first=months.length-period;
  const rows=months.slice(first).map((label,index)=>{
    const reports=active.map(v=>v.reports[index+first]);
    return {label,values:categories.map((_,i)=>add(reports.map(r=>r.expenses[i]))),days:add(reports.map(r=>r.days))};
  });
  const ranked=active.map(v=>({id:v.id,model:v.model,reports:v.reports.slice(first),total:add(v.reports.slice(first).map(r=>add(r.expenses)))}))
    .sort((a,b)=>b.total-a.total||a.id.localeCompare(b.id)).slice(0,5);
  const days=add(rows.map(r=>r.days));
  const forecast=[[t('estimate'),'var(--amber)']];
  return kpis([
    [t('actual'),money(add(rows.map(r=>add(r.values)))),t('actualSub'),'green'],
    [t('downDays'),days,t('downDaysSub'),''],
    [t('estCost'),money(days*dailyRate),t('rateSub',{rate:money(dailyRate)}),'amber'],
  ])+'<div class="grid">'+
    card(t('byMonth'),t('byMonthSub'),
      plot(rows,categories,row=>openDetail(t('costsTitle',{month:row.label}),t('actualExpenses'),categories.map(([label],i)=>[label,money(row.values[i])]))))+
    card(t('estCost'),t('downSub'),
      plot(rows.map(r=>({...r,values:[r.days*dailyRate]})),forecast,row=>openDetail(t('estTitle',{month:row.label}),t('estNote'),[
        [t('downDays'),row.days],[t('rate'),money(dailyRate)],[t('estCostRow'),money(row.values[0])],
      ])))+card(t('topCosts'),t('topCostsSub'),bars(ranked.map(v=>({
        label:v.id+' · '+v.model,value:v.total,text:money(v.total),color:'var(--forest)',
        click:()=>openDetail(v.id,t('vehicleCosts'),categories.map(([label],i)=>[label,money(add(v.reports.map(r=>r.expenses[i])))])),
      })),ranked[0]?.total??0),true)+'</div>';
}
function efficiency(active) {
  const period=Number(byId('range').value);
  const records=active.map(v=>{
    const reports=v.reports.slice(-period);
    const verified=reports.every(row=>row.verifiedKm!==null);
    const km=verified?add(reports.map(row=>row.verifiedKm)):null;
    const expense=add(reports.map(row=>add(row.expenses)));
    return {...v,expense,km,rate:km>0?expense/km:null};
  });
  const comparable=records.filter(v=>v.rate!==null).sort((a,b)=>b.rate-a.rate);
  const fleetKm=add(comparable.map(v=>v.km));
  const fleetCost=add(comparable.map(v=>v.expense));
  const ranking=comparable.slice(0,6).map(v=>({
    label:v.id+' · '+v.model,value:v.rate,text:rateLabel(v.rate),color:'var(--forest)',
    click:()=>openDetail(v.id,t('cpkDetail'),[
      [t('actual'),money(v.expense)],[t('verifiedDist'),integer.format(v.km)+' km'],
      [t('efficiency'),rateLabel(v.rate)],
    ]),
  }));
  const coverageRows=[...records].sort((a,b)=>Number(a.rate!==null)-Number(b.rate!==null));
  const coverageList=items=>list(items.map(v=>({
    label:v.id,sub:v.model,badge:v.rate===null?t('noFull'):integer.format(v.km)+' km',
    tone:v.rate===null?'amber':'green',
    click:()=>openDetail(v.id,t('dataQuality'),[[t('verifiedDist'),v.km===null?t('noFullPeriod'):integer.format(v.km)+' km']]),
  })));
  const extraCoverage=coverageRows.length>8
    ? '<details><summary>'+t('showRest',{n:coverageRows.length-8})+'</summary>'+coverageList(coverageRows.slice(8))+'</details>'
    : '';
  return kpis([
    [t('efficiency'),fleetKm>0?rateLabel(fleetCost/fleetKm):'—',t('cpkSub'),'green'],
    [t('comparable'),comparable.length,t('comparableSub',{n:active.length}),''],
    [t('gaps'),active.length-comparable.length,t('gapsSub'),'amber'],
  ])+'<div class="grid">'+card(
    t('ranking'),t('rankingSub'),
    ranking.length?bars(ranking,ranking[0].value):'<p>'+t('noDist')+'</p>',
  )+card(t('coverage'),t('coverageSub'),
    coverageList(coverageRows.slice(0,8))+extraCoverage)+'</div>';
}
function terms(active) {
  const rows=deadlines(active);
  const groups=Object.keys(deadlineStates).map(state=>[state,rows.filter(r=>r.state===state)]);
  const hist=groups.map(([state,items])=>({label:deadlineStates[state][0],value:items.length,text:integer.format(items.length),
    color:deadlineStates[state][1],click:()=>openDetail(deadlineStates[state][0],t('termsOn',{date:dateFormat.format(reference)}),items.map(r=>[r.vehicle,r.kind,r.date]),[t('vehicle'),t('kind'),t('due')])}));
  const upcoming=rows.filter(r=>r.state==='overdue'||r.state==='soon');
  return kpis([
    [t('overdue'),groups[0][1].length,t('overdueSub'),'alert'],
    [t('soon'),groups[1][1].length,t('soonSub'),'amber'],
    [t('noDate'),groups[3][1].length,t('noDateSub'),''],
  ])+'<div class="grid">'+card(t('react'),t('reactSub'),upcoming.length?list(upcoming.slice(0,8).map(r=>({
      label:r.vehicle+' · '+r.kind,sub:r.date,badge:deadlineStates[r.state][0],tone:deadlineStates[r.state][2],click:()=>deadlineDetail(r),
    }))):'<p>'+t('noTerms')+'</p>')+
    card(t('distribution'),t('distributionSub'),bars(hist,Math.max(...hist.map(x=>x.value))))+'</div>';
}
function render() {
  detailActions.length=0;
  byId('view-title').textContent=views[view][0];
  byId('view-desc').textContent=views[view][1];
  byId('range').closest('label').hidden=view!=='costs'&&view!=='efficiency';
  for (const button of document.querySelectorAll('[data-view]')) {
    if (button.dataset.view===view) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  }
  byId('workspace-body').innerHTML={overview,costs,deadlines:terms,efficiency}[view](current());
}
document.documentElement.lang = lang;
document.title = t('title');
for (const element of document.querySelectorAll('[data-t]')) element.textContent = t(element.dataset.t);
for (const element of document.querySelectorAll('[data-t-aria]')) element.setAttribute('aria-label', t(element.dataset.tAria));
const region = lang === 'en' && ['gbp', 'usd'].includes(params.get('currency'))
  ? '?currency=' + params.get('currency') : '';
for (const link of document.querySelectorAll('[data-home]')) link.setAttribute('href', '/' + lang + '/' + region);
if (params.has('lang')) { try { localStorage.setItem('flotaryx-language', lang); } catch {} }
// The home page captures each view without the navigation rail.
if (params.get('frame') === 'preview') document.body.classList.add('preview');
for(const vehicle of vehicles) byId('vehicle').add(new Option(vehicle.id,vehicle.id));
document.querySelector('nav').addEventListener('click', event=>{
  const button=event.target.closest('[data-view]');
  if(!button)return;
  view=button.dataset.view;
  render();
});
byId('workspace-body').addEventListener('click',event=>{
  const button=event.target.closest('[data-act]');
  if(button)detailActions[Number(button.dataset.act)]?.();
});
for(const id of ['range','vehicle'])byId(id).addEventListener('change',render);
render();
