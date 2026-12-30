((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
ci9(d){var w,v,u,t=A.bf(d.h(0,"rows")),s=A.bf(d.h(0,"imported")),r=A.b([],x.l)
for(w=J.b3(x.j.a(d.h(0,"errors")));w.q();){v=w.gK()
u=J.aN(v)
r.push(new B.hy(A.bf(u.h(v,"row")),A.a5(u.h(v,"code"))))}return new B.Gk(t,s,r)},
cia(d){return new B.aFU(d)},
a2O(){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$a2O=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.e($.a84.cK().Eq(C.bpl,D.oU,!1,!0),$async$a2O)
case 3:m=e
l=m==null?null:J.pK(m.a)
if(l==null){u=null
w=1
break}if(l.e>1e6)throw A.h(C.GD)
q=l.d
w=q!=null?4:5
break
case 4:n=A.b([],x.a)
p=new A.r5(n)
n=new A.Ln(A.pF(q,"stream",x.K))
t=6
case 9:w=11
return A.e(n.q(),$async$a2O)
case 11:if(!e){w=10
break}o=n.gK()
if(J.b4(p)+J.b4(o)>1e6)throw A.h(C.GD)
J.db(p,o)
w=9
break
case 10:r.push(8)
w=7
break
case 6:r=[2]
case 7:t=2
w=12
return A.e(n.b1(),$async$a2O)
case 12:w=r.pop()
break
case 8:u=p.rI()
w=1
break
case 5:n=l.c
u=n==null?A.Z(A.aj("File bytes unavailable")):n
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a2O,v)},
bSJ(d,e){return B.cz0(d,e)},
cz0(d,e){var w=0,v=A.n(x.H)
var $async$bSJ=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=2
return A.e(new A.m6().ob(new Uint8Array(A.bg(D.by.d_(e))),"text/csv","csv",D.j_,d),$async$bSJ)
case 2:return A.l(null,v)}})
return A.m($async$bSJ,v)},
ci8(d,e,f,g,h){return new B.w0(d,f,h,g,e,null)},
Gk:function Gk(d,e,f){this.a=d
this.b=e
this.c=f},
aFT:function aFT(){},
aFU:function aFU(d){this.a=d},
w0:function w0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.x=h
_.a=i},
XD:function XD(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
biV:function biV(){},
biX:function biX(d){this.a=d},
biY:function biY(d,e,f){this.a=d
this.b=e
this.c=f},
biW:function biW(){},
biZ:function biZ(d,e){this.a=d
this.b=e},
bj_:function bj_(d){this.a=d},
bj0:function bj0(d){this.a=d},
biQ:function biQ(d){this.a=d},
biR:function biR(d,e){this.a=d
this.b=e},
biS:function biS(d){this.a=d},
biT:function biT(d){this.a=d},
biU:function biU(d){this.a=d},
bj2:function bj2(d){this.a=d},
bj1:function bj1(d,e){this.a=d
this.b=e},
bj3:function bj3(d){this.a=d},
bj4:function bj4(d,e){this.a=d
this.b=e},
c1l(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.length
if(a3===0)throw A.h(A.bj("Empty CSV schema",null))
if(a4.length>1e6)return C.agj
w=null
try{j=D.aV.d7(a4)
j=A.cL(j,"\r\n","\n")
w=A.cL(j,"\r","\n")}catch(i){if(x.Y.b(A.a_(i)))return C.agl
else throw i}v=J.c_k(w,"\ufeff")?J.c_l(w,1):w
h=J.ceB(v,A.bc("[^\\s]",!0,!1))
if(h<0)return C.agk
g=J.ceC(v,"\n",h)
j=g<0?null:g
u=D.m.p(J.ceL(v,h,j),";")?";":","
t=A.b([],x.t)
f=x.l
s=A.b([],f)
r=null
try{for(j=new A.l1(B.c1k(v,u).a()),e=x.N,d=x.z;j.q();){q=j.b
p=null
o=null
n=q
p=n.a
o=n.b
if(J.cew(o,new B.aFQ()))continue
if(r==null){a0=J.cQ(o,new B.aFR(),e)
a1=A.P(a0,a0.$ti.i("an.E"))
r=a1
a0=r
a2=!0
if(A.k8(a0,A.ac(a0).c).a===J.b4(r))if(J.yT(r,D.h.gae(a5)))a0=a6&&J.b4(r)!==a3||J.kt(r,new B.aFS(a5))
else a0=a2
else a0=a2
if(a0){q=A.b([new B.hy(p,"header")],f)
return new B.w2(D.hL,q)}continue}if(J.b4(t)+J.b4(s)===1000){q=A.b([new B.hy(p,"limit")],f)
return new B.w2(D.hL,q)}if(J.b4(o)!==J.b4(r))J.db(s,new B.hy(p,"columns"))
else{m=A.D(e,d)
J.c4(m,"row",p)
for(l=0;l<J.b4(o);++l)J.c4(m,J.J(r,l),D.m.T(J.J(o,l)))
J.db(t,m)}}}catch(i){q=A.a_(i)
if(q instanceof B.YR){k=q
J.db(s,new B.hy(k.a,"quote"))}else throw i}if(J.b4(t)===0&&J.b4(s)===0)J.db(s,C.age)
return new B.w2(t,s)},
c1k(d,e){return new A.iS(B.ci7(d,e),x.i)},
ci7(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return function $async$c1k(a0,a1,a2){if(a1===1){s.push(a2)
u=t}for(;;)switch(u){case 0:h=x.s
g=A.b([],h)
f=new A.dS("")
r=w.length,q=1,p=1,o=!1,n=!1,m=0
case 2:if(!(m<r)){u=4
break}l=w[m]
if(o){if(l==='"'){k=m+1
o=k<r&&w[k]==='"'
if(o){f.a+='"'
m=k}else n=!0}else{f.a+=l
if(l==="\n")++q
o=!0}u=3
break}j=l==="\n"
o=!1
u=j||l===v?5:7
break
case 5:i=f.a
g.push(i.charCodeAt(0)==0?i:i)
f=new A.dS("")
u=j?8:9
break
case 8:u=10
return a0.b=new A.a3(p,g),1
case 10:g=A.b([],h);++q
p=q
case 9:n=!1
u=6
break
case 7:if(n){if(l!==" "&&l!=="\t")throw A.h(B.bX5(p))}else{o=l==='"'
if(o){j=f.a
if(D.m.T(j.charCodeAt(0)==0?j:j).length!==0)throw A.h(B.bX5(p))
f=new A.dS("")}else f.a+=l}case 6:case 3:++m
u=2
break
case 4:if(o)throw A.h(B.bX5(p))
u=g.length!==0||f.a.length!==0||n?11:12
break
case 11:h=A.P(g,x.N)
r=f.a
h.push(r.charCodeAt(0)==0?r:r)
u=13
return a0.b=new A.a3(p,h),1
case 13:case 12:return 0
case 1:return a0.c=s.at(-1),3}}}},
bX5(d){return new B.YR(d)},
w1:function w1(d,e,f){this.c=d
this.a=e
this.b=f},
hy:function hy(d,e){this.a=d
this.b=e},
w2:function w2(d,e){this.a=d
this.b=e},
aFQ:function aFQ(){},
aFR:function aFR(){},
aFS:function aFS(d){this.a=d},
YR:function YR(d){this.a=d},
Ph:function Ph(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.a=n},
XS:function XS(d){var _=this
_.e=_.d=$
_.f=0
_.q6$=d
_.c=_.a=null},
bkr:function bkr(d,e,f){this.a=d
this.b=e
this.c=f},
bkq:function bkq(d,e){this.a=d
this.b=e},
bks:function bks(d){this.a=d},
nV:function nV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
DS:function DS(d,e,f){this.c=d
this.d=e
this.a=f},
XT:function XT(d,e){var _=this
_.d=!1
_.e=d
_.f=e
_.c=_.a=_.x=_.w=_.r=null},
bkt:function bkt(d){this.a=d},
bkz:function bkz(d){this.a=d},
bkA:function bkA(d){this.a=d},
bkB:function bkB(d){this.a=d},
bkE:function bkE(d){this.a=d},
bkF:function bkF(){},
bkG:function bkG(d,e){this.a=d
this.b=e},
bkH:function bkH(){},
bkI:function bkI(d,e){this.a=d
this.b=e},
bkJ:function bkJ(d,e){this.a=d
this.b=e},
bkK:function bkK(d){this.a=d},
bkL:function bkL(d){this.a=d},
bku:function bku(d){this.a=d},
bkv:function bkv(d,e,f){this.a=d
this.b=e
this.c=f},
bkw:function bkw(d){this.a=d},
bkx:function bkx(d){this.a=d},
bky:function bky(d){this.a=d},
bkD:function bkD(d,e){this.a=d
this.b=e},
bkC:function bkC(d,e,f){this.a=d
this.b=e
this.c=f},
bkM:function bkM(d,e){this.a=d
this.b=e},
av7:function av7(){},
o8(d,e){var w=D.h.eK(D.iP,e),v=C.Zb.h(0,d)
v.toString
return v[w<0?0:w]}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[12]
B.Gk.prototype={
gbfK(){var w=this.c
return"\ufeffrow,code\r\n"+new A.ab(w,new B.aFT(),A.ac(w).i("ab<1,d>")).b_(0,"\r\n")+"\r\n"}}
B.aFU.prototype={
LA(d,e,f,g){return this.bn8(d,e,f,g)},
bn7(d,e,f){return this.LA(d,e,f,null)},
bn8(d,e,f,g){var w=0,v=A.n(x.o),u,t=this,s
var $async$LA=A.j(function(h,i){if(h===1)return A.k(i,v)
for(;;)switch(w){case 0:w=3
return A.e(t.OG(d,e.b,g,f),$async$LA)
case 3:s=i
u=s==null?null:B.ci9(s)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$LA,v)},
OG(d,e,f,g){return this.aW7(d,e,f,g)},
aW7(d,e,f,g){var w=0,v=A.n(x.h),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$OG=A.j(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
o=x.N
n=x.z
w=7
return A.e(r.a.$2("flotaryx_csv_import",A.B(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],o,n)),$async$OG)
case 7:q=i
m=x.T.a(q)
o=m==null?null:m.dM(0,o,n)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a_(k)
if(A.c9F(p)){u=null
w=1
break}throw k
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$OG,v)}}
B.w0.prototype={
R(){return new B.XD(C.Gj,D.hL)},
bmL(){return B.c9_().$0()},
uM(d,e){return B.c90().$2(d,e)}}
B.XD.prototype={
a_C(d){var w=this.a
switch(d){case"limit":w=A.N("The file size or row limit was exceeded.","Przekroczono limit rozmiaru lub liczby wierszy.",w.d)
break
case"utf8":w=A.N("Save the file as UTF-8.","Zapisz plik w kodowaniu UTF-8.",w.d)
break
case"header":w=A.N("Check the headers against the template.","Sprawd\u017a nag\u0142\xf3wki wed\u0142ug szablonu.",w.d)
break
case"columns":w=A.N("Incorrect number of columns.","Nieprawid\u0142owa liczba kolumn.",w.d)
break
case"quote":w=A.N("Invalid quoting.","Nieprawid\u0142owe cudzys\u0142owy.",w.d)
break
case"empty":w=A.N("The file contains no data.","Plik nie zawiera danych.",w.d)
break
case"invalid_row":w=A.N("Invalid row.","Nieprawid\u0142owy wiersz.",w.d)
break
case"registration":w=A.N("Invalid registration.","Nieprawid\u0142owa rejestracja.",w.d)
break
case"vin":w=A.N("Enter a 17-character VIN without I, O or Q.","VIN musi mie\u0107 17 znak\xf3w bez I, O i Q.",w.d)
break
case"vehicle_fields":w=A.N("Make or model is too long.","Marka lub model s\u0105 za d\u0142ugie.",w.d)
break
case"date":w=A.N("Enter a valid YYYY-MM-DD date.","U\u017cyj poprawnej daty RRRR-MM-DD.",w.d)
break
case"duplicate_registration":w=A.N("Duplicate registration.","Powt\xf3rzony numer rejestracyjny.",w.d)
break
case"duplicate_vin":w=A.N("Duplicate VIN.","Powt\xf3rzony VIN.",w.d)
break
case"driver_name":w=A.N("Enter the driver\u2019s name.","Podaj imi\u0119 i nazwisko kierowcy.",w.d)
break
case"email":w=A.N("Invalid email address.","Nieprawid\u0142owy adres e-mail.",w.d)
break
case"duplicate_email":w=A.N("Duplicate email address.","Powt\xf3rzony adres e-mail.",w.d)
break
case"driver_fields":w=A.N("Phone or employee reference is too long.","Telefon lub numer pracownika s\u0105 za d\u0142ugie.",w.d)
break
case"vehicle_plan_limit":w=A.N("This import exceeds your plan\u2019s vehicle limit.","Import przekracza limit pojazd\xf3w w planie.",w.d)
break
default:w=A.N("Invalid value.","Nieprawid\u0142owa warto\u015b\u0107.",w.d)
break}return w},
aiQ(){var w,v,u=$.ET(),t=J.fs(16,x.S)
for(w=0;w<16;++w)t[w]=u.qg(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.ab(t,new B.biV(),A.ac(t).i("ab<1,d>")).nb(0)
return D.m.a1(v,0,8)+"-"+D.m.a1(v,8,12)+"-"+D.m.a1(v,12,16)+"-"+D.m.a1(v,16,20)+"-"+D.m.dC(v,20)},
a_D(){var w=this
w.e=D.hL
w.w=w.r=w.f=null},
HU(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$HU=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:q.m(new B.biX(q))
t=4
w=7
return A.e(q.a.bmL(),$async$HU)
case 7:p=e
if(p==null||q.c==null){r=[1]
w=5
break}q.m(q.gaLG())
o=B.c1l(p,q.d.c,!1)
w=o.a.length===0?8:10
break
case 8:l=null
w=9
break
case 10:k=q.a
w=11
return A.e(k.e.bn7(k.c,q.d,o.a),$async$HU)
case 11:l=e
case 9:n=l
if(q.c==null){r=[1]
w=5
break}q.m(new B.biY(q,o,n))
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
k=A.a_(i)
if(x.Y.b(k)){m=k
if(q.c!=null)q.m(new B.biZ(q,m))}else if(q.c!=null)q.m(new B.bj_(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.bj0(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$HU,v)},
Op(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$Op=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:q.m(new B.biQ(q))
t=4
o=q.a
n=o.e
o=o.c
m=q.d
l=q.e
k=q.r
k.toString
w=7
return A.e(n.LA(o,m,l,k),$async$Op)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.m(new B.biR(q,p))
if(p!=null&&p.b>0)q.a.w.$0()
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
if(q.c!=null)q.m(new B.biS(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.biT(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Op,v)},
Gl(d,e){return this.aNA(d,e)},
aNA(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q
var $async$Gl=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.e(s.a.uM(d,e),$async$Gl)
case 6:u=1
w=5
break
case 3:u=2
q=t.pop()
if(s.c!=null)s.m(new B.biU(s))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Gl,v)},
B(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.f,k=A.c1(m,m,!0,m,m,m,m,m,m,m,A.c(A.N("CSV import","Import CSV",n.a.d),m,m,m,m,m,m,m,m,m),m,m),j=x.p,i=A.b([],j)
if(n.y)i.push(A.c(A.N("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",n.a.d),m,m,m,m,m,m,m,m,m))
else{w=A.b([],j)
v=n.a
u=v.c
w.push(new B.Ph(u,v.d,v.e.a,v.x,B.c9_(),B.c90(),n.gaYc(),n.gaLF(),v.w,n.x,new A.t(u,x.O)))
v=n.d
u=A.ar(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.N("Data type","Rodzaj danych",n.a.d),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
t=x.R
s=A.b([A.ce(A.c(A.N("Vehicles","Pojazdy",n.a.d),m,m,m,m,m,m,m,m,m),C.Gj,t),A.ce(A.c(A.N("Drivers","Kierowcy",n.a.d),m,m,m,m,m,m,m,m,m),C.agi,t)],x.C)
w.push(A.cl(u,24,v,!1,m,s,m,m,n.x?m:new B.bj2(n),m,m,m,t))
w.push(D.b4)
w.push(A.c(A.N(y.f,y.i,n.a.d),m,m,m,m,m,m,m,m,m))
w.push(D.ac)
v=n.x?m:new B.bj3(n)
v=A.dr(A.c(A.N("Download template","Pobierz szablon",n.a.d),m,m,m,m,m,m,m,m,m),m,v)
u=n.x?m:n.gb1h()
w.push(A.d9(D.aF,A.b([v,A.b1(A.c(A.N("Choose and validate file","Wybierz plik i sprawd\u017a",n.a.d),m,m,m,m,m,m,m,m,m),C.c8Y,u,m)],j),D.aR,8,8))
if(l!=null){v=l.b
u=x.N
t=x.P
s=n.a
j=A.b([D.ee,A.aH(m,m,m,A.c(v>0?A.EM(A.N("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",s.d),A.B(["value1",v],u,t)):A.EM(A.N("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",s.d),A.B(["value1",l.a,"value2",l.c.length],u,t)),m,m,m,m,m,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,D.P,m)],j)
for(s=l.c,r=A.hY(s,0,A.pF(50,"count",x.S),A.ac(s).c),q=r.$ti,r=new A.bt(r,r.gu(0),q.i("bt<an.E>")),q=q.i("an.E");r.q();){p=r.d
if(p==null)p=q.a(p)
o=p.a
p=p.b
j.push(new A.a0(D.wk,A.c(o===0?n.a_C(p):A.EM(A.N("Row {value1}: {value2}","Wiersz {value1}: {value2}",n.a.d),A.B(["value1",o,"value2",n.a_C(p)],u,t)),m,m,m,m,m,m,m,m,m),m))}if(s.length!==0){v=n.x?m:new B.bj4(n,l)
j.push(A.aS(A.c(A.N("Download error report","Pobierz raport b\u0142\u0119d\xf3w",n.a.d),m,m,m,m,m,m,m,m,m),m,m,m,v,m,m))}else if(l.a>0&&v===0){v=n.x?m:n.gaKp()
j.push(A.b1(A.c(A.N("Save import","Zapisz import",n.a.d),m,m,m,m,m,m,m,m,m),C.c8Z,v,m))}D.h.G(w,j)}D.h.G(i,w)}if(n.x)i.push(A.QD(A.N("Processing","Przetwarzanie",n.a.d),m))
j=n.w
if(j!=null)i.push(A.aH(m,m,m,A.c(j,m,m,m,m,m,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,D.P,m))
return A.bH(k,m,A.dI(!0,A.bv(new A.cC(D.Dt,A.c6(i,m,m,D.ci,m,m,!1),m),m,m),!0,!1,D.a0,!0,!0),m,m)}}
B.w1.prototype={
J(){return"FleetCsvKind."+this.b}}
B.hy.prototype={}
B.w2.prototype={}
B.YR.prototype={$ibm:1}
B.Ph.prototype={
R(){return new B.XS(null)},
bp_(d,e){return this.e.$2(d,e)},
CL(){return this.f.$0()}}
B.XS.prototype={
a3(){var w=this
w.ac()
w.e=w.a.CL()
w.d=w.Gd()},
az(d){var w,v,u=this
u.aP(d)
w=u.a.CL()
if(d.c===u.a.c){v=u.e
v===$&&A.a()
v=w===v}else v=!1
if(v)return
u.e=w;++u.f
u.n_()
u.d=u.Gd()},
Pk(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Pk=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:r=!0
if(t.c!=null){s=t.a
if(!s.Q){r=t.e
r===$&&A.a()
r=!r||!s.CL()}}if(r){w=1
break}r=t.a
r.toString
w=3
return A.e(t.a7M(new B.bkq(r,new B.bkr(t,t.f,r)),x.H),$async$Pk)
case 3:case 1:return A.l(u,v)}})
return A.m($async$Pk,v)},
Gd(){var w=0,v=A.n(x.y),u,t=2,s=[],r=this,q,p,o,n
var $async$Gd=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
if(!r.a.CL()){u=!1
w=1
break}p=r.a
w=7
return A.e(p.bp_("flotaryx_fuel_csv_v1",A.B(["p_company",p.c,"p_rows",D.mt,"p_batch",null],x.N,x.z)),$async$Gd)
case 7:q=e
p=x.f.b(q)&&J.f(q.h(0,"available"),!0)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Gd,v)},
B(d){var w=this.d
w===$&&A.a()
return new A.bk(w,new B.bks(this),null,x.X)}}
B.nV.prototype={}
B.DS.prototype={
R(){return new B.XT(C.RN,A.aO(x.S))},
w7(){return this.c.$0()}}
B.XT.prototype={
aPz(d){var w=d.b
if(w!=="ready")w=w==="review"&&this.f.p(0,d.a)
else w=!0
return w},
By(){var w=this
w.e=C.RN
w.f.ad(0)
w.w=w.r=w.x=null},
qH(){if(this.c==null)return
this.m(new B.bkt(this))},
Pj(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n
var $async$Pj=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!q.d)p=!(q.c!=null&&q.a.w7())
else p=!0
if(p){w=1
break}q.m(new B.bkz(q))
t=4
w=7
return A.e(q.a.d.w.$2("flotaryx_fuel","\ufeff"+D.h.b_(C.N8,",")+"\r\n"),$async$Pj)
case 7:r.push(6)
w=5
break
case 4:t=3
n=s.pop()
if(q.c==null){r=[1]
w=5
break}q.m(new B.bkA(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.bkB(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Pj,v)},
GL(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$GL=A.j(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)A:switch(w){case 0:if(q.d){w=1
break}if(!(q.c!=null&&q.a.w7())){u=q.qH()
w=1
break}q.m(new B.bkE(q))
t=4
w=7
return A.e(q.a.d.r.$0(),$async$GL)
case 7:p=a7
if(p==null){r=[1]
w=5
break}if(!(q.c!=null&&q.a.w7())){l=q.qH()
u=l
r=[1]
w=5
break}q.m(q.gaPy())
o=B.c1l(p,C.N8,!0)
if(o.a.length===0||D.h.cU(o.b,new B.bkF())){q.m(new B.bkG(q,o))
r=[1]
w=5
break}a0=q.a.d
w=8
return A.e(a0.e.$2("flotaryx_fuel_csv_v1",A.B(["p_company",a0.c,"p_rows",o.a,"p_batch",null],x.N,x.z)),$async$GL)
case 8:n=a7
if(!(q.c!=null&&q.a.w7())){l=q.qH()
u=l
r=[1]
w=5
break}a0=x.f
if(!a0.b(n)||!x.j.b(n.h(0,"rows"))){l=q.qH()
u=l
r=[1]
w=5
break}m=x.j.a(n.h(0,"rows"))
if(J.b4(m)!==o.a.length){l=q.qH()
u=l
r=[1]
w=5
break}l=A.b([],x.w)
for(a1=o.b,a2=a1.length,a3=0;a3<a1.length;a1.length===a2||(0,A.I)(a1),++a3){k=a1[a3]
J.db(l,new B.nV(k.a,k.b,D.f4,null))}j=l
for(i=0;i<J.b4(m);++i){h=J.J(m,i)
g=o.a[i]
if(!a0.b(h)||typeof h.h(0,"status")!="string"){l=q.qH()
u=l
r=[1]
w=5
break A}f=A.a5(h.h(0,"status"))
e=h.h(0,"vehicle_id")
if(J.f(f,"ready")||J.f(f,"review"))l=typeof e!="string"||e.length===0
else l=!1
if(l){l=q.qH()
u=l
r=[1]
w=5
break A}J.db(j,new B.nV(A.bf(J.J(g,"row")),f,g,A.bp(e)))}J.Mb(j,new B.bkH())
q.m(new B.bkI(q,j))
r.push(6)
w=5
break
case 4:t=3
a5=s.pop()
l=A.a_(a5)
if(x.Y.b(l)){d=l
if(q.c==null){r=[1]
w=5
break}q.m(new B.bkJ(q,d))}else{if(q.c==null){r=[1]
w=5
break}q.m(new B.bkK(q))}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.bkL(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$GL,v)},
Pi(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$Pi=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d||!D.h.cU(q.e,q.ga0Q())){w=1
break}if(!(q.c!=null&&q.a.w7())){u=q.qH()
w=1
break}q.m(new B.bku(q))
t=4
m=q.a.d
w=7
return A.e(m.e.$2("flotaryx_fuel_csv_v1",A.B(["p_company",m.c,"p_rows",q.x,"p_batch",q.r],x.N,x.z)),$async$Pi)
case 7:p=e
if(!(q.c!=null&&q.a.w7())){m=q.qH()
u=m
r=[1]
w=5
break}if(!x.f.b(p)||!J.f(p.h(0,"batch"),q.r)||!J.f(p.h(0,"imported"),q.x.length)){m=A.aj("Unconfirmed import")
throw A.h(m)}o=q.r
q.m(new B.bkv(q,p,o))
q.a.d.z.$0()
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
n=A.a_(k)
if(q.c!=null&&q.a.w7())m=n instanceof A.cO&&n.b==="42501"
else m=!0
if(m){m=q.qH()
u=m
r=[1]
w=5
break}if(n instanceof A.cO&&n.b==="22023")q.m(new B.bkw(q))
else if(q.x!=null)q.m(new B.bkx(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.bky(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Pi,v)},
aWN(d){var w,v,u,t,s,r=this,q=null,p=d.c,o=d.b
switch(o){case"date":w=B.o8("date",r.a.d.d)+" \xb7 YYYY-MM-DD"
break
case"tank":w=B.o8("tank",r.a.d.d)+" \xb7 true / false"
break
case"unit":w=B.o8("unit",r.a.d.d)+" \xb7 km / mi \xb7 l / gal_uk / gal_us"
break
default:w=C.Zb.af(o)
v=r.a
w=w?B.o8(o,v.d.d):v.d.y.$1(o)
break}v=d.a
u=""+v
t=r.c
t.toString
s=x.p
t=A.b([A.c("#"+u+" \xb7 "+w,q,q,q,q,q,A.A(t).ok.x,q,q,q)],s)
if(p.geo(p)){w=A.b([A.c(A.q(p.h(0,"receipt_id"))+" \xb7 "+A.q(p.h(0,"registration"))+" \xb7 "+A.q(p.h(0,"date")),q,q,q,q,q,q,q,q,q),A.c(A.q(p.h(0,"odometer"))+" "+A.q(p.h(0,"distance_unit"))+" \xb7 "+A.q(p.h(0,"quantity"))+" "+A.q(p.h(0,"volume_unit"))+" \xb7 "+A.q(p.h(0,"amount"))+" "+A.q(p.h(0,"currency")),q,q,q,q,q,q,q,q,q)],s)
if(o!=="tank"){s=J.ap(p.h(0,"full_tank")).toLowerCase()==="true"?"tank":"partial"
w.push(A.c(B.o8(s,r.a.d.d),q,q,q,q,q,q,q,q,q))}D.h.G(t,w)}if(o==="review"){o=A.c(B.o8("distinct",r.a.d.d),q,q,q,q,q,q,q,q,q)
v=r.f.p(0,v)
w=r.d||r.x!=null?q:new B.bkD(r,d)
t.push(A.ok(D.a0,q,new A.t("fuel-distinct-"+u,x.O),w,q,o,v))}return A.bz(new A.a0(D.bM,A.ad(t,D.Y,q,D.w,D.F,0,D.E),q),q,q,q,q,q,q,q)},
B(d){var w,v,u=this,t=null
if(!(u.c!=null&&u.a.w7()))return A.bH(A.c1(t,t,!0,t,t,t,t,t,t,t,t,t,t),t,A.bv(A.c(A.N("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",u.a.d.d),t,t,t,t,t,t,t,t,t),t,t),t,t)
w=u.e
v=new A.aG(w,u.ga0Q(),A.ac(w).i("aG<1>")).gu(0)
return A.bH(A.c1(t,t,!0,t,t,t,t,t,t,t,A.c(B.o8("title",u.a.d.d)+" \xb7 CSV",t,t,t,t,t,t,t,t,t),t,t),t,A.dI(!0,A.bv(new A.cC(D.vg,A.Bn(new B.bkM(u,v),1+u.e.length,D.ao,!1),t),t,t),!0,!1,D.a0,!0,!0),t,t)}}
B.av7.prototype={
n(){this.n_()
this.aa()}}
var z=a.updateTypes(["C<~>()","~()","d(hy)","d(d)","d()","v(hy,hy)","~(w1?)","DS(F)","u(nV)","u(hy)","v(nV,nV)","C<cT?>()","C<~>(d,d)"])
B.aFT.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+2}
B.biV.prototype={
$1(d){return D.m.bb(D.f.iM(d,16),2,"0")},
$S:41}
B.biX.prototype={
$0(){var w=this.a
w.x=!0
w.w=null},
$S:0}
B.biY.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b,r=s.a
t.y=r.length!==0&&u.c==null
t.e=r
t.r=t.aiQ()
r=r.length
s=A.P(s.b,x.m)
w=s
s=u.c
v=s==null?null:s.c
if(v!=null)J.pI(w,v)
w=w
J.Mb(w,new B.biW())
t.f=new B.Gk(r,0,w)},
$S:0}
B.biW.prototype={
$2(d,e){return D.f.bL(d.a,e.a)},
$S:z+5}
B.biZ.prototype={
$0(){var w=this.a
w.a_D()
w.f=new B.Gk(0,0,A.b([new B.hy(0,this.b.gqf()==="limit"?"limit":"utf8")],x.l))},
$S:0}
B.bj_.prototype={
$0(){var w=this.a
return w.w=A.N("Could not validate the file. Try again.",y.g,w.a.d)},
$S:0}
B.bj0.prototype={
$0(){return this.a.x=!1},
$S:0}
B.biQ.prototype={
$0(){var w=this.a
w.x=!0
w.w=null},
$S:0}
B.biR.prototype={
$0(){var w=this.a,v=this.b
w.y=v==null
w.f=v},
$S:0}
B.biS.prototype={
$0(){var w=this.a
return w.w=A.N(y.h,y.j,w.a.d)},
$S:0}
B.biT.prototype={
$0(){return this.a.x=!1},
$S:0}
B.biU.prototype={
$0(){var w=this.a
return w.w=A.N("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",w.a.d)},
$S:0}
B.bj2.prototype={
$1(d){var w
if(d!=null){w=this.a
w.m(new B.bj1(w,d))}},
$S:z+6}
B.bj1.prototype={
$0(){var w=this.a
w.d=this.b
w.a_D()},
$S:0}
B.bj3.prototype={
$0(){var w=this.a,v=w.d
return w.Gl("flotaryx_"+v.b,"\ufeff"+D.h.b_(v.c,",")+"\r\n")},
$S:0}
B.bj4.prototype={
$0(){return this.a.Gl("flotaryx_csv_errors",this.b.gbfK())},
$S:0}
B.aFQ.prototype={
$1(d){return D.m.T(d).length===0},
$S:14}
B.aFR.prototype={
$1(d){return D.m.T(d).toLowerCase()},
$S:19}
B.aFS.prototype={
$1(d){return!D.h.p(this.a,d)},
$S:14}
B.bkr.prototype={
$0(){var w=this.a
return w.c!=null&&this.b===w.f&&this.c.f.$0()&&w.a.CL()},
$S:15}
B.bkq.prototype={
$1(d){return new B.DS(this.b,this.a,null)},
$S:z+7}
B.bks.prototype={
$2(d,e){var w,v,u=null
if(e.a!==D.b1||e.b!==!0||!this.a.a.CL())return D.av
w=this.a
v=w.a
w=v.Q?u:w.gaPw()
return new A.a0(D.FE,A.en(D.HF,C.c3x,A.c(B.o8("title",v.d)+" \xb7 CSV",u,u,u,u,u,u,u,u,u),w),u)},
$S:1254}
B.bkt.prototype={
$0(){var w=this.a
w.By()
w.w=A.N("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",w.a.d.d)},
$S:0}
B.bkz.prototype={
$0(){return this.a.d=!0},
$S:0}
B.bkA.prototype={
$0(){var w=this.a
return w.w=A.N("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",w.a.d.d)},
$S:0}
B.bkB.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bkE.prototype={
$0(){return this.a.d=!0},
$S:0}
B.bkF.prototype={
$1(d){return d.b!=="columns"},
$S:z+9}
B.bkG.prototype={
$0(){var w,v,u,t,s=A.b([],x.w)
for(v=this.b.b,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){w=v[t]
J.db(s,new B.nV(w.a,w.b,D.f4,null))}return this.a.e=s},
$S:0}
B.bkH.prototype={
$2(d,e){return D.f.bL(d.a,e.a)},
$S:z+10}
B.bkI.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.bkJ.prototype={
$0(){var w,v,u=this.a
u.By()
w=u.a.d
v=this.b.gqf()==="limit"?"limit":"utf8"
u.w=w.y.$1(v)},
$S:0}
B.bkK.prototype={
$0(){var w=this.a
w.By()
w.w=A.N("Could not validate the file. Try again.",y.g,w.a.d.d)},
$S:0}
B.bkL.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bku.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this.a
o.d=!0
o.w=null
if(o.r==null)o.r=o.a.d.x.$0()
if(o.x==null){w=A.b([],x.t)
for(v=D.h.gU(o.e),u=new A.ip(v,o.ga0Q()),t=x.N,s=x.z;u.q();){r=v.gK()
q=r.c
p=A.Hi(null,null,t,s)
p.G(0,q)
p.k(0,"vehicle_id",r.d)
if(r.b==="review")p.k(0,"distinct_receipt",!0)
w.push(p)}o.x=w}},
$S:0}
B.bkv.prototype={
$0(){var w,v,u=this.a
u.By()
w=A.N("Records imported: {value1}.","Zaimportowano rekord\xf3w: {value1}.",u.a.d.d)
v=J.ap(this.b.h(0,"imported"))
u.w=A.cL(w,"{value1}",v)+"\nCSV \xb7 "+A.q(this.c)},
$S:0}
B.bkw.prototype={
$0(){var w=this.a
w.By()
w.w=A.N("Could not validate the file. Try again.","Odczytaj plik ponownie, dane mog\u0142y si\u0119 zmieni\u0107.",w.a.d.d)},
$S:0}
B.bkx.prototype={
$0(){var w=this.a
return w.w=A.N(y.h,y.j,w.a.d.d)},
$S:0}
B.bky.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bkD.prototype={
$1(d){var w=this.a
return w.m(new B.bkC(w,d,this.b))},
$S:34}
B.bkC.prototype={
$0(){var w=this.a.f,v=this.c.a
if(this.b===!0)w.F(0,v)
else w.O(0,v)},
$S:0}
B.bkM.prototype={
$2(d,e){var w,v,u,t,s,r,q=null
if(e>0){w=this.a
return w.aWN(w.e[e-1])}w=this.a
v=A.c(A.N(y.f,y.i,w.a.d.d),q,q,q,q,q,q,q,q,q)
u=A.c(B.o8("tank",w.a.d.d)+" = true \xb7 "+B.o8("partial",w.a.d.d)+" = false",q,q,q,q,q,q,q,q,q)
t=w.d?q:w.gaPv()
t=A.dr(A.c(A.N("Download template","Pobierz szablon",w.a.d.d),q,q,q,q,q,q,q,q,q),C.c3J,t)
s=w.d?q:w.gaPx()
r=x.p
s=A.b([v,C.c0S,u,D.ac,A.d9(D.aF,A.b([t,A.a86(A.c(A.N("Choose and validate file","Wybierz i sprawd\u017a plik",w.a.d.d),q,q,q,q,q,q,q,q,q),C.c7E,s)],r),D.aR,8,8)],r)
if(w.d)s.push(D.dD)
v=w.w
if(v!=null)s.push(A.aH(q,q,q,A.c(v,q,q,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,D.P,q))
if(w.e.length!==0){v=this.b
u=""+v
r=A.b([D.b4,A.aH(q,q,q,A.c(B.o8("ready",w.a.d.d)+" \xb7 "+u+" / "+w.e.length+"\n"+B.o8("skip",w.a.d.d)+" \xb7 "+(w.e.length-v),q,q,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,D.P,q)],r)
if(v>0){v=w.d?q:w.gaPu()
t=w.x
w=w.a
r.push(A.b1(A.c(t==null?A.N("Save import","Zapisz import",w.d.d)+" ("+u+")":B.o8("retry",w.d.d),q,q,q,q,q,q,q,q,q),C.c3n,v,q))}D.h.G(s,r)}return A.ad(s,D.Y,q,D.w,D.F,0,D.E)},
$S:67};(function installTearOffs(){var w=a._static_0,v=a._static_2,u=a._instance_1u,t=a._instance_0u
w(B,"c9_","a2O",11)
v(B,"c90","bSJ",12)
var s
u(s=B.XD.prototype,"gaLF","a_C",3)
t(s,"gaYc","aiQ",4)
t(s,"gaLG","a_D",1)
t(s,"gb1h","HU",0)
t(s,"gaKp","Op",0)
t(B.XS.prototype,"gaPw","Pk",0)
u(s=B.XT.prototype,"ga0Q","aPz",8)
t(s,"gaPy","By",1)
t(s,"gaPv","Pj",0)
t(s,"gaPx","GL",0)
t(s,"gaPu","Pi",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.V,[B.Gk,B.aFU,B.hy,B.w2,B.YR,B.nV])
v(A.kx,[B.aFT,B.biV,B.bj2,B.aFQ,B.aFR,B.aFS,B.bkq,B.bkF,B.bkD])
v(A.L,[B.w0,B.Ph,B.DS])
v(A.O,[B.XD,B.av7,B.XT])
v(A.vI,[B.biX,B.biY,B.biZ,B.bj_,B.bj0,B.biQ,B.biR,B.biS,B.biT,B.biU,B.bj1,B.bj3,B.bj4,B.bkr,B.bkt,B.bkz,B.bkA,B.bkB,B.bkE,B.bkG,B.bkI,B.bkJ,B.bkK,B.bkL,B.bku,B.bkv,B.bkw,B.bkx,B.bky,B.bkC])
v(A.FJ,[B.biW,B.bks,B.bkH,B.bkM])
u(B.w1,A.Xv)
u(B.XS,B.av7)
w(B.av7,A.t7)})()
A.a0U(b.typeUniverse,JSON.parse('{"w0":{"L":[],"i":[]},"XD":{"O":["w0"]},"YR":{"bm":[]},"Ph":{"L":[],"i":[]},"DS":{"L":[],"i":[]},"XS":{"O":["Ph"]},"XT":{"O":["DS"]}}'))
var y={h:"Could not confirm the import. Retry saving this file.",j:"Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",g:"Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",f:"UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.",i:"UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB."}
var x=(function rtii(){var w=A.ai
return{m:w("hy"),R:w("w1"),Y:w("af"),X:w("bk<u>"),C:w("H<bx<w1>>"),l:w("H<hy>"),t:w("H<a9<d,@>>"),s:w("H<d>"),a:w("H<cT>"),p:w("H<i>"),w:w("H<nV>"),j:w("y<@>"),f:w("a9<@,@>"),K:w("V"),N:w("d"),O:w("t<d>"),i:w("iS<+(v,y<d>)>"),y:w("u"),z:w("@"),S:w("v"),o:w("Gk?"),h:w("a9<d,@>?"),T:w("a9<@,@>?"),P:w("V?"),D:w("cT?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.age=new B.hy(0,"empty")
C.bpQ=w(["name","email","phone","employee_reference"],x.s)
C.agi=new B.w1(C.bpQ,1,"drivers")
C.anJ=w(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],x.s)
C.Gj=new B.w1(C.anJ,0,"vehicles")
C.agf=new B.hy(0,"limit")
C.bcm=w([C.agf],x.l)
C.agj=new B.w2(D.hL,C.bcm)
C.agh=new B.hy(1,"header")
C.bco=w([C.agh],x.l)
C.agk=new B.w2(D.hL,C.bco)
C.agg=new B.hy(0,"utf8")
C.bcn=w([C.agg],x.l)
C.agl=new B.w2(D.hL,C.bcn)
C.GD=new A.af("limit",null,null)
C.N8=w(["receipt_id","registration","date","odometer","distance_unit","quantity","volume_unit","amount","currency","full_tank"],x.s)
C.bpl=w(["csv"],x.s)
C.RN=w([],x.w)
C.bMV={title:0,ready:1,vehicle:2,unit:3,number:4,date:5,currency:6,reference:7,duplicate:8,known:9,conflict:10,review:11,distinct:12,tank:13,partial:14,skip:15,retry:16}
C.bqR=w(["Fuel receipts","Tankowania","Tankbelege","Tankovania","Tankov\xe1n\xed","Tankol\xe1sok","Aliment\u0103ri","Repostajes","Pleins de carburant","Rifornimenti","\u0417\u0430\u043f\u0440\u0430\u0432\u043a\u0438","Abastecimentos"],x.s)
C.bbm=w(["Ready to import","Do zapisania","Bereit zum Import","Na import","K importu","Import\xe1lhat\xf3","Gata de import","Listo para importar","Pr\xeat \xe0 importer","Da importare","\u0414\u043e \u0456\u043c\u043f\u043e\u0440\u0442\u0443","Pronto a importar"],x.s)
C.bfO=w(["Vehicle unavailable","Pojazd niedost\u0119pny","Fahrzeug nicht verf\xfcgbar","Vozidlo nedostupn\xe9","Vozidlo nen\xed dostupn\xe9","Nem el\xe9rhet\u0151 j\xe1rm\u0171","Vehicul indisponibil","Veh\xedculo no disponible","V\xe9hicule indisponible","Veicolo non disponibile","\u0422\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442\u043d\u0438\u0439 \u0437\u0430\u0441\u0456\u0431 \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0438\u0439","Ve\xedculo indispon\xedvel"],x.s)
C.aWj=w(["Check units","Sprawd\u017a jednostki","Einheiten pr\xfcfen","Skontrolujte jednotky","Zkontrolujte jednotky","Ellen\u0151rizze az egys\xe9geket","Verific\u0103 unit\u0103\u021bile","Revisa las unidades","V\xe9rifiez les unit\xe9s","Verifica le unit\xe0","\u041f\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u043e\u0434\u0438\u043d\u0438\u0446\u0456","Verifique as unidades"],x.s)
C.buv=w(["Check odometer, volume or cost","Sprawd\u017a licznik, ilo\u015b\u0107 lub koszt","Kilometerstand, Menge oder Kosten pr\xfcfen","Skontrolujte stav po\u010d\xedtadla, objem alebo cenu","Zkontrolujte stav tachometru, objem nebo cenu","Ellen\u0151rizze az \xf3ra\xe1ll\xe1st, a mennyis\xe9get \xe9s az \xe1rat","Verific\u0103 kilometrajul, volumul sau costul","Revisa el kilometraje, el volumen o el coste","V\xe9rifiez le compteur, le volume ou le co\xfbt","Verifica contachilometri, volume o costo","\u041f\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u043f\u0440\u043e\u0431\u0456\u0433, \u043e\u0431\u2019\u0454\u043c \u0430\u0431\u043e \u0432\u0430\u0440\u0442\u0456\u0441\u0442\u044c","Verifique a quilometragem, o volume ou o custo"],x.s)
C.bjU=w(["Invalid date","Nieprawid\u0142owa data","Ung\xfcltiges Datum","Neplatn\xfd d\xe1tum","Neplatn\xe9 datum","\xc9rv\xe9nytelen d\xe1tum","Dat\u0103 invalid\u0103","Fecha no v\xe1lida","Date incorrecte","Data non valida","\u041d\u0435\u043a\u043e\u0440\u0435\u043a\u0442\u043d\u0430 \u0434\u0430\u0442\u0430","Data inv\xe1lida"],x.s)
C.bd9=w(["Use the fleet currency","U\u017cyj waluty floty","Flottenw\xe4hrung verwenden","Pou\u017eite menu flotily","Pou\u017eijte m\u011bnu vozov\xe9ho parku","Haszn\xe1lja a flotta p\xe9nznem\xe9t","Folose\u0219te moneda flotei","Usa la moneda de la flota","Utilisez la devise de la flotte","Usa la valuta della flotta","\u0412\u0438\u043a\u043e\u0440\u0438\u0441\u0442\u0430\u0439\u0442\u0435 \u0432\u0430\u043b\u044e\u0442\u0443 \u0430\u0432\u0442\u043e\u043f\u0430\u0440\u043a\u0443","Use a moeda da frota"],x.s)
C.aU_=w(["Invalid receipt ID","B\u0142\u0119dny identyfikator rachunku","Ung\xfcltige Beleg-ID","Neplatn\xe9 ID dokladu","Neplatn\xe9 ID dokladu","\xc9rv\xe9nytelen bizonylatazonos\xedt\xf3","ID bon invalid","Identificador de recibo no v\xe1lido","Identifiant du re\xe7u incorrect","ID ricevuta non valido","\u041d\u0435\u0432\u0456\u0440\u043d\u0438\u0439 \u0456\u0434\u0435\u043d\u0442\u0438\u0444\u0456\u043a\u0430\u0442\u043e\u0440 \u0447\u0435\u043a\u0430","ID do recibo inv\xe1lido"],x.s)
C.bc7=w(["Repeated receipt ID in file","Powt\xf3rzony identyfikator w pliku","Doppelte Beleg-ID in der Datei","Duplicitn\xe9 ID v s\xfabore","Duplicitn\xed ID v souboru","Ism\xe9tl\u0151d\u0151 azonos\xedt\xf3 a f\xe1jlban","ID repetat \xeen fi\u0219ier","Identificador repetido en el archivo","Identifiant r\xe9p\xe9t\xe9 dans le fichier","ID ripetuto nel file","\u041f\u043e\u0432\u0442\u043e\u0440 \u0456\u0434\u0435\u043d\u0442\u0438\u0444\u0456\u043a\u0430\u0442\u043e\u0440\u0430 \u0443 \u0444\u0430\u0439\u043b\u0456","ID repetido no ficheiro"],x.s)
C.bf_=w(["Already recorded","Ju\u017c zapisano","Bereits erfasst","U\u017e ulo\u017een\xe9","Ji\u017e ulo\u017eeno","M\xe1r r\xf6gz\xedtve","Deja salvat","Ya registrado","D\xe9j\xe0 enregistr\xe9","Gi\xe0 registrato","\u0423\u0436\u0435 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043d\u043e","J\xe1 registado"],x.s)
C.bnI=w(["Receipt ID already used with different data","Ten rachunek zapisano z innymi danymi","Beleg-ID mit anderen Daten belegt","Doklad m\xe1 in\xe9 ulo\u017een\xe9 \xfadaje","Doklad m\xe1 jin\xe9 ulo\u017een\xe9 \xfadaje","Az azonos\xedt\xf3 m\xe1s adatokkal szerepel","ID folosit cu alte date","Recibo registrado con otros datos","Re\xe7u enregistr\xe9 avec d\u2019autres donn\xe9es","Ricevuta registrata con altri dati","\u0427\u0435\u043a \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043d\u043e \u0437 \u0456\u043d\u0448\u0438\u043c\u0438 \u0434\u0430\u043d\u0438\u043c\u0438","Recibo registado com outros dados"],x.s)
C.aHc=w(["Same date and odometer","Ta sama data i stan licznika","Gleiches Datum und gleicher Kilometerstand","Rovnak\xfd d\xe1tum a stav po\u010d\xedtadla","Stejn\xe9 datum a stav tachometru","Azonos d\xe1tum \xe9s \xf3ra\xe1ll\xe1s","Aceea\u0219i dat\u0103 \u0219i acela\u0219i kilometraj","Misma fecha y kilometraje","M\xeame date et m\xeame kilom\xe9trage","Stessa data e stesso chilometraggio","\u0422\u0430 \u0441\u0430\u043c\u0430 \u0434\u0430\u0442\u0430 \u0456 \u043f\u0440\u043e\u0431\u0456\u0433","Mesma data e quilometragem"],x.s)
C.ano=w(["I confirm a separate purchase","Potwierdzam osobne tankowanie","Ich best\xe4tige einen weiteren Tankvorgang","Potvrdzujem \u010fal\u0161ie tankovanie","Potvrzuji dal\u0161\xed tankov\xe1n\xed","K\xfcl\xf6n tankol\xe1st igazolok","Confirm o alimentare separat\u0103","Confirmo otro repostaje","Je confirme un plein distinct","Confermo un rifornimento separato","\u041f\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0443\u044e \u043e\u043a\u0440\u0435\u043c\u0443 \u0437\u0430\u043f\u0440\u0430\u0432\u043a\u0443","Confirmo outro abastecimento"],x.s)
C.b9d=w(["Full tank","Pe\u0142ny bak","Vollgetankt","Pln\xe1 n\xe1dr\u017e","Pln\xe1 n\xe1dr\u017e","Tele tank","Rezervor plin","Dep\xf3sito lleno","R\xe9servoir plein","Serbatoio pieno","\u041f\u043e\u0432\u043d\u0438\u0439 \u0431\u0430\u043a","Dep\xf3sito cheio"],x.s)
C.bsO=w(["Partial fill","Dolewka","Teilbetankung","\u010ciasto\u010dn\xe9 tankovanie","\u010c\xe1ste\u010dn\xe9 tankov\xe1n\xed","R\xe9szleges tankol\xe1s","Alimentare par\u021bial\u0103","Repostaje parcial","Plein partiel","Rifornimento parziale","\u0427\u0430\u0441\u0442\u043a\u043e\u0432\u0430 \u0437\u0430\u043f\u0440\u0430\u0432\u043a\u0430","Abastecimento parcial"],x.s)
C.aN9=w(["Excluded","Pomini\u0119te","Ausgeschlossen","Vynechan\xe9","Vynechan\xe9","Kihagyva","Omise","Excluidos","Exclus","Esclusi","\u041f\u0440\u043e\u043f\u0443\u0449\u0435\u043d\u043e","Exclu\xeddos"],x.s)
C.b5n=w(["Retry the same batch","Pon\xf3w zapis tej samej partii","Denselben Stapel erneut speichern","Zopakova\u0165 t\xfa ist\xfa d\xe1vku","Opakovat stejnou d\xe1vku","Ugyanazon k\xf6teg \xfajrak\xfcld\xe9se","Re\xeencearc\u0103 acela\u0219i lot","Reintentar el mismo lote","R\xe9essayer le m\xeame lot","Riprova lo stesso lotto","\u041f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u0438 \u0442\u043e\u0439 \u0441\u0430\u043c\u0438\u0439 \u043f\u0430\u043a\u0435\u0442","Repetir o mesmo lote"],x.s)
C.Zb=new A.w(C.bMV,[C.bqR,C.bbm,C.bfO,C.aWj,C.buv,C.bjU,C.bd9,C.aU_,C.bc7,C.bf_,C.bnI,C.aHc,C.ano,C.b9d,C.bsO,C.aN9,C.b5n],A.ai("w<d,y<d>>"))
C.c0S=new A.pl("YYYY-MM-DD \xb7 km / mi \xb7 l / gal_uk / gal_us",null,null,null,null,null,null,null,null,null,null)
C.c3n=new A.t("fuel-confirm",x.O)
C.c3x=new A.t("fuel-csv-open",x.O)
C.c3J=new A.t("fuel-template",x.O)
C.c7E=new A.t("fuel-check",x.O)
C.c8Y=new A.t("trC_csv_preview",x.O)
C.c8Z=new A.t("trC_csv_save",x.O)})()};
(a=>{a["1w8qu1PZ/CMvdrEvkAcWNggTv4M="]=a.current})($__dart_deferred_initializers__);