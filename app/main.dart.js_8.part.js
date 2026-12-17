((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c5Y(d){var x,w,v,u=A.bf(d.h(0,"rows")),t=A.bf(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.bj(y.j.a(d.h(0,"errors")));x.q();){w=x.gN()
v=J.aM(w)
s.push(new B.hW(A.bf(v.h(w,"row")),A.a4(v.h(w,"code"))))}return new B.ET(u,t,s)},
c5Z(d){return new B.aCi(d)},
a0p(){var x=0,w=A.n(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$a0p=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.f($.a5z.d1().Dq(D.bl3,C.or,!1,!0),$async$a0p)
case 3:n=e
m=n==null?null:J.qt(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.h(D.Fa)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.q8(o)
o=new A.JO(A.u3(r,"stream",y.K))
u=6
case 9:x=11
return A.f(o.q(),$async$a0p)
case 11:if(!e){x=10
break}p=o.gN()
if(J.bd(q)+J.bd(p)>1e6)throw A.h(D.Fa)
J.dw(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.f(o.bx(),$async$a0p)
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
return A.m($async$a0p,w)},
bHG(d,e){return B.cm0(d,e)},
cm0(d,e){var x=0,w=A.n(y.H)
var $async$bHG=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.f(new A.mv().nG(new Uint8Array(A.b7(C.bx.cX(e))),"text/csv","csv",C.iC,d),$async$bHG)
case 2:return A.l(null,w)}})
return A.m($async$bHG,w)},
c5X(d,e,f,g){return new B.uN(d,e,g,f,null)},
ET:function ET(d,e,f){this.a=d
this.b=e
this.c=f},
aCh:function aCh(){},
aCi:function aCi(d){this.a=d},
uN:function uN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
VD:function VD(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
bd8:function bd8(){},
bda:function bda(d){this.a=d},
bdb:function bdb(d,e,f){this.a=d
this.b=e
this.c=f},
bd9:function bd9(){},
bdc:function bdc(d,e){this.a=d
this.b=e},
bdd:function bdd(d){this.a=d},
bde:function bde(d){this.a=d},
bd3:function bd3(d){this.a=d},
bd4:function bd4(d,e){this.a=d
this.b=e},
bd5:function bd5(d){this.a=d},
bd6:function bd6(d){this.a=d},
bd7:function bd7(d){this.a=d},
bdg:function bdg(d){this.a=d},
bdf:function bdf(d,e){this.a=d
this.b=e},
bdh:function bdh(d){this.a=d},
bdi:function bdi(d,e){this.a=d
this.b=e},
c5W(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return D.ae1
x=null
try{k=C.aS.d2(a2)
k=A.dc(k,"\r\n","\n")
x=A.dc(k,"\r","\n")}catch(j){if(y.Y.b(A.a6(j)))return D.ae3
else throw j}w=J.c2z(x,"\ufeff")?J.bIG(x,1):x
i=J.c2p(w,A.bt("[^\\s]",!0,!1))
if(i<0)return D.ae2
h=J.c2q(w,"\n",i)
k=h<0?null:h
v=C.o.p(J.c2A(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.mb(B.bQK(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.c2k(p,new B.aCe()))continue
if(s==null){a0=J.cV(p,new B.aCf(),f)
a1=A.P(a0,a0.$ti.i("ao.E"))
s=a1
a0=s
if(A.jG(a0,A.ac(a0).c).a!==J.bd(s)||!J.xG(s,C.i.gad(d))||J.oM(s,new B.aCg(a3))){r=A.b([new B.hW(q,"header")],g)
return new B.uP(C.hv,r)}continue}if(J.bd(u)+J.bd(t)===1000){r=A.b([new B.hW(q,"limit")],g)
return new B.uP(C.hv,r)}if(J.bd(p)!==J.bd(s))J.dw(t,new B.hW(q,"columns"))
else{n=A.B(f,e)
J.c7(n,"row",q)
for(m=0;m<J.bd(p);++m)J.c7(n,J.J(s,m),C.o.X(J.J(p,m)))
J.dw(u,n)}}}catch(j){r=A.a6(j)
if(r instanceof B.WJ){l=r
J.dw(t,new B.hW(l.a,"quote"))}else throw j}if(J.bd(u)===0&&J.bd(t)===0)J.dw(t,D.adX)
return new B.uP(u,t)},
bQK(d,e){return new A.jr(B.c5V(d,e),y.i)},
c5V(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bQK(f,a0,a1){if(a0===1){t.push(a1)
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
case 7:if(o){if(m!==" "&&m!=="\t")throw A.h(B.bLP(q))}else{p=m==='"'
if(p){k=g.a
if(C.o.X(k.charCodeAt(0)==0?k:k).length!==0)throw A.h(B.bLP(q))
g=new A.dG("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.h(B.bLP(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.P(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.a3(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bLP(d){return new B.WJ(d)},
uO:function uO(d,e,f){this.c=d
this.a=e
this.b=f},
hW:function hW(d,e){this.a=d
this.b=e},
uP:function uP(d,e){this.a=d
this.b=e},
aCe:function aCe(){},
aCf:function aCf(){},
aCg:function aCg(d){this.a=d},
WJ:function WJ(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[12]
B.ET.prototype={
gb9s(){var x=this.c
return"\ufeffrow,code\r\n"+new A.a8(x,new B.aCh(),A.ac(x).i("a8<1,d>")).bF(0,"\r\n")+"\r\n"}}
B.aCi.prototype={
K2(d,e,f,g){return this.bgA(d,e,f,g)},
bgz(d,e,f){return this.K2(d,e,f,null)},
bgA(d,e,f,g){var x=0,w=A.n(y.o),v,u=this,t
var $async$K2=A.j(function(h,i){if(h===1)return A.k(i,w)
for(;;)switch(x){case 0:x=3
return A.f(u.N_(d,e.b,g,f),$async$K2)
case 3:t=i
v=t==null?null:B.c5Y(t)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$K2,w)},
N_(d,e,f,g){return this.aR_(d,e,f,g)},
aR_(d,e,f,g){var x=0,w=A.n(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$N_=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.f(s.a.$2("flotaryx_csv_import",A.C(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$N_)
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
if(A.bYA(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$N_,w)}}
B.uN.prototype={
V(){return new B.VD(D.EY,C.hv)},
bgf(){return B.cjC().$0()},
zR(d,e){return B.cjD().$2(d,e)}}
B.VD.prototype={
abs(d){var x=this.a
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
aST(){var x,w,v=$.Dr(),u=J.fe(16,y.S)
for(x=0;x<16;++x)u[x]=v.r3(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.a8(u,new B.bd8(),A.ac(u).i("a8<1,d>")).oF(0)
return C.o.a2(w,0,8)+"-"+C.o.a2(w,8,12)+"-"+C.o.a2(w,12,16)+"-"+C.o.a2(w,16,20)+"-"+C.o.dH(w,20)},
Yk(){var x=this
x.e=C.hv
x.w=x.r=x.f=null},
GF(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$GF=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bda(r))
u=4
x=7
return A.f(r.a.bgf(),$async$GF)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaH5())
p=B.c5W(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.f(l.e.bgz(l.c,r.d,p.a),$async$GF)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.bdb(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a6(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.bdc(r,n))}else if(r.c!=null)r.n(new B.bdd(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bde(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$GF,w)},
MK(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$MK=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bd3(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.f(o.K2(p,n,m,l),$async$MK)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.bd4(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.bd5(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bd6(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$MK,w)},
Fg(d,e){return this.aIT(d,e)},
aIT(d,e){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r
var $async$Fg=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.f(t.a.zR(d,e),$async$Fg)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.bd7(t))
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Fg,w)},
D(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.c9(p,p,!0,p,p,p,p,p,p,p,A.c(A.M("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.M("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.at(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.M("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.ca(A.c(A.M("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),D.EY,x),A.ca(A.c(A.M("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),D.ae0,x)],y.C)
k=A.cv(j,k,!1,p,w,p,q.x?p:new B.bdg(q),p,p,p,x)
j=A.c(A.M("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.bdh(q)
x=A.e4(A.c(A.M("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaWN()
w=A.b([k,C.b4,j,C.al,A.dn(C.aH,A.b([x,A.bh(A.c(A.M("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),D.c_l,w,p)],m),C.b0,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([C.e4,A.b3(p,p,p,A.c(k>0?A.Dk(A.M("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.C(["value1",k],j,x)):A.Dk(A.M("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.C(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.T,p)],m)
for(v=o.c,u=A.iu(v,0,A.u3(50,"count",y.S),A.ac(v).c),t=u.$ti,u=new A.bv(u,u.gt(0),t.i("bv<ao.E>")),t=t.i("ao.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.a7(C.vF,A.c(r===0?q.abs(s):A.Dk(A.M("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.C(["value1",r,"value2",q.abs(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.bdi(q,o)
m.push(A.b6(A.c(A.M("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaFV()
m.push(A.bh(A.c(A.M("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),D.c_m,k,p))}C.i.M(w,m)}C.i.M(l,w)}if(q.x)l.push(A.OL(A.M("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.b3(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.T,p))
return A.bQ(n,p,A.dY(!0,A.bF(new A.cB(C.Cn,A.c0(l,p,p,C.cd,p,p,!1),p),p,p),!0,!1,C.a6,!0,!0),p,p)}}
B.uO.prototype={
I(){return"FleetCsvKind."+this.b}}
B.hW.prototype={}
B.uP.prototype={}
B.WJ.prototype={$ibz:1}
var z=a.updateTypes(["G<~>()","d(hW)","~()","v(hW,hW)","~(uO?)","G<cX?>()","G<~>(d,d)"])
B.aCh.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.bd8.prototype={
$1(d){return C.o.cn(C.f.iD(d,16),2,"0")},
$S:48}
B.bda.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bdb.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aST()
s=s.length
t=A.P(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.ub(x,w)
x=x
J.KA(x,new B.bd9())
u.f=new B.ET(s,0,x)},
$S:0}
B.bd9.prototype={
$2(d,e){return C.f.cp(d.a,e.a)},
$S:z+3}
B.bdc.prototype={
$0(){var x=this.a
x.Yk()
x.f=new B.ET(0,0,A.b([new B.hW(0,this.b.gr1()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.bdd.prototype={
$0(){var x=this.a
return x.w=A.M("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.bde.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bd3.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bd4.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.bd5.prototype={
$0(){var x=this.a
return x.w=A.M("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.bd6.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bd7.prototype={
$0(){var x=this.a
return x.w=A.M("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.bdg.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.bdf(x,d))}},
$S:z+4}
B.bdf.prototype={
$0(){var x=this.a
x.d=this.b
x.Yk()},
$S:0}
B.bdh.prototype={
$0(){var x=this.a,w=x.d
return x.Fg("flotaryx_"+w.b,"\ufeff"+C.i.bF(w.c,",")+"\r\n")},
$S:0}
B.bdi.prototype={
$0(){return this.a.Fg("flotaryx_csv_errors",this.b.gb9s())},
$S:0}
B.aCe.prototype={
$1(d){return C.o.X(d).length===0},
$S:12}
B.aCf.prototype={
$1(d){return C.o.X(d).toLowerCase()},
$S:19}
B.aCg.prototype={
$1(d){return!C.i.p(this.a.c,d)},
$S:12};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"cjC","a0p",5)
w(B,"cjD","bHG",6)
var u
v(u=B.VD.prototype,"gaH5","Yk",2)
v(u,"gaWN","GF",0)
v(u,"gaFV","MK",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[B.ET,B.aCi,B.hW,B.uP,B.WJ])
x(A.k1,[B.aCh,B.bd8,B.bdg,B.aCe,B.aCf,B.aCg])
w(B.uN,A.S)
w(B.VD,A.V)
x(A.uw,[B.bda,B.bdb,B.bdc,B.bdd,B.bde,B.bd3,B.bd4,B.bd5,B.bd6,B.bd7,B.bdf,B.bdh,B.bdi])
w(B.bd9,A.Ef)
w(B.uO,A.IG)})()
A.ZE(b.typeUniverse,JSON.parse('{"uN":{"S":[],"i":[]},"VD":{"V":["uN"]},"WJ":{"bz":[]}}'))
var y=(function rtii(){var x=A.ag
return{m:x("hW"),R:x("uO"),Y:x("aj"),C:x("E<bD<uO>>"),l:x("E<hW>"),t:x("E<af<d,@>>"),s:x("E<d>"),a:x("E<cX>"),p:x("E<i>"),j:x("H<@>"),K:x("Y"),N:x("d"),O:x("z<d>"),i:x("jr<+(v,H<d>)>"),z:x("@"),S:x("v"),o:x("ET?"),h:x("af<d,@>?"),T:x("af<@,@>?"),X:x("Y?"),D:x("cX?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.adX=new B.hW(0,"empty")
D.blw=x(["name","email","phone","employee_reference"],y.s)
D.ae0=new B.uO(D.blw,1,"drivers")
D.akT=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
D.EY=new B.uO(D.akT,0,"vehicles")
D.adY=new B.hW(0,"limit")
D.b8O=x([D.adY],y.l)
D.ae1=new B.uP(C.hv,D.b8O)
D.ae_=new B.hW(1,"header")
D.b8Q=x([D.ae_],y.l)
D.ae2=new B.uP(C.hv,D.b8Q)
D.adZ=new B.hW(0,"utf8")
D.b8P=x([D.adZ],y.l)
D.ae3=new B.uP(C.hv,D.b8P)
D.Fa=new A.aj("limit",null,null)
D.bl3=x(["csv"],y.s)
D.c_l=new A.z("trC_csv_preview",y.O)
D.c_m=new A.z("trC_csv_save",y.O)})()};
(a=>{a["IQikOhanNoxeLonlbm6QN9bBepg="]=a.current})($__dart_deferred_initializers__);