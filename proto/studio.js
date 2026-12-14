const byId = id => document.getElementById(id);
const add = values => values.reduce((total, value) => total + value, 0);
const amount = new Intl.NumberFormat('pl-PL', {
  style: 'currency', currency: 'PLN', maximumFractionDigits: 0,
});
const money = value => amount.format(value);
const perKm = new Intl.NumberFormat('pl-PL', {minimumFractionDigits:2, maximumFractionDigits:3});
const rateLabel = value => perKm.format(value)+'\u00a0zł/km';
const months = ['lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];
const categories = [
  ['Serwis', 'var(--forest)'], ['Leasing', 'var(--mint)'], ['Pozostałe', 'var(--blue)'],
];
const states = {
  ready: ['Gotowy do pracy', '#0e4133', 'green'],
  service: ['W naprawie', '#3c9073', 'green'],
  stopped: ['Wyłączony', 'var(--red)', 'red'],
};
const deadlineStates = {
  overdue: ['Po terminie', 'var(--red)', 'red'],
  soon: ['W ciągu 14 dni', 'var(--amber)', 'amber'],
  scheduled: ['Później', 'var(--forest)', 'green'],
  unknown: ['Brak daty', 'var(--blue)', 'blue'],
};
const reference = new Date('2026-12-13T00:00:00Z');
const dateFormat = new Intl.DateTimeFormat('pl-PL', {dateStyle:'medium',timeZone:'UTC'});
const dailyRate = 320;
const models = ['Ford Transit', 'Renault Master', 'Mercedes Sprinter', 'Toyota Proace'];
const vehicles = Array.from({length:24}, (_, i) => ({
  id: 'DEMO '+(24+i), model:models[i%4],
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
    {kind:'Przegląd techniczny',offset:i===15?null:i<3?-i-2:i*3+2},
    {kind:'Ubezpieczenie',offset:i===20?null:i<6?i+3:i*4+20},
  ],
}));
const priorities = {
  'DEMO 47': 'Hamulec postojowy · do sprawdzenia',
  'DEMO 42': 'Oczekuje na zgodę · kosztorys warsztatu',
  'DEMO 43': 'Naprawa zawieszenia',
};
const views={
  overview:['Panel floty','Gotowość pojazdów i sprawy wymagające uwagi.'],
  costs:['Koszty i przestoje','Wydatki księgowe i szacowany wpływ przestojów w osobnych wykresach.'],
  deadlines:['Terminy obsługi','Zaległości, najbliższe terminy i brakujące daty.'],
  efficiency:['Koszt na kilometr','Porównaj pojazdy na podstawie zweryfikowanego dystansu.'],
};
const requestedView = new URLSearchParams(location.search).get('view');
let view = Object.hasOwn(views, requestedView) ? requestedView : 'overview';
const detailActions = [];
const format = data => typeof data==='number'?String(data):data;
function action(callback) { return detailActions.push(callback)-1; }
function table(headings, rows) {
  return '<table><thead><tr>'+headings.map(x=>'<th>'+x+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+format(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function openDetail(title, note, rows, headings=['Pozycja','Wartość']) {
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
  const peak=Math.max(1,...rows.map(row=>add(row.values)));
  const unit=10**Math.floor(Math.log10(peak / 4));
  const tick=Math.ceil(peak / (4*unit))*unit;
  const max=4*tick;
  const axis=Array.from({length:5},(_,i)=>'<span>'+money((4-i)*tick)+'</span>').join('');
  const bars=rows.map(row=>'<div class="column"><button data-act="'+action(()=>callback(row))+
    '" aria-label="'+row.label+': '+money(add(row.values))+'" style="height:'+Math.max(1,add(row.values)/max*100)+'%">'+
    row.values.map((v,i)=>'<span aria-hidden="true" style="flex:'+v+';background:'+labels[i][1]+'"></span>').join('')+
    '</button><span class="month">'+row.label+'</span></div>').join('');
  return '<figure class="figure"><div class="chart-frame"><div class="chart-axis" aria-hidden="true">'+axis+'</div><div class="plot">'+bars+'</div></div>'+legend(labels)+
    '<details><summary>Pokaż wartości w tabeli</summary>'+table(['Miesiąc',...labels.map(([l])=>l)],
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
    const date=offset===null?'Brak daty':dateFormat.format(reference.getTime()+offset*86400000);
    return {vehicle:vehicle.id,kind,offset,state,date};
  })).sort((a,b)=>(a.offset??Infinity)-(b.offset??Infinity));
}
function deadlineDetail(row) {
  openDetail(row.vehicle,'Stan na '+dateFormat.format(reference),[
    ['Rodzaj',row.kind],['Termin',row.date],['Status',deadlineStates[row.state][0]],
  ]);
}
function overview(active) {
  const counts=Object.keys(states).map(state=>[state,active.filter(v=>v.state===state)]);
  const due=deadlines(active);
  const readiness=counts.map(([state,items])=>({label:states[state][0],value:items.length,
    text:items.length+' z '+active.length,color:states[state][1],
    click:()=>openDetail(states[state][0],'Aktualny stan demonstracyjny',items.map(v=>[v.id,v.model]),['Pojazd','Model'])}));
  const attention=[
    ...active.filter(v=>v.id in priorities).map(v=>({label:v.id,sub:priorities[v.id],badge:states[v.state][0],tone:states[v.state][2],
      click:()=>openDetail(v.id,'Zdarzenie demonstracyjne',[['Zadanie',priorities[v.id]],['Stan',states[v.state][0]]])})),
    ...due.filter(r=>r.state==='overdue'||r.state==='soon').slice(0,4).map(r=>({label:r.vehicle+' · '+r.kind,
      sub:r.date,badge:deadlineStates[r.state][0],tone:deadlineStates[r.state][2],click:()=>deadlineDetail(r)})),
  ];
  return kpis([
    ['Gotowe do pracy',counts[0][1].length,'z '+active.length+' pojazdów','green'],
    ['W naprawie',counts[1][1].length,'bieżący stan warsztatu',''],
    ['Po terminie',due.filter(r=>r.state==='overdue').length,'terminy wymagające reakcji','alert'],
  ])+'<div class="grid">'+card('Plan na dziś','Wybierz pozycję, żeby sprawdzić szczegóły.',attention.length?list(attention):'<p>Brak spraw wymagających reakcji dla tego pojazdu.</p>')+
    card('Gotowość floty','Stan bieżący · '+dateFormat.format(reference),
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
  const forecast=[['Szacunek','var(--amber)']];
  return kpis([
    ['Koszty rzeczywiste',money(add(rows.map(r=>add(r.values)))),'Suma wydatków w okresie','green'],
    ['Dni przestoju',days,'Dni kalendarzowe · demo',''],
    ['Szacowany koszt przestoju',money(days*dailyRate),'Stawka demo: '+money(dailyRate)+' / dzień','amber'],
  ])+'<div class="grid">'+
    card('Koszty według miesięcy','Kliknij słupek, aby zobaczyć podział wydatków.',
      plot(rows,categories,row=>openDetail('Koszty · '+row.label,'Wydatki rzeczywiste',categories.map(([label],i)=>[label,money(row.values[i])]))))+
    card('Szacowany koszt przestoju','Dni × stawka. Osobna miara, poza sumą wydatków.',
      plot(rows.map(r=>({...r,values:[r.days*dailyRate]})),forecast,row=>openDetail('Szacunek · '+row.label,'Przykładowa firmowa stawka dzienna',[
        ['Dni przestoju',row.days],['Stawka',money(dailyRate)],['Szacowany koszt',money(row.values[0])],
      ])))+card('Najwyższe koszty pojazdów','Porównaj pojazdy w tym samym okresie.',bars(ranked.map(v=>({
        label:v.id+' · '+v.model,value:v.total,text:money(v.total),color:'var(--forest)',
        click:()=>openDetail(v.id,'Koszty pojazdu w wybranym okresie',categories.map(([label],i)=>[label,money(add(v.reports.map(r=>r.expenses[i])))])),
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
    click:()=>openDetail(v.id,'Koszt na kilometr w wybranym okresie',[
      ['Koszty rzeczywiste',money(v.expense)],['Zweryfikowany dystans',v.km.toLocaleString('pl-PL')+' km'],
      ['Koszt na kilometr',rateLabel(v.rate)],
    ]),
  }));
  const coverageRows=[...records].sort((a,b)=>Number(a.rate!==null)-Number(b.rate!==null));
  const coverageList=items=>list(items.map(v=>({
    label:v.id,sub:v.model,badge:v.rate===null?'Brak pełnych danych':v.km.toLocaleString('pl-PL')+' km',
    tone:v.rate===null?'amber':'green',
    click:()=>openDetail(v.id,'Jakość danych dla porównania',[['Zweryfikowany dystans',v.km===null?'Brak pełnego okresu':v.km.toLocaleString('pl-PL')+' km']]),
  })));
  const extraCoverage=coverageRows.length>8
    ? '<details><summary>Pokaż pozostałe pojazdy ('+(coverageRows.length-8)+')</summary>'+coverageList(coverageRows.slice(8))+'</details>'
    : '';
  return kpis([
    ['Koszt na kilometr',fleetKm>0?rateLabel(fleetCost/fleetKm):'—','Suma kosztów ÷ suma zweryfikowanych km','green'],
    ['Porównywalne pojazdy',comparable.length,'z '+active.length+' pojazdów w wybranym zakresie',''],
    ['Braki w dystansie',active.length-comparable.length,'Do sprawdzenia przed porównaniem','amber'],
  ])+'<div class="grid">'+card(
    'Ranking kosztu na kilometr','Najwyższe koszty jednostkowe w zweryfikowanych danych.',
    ranking.length?bars(ranking,ranking[0].value):'<p>Brak zweryfikowanego dystansu w wybranym okresie.</p>',
  )+card('Pokrycie danych','Na koszt jednostkowy składają się tylko pojazdy z pełnym dystansem w wybranym okresie.',
    coverageList(coverageRows.slice(0,8))+extraCoverage)+'</div>';
}
function terms(active) {
  const rows=deadlines(active);
  const groups=Object.keys(deadlineStates).map(state=>[state,rows.filter(r=>r.state===state)]);
  const hist=groups.map(([state,items])=>({label:deadlineStates[state][0],value:items.length,text:items.length.toString(),
    color:deadlineStates[state][1],click:()=>openDetail(deadlineStates[state][0],'Terminy '+dateFormat.format(reference),items.map(r=>[r.vehicle,r.kind,r.date]),['Pojazd','Rodzaj','Termin'])}));
  const upcoming=rows.filter(r=>r.state==='overdue'||r.state==='soon');
  return kpis([
    ['Po terminie',groups[0][1].length,'Do zaplanowania od razu','alert'],
    ['W ciągu 14 dni',groups[1][1].length,'Najbliższe działania','amber'],
    ['Brak daty',groups[3][1].length,'Do uzupełnienia',''],
  ])+'<div class="grid">'+card('Co wymaga reakcji','Zaległe i najbliższe terminy.',upcoming.length?list(upcoming.slice(0,8).map(r=>({
      label:r.vehicle+' · '+r.kind,sub:r.date,badge:deadlineStates[r.state][0],tone:deadlineStates[r.state][2],click:()=>deadlineDetail(r),
    }))):'<p>Brak terminów wymagających reakcji dla tego pojazdu.</p>')+
    card('Rozkład terminów','Wybierz status, aby zobaczyć przypisane pozycje.',bars(hist,Math.max(...hist.map(x=>x.value))))+'</div>';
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
