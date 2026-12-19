((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c6z(d){var x,w,v,u=A.bf(d.h(0,"rows")),t=A.bf(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.bj(y.j.a(d.h(0,"errors")));x.q();){w=x.gN()
v=J.aK(w)
s.push(new B.hX(A.bf(v.h(w,"row")),A.a4(v.h(w,"code"))))}return new B.EZ(u,t,s)},
c6A(d){return new B.aCu(d)},
a0B(){var x=0,w=A.n(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$a0B=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.f($.a5L.d1().Du(D.blp,C.ot,!1,!0),$async$a0B)
case 3:n=e
m=n==null?null:J.qv(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.h(D.Ff)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.qa(o)
o=new A.JV(A.u7(r,"stream",y.K))
u=6
case 9:x=11
return A.f(o.q(),$async$a0B)
case 11:if(!e){x=10
break}p=o.gN()
if(J.bc(q)+J.bc(p)>1e6)throw A.h(D.Ff)
J.dx(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.f(o.bx(),$async$a0B)
case 12:x=s.pop()
break
case 8:v=q.rf()
x=1
break
case 5:o=m.c
v=o==null?A.a0(A.ah("File bytes unavailable")):o
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a0B,w)},
bIg(d,e){return B.cmI(d,e)},
cmI(d,e){var x=0,w=A.n(y.H)
var $async$bIg=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.f(new A.mz().nH(new Uint8Array(A.b8(C.bx.cX(e))),"text/csv","csv",C.iB,d),$async$bIg)
case 2:return A.l(null,w)}})
return A.m($async$bIg,w)},
c6y(d,e,f,g){return new B.uR(d,e,g,f,null)},
EZ:function EZ(d,e,f){this.a=d
this.b=e
this.c=f},
aCt:function aCt(){},
aCu:function aCu(d){this.a=d},
uR:function uR(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
VN:function VN(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
bdp:function bdp(){},
bdr:function bdr(d){this.a=d},
bds:function bds(d,e,f){this.a=d
this.b=e
this.c=f},
bdq:function bdq(){},
bdt:function bdt(d,e){this.a=d
this.b=e},
bdu:function bdu(d){this.a=d},
bdv:function bdv(d){this.a=d},
bdk:function bdk(d){this.a=d},
bdl:function bdl(d,e){this.a=d
this.b=e},
bdm:function bdm(d){this.a=d},
bdn:function bdn(d){this.a=d},
bdo:function bdo(d){this.a=d},
bdx:function bdx(d){this.a=d},
bdw:function bdw(d,e){this.a=d
this.b=e},
bdy:function bdy(d){this.a=d},
bdz:function bdz(d,e){this.a=d
this.b=e},
c6x(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return D.aec
x=null
try{k=C.aS.d2(a2)
k=A.d4(k,"\r\n","\n")
x=A.d4(k,"\r","\n")}catch(j){if(y.Y.b(A.a5(j)))return D.aee
else throw j}w=J.c3a(x,"\ufeff")?J.bJg(x,1):x
i=J.c30(w,A.bt("[^\\s]",!0,!1))
if(i<0)return D.aed
h=J.c31(w,"\n",i)
k=h<0?null:h
v=C.o.p(J.c3b(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.mf(B.bRm(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.c2W(p,new B.aCq()))continue
if(s==null){a0=J.cR(p,new B.aCr(),f)
a1=A.P(a0,a0.$ti.i("ao.E"))
s=a1
a0=s
if(A.jJ(a0,A.ac(a0).c).a!==J.bc(s)||!J.xK(s,C.i.gad(d))||J.oP(s,new B.aCs(a3))){r=A.b([new B.hX(q,"header")],g)
return new B.uT(C.hw,r)}continue}if(J.bc(u)+J.bc(t)===1000){r=A.b([new B.hX(q,"limit")],g)
return new B.uT(C.hw,r)}if(J.bc(p)!==J.bc(s))J.dx(t,new B.hX(q,"columns"))
else{n=A.D(f,e)
J.c8(n,"row",q)
for(m=0;m<J.bc(p);++m)J.c8(n,J.J(s,m),C.o.X(J.J(p,m)))
J.dx(u,n)}}}catch(j){r=A.a5(j)
if(r instanceof B.WV){l=r
J.dx(t,new B.hX(l.a,"quote"))}else throw j}if(J.bc(u)===0&&J.bc(t)===0)J.dx(t,D.ae7)
return new B.uT(u,t)},
bRm(d,e){return new A.ju(B.c6w(d,e),y.i)},
c6w(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bRm(f,a0,a1){if(a0===1){t.push(a1)
v=u}for(;;)switch(v){case 0:i=y.s
h=A.b([],i)
g=new A.dI("")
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
g=new A.dI("")
v=k?8:9
break
case 8:v=10
return f.b=new A.a3(q,h),1
case 10:h=A.b([],i);++r
q=r
case 9:o=!1
v=6
break
case 7:if(o){if(m!==" "&&m!=="\t")throw A.h(B.bMq(q))}else{p=m==='"'
if(p){k=g.a
if(C.o.X(k.charCodeAt(0)==0?k:k).length!==0)throw A.h(B.bMq(q))
g=new A.dI("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.h(B.bMq(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.P(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.a3(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bMq(d){return new B.WV(d)},
uS:function uS(d,e,f){this.c=d
this.a=e
this.b=f},
hX:function hX(d,e){this.a=d
this.b=e},
uT:function uT(d,e){this.a=d
this.b=e},
aCq:function aCq(){},
aCr:function aCr(){},
aCs:function aCs(d){this.a=d},
WV:function WV(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[12]
B.EZ.prototype={
gb9N(){var x=this.c
return"\ufeffrow,code\r\n"+new A.a8(x,new B.aCt(),A.ac(x).i("a8<1,d>")).bF(0,"\r\n")+"\r\n"}}
B.aCu.prototype={
Ka(d,e,f,g){return this.bgZ(d,e,f,g)},
bgY(d,e,f){return this.Ka(d,e,f,null)},
bgZ(d,e,f,g){var x=0,w=A.n(y.o),v,u=this,t
var $async$Ka=A.j(function(h,i){if(h===1)return A.k(i,w)
for(;;)switch(x){case 0:x=3
return A.f(u.N8(d,e.b,g,f),$async$Ka)
case 3:t=i
v=t==null?null:B.c6z(t)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Ka,w)},
N8(d,e,f,g){return this.aRe(d,e,f,g)},
aRe(d,e,f,g){var x=0,w=A.n(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$N8=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.f(s.a.$2("flotaryx_csv_import",A.B(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$N8)
case 7:r=i
n=y.T.a(r)
p=n==null?null:n.dC(0,p,o)
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.a5(l)
if(A.bZa(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$N8,w)}}
B.uR.prototype={
V(){return new B.VN(D.F2,C.hw)},
bgC(){return B.ckh().$0()},
zS(d,e){return B.cki().$2(d,e)}}
B.VN.prototype={
abA(d){var x=this.a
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
aT8(){var x,w,v=$.Dx(),u=J.fe(16,y.S)
for(x=0;x<16;++x)u[x]=v.r4(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.a8(u,new B.bdp(),A.ac(u).i("a8<1,d>")).oF(0)
return C.o.a2(w,0,8)+"-"+C.o.a2(w,8,12)+"-"+C.o.a2(w,12,16)+"-"+C.o.a2(w,16,20)+"-"+C.o.dJ(w,20)},
Yu(){var x=this
x.e=C.hw
x.w=x.r=x.f=null},
GM(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$GM=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bdr(r))
u=4
x=7
return A.f(r.a.bgC(),$async$GM)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaHi())
p=B.c6x(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.f(l.e.bgY(l.c,r.d,p.a),$async$GM)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.bds(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a5(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.bdt(r,n))}else if(r.c!=null)r.n(new B.bdu(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bdv(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$GM,w)},
MT(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$MT=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bdk(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.f(o.Ka(p,n,m,l),$async$MT)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.bdl(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.bdm(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bdn(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$MT,w)},
Fl(d,e){return this.aJ5(d,e)},
aJ5(d,e){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r
var $async$Fl=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.f(t.a.zS(d,e),$async$Fl)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.bdo(t))
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Fl,w)},
D(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.c9(p,p,!0,p,p,p,p,p,p,p,A.c(A.M("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.M("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.at(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.M("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.ca(A.c(A.M("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),D.F2,x),A.ca(A.c(A.M("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),D.aeb,x)],y.C)
k=A.cv(j,k,!1,p,w,p,q.x?p:new B.bdx(q),p,p,p,x)
j=A.c(A.M("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.bdy(q)
x=A.e0(A.c(A.M("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaX2()
w=A.b([k,C.b4,j,C.aj,A.dj(C.aH,A.b([x,A.bh(A.c(A.M("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),D.c0J,w,p)],m),C.b0,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([C.e5,A.b_(p,p,p,A.c(k>0?A.Dq(A.M("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.B(["value1",k],j,x)):A.Dq(A.M("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.B(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.S,p)],m)
for(v=o.c,u=A.iv(v,0,A.u7(50,"count",y.S),A.ac(v).c),t=u.$ti,u=new A.bw(u,u.gt(0),t.i("bw<ao.E>")),t=t.i("ao.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.a6(C.vL,A.c(r===0?q.abA(s):A.Dq(A.M("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.B(["value1",r,"value2",q.abA(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.bdz(q,o)
m.push(A.b5(A.c(A.M("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaG7()
m.push(A.bh(A.c(A.M("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),D.c0K,k,p))}C.i.M(w,m)}C.i.M(l,w)}if(q.x)l.push(A.OV(A.M("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.b_(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.S,p))
return A.bQ(n,p,A.dY(!0,A.bG(new A.cD(C.Ct,A.c1(l,p,p,C.cd,p,p,!1),p),p,p),!0,!1,C.a6,!0,!0),p,p)}}
B.uS.prototype={
I(){return"FleetCsvKind."+this.b}}
B.hX.prototype={}
B.uT.prototype={}
B.WV.prototype={$ibv:1}
var z=a.updateTypes(["F<~>()","d(hX)","~()","v(hX,hX)","~(uS?)","F<cZ?>()","F<~>(d,d)"])
B.aCt.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.bdp.prototype={
$1(d){return C.o.bG(C.f.iD(d,16),2,"0")},
$S:40}
B.bdr.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bds.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aT8()
s=s.length
t=A.P(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.uf(x,w)
x=x
J.KH(x,new B.bdq())
u.f=new B.EZ(s,0,x)},
$S:0}
B.bdq.prototype={
$2(d,e){return C.f.c9(d.a,e.a)},
$S:z+3}
B.bdt.prototype={
$0(){var x=this.a
x.Yu()
x.f=new B.EZ(0,0,A.b([new B.hX(0,this.b.gr2()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.bdu.prototype={
$0(){var x=this.a
return x.w=A.M("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.bdv.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bdk.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bdl.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.bdm.prototype={
$0(){var x=this.a
return x.w=A.M("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.bdn.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bdo.prototype={
$0(){var x=this.a
return x.w=A.M("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.bdx.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.bdw(x,d))}},
$S:z+4}
B.bdw.prototype={
$0(){var x=this.a
x.d=this.b
x.Yu()},
$S:0}
B.bdy.prototype={
$0(){var x=this.a,w=x.d
return x.Fl("flotaryx_"+w.b,"\ufeff"+C.i.bF(w.c,",")+"\r\n")},
$S:0}
B.bdz.prototype={
$0(){return this.a.Fl("flotaryx_csv_errors",this.b.gb9N())},
$S:0}
B.aCq.prototype={
$1(d){return C.o.X(d).length===0},
$S:12}
B.aCr.prototype={
$1(d){return C.o.X(d).toLowerCase()},
$S:18}
B.aCs.prototype={
$1(d){return!C.i.p(this.a.c,d)},
$S:12};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"ckh","a0B",5)
w(B,"cki","bIg",6)
var u
v(u=B.VN.prototype,"gaHi","Yu",2)
v(u,"gaX2","GM",0)
v(u,"gaG7","MT",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[B.EZ,B.aCu,B.hX,B.uT,B.WV])
x(A.k4,[B.aCt,B.bdp,B.bdx,B.aCq,B.aCr,B.aCs])
w(B.uR,A.S)
w(B.VN,A.V)
x(A.uA,[B.bdr,B.bds,B.bdt,B.bdu,B.bdv,B.bdk,B.bdl,B.bdm,B.bdn,B.bdo,B.bdw,B.bdy,B.bdz])
w(B.bdq,A.El)
w(B.uS,A.IN)})()
A.ZQ(b.typeUniverse,JSON.parse('{"uR":{"S":[],"i":[]},"VN":{"V":["uR"]},"WV":{"bv":[]}}'))
var y=(function rtii(){var x=A.ag
return{m:x("hX"),R:x("uS"),Y:x("aj"),C:x("E<bE<uS>>"),l:x("E<hX>"),t:x("E<ae<d,@>>"),s:x("E<d>"),a:x("E<cZ>"),p:x("E<i>"),j:x("H<@>"),K:x("Y"),N:x("d"),O:x("z<d>"),i:x("ju<+(v,H<d>)>"),z:x("@"),S:x("v"),o:x("EZ?"),h:x("ae<d,@>?"),T:x("ae<@,@>?"),X:x("Y?"),D:x("cZ?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ae7=new B.hX(0,"empty")
D.blS=x(["name","email","phone","employee_reference"],y.s)
D.aeb=new B.uS(D.blS,1,"drivers")
D.ala=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
D.F2=new B.uS(D.ala,0,"vehicles")
D.ae8=new B.hX(0,"limit")
D.b9a=x([D.ae8],y.l)
D.aec=new B.uT(C.hw,D.b9a)
D.aea=new B.hX(1,"header")
D.b9c=x([D.aea],y.l)
D.aed=new B.uT(C.hw,D.b9c)
D.ae9=new B.hX(0,"utf8")
D.b9b=x([D.ae9],y.l)
D.aee=new B.uT(C.hw,D.b9b)
D.Ff=new A.aj("limit",null,null)
D.blp=x(["csv"],y.s)
D.c0J=new A.z("trC_csv_preview",y.O)
D.c0K=new A.z("trC_csv_save",y.O)})()};
(a=>{a["pq1/kViI2c/CMoj+5A1Ocpxu+UE="]=a.current})($__dart_deferred_initializers__);