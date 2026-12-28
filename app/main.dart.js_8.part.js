((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
ccz(d){var x,w,v,u=A.bf(d.h(0,"rows")),t=A.bf(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.b6(y.j.a(d.h(0,"errors")));x.q();){w=x.gN()
v=J.aG(w)
s.push(new B.i3(A.bf(v.h(w,"row")),A.a5(v.h(w,"code"))))}return new B.FH(u,t,s)},
ccA(d){return new B.aE4(d)},
a1Q(){var x=0,w=A.n(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$a1Q=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.e($.a73.d5().DV(D.bnB,C.oN,!1,!0),$async$a1Q)
case 3:n=e
m=n==null?null:J.r0(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.h(D.G8)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.qE(o)
o=new A.KJ(A.qS(r,"stream",y.K))
u=6
case 9:x=11
return A.e(o.q(),$async$a1Q)
case 11:if(!e){x=10
break}p=o.gN()
if(J.bd(q)+J.bd(p)>1e6)throw A.h(D.G8)
J.dg(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.e(o.b9(),$async$a1Q)
case 12:x=s.pop()
break
case 8:v=q.rs()
x=1
break
case 5:o=m.c
v=o==null?A.a_(A.ai("File bytes unavailable")):o
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a1Q,w)},
bNU(d,e){return B.ct1(d,e)},
ct1(d,e){var x=0,w=A.n(y.H)
var $async$bNU=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.e(new A.lS().o1(new Uint8Array(A.bc(C.bx.cY(e))),"text/csv","csv",C.iR,d),$async$bNU)
case 2:return A.l(null,w)}})
return A.m($async$bNU,w)},
ccy(d,e,f,g){return new B.vl(d,e,g,f,null)},
FH:function FH(d,e,f){this.a=d
this.b=e
this.c=f},
aE3:function aE3(){},
aE4:function aE4(d){this.a=d},
vl:function vl(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
WO:function WO(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
bg7:function bg7(){},
bg9:function bg9(d){this.a=d},
bga:function bga(d,e,f){this.a=d
this.b=e
this.c=f},
bg8:function bg8(){},
bgb:function bgb(d,e){this.a=d
this.b=e},
bgc:function bgc(d){this.a=d},
bgd:function bgd(d){this.a=d},
bg2:function bg2(d){this.a=d},
bg3:function bg3(d,e){this.a=d
this.b=e},
bg4:function bg4(d){this.a=d},
bg5:function bg5(d){this.a=d},
bg6:function bg6(d){this.a=d},
bgf:function bgf(d){this.a=d},
bge:function bge(d,e){this.a=d
this.b=e},
bgg:function bgg(d){this.a=d},
bgh:function bgh(d,e){this.a=d
this.b=e},
ccx(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return D.afA
x=null
try{k=C.aT.d6(a2)
k=A.d1(k,"\r\n","\n")
x=A.d1(k,"\r","\n")}catch(j){if(y.Y.b(A.a2(j)))return D.afC
else throw j}w=J.bVe(x,"\ufeff")?J.bOV(x,1):x
i=J.c91(w,A.bp("[^\\s]",!0,!1))
if(i<0)return D.afB
h=J.c92(w,"\n",i)
k=h<0?null:h
v=C.o.p(J.c9b(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.mB(B.bXb(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.c8X(p,new B.aE0()))continue
if(s==null){a0=J.cJ(p,new B.aE1(),f)
a1=A.N(a0,a0.$ti.i("al.E"))
s=a1
a0=s
if(A.jU(a0,A.ab(a0).c).a!==J.bd(s)||!J.yn(s,C.h.gac(d))||J.mI(s,new B.aE2(a3))){r=A.b([new B.i3(q,"header")],g)
return new B.vn(C.hF,r)}continue}if(J.bd(u)+J.bd(t)===1000){r=A.b([new B.i3(q,"limit")],g)
return new B.vn(C.hF,r)}if(J.bd(p)!==J.bd(s))J.dg(t,new B.i3(q,"columns"))
else{n=A.E(f,e)
J.ci(n,"row",q)
for(m=0;m<J.bd(p);++m)J.ci(n,J.J(s,m),C.o.U(J.J(p,m)))
J.dg(u,n)}}}catch(j){r=A.a2(j)
if(r instanceof B.XZ){l=r
J.dg(t,new B.i3(l.a,"quote"))}else throw j}if(J.bd(u)===0&&J.bd(t)===0)J.dg(t,D.afv)
return new B.vn(u,t)},
bXb(d,e){return new A.jD(B.ccw(d,e),y.i)},
ccw(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bXb(f,a0,a1){if(a0===1){t.push(a1)
v=u}for(;;)switch(v){case 0:i=y.s
h=A.b([],i)
g=new A.dM("")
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
g=new A.dM("")
v=k?8:9
break
case 8:v=10
return f.b=new A.a4(q,h),1
case 10:h=A.b([],i);++r
q=r
case 9:o=!1
v=6
break
case 7:if(o){if(m!==" "&&m!=="\t")throw A.h(B.bSd(q))}else{p=m==='"'
if(p){k=g.a
if(C.o.U(k.charCodeAt(0)==0?k:k).length!==0)throw A.h(B.bSd(q))
g=new A.dM("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.h(B.bSd(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.N(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.a4(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bSd(d){return new B.XZ(d)},
vm:function vm(d,e,f){this.c=d
this.a=e
this.b=f},
i3:function i3(d,e){this.a=d
this.b=e},
vn:function vn(d,e){this.a=d
this.b=e},
aE0:function aE0(){},
aE1:function aE1(){},
aE2:function aE2(d){this.a=d},
XZ:function XZ(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[12]
B.FH.prototype={
gbdh(){var x=this.c
return"\ufeffrow,code\r\n"+new A.aa(x,new B.aE3(),A.ab(x).i("aa<1,d>")).b4(0,"\r\n")+"\r\n"}}
B.aE4.prototype={
KX(d,e,f,g){return this.bkA(d,e,f,g)},
bkz(d,e,f){return this.KX(d,e,f,null)},
bkA(d,e,f,g){var x=0,w=A.n(y.o),v,u=this,t
var $async$KX=A.j(function(h,i){if(h===1)return A.k(i,w)
for(;;)switch(x){case 0:x=3
return A.e(u.NZ(d,e.b,g,f),$async$KX)
case 3:t=i
v=t==null?null:B.ccz(t)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KX,w)},
NZ(d,e,f,g){return this.aTR(d,e,f,g)},
aTR(d,e,f,g){var x=0,w=A.n(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$NZ=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.e(s.a.$2("flotaryx_csv_import",A.A(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$NZ)
case 7:r=i
n=y.T.a(r)
p=n==null?null:n.dL(0,p,o)
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.a2(l)
if(A.c49(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$NZ,w)}}
B.vl.prototype={
S(){return new B.WO(D.FP,C.hF)},
bkd(){return B.cqt().$0()},
ut(d,e){return B.cqu().$2(d,e)}}
B.WO.prototype={
acZ(d){var x=this.a
switch(d){case"limit":x=A.P("The file size or row limit was exceeded.","Przekroczono limit rozmiaru lub liczby wierszy.",x.d)
break
case"utf8":x=A.P("Save the file as UTF-8.","Zapisz plik w kodowaniu UTF-8.",x.d)
break
case"header":x=A.P("Check the headers against the template.","Sprawd\u017a nag\u0142\xf3wki wed\u0142ug szablonu.",x.d)
break
case"columns":x=A.P("Incorrect number of columns.","Nieprawid\u0142owa liczba kolumn.",x.d)
break
case"quote":x=A.P("Invalid quoting.","Nieprawid\u0142owe cudzys\u0142owy.",x.d)
break
case"empty":x=A.P("The file contains no data.","Plik nie zawiera danych.",x.d)
break
case"invalid_row":x=A.P("Invalid row.","Nieprawid\u0142owy wiersz.",x.d)
break
case"registration":x=A.P("Invalid registration.","Nieprawid\u0142owa rejestracja.",x.d)
break
case"vin":x=A.P("Enter a 17-character VIN without I, O or Q.","VIN musi mie\u0107 17 znak\xf3w bez I, O i Q.",x.d)
break
case"vehicle_fields":x=A.P("Make or model is too long.","Marka lub model s\u0105 za d\u0142ugie.",x.d)
break
case"date":x=A.P("Enter a valid YYYY-MM-DD date.","U\u017cyj poprawnej daty RRRR-MM-DD.",x.d)
break
case"duplicate_registration":x=A.P("Duplicate registration.","Powt\xf3rzony numer rejestracyjny.",x.d)
break
case"duplicate_vin":x=A.P("Duplicate VIN.","Powt\xf3rzony VIN.",x.d)
break
case"driver_name":x=A.P("Enter the driver\u2019s name.","Podaj imi\u0119 i nazwisko kierowcy.",x.d)
break
case"email":x=A.P("Invalid email address.","Nieprawid\u0142owy adres e-mail.",x.d)
break
case"duplicate_email":x=A.P("Duplicate email address.","Powt\xf3rzony adres e-mail.",x.d)
break
case"driver_fields":x=A.P("Phone or employee reference is too long.","Telefon lub numer pracownika s\u0105 za d\u0142ugie.",x.d)
break
case"vehicle_plan_limit":x=A.P("This import exceeds your plan\u2019s vehicle limit.","Import przekracza limit pojazd\xf3w w planie.",x.d)
break
default:x=A.P("Invalid value.","Nieprawid\u0142owa warto\u015b\u0107.",x.d)
break}return x},
aVS(){var x,w,v=$.Ed(),u=J.fl(16,y.S)
for(x=0;x<16;++x)u[x]=v.ri(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.aa(u,new B.bg7(),A.ab(u).i("aa<1,d>")).oZ(0)
return C.o.a1(w,0,8)+"-"+C.o.a1(w,8,12)+"-"+C.o.a1(w,12,16)+"-"+C.o.a1(w,16,20)+"-"+C.o.dI(w,20)},
ZG(){var x=this
x.e=C.hF
x.w=x.r=x.f=null},
Hj(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$Hj=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bg9(r))
u=4
x=7
return A.e(r.a.bkd(),$async$Hj)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaJF())
p=B.ccx(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.e(l.e.bkz(l.c,r.d,p.a),$async$Hj)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.bga(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a2(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.bgb(r,n))}else if(r.c!=null)r.n(new B.bgc(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bgd(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Hj,w)},
NJ(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$NJ=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bg2(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.e(o.KX(p,n,m,l),$async$NJ)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.bg3(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.bg4(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bg5(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$NJ,w)},
FN(d,e){return this.aLy(d,e)},
aLy(d,e){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r
var $async$FN=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.e(t.a.ut(d,e),$async$FN)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.bg6(t))
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$FN,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.c3(p,p,!0,p,p,p,p,p,p,p,A.c(A.P("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.P("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.aq(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.P("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.cd(A.c(A.P("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),D.FP,x),A.cd(A.c(A.P("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),D.afz,x)],y.C)
k=A.cq(j,24,k,!1,p,w,p,p,q.x?p:new B.bgf(q),p,p,p,x)
j=A.c(A.P("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.bgg(q)
x=A.dt(A.c(A.P("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaZW()
w=A.b([k,C.b3,j,C.ad,A.de(C.aG,A.b([x,A.b1(A.c(A.P("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),D.c6k,w,p)],m),C.aW,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([C.ed,A.aS(p,p,p,A.c(k>0?A.E6(A.P("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.A(["value1",k],j,x)):A.E6(A.P("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.A(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.R,p)],m)
for(v=o.c,u=A.id(v,0,A.qS(50,"count",y.S),A.ab(v).c),t=u.$ti,u=new A.bs(u,u.gu(0),t.i("bs<al.E>")),t=t.i("al.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.a1(C.w4,A.c(r===0?q.acZ(s):A.E6(A.P("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.A(["value1",r,"value2",q.acZ(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.bgh(q,o)
m.push(A.aT(A.c(A.P("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaIq()
m.push(A.b1(A.c(A.P("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),D.c6l,k,p))}C.h.J(w,m)}C.h.J(l,w)}if(q.x)l.push(A.PO(A.P("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.aS(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.R,p))
return A.bK(n,p,A.dF(!0,A.bD(new A.cD(C.CZ,A.c1(l,p,p,C.ch,p,p,!1),p),p,p),!0,!1,C.a1,!0,!0),p,p)}}
B.vm.prototype={
H(){return"FleetCsvKind."+this.b}}
B.i3.prototype={}
B.vn.prototype={}
B.XZ.prototype={$ibo:1}
var z=a.updateTypes(["B<~>()","d(i3)","~()","w(i3,i3)","~(vm?)","B<cN?>()","B<~>(d,d)"])
B.aE3.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.bg7.prototype={
$1(d){return C.o.be(C.f.iK(d,16),2,"0")},
$S:43}
B.bg9.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bga.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aVS()
s=s.length
t=A.N(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.r_(x,w)
x=x
J.Ly(x,new B.bg8())
u.f=new B.FH(s,0,x)},
$S:0}
B.bg8.prototype={
$2(d,e){return C.f.bU(d.a,e.a)},
$S:z+3}
B.bgb.prototype={
$0(){var x=this.a
x.ZG()
x.f=new B.FH(0,0,A.b([new B.i3(0,this.b.grg()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.bgc.prototype={
$0(){var x=this.a
return x.w=A.P("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.bgd.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bg2.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bg3.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.bg4.prototype={
$0(){var x=this.a
return x.w=A.P("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.bg5.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bg6.prototype={
$0(){var x=this.a
return x.w=A.P("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.bgf.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.bge(x,d))}},
$S:z+4}
B.bge.prototype={
$0(){var x=this.a
x.d=this.b
x.ZG()},
$S:0}
B.bgg.prototype={
$0(){var x=this.a,w=x.d
return x.FN("flotaryx_"+w.b,"\ufeff"+C.h.b4(w.c,",")+"\r\n")},
$S:0}
B.bgh.prototype={
$0(){return this.a.FN("flotaryx_csv_errors",this.b.gbdh())},
$S:0}
B.aE0.prototype={
$1(d){return C.o.U(d).length===0},
$S:13}
B.aE1.prototype={
$1(d){return C.o.U(d).toLowerCase()},
$S:20}
B.aE2.prototype={
$1(d){return!C.h.p(this.a.c,d)},
$S:13};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"cqt","a1Q",5)
w(B,"cqu","bNU",6)
var u
v(u=B.WO.prototype,"gaJF","ZG",2)
v(u,"gaZW","Hj",0)
v(u,"gaIq","NJ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[B.FH,B.aE4,B.i3,B.vn,B.XZ])
x(A.ki,[B.aE3,B.bg7,B.bgf,B.aE0,B.aE1,B.aE2])
w(B.vl,A.M)
w(B.WO,A.R)
x(A.v2,[B.bg9,B.bga,B.bgb,B.bgc,B.bgd,B.bg2,B.bg3,B.bg4,B.bg5,B.bg6,B.bge,B.bgg,B.bgh])
w(B.bg8,A.F1)
w(B.vm,A.WG)})()
A.a00(b.typeUniverse,JSON.parse('{"vl":{"M":[],"i":[]},"WO":{"R":["vl"]},"XZ":{"bo":[]}}'))
var y=(function rtii(){var x=A.aj
return{m:x("i3"),R:x("vm"),Y:x("ak"),C:x("H<by<vm>>"),l:x("H<i3>"),t:x("H<ac<d,@>>"),s:x("H<d>"),a:x("H<cN>"),p:x("H<i>"),j:x("D<@>"),K:x("Y"),N:x("d"),O:x("u<d>"),i:x("jD<+(w,D<d>)>"),z:x("@"),S:x("w"),o:x("FH?"),h:x("ac<d,@>?"),T:x("ac<@,@>?"),X:x("Y?"),D:x("cN?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afv=new B.i3(0,"empty")
D.bo4=x(["name","email","phone","employee_reference"],y.s)
D.afz=new B.vm(D.bo4,1,"drivers")
D.amN=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
D.FP=new B.vm(D.amN,0,"vehicles")
D.afw=new B.i3(0,"limit")
D.bb1=x([D.afw],y.l)
D.afA=new B.vn(C.hF,D.bb1)
D.afy=new B.i3(1,"header")
D.bb3=x([D.afy],y.l)
D.afB=new B.vn(C.hF,D.bb3)
D.afx=new B.i3(0,"utf8")
D.bb2=x([D.afx],y.l)
D.afC=new B.vn(C.hF,D.bb2)
D.G8=new A.ak("limit",null,null)
D.bnB=x(["csv"],y.s)
D.c6k=new A.u("trC_csv_preview",y.O)
D.c6l=new A.u("trC_csv_save",y.O)})()};
(a=>{a["/rROXuGVk0E7jpQkkAZGxY5RKPM="]=a.current})($__dart_deferred_initializers__);