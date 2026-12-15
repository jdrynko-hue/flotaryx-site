((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c5k(d){var x,w,v,u=A.be(d.h(0,"rows")),t=A.be(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.bl(y.j.a(d.h(0,"errors")));x.q();){w=x.gN()
v=J.aK(w)
s.push(new B.hU(A.be(v.h(w,"row")),A.a4(v.h(w,"code"))))}return new B.EO(u,t,s)},
c5l(d){return new B.aC8(d)},
a0j(){var x=0,w=A.n(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$a0j=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.f($.a5t.d1().Do(D.bkQ,C.oq,!1,!0),$async$a0j)
case 3:n=e
m=n==null?null:J.qo(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.h(D.F5)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.q3(o)
o=new A.JJ(A.tZ(r,"stream",y.K))
u=6
case 9:x=11
return A.f(o.q(),$async$a0j)
case 11:if(!e){x=10
break}p=o.gN()
if(J.bf(q)+J.bf(p)>1e6)throw A.h(D.F5)
J.dw(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.f(o.bx(),$async$a0j)
case 12:x=s.pop()
break
case 8:v=q.re()
x=1
break
case 5:o=m.c
v=o==null?A.a0(A.ah("File bytes unavailable")):o
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a0j,w)},
bH7(d,e){return B.clg(d,e)},
clg(d,e){var x=0,w=A.n(y.H)
var $async$bH7=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.f(new A.mu().nF(new Uint8Array(A.b7(C.bx.cW(e))),"text/csv","csv",C.iB,d),$async$bH7)
case 2:return A.l(null,w)}})
return A.m($async$bH7,w)},
c5j(d,e,f,g){return new B.uI(d,e,g,f,null)},
EO:function EO(d,e,f){this.a=d
this.b=e
this.c=f},
aC7:function aC7(){},
aC8:function aC8(d){this.a=d},
uI:function uI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
Vx:function Vx(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
bcL:function bcL(){},
bcN:function bcN(d){this.a=d},
bcO:function bcO(d,e,f){this.a=d
this.b=e
this.c=f},
bcM:function bcM(){},
bcP:function bcP(d,e){this.a=d
this.b=e},
bcQ:function bcQ(d){this.a=d},
bcR:function bcR(d){this.a=d},
bcG:function bcG(d){this.a=d},
bcH:function bcH(d,e){this.a=d
this.b=e},
bcI:function bcI(d){this.a=d},
bcJ:function bcJ(d){this.a=d},
bcK:function bcK(d){this.a=d},
bcT:function bcT(d){this.a=d},
bcS:function bcS(d,e){this.a=d
this.b=e},
bcU:function bcU(d){this.a=d},
bcV:function bcV(d,e){this.a=d
this.b=e},
c5i(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return D.adT
x=null
try{k=C.aS.d2(a2)
k=A.db(k,"\r\n","\n")
x=A.db(k,"\r","\n")}catch(j){if(y.Y.b(A.a6(j)))return D.adV
else throw j}w=J.c1X(x,"\ufeff")?J.bI7(x,1):x
i=J.c1N(w,A.bt("[^\\s]",!0,!1))
if(i<0)return D.adU
h=J.c1O(w,"\n",i)
k=h<0?null:h
v=C.o.p(J.c1Y(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.ma(B.bQa(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.c1I(p,new B.aC4()))continue
if(s==null){a0=J.cV(p,new B.aC5(),f)
a1=A.Q(a0,a0.$ti.i("ao.E"))
s=a1
a0=s
if(A.jG(a0,A.ad(a0).c).a!==J.bf(s)||!J.xA(s,C.i.gaf(d))||J.oJ(s,new B.aC6(a3))){r=A.b([new B.hU(q,"header")],g)
return new B.uK(C.hu,r)}continue}if(J.bf(u)+J.bf(t)===1000){r=A.b([new B.hU(q,"limit")],g)
return new B.uK(C.hu,r)}if(J.bf(p)!==J.bf(s))J.dw(t,new B.hU(q,"columns"))
else{n=A.B(f,e)
J.c6(n,"row",q)
for(m=0;m<J.bf(p);++m)J.c6(n,J.J(s,m),C.o.X(J.J(p,m)))
J.dw(u,n)}}}catch(j){r=A.a6(j)
if(r instanceof B.WD){l=r
J.dw(t,new B.hU(l.a,"quote"))}else throw j}if(J.bf(u)===0&&J.bf(t)===0)J.dw(t,D.adO)
return new B.uK(u,t)},
bQa(d,e){return new A.jq(B.c5h(d,e),y.i)},
c5h(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bQa(f,a0,a1){if(a0===1){t.push(a1)
v=u}for(;;)switch(v){case 0:i=y.s
h=A.b([],i)
g=new A.dG("")
s=x.length,r=1,q=1,p=!1,o=!1,n=0
case 2:if(!(n<s)){v=4
break}m=x[n]
if(p){if(m==='"'){l=n+1
p=l<s&&x[l]==='"'
if(p){g.a+='"'
n=l}else o=!0}else{g.a+=m
if(m==="\n")++r
p=!0}v=3
break}k=m==="\n"
p=!1
v=k||m===w?5:7
break
case 5:j=g.a
h.push(j.charCodeAt(0)==0?j:j)
g=new A.dG("")
v=k?8:9
break
case 8:v=10
return f.b=new A.a3(q,h),1
case 10:h=A.b([],i);++r
q=r
case 9:o=!1
v=6
break
case 7:if(o){if(m!==" "&&m!=="\t")throw A.h(B.bLf(q))}else{p=m==='"'
if(p){k=g.a
if(C.o.X(k.charCodeAt(0)==0?k:k).length!==0)throw A.h(B.bLf(q))
g=new A.dG("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.h(B.bLf(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.Q(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.a3(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bLf(d){return new B.WD(d)},
uJ:function uJ(d,e,f){this.c=d
this.a=e
this.b=f},
hU:function hU(d,e){this.a=d
this.b=e},
uK:function uK(d,e){this.a=d
this.b=e},
aC4:function aC4(){},
aC5:function aC5(){},
aC6:function aC6(d){this.a=d},
WD:function WD(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[12]
B.EO.prototype={
gb9i(){var x=this.c
return"\ufeffrow,code\r\n"+new A.a7(x,new B.aC7(),A.ad(x).i("a7<1,d>")).bI(0,"\r\n")+"\r\n"}}
B.aC8.prototype={
K_(d,e,f,g){return this.bgq(d,e,f,g)},
bgp(d,e,f){return this.K_(d,e,f,null)},
bgq(d,e,f,g){var x=0,w=A.n(y.o),v,u=this,t
var $async$K_=A.j(function(h,i){if(h===1)return A.k(i,w)
for(;;)switch(x){case 0:x=3
return A.f(u.MW(d,e.b,g,f),$async$K_)
case 3:t=i
v=t==null?null:B.c5k(t)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$K_,w)},
MW(d,e,f,g){return this.aQQ(d,e,f,g)},
aQQ(d,e,f,g){var x=0,w=A.n(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$MW=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.f(s.a.$2("flotaryx_csv_import",A.E(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$MW)
case 7:r=i
n=y.T.a(r)
p=n==null?null:n.dB(0,p,o)
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.a6(l)
if(A.bXZ(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$MW,w)}}
B.uI.prototype={
U(){return new B.Vx(D.ET,C.hu)},
bg5(){return B.ciV().$0()},
zP(d,e){return B.ciW().$2(d,e)}}
B.Vx.prototype={
abn(d){var x=this.a
switch(d){case"limit":x=A.M("The file size or row limit was exceeded.","Przekroczono limit rozmiaru lub liczby wierszy.",x.d)
break
case"utf8":x=A.M("Save the file as UTF-8.","Zapisz plik w kodowaniu UTF-8.",x.d)
break
case"header":x=A.M("Check the headers against the template.","Sprawd\u017a nag\u0142\xf3wki wed\u0142ug szablonu.",x.d)
break
case"columns":x=A.M("Incorrect number of columns.","Nieprawid\u0142owa liczba kolumn.",x.d)
break
case"quote":x=A.M("Invalid quoting.","Nieprawid\u0142owe cudzys\u0142owy.",x.d)
break
case"empty":x=A.M("The file contains no data.","Plik nie zawiera danych.",x.d)
break
case"invalid_row":x=A.M("Invalid row.","Nieprawid\u0142owy wiersz.",x.d)
break
case"registration":x=A.M("Invalid registration.","Nieprawid\u0142owa rejestracja.",x.d)
break
case"vin":x=A.M("Enter a 17-character VIN without I, O or Q.","VIN musi mie\u0107 17 znak\xf3w bez I, O i Q.",x.d)
break
case"vehicle_fields":x=A.M("Make or model is too long.","Marka lub model s\u0105 za d\u0142ugie.",x.d)
break
case"date":x=A.M("Enter a valid YYYY-MM-DD date.","U\u017cyj poprawnej daty RRRR-MM-DD.",x.d)
break
case"duplicate_registration":x=A.M("Duplicate registration.","Powt\xf3rzony numer rejestracyjny.",x.d)
break
case"duplicate_vin":x=A.M("Duplicate VIN.","Powt\xf3rzony VIN.",x.d)
break
case"driver_name":x=A.M("Enter the driver\u2019s name.","Podaj imi\u0119 i nazwisko kierowcy.",x.d)
break
case"email":x=A.M("Invalid email address.","Nieprawid\u0142owy adres e-mail.",x.d)
break
case"duplicate_email":x=A.M("Duplicate email address.","Powt\xf3rzony adres e-mail.",x.d)
break
case"driver_fields":x=A.M("Phone or employee reference is too long.","Telefon lub numer pracownika s\u0105 za d\u0142ugie.",x.d)
break
case"vehicle_plan_limit":x=A.M("This import exceeds your plan\u2019s vehicle limit.","Import przekracza limit pojazd\xf3w w planie.",x.d)
break
default:x=A.M("Invalid value.","Nieprawid\u0142owa warto\u015b\u0107.",x.d)
break}return x},
aSJ(){var x,w,v=$.Dm(),u=J.fd(16,y.S)
for(x=0;x<16;++x)u[x]=v.r3(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.a7(u,new B.bcL(),A.ad(u).i("a7<1,d>")).oE(0)
return C.o.a1(w,0,8)+"-"+C.o.a1(w,8,12)+"-"+C.o.a1(w,12,16)+"-"+C.o.a1(w,16,20)+"-"+C.o.dH(w,20)},
Yf(){var x=this
x.e=C.hu
x.w=x.r=x.f=null},
GE(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$GE=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bcN(r))
u=4
x=7
return A.f(r.a.bg5(),$async$GE)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaH_())
p=B.c5i(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.f(l.e.bgp(l.c,r.d,p.a),$async$GE)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.bcO(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a6(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.bcP(r,n))}else if(r.c!=null)r.n(new B.bcQ(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bcR(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$GE,w)},
MG(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$MG=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bcG(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.f(o.K_(p,n,m,l),$async$MG)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.bcH(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.bcI(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bcJ(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$MG,w)},
Fe(d,e){return this.aIM(d,e)},
aIM(d,e){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r
var $async$Fe=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.f(t.a.zP(d,e),$async$Fe)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.bcK(t))
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Fe,w)},
D(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.c9(p,p,!0,p,p,p,p,p,p,p,A.c(A.M("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.M("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.as(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.M("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.ca(A.c(A.M("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),D.ET,x),A.ca(A.c(A.M("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),D.adS,x)],y.C)
k=A.cv(j,k,!1,p,w,p,q.x?p:new B.bcT(q),p,p,p,x)
j=A.c(A.M("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.bcU(q)
x=A.e3(A.c(A.M("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaWD()
w=A.b([k,C.b4,j,C.al,A.dm(C.aH,A.b([x,A.bh(A.c(A.M("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),D.bZR,w,p)],m),C.b0,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([C.e4,A.b3(p,p,p,A.c(k>0?A.Df(A.M("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.E(["value1",k],j,x)):A.Df(A.M("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.E(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.T,p)],m)
for(v=o.c,u=A.is(v,0,A.tZ(50,"count",y.S),A.ad(v).c),t=u.$ti,u=new A.bu(u,u.gt(0),t.i("bu<ao.E>")),t=t.i("ao.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.a8(C.Eg,A.c(r===0?q.abn(s):A.Df(A.M("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.E(["value1",r,"value2",q.abn(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.bcV(q,o)
m.push(A.b6(A.c(A.M("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaFP()
m.push(A.bh(A.c(A.M("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),D.bZS,k,p))}C.i.M(w,m)}C.i.M(l,w)}if(q.x)l.push(A.OE(A.M("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.b3(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.T,p))
return A.bQ(n,p,A.dY(!0,A.bF(new A.cB(C.Cg,A.c0(l,p,p,C.cd,p,p,!1),p),p,p),!0,!1,C.a5,!0,!0),p,p)}}
B.uJ.prototype={
I(){return"FleetCsvKind."+this.b}}
B.hU.prototype={}
B.uK.prototype={}
B.WD.prototype={$iby:1}
var z=a.updateTypes(["F<~>()","d(hU)","~()","v(hU,hU)","~(uJ?)","F<cX?>()","F<~>(d,d)"])
B.aC7.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.bcL.prototype={
$1(d){return C.o.cB(C.f.iD(d,16),2,"0")},
$S:51}
B.bcN.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bcO.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aSJ()
s=s.length
t=A.Q(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.u6(x,w)
x=x
J.Kv(x,new B.bcM())
u.f=new B.EO(s,0,x)},
$S:0}
B.bcM.prototype={
$2(d,e){return C.f.cz(d.a,e.a)},
$S:z+3}
B.bcP.prototype={
$0(){var x=this.a
x.Yf()
x.f=new B.EO(0,0,A.b([new B.hU(0,this.b.gr1()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.bcQ.prototype={
$0(){var x=this.a
return x.w=A.M("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.bcR.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bcG.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bcH.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.bcI.prototype={
$0(){var x=this.a
return x.w=A.M("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.bcJ.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bcK.prototype={
$0(){var x=this.a
return x.w=A.M("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.bcT.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.bcS(x,d))}},
$S:z+4}
B.bcS.prototype={
$0(){var x=this.a
x.d=this.b
x.Yf()},
$S:0}
B.bcU.prototype={
$0(){var x=this.a,w=x.d
return x.Fe("flotaryx_"+w.b,"\ufeff"+C.i.bI(w.c,",")+"\r\n")},
$S:0}
B.bcV.prototype={
$0(){return this.a.Fe("flotaryx_csv_errors",this.b.gb9i())},
$S:0}
B.aC4.prototype={
$1(d){return C.o.X(d).length===0},
$S:12}
B.aC5.prototype={
$1(d){return C.o.X(d).toLowerCase()},
$S:19}
B.aC6.prototype={
$1(d){return!C.i.p(this.a.c,d)},
$S:12};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"ciV","a0j",5)
w(B,"ciW","bH7",6)
var u
v(u=B.Vx.prototype,"gaH_","Yf",2)
v(u,"gaWD","GE",0)
v(u,"gaFP","MG",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[B.EO,B.aC8,B.hU,B.uK,B.WD])
x(A.k0,[B.aC7,B.bcL,B.bcT,B.aC4,B.aC5,B.aC6])
w(B.uI,A.S)
w(B.Vx,A.V)
x(A.ur,[B.bcN,B.bcO,B.bcP,B.bcQ,B.bcR,B.bcG,B.bcH,B.bcI,B.bcJ,B.bcK,B.bcS,B.bcU,B.bcV])
w(B.bcM,A.Ea)
w(B.uJ,A.IB)})()
A.Zy(b.typeUniverse,JSON.parse('{"uI":{"S":[],"i":[]},"Vx":{"V":["uI"]},"WD":{"by":[]}}'))
var y=(function rtii(){var x=A.ag
return{m:x("hU"),R:x("uJ"),Y:x("am"),C:x("D<bD<uJ>>"),l:x("D<hU>"),t:x("D<af<d,@>>"),s:x("D<d>"),a:x("D<cX>"),p:x("D<i>"),j:x("H<@>"),K:x("Y"),N:x("d"),O:x("z<d>"),i:x("jq<+(v,H<d>)>"),z:x("@"),S:x("v"),o:x("EO?"),h:x("af<d,@>?"),T:x("af<@,@>?"),X:x("Y?"),D:x("cX?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.adO=new B.hU(0,"empty")
D.bli=x(["name","email","phone","employee_reference"],y.s)
D.adS=new B.uJ(D.bli,1,"drivers")
D.akH=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
D.ET=new B.uJ(D.akH,0,"vehicles")
D.adP=new B.hU(0,"limit")
D.b8B=x([D.adP],y.l)
D.adT=new B.uK(C.hu,D.b8B)
D.adR=new B.hU(1,"header")
D.b8D=x([D.adR],y.l)
D.adU=new B.uK(C.hu,D.b8D)
D.adQ=new B.hU(0,"utf8")
D.b8C=x([D.adQ],y.l)
D.adV=new B.uK(C.hu,D.b8C)
D.F5=new A.am("limit",null,null)
D.bkQ=x(["csv"],y.s)
D.bZR=new A.z("trC_csv_preview",y.O)
D.bZS=new A.z("trC_csv_save",y.O)})()};
(a=>{a["1eIp4pQqjwQY3QvYkGxwAhvTo1U="]=a.current})($__dart_deferred_initializers__);