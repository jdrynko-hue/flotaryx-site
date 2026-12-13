((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bZl(d){var x,w,v,u=A.bq(d.h(0,"rows")),t=A.bq(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.br(y.j.a(d.h(0,"errors")));x.q();){w=x.gO()
v=J.aS(w)
s.push(new B.hJ(A.bq(v.h(w,"row")),A.a4(v.h(w,"code"))))}return new B.DN(u,t,s)},
bZm(d){return new B.aA0(d)},
ZX(){var x=0,w=A.o(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$ZX=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.h($.azL.de().J_(C.bh7,D.o1,!1,!0),$async$ZX)
case 3:n=e
m=n==null?null:J.wQ(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.f(C.Da)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.pB(o)
o=new A.IG(A.tm(r,"stream",y.K))
u=6
case 9:x=11
return A.h(o.q(),$async$ZX)
case 11:if(!e){x=10
break}p=o.gO()
if(J.bb(q)+J.bb(p)>1e6)throw A.f(C.Da)
J.du(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.h(o.bE(),$async$ZX)
case 12:x=s.pop()
break
case 8:v=q.r_()
x=1
break
case 5:o=m.c
v=o==null?A.a1(A.al("File bytes unavailable")):o
x=1
break
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$ZX,w)},
bAD(d,e){return B.cdM(d,e)},
cdM(d,e){var x=0,w=A.o(y.H)
var $async$bAD=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:x=2
return A.h(new A.qB().oN(new Uint8Array(A.b5(D.bz.cX(e))),"text/csv","csv",D.k3,d),$async$bAD)
case 2:return A.m(null,w)}})
return A.n($async$bAD,w)},
bZk(d,e,f,g){return new B.u1(d,e,g,f,null)},
DN:function DN(d,e,f){this.a=d
this.b=e
this.c=f},
aA_:function aA_(){},
aA0:function aA0(d){this.a=d},
u1:function u1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
Uj:function Uj(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
b8X:function b8X(){},
b8Z:function b8Z(d){this.a=d},
b9_:function b9_(d,e,f){this.a=d
this.b=e
this.c=f},
b8Y:function b8Y(){},
b90:function b90(d,e){this.a=d
this.b=e},
b91:function b91(d){this.a=d},
b92:function b92(d){this.a=d},
b8S:function b8S(d){this.a=d},
b8T:function b8T(d,e){this.a=d
this.b=e},
b8U:function b8U(d){this.a=d},
b8V:function b8V(d){this.a=d},
b8W:function b8W(d){this.a=d},
b94:function b94(d){this.a=d},
b93:function b93(d,e){this.a=d
this.b=e},
b95:function b95(d){this.a=d},
b96:function b96(d,e){this.a=d
this.b=e},
bZj(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return C.aaX
x=null
try{k=D.aM.cY(a2)
k=A.dS(k,"\r\n","\n")
x=A.dS(k,"\r","\n")}catch(j){if(y.Y.b(A.a5(j)))return C.aaZ
else throw j}w=J.bVY(x,"\ufeff")?J.bBx(x,1):x
i=J.bVO(w,A.bI("[^\\s]",!0,!1))
if(i<0)return C.aaY
h=J.bVP(w,"\n",i)
k=h<0?null:h
v=D.o.p(J.bVZ(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.lQ(B.bJu(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.bVJ(p,new B.azX()))continue
if(s==null){a0=J.cT(p,new B.azY(),f)
a1=A.Q(a0,a0.$ti.i("ar.E"))
s=a1
a0=s
if(A.jr(a0,A.ab(a0).c).a!==J.bb(s)||!J.wP(s,D.l.gag(d))||J.Jr(s,new B.azZ(a3))){r=A.b([new B.hJ(q,"header")],g)
return new B.u3(D.hi,r)}continue}if(J.bb(u)+J.bb(t)===1000){r=A.b([new B.hJ(q,"limit")],g)
return new B.u3(D.hi,r)}if(J.bb(p)!==J.bb(s))J.du(t,new B.hJ(q,"columns"))
else{n=A.z(f,e)
J.cm(n,"row",q)
for(m=0;m<J.bb(p);++m)J.cm(n,J.E(s,m),D.o.Z(J.E(p,m)))
J.du(u,n)}}}catch(j){r=A.a5(j)
if(r instanceof B.Vk){l=r
J.du(t,new B.hJ(l.a,"quote"))}else throw j}if(J.bb(u)===0&&J.bb(t)===0)J.du(t,C.aaS)
return new B.u3(u,t)},
bJu(d,e){return new A.ja(B.bZi(d,e),y.i)},
bZi(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bJu(f,a0,a1){if(a0===1){t.push(a1)
v=u}for(;;)switch(v){case 0:i=y.s
h=A.b([],i)
g=new A.dy("")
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
g=new A.dy("")
v=k?8:9
break
case 8:v=10
return f.b=new A.ae(q,h),1
case 10:h=A.b([],i);++r
q=r
case 9:o=!1
v=6
break
case 7:if(o){if(m!==" "&&m!=="\t")throw A.f(B.bED(q))}else{p=m==='"'
if(p){k=g.a
if(D.o.Z(k.charCodeAt(0)==0?k:k).length!==0)throw A.f(B.bED(q))
g=new A.dy("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.f(B.bED(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.Q(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.ae(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bED(d){return new B.Vk(d)},
u2:function u2(d,e,f){this.c=d
this.a=e
this.b=f},
hJ:function hJ(d,e){this.a=d
this.b=e},
u3:function u3(d,e){this.a=d
this.b=e},
azX:function azX(){},
azY:function azY(){},
azZ:function azZ(d){this.a=d},
Vk:function Vk(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[9]
B.DN.prototype={
gb6p(){var x=this.c
return"\ufeffrow,code\r\n"+new A.a7(x,new B.aA_(),A.ab(x).i("a7<1,e>")).c6(0,"\r\n")+"\r\n"}}
B.aA0.prototype={
J4(d,e,f,g){return this.bdl(d,e,f,g)},
bdk(d,e,f){return this.J4(d,e,f,null)},
bdl(d,e,f,g){var x=0,w=A.o(y.o),v,u=this,t
var $async$J4=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:x=3
return A.h(u.LR(d,e.b,g,f),$async$J4)
case 3:t=i
v=t==null?null:B.bZl(t)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$J4,w)},
LR(d,e,f,g){return this.aOC(d,e,f,g)},
aOC(d,e,f,g){var x=0,w=A.o(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$LR=A.k(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.h(s.a.$2("flotaryx_csv_import",A.F(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$LR)
case 7:r=i
n=y.T.a(r)
p=n==null?null:n.dz(0,p,o)
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.a5(l)
if(A.bQY(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$LR,w)}}
B.u1.prototype={
V(){return new B.Uj(C.D1,D.hi)},
bd1(){return B.cby().$0()},
zr(d,e){return B.cbz().$2(d,e)}}
B.Uj.prototype={
a9T(d){var x=this.a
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
aQq(){var x,w,v=$.Jn(),u=J.fc(16,y.S)
for(x=0;x<16;++x)u[x]=v.tD(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.a7(u,new B.b8X(),A.ab(u).i("a7<1,e>")).pC(0)
return D.o.a2(w,0,8)+"-"+D.o.a2(w,8,12)+"-"+D.o.a2(w,12,16)+"-"+D.o.a2(w,16,20)+"-"+D.o.dF(w,20)},
WY(){var x=this
x.e=D.hi
x.w=x.r=x.f=null},
FP(){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$FP=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.b8Z(r))
u=4
x=7
return A.h(r.a.bd1(),$async$FP)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaET())
p=B.bZj(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.h(l.e.bdk(l.c,r.d,p.a),$async$FP)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.b9_(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a5(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.b90(r,n))}else if(r.c!=null)r.n(new B.b91(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b92(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$FP,w)},
LC(){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$LC=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.b8S(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.h(o.J4(p,n,m,l),$async$LC)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.b8T(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.b8U(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b8V(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$LC,w)},
Et(d,e){return this.aGD(d,e)},
aGD(d,e){var x=0,w=A.o(y.H),v=1,u=[],t=this,s,r
var $async$Et=A.k(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.h(t.a.zr(d,e),$async$Et)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.b8W(t))
x=5
break
case 2:x=1
break
case 5:return A.m(null,w)
case 1:return A.l(u.at(-1),w)}})
return A.n($async$Et,w)},
E(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.cs(p,p,!0,p,p,p,p,p,p,p,A.c(A.M("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.M("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.av(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.M("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.c3(A.c(A.M("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),C.D1,x),A.c3(A.c(A.M("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),C.aaW,x)],y.C)
k=A.cx(j,k,!1,p,w,p,q.x?p:new B.b94(q),p,p,p,x)
j=A.c(A.M("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.b95(q)
x=A.dZ(A.c(A.M("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaU7()
w=A.b([k,D.b5,j,D.ao,A.df(A.b([x,A.bm(A.c(A.M("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),C.bRG,w,p)],m),D.b7,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([D.eq,A.b8(p,p,p,A.c(k>0?A.Cm(A.M("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.F(["value1",k],j,x)):A.Cm(A.M("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.F(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.V,p)],m)
for(v=o.c,u=A.id(v,0,A.tm(50,"count",y.S),A.ab(v).c),t=u.$ti,u=new A.bn(u,u.gu(0),t.i("bn<ar.E>")),t=t.i("ar.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.ac(C.a9F,A.c(r===0?q.a9T(s):A.Cm(A.M("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.F(["value1",r,"value2",q.a9T(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.b96(q,o)
m.push(A.bc(A.c(A.M("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaDJ()
m.push(A.bm(A.c(A.M("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),C.bRH,k,p))}D.l.M(w,m)}D.l.M(l,w)}if(q.x)l.push(A.aGi(A.M("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.b8(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.V,p))
return A.bY(n,p,A.ev(!0,A.bE(new A.cP(C.a3J,A.ci(l,p,p,D.cn,p,p,!1),p),p,p),!0,!1,D.a8,!0,!0),p,p)}}
B.u2.prototype={
I(){return"FleetCsvKind."+this.b}}
B.hJ.prototype={}
B.u3.prototype={}
B.Vk.prototype={$iby:1}
var z=a.updateTypes(["H<~>()","e(hJ)","~()","v(hJ,hJ)","~(u2?)","H<dO?>()","H<~>(e,e)"])
B.aA_.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.b8X.prototype={
$1(d){return D.o.dE(D.h.iN(d,16),2,"0")},
$S:66}
B.b8Z.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.b9_.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aQq()
s=s.length
t=A.Q(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.wN(x,w)
x=x
J.Jv(x,new B.b8Y())
u.f=new B.DN(s,0,x)},
$S:0}
B.b8Y.prototype={
$2(d,e){return D.h.cD(d.a,e.a)},
$S:z+3}
B.b90.prototype={
$0(){var x=this.a
x.WY()
x.f=new B.DN(0,0,A.b([new B.hJ(0,this.b.gqQ()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.b91.prototype={
$0(){var x=this.a
return x.w=A.M("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.b92.prototype={
$0(){return this.a.x=!1},
$S:0}
B.b8S.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.b8T.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.b8U.prototype={
$0(){var x=this.a
return x.w=A.M("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.b8V.prototype={
$0(){return this.a.x=!1},
$S:0}
B.b8W.prototype={
$0(){var x=this.a
return x.w=A.M("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.b94.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.b93(x,d))}},
$S:z+4}
B.b93.prototype={
$0(){var x=this.a
x.d=this.b
x.WY()},
$S:0}
B.b95.prototype={
$0(){var x=this.a,w=x.d
return x.Et("flotaryx_"+w.b,"\ufeff"+D.l.c6(w.c,",")+"\r\n")},
$S:0}
B.b96.prototype={
$0(){return this.a.Et("flotaryx_csv_errors",this.b.gb6p())},
$S:0}
B.azX.prototype={
$1(d){return D.o.Z(d).length===0},
$S:11}
B.azY.prototype={
$1(d){return D.o.Z(d).toLowerCase()},
$S:27}
B.azZ.prototype={
$1(d){return!D.l.p(this.a.c,d)},
$S:11};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"cby","ZX",5)
w(B,"cbz","bAD",6)
var u
v(u=B.Uj.prototype,"gaET","WY",2)
v(u,"gaU7","FP",0)
v(u,"gaDJ","LC",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[B.DN,B.aA0,B.hJ,B.u3,B.Vk])
x(A.l3,[B.aA_,B.b8X,B.b94,B.azX,B.azY,B.azZ])
w(B.u1,A.R)
w(B.Uj,A.T)
x(A.xj,[B.b8Z,B.b9_,B.b90,B.b91,B.b92,B.b8S,B.b8T,B.b8U,B.b8V,B.b8W,B.b93,B.b95,B.b96])
w(B.b8Y,A.Db)
w(B.u2,A.Hy)})()
A.apu(b.typeUniverse,JSON.parse('{"u1":{"R":[],"i":[]},"Uj":{"T":["u1"]},"Vk":{"by":[]}}'))
var y=(function rtii(){var x=A.ah
return{m:x("hJ"),R:x("u2"),Y:x("ax"),C:x("B<bF<u2>>"),l:x("B<hJ>"),t:x("B<ai<e,@>>"),s:x("B<e>"),a:x("B<dO>"),p:x("B<i>"),j:x("G<@>"),K:x("Y"),N:x("e"),O:x("I<e>"),i:x("ja<+(v,G<e>)>"),z:x("@"),S:x("v"),o:x("DN?"),h:x("ai<e,@>?"),T:x("ai<@,@>?"),X:x("Y?"),D:x("dO?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.a3J=new A.as(0,680,0,1/0)
C.a9F=new A.aC(0,4,0,4)
C.aaS=new B.hJ(0,"empty")
C.bhz=x(["name","email","phone","employee_reference"],y.s)
C.aaW=new B.u2(C.bhz,1,"drivers")
C.ah3=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
C.D1=new B.u2(C.ah3,0,"vehicles")
C.aaT=new B.hJ(0,"limit")
C.b4X=x([C.aaT],y.l)
C.aaX=new B.u3(D.hi,C.b4X)
C.aaV=new B.hJ(1,"header")
C.b4Z=x([C.aaV],y.l)
C.aaY=new B.u3(D.hi,C.b4Z)
C.aaU=new B.hJ(0,"utf8")
C.b4Y=x([C.aaU],y.l)
C.aaZ=new B.u3(D.hi,C.b4Y)
C.Da=new A.ax("limit",null,null)
C.bh7=x(["csv"],y.s)
C.bRG=new A.I("trC_csv_preview",y.O)
C.bRH=new A.I("trC_csv_save",y.O)})()};
(a=>{a["mbdis3b5/kcHoyXp34rAcW19w0k="]=a.current})($__dart_deferred_initializers__);