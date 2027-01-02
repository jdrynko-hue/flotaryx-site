((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
crk(d){var w,v,u,t=A.b4(d.h(0,"rows")),s=A.b4(d.h(0,"imported")),r=A.b([],x.l)
for(w=J.aK(x.j.a(d.h(0,"errors")));w.q();){v=w.gH()
u=J.aA(v)
r.push(new B.hN(A.b4(u.h(v,"row")),A.U(u.h(v,"code"))))}return new B.Hn(t,s,r)},
crl(d){return new B.aIc(d)},
a4t(){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$a4t=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.e($.a9G.cS().Fb(C.bqG,D.p5,!1,!0),$async$a4t)
case 3:m=e
l=m==null?null:J.qc(m.a)
if(l==null){u=null
w=1
break}if(l.e>1e6)throw A.h(C.GX)
q=l.d
w=q!=null?4:5
break
case 4:n=A.b([],x.a)
p=new A.rG(n)
n=new A.Mz(A.rX(q,"stream",x.K))
t=6
case 9:w=11
return A.e(n.q(),$async$a4t)
case 11:if(!e){w=10
break}o=n.gH()
if(J.b5(p)+J.b5(o)>1e6)throw A.h(C.GX)
J.cX(p,o)
w=9
break
case 10:r.push(8)
w=7
break
case 6:r=[2]
case 7:t=2
w=12
return A.e(n.b0(),$async$a4t)
case 12:w=r.pop()
break
case 8:u=p.rZ()
w=1
break
case 5:n=l.c
u=n==null?A.V(A.ai("File bytes unavailable")):n
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a4t,v)},
c0f(d,e){return B.cIT(d,e)},
cIT(d,e){var w=0,v=A.n(x.H)
var $async$c0f=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=2
return A.e(new A.mr().ol(new Uint8Array(A.bn(D.bA.d4(e))),"text/csv","csv",D.j4,d),$async$c0f)
case 2:return A.l(null,v)}})
return A.m($async$c0f,v)},
crj(d,e,f,g,h){return new B.wH(d,f,h,g,e,null)},
Hn:function Hn(d,e,f){this.a=d
this.b=e
this.c=f},
aIb:function aIb(){},
aIc:function aIc(d){this.a=d},
wH:function wH(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.x=h
_.a=i},
YZ:function YZ(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
boM:function boM(){},
boO:function boO(d){this.a=d},
boP:function boP(d,e,f){this.a=d
this.b=e
this.c=f},
boN:function boN(){},
boQ:function boQ(d,e){this.a=d
this.b=e},
boR:function boR(d){this.a=d},
boS:function boS(d){this.a=d},
boH:function boH(d){this.a=d},
boI:function boI(d,e){this.a=d
this.b=e},
boJ:function boJ(d){this.a=d},
boK:function boK(d){this.a=d},
boL:function boL(d){this.a=d},
boU:function boU(d){this.a=d},
boT:function boT(d,e){this.a=d
this.b=e},
boV:function boV(d){this.a=d},
boW:function boW(d,e){this.a=d
this.b=e},
ca5(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.length
if(a3===0)throw A.h(A.bf("Empty CSV schema",null))
if(a4.length>1e6)return C.ah0
w=null
try{j=D.aZ.dd(a4)
j=A.bT(j,"\r\n","\n")
w=A.bT(j,"\r","\n")}catch(i){if(x.Y.b(A.a0(i)))return C.ah2
else throw i}v=J.c83(w,"\ufeff")?J.c84(w,1):w
h=J.cnN(v,A.b2("[^\\s]",!0,!1))
if(h<0)return C.ah1
g=J.cnO(v,"\n",h)
j=g<0?null:g
u=D.j.p(J.cnX(v,h,j),";")?";":","
t=A.b([],x.t)
f=x.l
s=A.b([],f)
r=null
try{for(j=new A.lk(B.ca4(v,u).a()),e=x.N,d=x.z;j.q();){q=j.b
p=null
o=null
n=q
p=n.a
o=n.b
if(J.cnI(o,new B.aI8()))continue
if(r==null){a0=J.d6(o,new B.aI9(),e)
a1=A.R(a0,a0.$ti.i("ap.E"))
r=a1
a0=r
a2=!0
if(A.kq(a0,A.af(a0).c).a===J.b5(r))if(J.w6(r,D.f.gac(a5)))a0=a6&&J.b5(r)!==a3||J.jI(r,new B.aIa(a5))
else a0=a2
else a0=a2
if(a0){q=A.b([new B.hN(p,"header")],f)
return new B.wJ(D.hN,q)}continue}if(J.b5(t)+J.b5(s)===1000){q=A.b([new B.hN(p,"limit")],f)
return new B.wJ(D.hN,q)}if(J.b5(o)!==J.b5(r))J.cX(s,new B.hN(p,"columns"))
else{m=A.E(e,d)
J.c_(m,"row",p)
for(l=0;l<J.b5(o);++l)J.c_(m,J.J(r,l),D.j.O(J.J(o,l)))
J.cX(t,m)}}}catch(i){q=A.a0(i)
if(q instanceof B.a_j){k=q
J.cX(s,new B.hN(k.a,"quote"))}else throw i}if(J.b5(t)===0&&J.b5(s)===0)J.cX(s,C.agW)
return new B.wJ(t,s)},
ca4(d,e){return new A.j6(B.cri(d,e),x.i)},
cri(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return function $async$ca4(a0,a1,a2){if(a1===1){s.push(a2)
u=t}for(;;)switch(u){case 0:h=x.s
g=A.b([],h)
f=new A.dX("")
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
f=new A.dX("")
u=j?8:9
break
case 8:u=10
return a0.b=new A.a2(p,g),1
case 10:g=A.b([],h);++q
p=q
case 9:n=!1
u=6
break
case 7:if(n){if(l!==" "&&l!=="\t")throw A.h(B.c4M(p))}else{o=l==='"'
if(o){j=f.a
if(D.j.O(j.charCodeAt(0)==0?j:j).length!==0)throw A.h(B.c4M(p))
f=new A.dX("")}else f.a+=l}case 6:case 3:++m
u=2
break
case 4:if(o)throw A.h(B.c4M(p))
u=g.length!==0||f.a.length!==0||n?11:12
break
case 11:h=A.R(g,x.N)
r=f.a
h.push(r.charCodeAt(0)==0?r:r)
u=13
return a0.b=new A.a2(p,h),1
case 13:case 12:return 0
case 1:return a0.c=s.at(-1),3}}}},
c4M(d){return new B.a_j(d)},
wI:function wI(d,e,f){this.c=d
this.a=e
this.b=f},
hN:function hN(d,e){this.a=d
this.b=e},
wJ:function wJ(d,e){this.a=d
this.b=e},
aI8:function aI8(){},
aI9:function aI9(){},
aIa:function aIa(d){this.a=d},
a_j:function a_j(d){this.a=d},
cgC(d){var w=d.h(0,"full_tank")
switch(w==null?null:J.at(w).toLowerCase()){case"true":w=!0
break
case"false":w=!1
break
default:w=null
break}return w},
Qu:function Qu(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Zf:function Zf(d){var _=this
_.e=_.d=$
_.f=0
_.nS$=d
_.c=_.a=null},
bqr:function bqr(d,e,f){this.a=d
this.b=e
this.c=f},
bqq:function bqq(d,e){this.a=d
this.b=e},
bqs:function bqs(d){this.a=d},
ol:function ol(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
EQ:function EQ(d,e,f){this.c=d
this.d=e
this.a=f},
Zg:function Zg(d,e){var _=this
_.d=!1
_.e=d
_.f=e
_.c=_.a=_.x=_.w=_.r=null},
bqt:function bqt(d){this.a=d},
bqz:function bqz(d){this.a=d},
bqA:function bqA(d){this.a=d},
bqB:function bqB(d){this.a=d},
bqE:function bqE(d){this.a=d},
bqF:function bqF(){},
bqG:function bqG(d,e){this.a=d
this.b=e},
bqH:function bqH(d){this.a=d},
bqI:function bqI(){},
bqJ:function bqJ(d,e){this.a=d
this.b=e},
bqK:function bqK(d,e){this.a=d
this.b=e},
bqL:function bqL(d){this.a=d},
bqM:function bqM(d){this.a=d},
bqu:function bqu(d){this.a=d},
bqv:function bqv(d,e,f){this.a=d
this.b=e
this.c=f},
bqw:function bqw(d){this.a=d},
bqx:function bqx(d){this.a=d},
bqy:function bqy(d){this.a=d},
bqD:function bqD(d,e){this.a=d
this.b=e},
bqC:function bqC(d,e,f){this.a=d
this.b=e
this.c=f},
bqN:function bqN(d,e){this.a=d
this.b=e},
axj:function axj(){},
oz(d,e){var w=D.f.eM(D.iU,e),v=C.ZE.h(0,d)
v.toString
return v[w<0?0:w]}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[12]
B.Hn.prototype={
gbj1(){var w=this.c
return"\ufeffrow,code\r\n"+new A.ad(w,new B.aIb(),A.af(w).i("ad<1,d>")).aU(0,"\r\n")+"\r\n"}}
B.aIc.prototype={
MD(d,e,f,g){return this.bqv(d,e,f,g)},
bqu(d,e,f){return this.MD(d,e,f,null)},
bqv(d,e,f,g){var w=0,v=A.n(x.o),u,t=this,s
var $async$MD=A.j(function(h,i){if(h===1)return A.k(i,v)
for(;;)switch(w){case 0:w=3
return A.e(t.PL(d,e.b,g,f),$async$MD)
case 3:s=i
u=s==null?null:B.crk(s)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$MD,v)},
PL(d,e,f,g){return this.aYz(d,e,f,g)},
aYz(d,e,f,g){var w=0,v=A.n(x.h),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$PL=A.j(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
o=x.N
n=x.z
w=7
return A.e(r.a.$2("flotaryx_csv_import",A.A(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],o,n)),$async$PL)
case 7:q=i
m=x.T.a(q)
o=m==null?null:m.dT(0,o,n)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a0(k)
if(A.ciN(p)){u=null
w=1
break}throw k
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$PL,v)}}
B.wH.prototype={
R(){return new B.YZ(C.GD,D.hN)},
bq6(){return B.ci6().$0()},
qD(d,e){return B.ci7().$2(d,e)}}
B.YZ.prototype={
a0T(d){var w=this.a
switch(d){case"limit":w=A.P("The file size or row limit was exceeded.","Przekroczono limit rozmiaru lub liczby wierszy.",w.d)
break
case"utf8":w=A.P("Save the file as UTF-8.","Zapisz plik w kodowaniu UTF-8.",w.d)
break
case"header":w=A.P("Check the headers against the template.","Sprawd\u017a nag\u0142\xf3wki wed\u0142ug szablonu.",w.d)
break
case"columns":w=A.P("Incorrect number of columns.","Nieprawid\u0142owa liczba kolumn.",w.d)
break
case"quote":w=A.P("Invalid quoting.","Nieprawid\u0142owe cudzys\u0142owy.",w.d)
break
case"empty":w=A.P("The file contains no data.","Plik nie zawiera danych.",w.d)
break
case"invalid_row":w=A.P("Invalid row.","Nieprawid\u0142owy wiersz.",w.d)
break
case"registration":w=A.P("Invalid registration.","Nieprawid\u0142owa rejestracja.",w.d)
break
case"vin":w=A.P("Enter a 17-character VIN without I, O or Q.","VIN musi mie\u0107 17 znak\xf3w bez I, O i Q.",w.d)
break
case"vehicle_fields":w=A.P("Make or model is too long.","Marka lub model s\u0105 za d\u0142ugie.",w.d)
break
case"date":w=A.P("Enter a valid YYYY-MM-DD date.","U\u017cyj poprawnej daty RRRR-MM-DD.",w.d)
break
case"duplicate_registration":w=A.P("Duplicate registration.","Powt\xf3rzony numer rejestracyjny.",w.d)
break
case"duplicate_vin":w=A.P("Duplicate VIN.","Powt\xf3rzony VIN.",w.d)
break
case"driver_name":w=A.P("Enter the driver\u2019s name.","Podaj imi\u0119 i nazwisko kierowcy.",w.d)
break
case"email":w=A.P("Invalid email address.","Nieprawid\u0142owy adres e-mail.",w.d)
break
case"duplicate_email":w=A.P("Duplicate email address.","Powt\xf3rzony adres e-mail.",w.d)
break
case"driver_fields":w=A.P("Phone or employee reference is too long.","Telefon lub numer pracownika s\u0105 za d\u0142ugie.",w.d)
break
case"vehicle_plan_limit":w=A.P("This import exceeds your plan\u2019s vehicle limit.","Import przekracza limit pojazd\xf3w w planie.",w.d)
break
default:w=A.P("Invalid value.","Nieprawid\u0142owa warto\u015b\u0107.",w.d)
break}return w},
akv(){var w,v,u=$.zw(),t=J.fn(16,x.S)
for(w=0;w<16;++w)t[w]=u.pq(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.ad(t,new B.boM(),A.af(t).i("ad<1,d>")).ms(0)
return D.j.X(v,0,8)+"-"+D.j.X(v,8,12)+"-"+D.j.X(v,12,16)+"-"+D.j.X(v,16,20)+"-"+D.j.df(v,20)},
a0U(){var w=this
w.e=D.hN
w.w=w.r=w.f=null},
IP(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$IP=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:q.l(new B.boO(q))
t=4
w=7
return A.e(q.a.bq6(),$async$IP)
case 7:p=e
if(p==null||q.c==null){r=[1]
w=5
break}q.l(q.gaNY())
o=B.ca5(p,q.d.c,!1)
w=o.a.length===0?8:10
break
case 8:l=null
w=9
break
case 10:k=q.a
w=11
return A.e(k.e.bqu(k.c,q.d,o.a),$async$IP)
case 11:l=e
case 9:n=l
if(q.c==null){r=[1]
w=5
break}q.l(new B.boP(q,o,n))
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
k=A.a0(i)
if(x.Y.b(k)){m=k
if(q.c!=null)q.l(new B.boQ(q,m))}else if(q.c!=null)q.l(new B.boR(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.boS(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$IP,v)},
Pv(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$Pv=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:q.l(new B.boH(q))
t=4
o=q.a
n=o.e
o=o.c
m=q.d
l=q.e
k=q.r
k.toString
w=7
return A.e(n.MD(o,m,l,k),$async$Pv)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new B.boI(q,p))
if(p!=null&&p.b>0)q.a.w.$0()
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
if(q.c!=null)q.l(new B.boJ(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.boK(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Pv,v)},
Ha(d,e){return this.aPU(d,e)},
aPU(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q
var $async$Ha=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.e(s.a.qD(d,e),$async$Ha)
case 6:u=1
w=5
break
case 3:u=2
q=t.pop()
if(s.c!=null)s.l(new B.boL(s))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Ha,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.f,k=A.bW(m,m,!0,m,m,m,m,m,m,m,A.c(A.P("CSV import","Import CSV",n.a.d),m,m,m,m,m,m,m,m,m),m,m),j=x.p,i=A.b([],j)
if(n.y)i.push(A.c(A.P("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",n.a.d),m,m,m,m,m,m,m,m,m))
else{w=A.b([],j)
v=n.a
u=v.c
w.push(new B.Qu(u,v.d,v.e.a,v.x,B.ci6(),B.ci7(),n.gb_O(),n.gaNX(),v.w,n.x,new A.q(u,x.O)))
v=n.d
u=A.an(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.P("Data type","Rodzaj danych",n.a.d),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
t=x.R
s=A.b([A.cl(A.c(A.P("Vehicles","Pojazdy",n.a.d),m,m,m,m,m,m,m,m,m),C.GD,t),A.cl(A.c(A.P("Drivers","Kierowcy",n.a.d),m,m,m,m,m,m,m,m,m),C.ah_,t)],x.C)
w.push(A.cg(u,24,v,!1,m,s,m,m,n.x?m:new B.boU(n),m,m,m,t))
w.push(D.b5)
w.push(A.c(A.P(y.f,y.i,n.a.d),m,m,m,m,m,m,m,m,m))
w.push(D.a7)
v=n.x?m:new B.boV(n)
v=A.d7(A.c(A.P("Download template","Pobierz szablon",n.a.d),m,m,m,m,m,m,m,m,m),m,v)
u=n.x?m:n.gb40()
w.push(A.cQ(D.az,A.b([v,A.aU(A.c(A.P("Choose and validate file","Wybierz plik i sprawd\u017a",n.a.d),m,m,m,m,m,m,m,m,m),C.cco,u,m)],j),D.aL,8,8))
if(l!=null){v=l.b
u=x.N
t=x.P
s=n.a
j=A.b([D.e_,A.aB(m,m,m,A.c(v>0?A.FM(A.P("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",s.d),A.A(["value1",v],u,t)):A.FM(A.P("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",s.d),A.A(["value1",l.a,"value2",l.c.length],u,t)),m,m,m,m,m,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,D.M,m)],j)
for(s=l.c,r=A.ib(s,0,A.rX(50,"count",x.S),A.af(s).c),q=r.$ti,r=new A.bi(r,r.gu(0),q.i("bi<ap.E>")),q=q.i("ap.E");r.q();){p=r.d
if(p==null)p=q.a(p)
o=p.a
p=p.b
j.push(new A.W(D.wt,A.c(o===0?n.a0T(p):A.FM(A.P("Row {value1}: {value2}","Wiersz {value1}: {value2}",n.a.d),A.A(["value1",o,"value2",n.a0T(p)],u,t)),m,m,m,m,m,m,m,m,m),m))}if(s.length!==0){v=n.x?m:new B.boW(n,l)
j.push(A.aM(A.c(A.P("Download error report","Pobierz raport b\u0142\u0119d\xf3w",n.a.d),m,m,m,m,m,m,m,m,m),m,m,m,v,m,m))}else if(l.a>0&&v===0){v=n.x?m:n.gaMH()
j.push(A.aU(A.c(A.P("Save import","Zapisz import",n.a.d),m,m,m,m,m,m,m,m,m),C.ccp,v,m))}D.f.G(w,j)}D.f.G(i,w)}if(n.x)i.push(A.RW(A.P("Processing","Przetwarzanie",n.a.d),m))
j=n.w
if(j!=null)i.push(A.aB(m,m,m,A.c(j,m,m,m,m,m,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,D.M,m))
return A.bB(k,m,A.dF(!0,A.bw(new A.cI(D.DN,A.c8(i,m,m,D.cj,m,m,!1),m),m,m),!0,!1,D.Z,!0,!0),m,m)}}
B.wI.prototype={
K(){return"FleetCsvKind."+this.b}}
B.hN.prototype={}
B.wJ.prototype={}
B.a_j.prototype={$ibr:1}
B.Qu.prototype={
R(){return new B.Zf(null)},
bsr(d,e){return this.e.$2(d,e)},
Dv(){return this.f.$0()}}
B.Zf.prototype={
a1(){var w=this
w.ad()
w.e=w.a.Dv()
w.d=w.H1()},
aE(d){var w,v,u=this
u.aQ(d)
w=u.a.Dv()
if(d.c===u.a.c){v=u.e
v===$&&A.a()
v=w===v}else v=!1
if(v)return
u.e=w;++u.f
u.lL()
u.d=u.H1()},
Qs(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Qs=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:r=!0
if(t.c!=null){s=t.a
if(!s.Q){r=t.e
r===$&&A.a()
r=!r||!s.Dv()}}if(r){w=1
break}r=t.a
r.toString
w=3
return A.e(t.a9o(new B.bqq(r,new B.bqr(t,t.f,r)),x.H),$async$Qs)
case 3:case 1:return A.l(u,v)}})
return A.m($async$Qs,v)},
H1(){var w=0,v=A.n(x.y),u,t=2,s=[],r=this,q,p,o,n
var $async$H1=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
if(!r.a.Dv()){u=!1
w=1
break}p=r.a
w=7
return A.e(p.bsr("flotaryx_fuel_csv_v1",A.A(["p_company",p.c,"p_rows",D.hM,"p_batch",null],x.N,x.z)).b2(D.aQ),$async$H1)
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
return A.m($async$H1,v)},
A(d){var w=this.d
w===$&&A.a()
return new A.bp(w,new B.bqs(this),null,x.X)}}
B.ol.prototype={}
B.EQ.prototype={
R(){return new B.Zg(C.Sd,A.aI(x.S))},
wp(){return this.c.$0()}}
B.Zg.prototype={
aS_(d){var w=d.b
if(w!=="ready")w=w==="review"&&this.f.p(0,d.a)
else w=!0
return w},
C7(){var w=this
w.e=C.Sd
w.f.ag(0)
w.w=w.r=w.x=null},
qU(){if(this.c==null)return
this.l(new B.bqt(this))},
Q2(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n
var $async$Q2=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!q.d)p=!(q.c!=null&&q.a.wp())
else p=!0
if(p){w=1
break}q.l(new B.bqz(q))
t=4
w=7
return A.e(q.a.d.w.$2("flotaryx_fuel","\ufeff"+D.f.aU(C.Ny,",")+"\r\n"),$async$Q2)
case 7:r.push(6)
w=5
break
case 4:t=3
n=s.pop()
if(q.c==null){r=[1]
w=5
break}q.l(new B.bqA(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.bqB(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Q2,v)},
HB(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$HB=A.j(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)A:switch(w){case 0:if(q.d||q.x!=null){w=1
break}if(!(q.c!=null&&q.a.wp())){u=q.qU()
w=1
break}q.l(new B.bqE(q))
t=4
w=7
return A.e(q.a.d.r.$0(),$async$HB)
case 7:p=b2
if(p==null){r=[1]
w=5
break}if(!(q.c!=null&&q.a.wp())){l=q.qU()
u=l
r=[1]
w=5
break}q.l(q.gaRZ())
o=B.ca5(p,C.Ny,!0)
if(o.a.length===0||D.f.c5(o.b,new B.bqF())){q.l(new B.bqG(q,o))
r=[1]
w=5
break}a4=q.a.d
a5=x.N
w=8
return A.e(a4.e.$2("flotaryx_fuel_csv_v1",A.A(["p_company",a4.c,"p_rows",o.a,"p_batch",null],a5,x.z)).b2(D.aQ),$async$HB)
case 8:n=b2
if(!(q.c!=null&&q.a.wp())){l=q.qU()
u=l
r=[1]
w=5
break}a4=x.f
if(!a4.b(n)||!x.j.b(n.h(0,"rows"))){l=q.qU()
u=l
r=[1]
w=5
break}m=x.j.a(n.h(0,"rows"))
if(J.b5(m)!==o.a.length){l=q.qU()
u=l
r=[1]
w=5
break}l=A.b([],x.w)
for(a6=o.b,a7=a6.length,a8=0;a8<a6.length;a6.length===a7||(0,A.I)(a6),++a8){k=a6[a8]
J.cX(l,new B.ol(k.a,k.b,D.f4,null))}j=l
i=A.E(a5,a5)
h=A.aI(a5)
for(g=0;g<J.b5(m);++g){f=J.J(m,g)
e=o.a[g]
l=!0
if(a4.b(f))if(C.bXi.p(0,f.h(0,"status")))l=f.a5("company_id")&&!J.f(f.h(0,"company_id"),q.a.d.c)
if(l){l=q.qU()
u=l
r=[1]
w=5
break A}d=A.U(f.h(0,"status"))
a0=f.h(0,"vehicle_id")
if(J.f(d,"ready")||J.f(d,"review")){a1=A.U(J.J(e,"receipt_id")).toUpperCase()
a2=A.U(J.J(e,"registration")).toUpperCase()
if(typeof a0!="string"||D.j.O(a0).length===0||J.b5(a2)===0||J.b5(a1)===0||B.cgC(e)==null||!J.cX(h,a1)||i.dg(a2,new B.bqH(a0))!==a0){l=q.qU()
u=l
r=[1]
w=5
break A}}J.cX(j,new B.ol(A.b4(J.J(e,"row")),d,e,A.aV(a0)))}J.Nn(j,new B.bqI())
q.l(new B.bqJ(q,j))
r.push(6)
w=5
break
case 4:t=3
b0=s.pop()
l=A.a0(b0)
if(x.Y.b(l)){a3=l
if(q.c==null){r=[1]
w=5
break}q.l(new B.bqK(q,a3))}else{if(q.c==null){r=[1]
w=5
break}q.l(new B.bqL(q))}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.bqM(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$HB,v)},
Qr(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$Qr=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d||!D.f.c5(q.e,q.ga24())){w=1
break}if(!(q.c!=null&&q.a.wp())){u=q.qU()
w=1
break}q.l(new B.bqu(q))
t=4
m=q.a.d
w=7
return A.e(m.e.$2("flotaryx_fuel_csv_v1",A.A(["p_company",m.c,"p_rows",q.x,"p_batch",q.r],x.N,x.z)).b2(D.aQ),$async$Qr)
case 7:p=e
if(!(q.c!=null&&q.a.wp())){m=q.qU()
u=m
r=[1]
w=5
break}if(!x.f.b(p)||!J.f(p.h(0,"batch"),q.r)||!J.f(p.h(0,"imported"),q.x.length)){m=A.ai("Unconfirmed import")
throw A.h(m)}o=q.r
q.l(new B.bqv(q,p,o))
q.a.d.z.$0()
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
n=A.a0(k)
if(q.c!=null&&q.a.wp())m=n instanceof A.cd&&n.b==="42501"
else m=!0
if(m){m=q.qU()
u=m
r=[1]
w=5
break}if(n instanceof A.cd&&n.b==="22023")q.l(new B.bqw(q))
else if(q.x!=null)q.l(new B.bqx(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.bqy(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Qr,v)},
aZd(d){var w,v,u,t,s,r,q=this,p=null,o=d.c,n=d.b
switch(n){case"date":w=B.oz("date",q.a.d.d)+" \xb7 YYYY-MM-DD"
break
case"tank":w=B.oz("tank",q.a.d.d)+" \xb7 true / false"
break
case"unit":w=B.oz("unit",q.a.d.d)+" \xb7 km / mi \xb7 l / gal_uk / gal_us"
break
default:w=C.ZE.a5(n)
v=q.a
w=w?B.oz(n,v.d.d):v.d.y.$1(n)
break}v=d.a
u=""+v
t=q.c
t.toString
s=x.p
t=A.b([A.c("#"+u+" \xb7 "+w,p,p,p,p,p,A.C(t).ok.x,p,p,p)],s)
if(o.gel(o)){w=A.b([A.c(A.u(o.h(0,"receipt_id"))+" \xb7 "+A.u(o.h(0,"registration"))+" \xb7 "+A.u(o.h(0,"date")),p,p,p,p,p,p,p,p,p),A.c(A.u(o.h(0,"odometer"))+" "+A.u(o.h(0,"distance_unit"))+" \xb7 "+A.u(o.h(0,"quantity"))+" "+A.u(o.h(0,"volume_unit"))+" \xb7 "+A.u(o.h(0,"amount"))+" "+A.u(o.h(0,"currency")),p,p,p,p,p,p,p,p,p)],s)
r=B.cgC(o)
if(A.hE(r)){s=r?"tank":"partial"
w.push(A.c(B.oz(s,q.a.d.d),p,p,p,p,p,p,p,p,p))}D.f.G(t,w)}if(n==="review"){n=A.c(B.oz("distinct",q.a.d.d),p,p,p,p,p,p,p,p,p)
v=q.f.p(0,v)
w=q.d||q.x!=null?p:new B.bqD(q,d)
t.push(A.kP(D.Z,p,new A.q("fuel-distinct-"+u,x.O),w,p,n,v))}return A.by(new A.W(D.br,A.ac(t,D.U,p,D.w,D.B,0,D.A),p),p,p,p,p,p,p,p)},
A(d){var w,v,u=this,t=null
if(!(u.c!=null&&u.a.wp()))return A.bB(A.bW(t,t,!0,t,t,t,t,t,t,t,t,t,t),t,A.bw(A.c(A.P("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",u.a.d.d),t,t,t,t,t,t,t,t,t),t,t),t,t)
w=u.e
v=new A.aH(w,u.ga24(),A.af(w).i("aH<1>")).gu(0)
return A.bB(A.bW(t,t,!0,t,t,t,t,t,t,t,A.c(B.oz("title",u.a.d.d)+" \xb7 CSV",t,t,t,t,t,t,t,t,t),t,t),t,A.dF(!0,A.bw(new A.cI(D.vr,A.xr(new B.bqN(u,v),1+u.e.length,D.ar,t,t,!1),t),t,t),!0,!1,D.Z,!0,!0),t,t)}}
B.axj.prototype={
n(){this.lL()
this.a8()}}
var z=a.updateTypes(["x<~>()","~()","d(hN)","d(d)","d()","p(hN,hN)","~(wI?)","EQ(D)","r(ol)","r(hN)","p(ol,ol)","x<cW?>()","x<~>(d,d)"])
B.aIb.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+2}
B.boM.prototype={
$1(d){return D.j.b5(D.h.iF(d,16),2,"0")},
$S:42}
B.boO.prototype={
$0(){var w=this.a
w.x=!0
w.w=null},
$S:0}
B.boP.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b,r=s.a
t.y=r.length!==0&&u.c==null
t.e=r
t.r=t.akv()
r=r.length
s=A.R(s.b,x.m)
w=s
s=u.c
v=s==null?null:s.c
if(v!=null)J.oA(w,v)
w=w
J.Nn(w,new B.boN())
t.f=new B.Hn(r,0,w)},
$S:0}
B.boN.prototype={
$2(d,e){return D.h.bd(d.a,e.a)},
$S:z+5}
B.boQ.prototype={
$0(){var w=this.a
w.a0U()
w.f=new B.Hn(0,0,A.b([new B.hN(0,this.b.gqu()==="limit"?"limit":"utf8")],x.l))},
$S:0}
B.boR.prototype={
$0(){var w=this.a
return w.w=A.P("Could not validate the file. Try again.",y.g,w.a.d)},
$S:0}
B.boS.prototype={
$0(){return this.a.x=!1},
$S:0}
B.boH.prototype={
$0(){var w=this.a
w.x=!0
w.w=null},
$S:0}
B.boI.prototype={
$0(){var w=this.a,v=this.b
w.y=v==null
w.f=v},
$S:0}
B.boJ.prototype={
$0(){var w=this.a
return w.w=A.P(y.h,y.j,w.a.d)},
$S:0}
B.boK.prototype={
$0(){return this.a.x=!1},
$S:0}
B.boL.prototype={
$0(){var w=this.a
return w.w=A.P("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",w.a.d)},
$S:0}
B.boU.prototype={
$1(d){var w
if(d!=null){w=this.a
w.l(new B.boT(w,d))}},
$S:z+6}
B.boT.prototype={
$0(){var w=this.a
w.d=this.b
w.a0U()},
$S:0}
B.boV.prototype={
$0(){var w=this.a,v=w.d
return w.Ha("flotaryx_"+v.b,"\ufeff"+D.f.aU(v.c,",")+"\r\n")},
$S:0}
B.boW.prototype={
$0(){return this.a.Ha("flotaryx_csv_errors",this.b.gbj1())},
$S:0}
B.aI8.prototype={
$1(d){return D.j.O(d).length===0},
$S:15}
B.aI9.prototype={
$1(d){return D.j.O(d).toLowerCase()},
$S:20}
B.aIa.prototype={
$1(d){return!D.f.p(this.a,d)},
$S:15}
B.bqr.prototype={
$0(){var w=this.a
return w.c!=null&&this.b===w.f&&this.c.f.$0()&&w.a.Dv()},
$S:13}
B.bqq.prototype={
$1(d){return new B.EQ(this.b,this.a,null)},
$S:z+7}
B.bqs.prototype={
$2(d,e){var w,v,u=null
if(e.a!==D.b3||e.b!==!0||!this.a.a.Dv())return D.aj
w=this.a
v=w.a
w=v.Q?u:w.gaRX()
return new A.W(D.FY,A.dV(D.xY,C.c63,A.c(B.oz("title",v.d)+" \xb7 CSV",u,u,u,u,u,u,u,u,u),w,u),u)},
$S:1369}
B.bqt.prototype={
$0(){var w=this.a
w.C7()
w.w=A.P("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",w.a.d.d)},
$S:0}
B.bqz.prototype={
$0(){return this.a.d=!0},
$S:0}
B.bqA.prototype={
$0(){var w=this.a
return w.w=A.P("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",w.a.d.d)},
$S:0}
B.bqB.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bqE.prototype={
$0(){return this.a.d=!0},
$S:0}
B.bqF.prototype={
$1(d){return d.b!=="columns"},
$S:z+9}
B.bqG.prototype={
$0(){var w,v,u,t,s=A.b([],x.w)
for(v=this.b.b,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){w=v[t]
J.cX(s,new B.ol(w.a,w.b,D.f4,null))}return this.a.e=s},
$S:0}
B.bqH.prototype={
$0(){return this.a},
$S:16}
B.bqI.prototype={
$2(d,e){return D.h.bd(d.a,e.a)},
$S:z+10}
B.bqJ.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.bqK.prototype={
$0(){var w,v,u=this.a
u.C7()
w=u.a.d
v=this.b.gqu()==="limit"?"limit":"utf8"
u.w=w.y.$1(v)},
$S:0}
B.bqL.prototype={
$0(){var w=this.a
w.C7()
w.w=A.P("Could not validate the file. Try again.",y.g,w.a.d.d)},
$S:0}
B.bqM.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bqu.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this.a
o.d=!0
o.w=null
if(o.r==null)o.r=o.a.d.x.$0()
if(o.x==null){w=A.b([],x.t)
for(v=D.f.gT(o.e),u=new A.iG(v,o.ga24()),t=x.N,s=x.z;u.q();){r=v.gH()
q=r.c
p=A.Cg(null,null,t,s)
p.G(0,q)
p.k(0,"vehicle_id",r.d)
if(r.b==="review")p.k(0,"distinct_receipt",!0)
w.push(p)}o.x=w}},
$S:0}
B.bqv.prototype={
$0(){var w,v,u=this.a
u.C7()
w=A.P("Records imported: {value1}.","Zaimportowano rekord\xf3w: {value1}.",u.a.d.d)
v=J.at(this.b.h(0,"imported"))
u.w=A.bT(w,"{value1}",v)+"\nCSV \xb7 "+A.u(this.c)},
$S:0}
B.bqw.prototype={
$0(){var w=this.a
w.C7()
w.w=A.P("Could not validate the file. Try again.","Odczytaj plik ponownie, dane mog\u0142y si\u0119 zmieni\u0107.",w.a.d.d)},
$S:0}
B.bqx.prototype={
$0(){var w=this.a
return w.w=A.P(y.h,y.j,w.a.d.d)},
$S:0}
B.bqy.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bqD.prototype={
$1(d){var w=this.a
return w.l(new B.bqC(w,d,this.b))},
$S:32}
B.bqC.prototype={
$0(){var w=this.a.f,v=this.c.a
if(this.b===!0)w.D(0,v)
else w.P(0,v)},
$S:0}
B.bqN.prototype={
$2(d,e){var w,v,u,t,s,r,q=null
if(e>0){w=this.a
return w.aZd(w.e[e-1])}w=this.a
v=A.c(A.P(y.f,y.i,w.a.d.d),q,q,q,q,q,q,q,q,q)
u=A.c(B.oz("tank",w.a.d.d)+" = true \xb7 "+B.oz("partial",w.a.d.d)+" = false",q,q,q,q,q,q,q,q,q)
t=w.d?q:w.gaPT()
t=A.d7(A.c(A.P("Download template","Pobierz szablon",w.a.d.d),q,q,q,q,q,q,q,q,q),C.c6f,t)
s=w.d||w.x!=null?q:w.gaRY()
r=x.p
s=A.b([v,C.c3o,u,D.a7,A.cQ(D.az,A.b([t,A.a9I(A.c(A.P("Choose and validate file","Wybierz i sprawd\u017a plik",w.a.d.d),q,q,q,q,q,q,q,q,q),C.caI,s)],r),D.aL,8,8)],r)
if(w.d)s.push(D.cN)
v=w.w
if(v!=null)s.push(A.aB(q,q,q,A.c(v,q,q,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,D.M,q))
if(w.e.length!==0){v=this.b
u=""+v
r=A.b([D.b5,A.aB(q,q,q,A.c(B.oz("ready",w.a.d.d)+" \xb7 "+u+" / "+w.e.length+"\n"+B.oz("skip",w.a.d.d)+" \xb7 "+(w.e.length-v),q,q,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,D.M,q)],r)
if(v>0){v=w.d?q:w.gaRW()
t=w.x
w=w.a
r.push(A.aU(A.c(t==null?A.P("Save import","Zapisz import",w.d.d)+" ("+u+")":B.oz("retry",w.d.d),q,q,q,q,q,q,q,q,q),C.c5T,v,q))}D.f.G(s,r)}return A.ac(s,D.U,q,D.w,D.B,0,D.A)},
$S:64};(function installTearOffs(){var w=a._static_0,v=a._static_2,u=a._instance_1u,t=a._instance_0u
w(B,"ci6","a4t",11)
v(B,"ci7","c0f",12)
var s
u(s=B.YZ.prototype,"gaNX","a0T",3)
t(s,"gb_O","akv",4)
t(s,"gaNY","a0U",1)
t(s,"gb40","IP",0)
t(s,"gaMH","Pv",0)
t(B.Zf.prototype,"gaRX","Qs",0)
u(s=B.Zg.prototype,"ga24","aS_",8)
t(s,"gaRZ","C7",1)
t(s,"gaPT","Q2",0)
t(s,"gaRY","HB",0)
t(s,"gaRW","Qr",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.M,[B.Hn,B.aIc,B.hN,B.wJ,B.a_j,B.ol])
v(A.kQ,[B.aIb,B.boM,B.boU,B.aI8,B.aI9,B.aIa,B.bqq,B.bqF,B.bqD])
v(A.L,[B.wH,B.Qu,B.EQ])
v(A.N,[B.YZ,B.axj,B.Zg])
v(A.wo,[B.boO,B.boP,B.boQ,B.boR,B.boS,B.boH,B.boI,B.boJ,B.boK,B.boL,B.boT,B.boV,B.boW,B.bqr,B.bqt,B.bqz,B.bqA,B.bqB,B.bqE,B.bqG,B.bqH,B.bqJ,B.bqK,B.bqL,B.bqM,B.bqu,B.bqv,B.bqw,B.bqx,B.bqy,B.bqC])
v(A.GM,[B.boN,B.bqs,B.bqI,B.bqN])
u(B.wI,A.YQ)
u(B.Zf,B.axj)
w(B.axj,A.tN)})()
A.a2t(b.typeUniverse,JSON.parse('{"wH":{"L":[],"i":[]},"YZ":{"N":["wH"]},"a_j":{"br":[]},"Qu":{"L":[],"i":[]},"EQ":{"L":[],"i":[]},"Zf":{"N":["Qu"]},"Zg":{"N":["EQ"]}}'))
var y={h:"Could not confirm the import. Retry saving this file.",j:"Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",g:"Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",f:"UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.",i:"UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB."}
var x=(function rtii(){var w=A.ak
return{m:w("hN"),R:w("wI"),Y:w("ae"),X:w("bp<r>"),C:w("F<bv<wI>>"),l:w("F<hN>"),t:w("F<ab<d,@>>"),s:w("F<d>"),a:w("F<cW>"),p:w("F<i>"),w:w("F<ol>"),j:w("w<@>"),f:w("ab<@,@>"),K:w("M"),N:w("d"),O:w("q<d>"),i:w("j6<+(p,w<d>)>"),y:w("r"),z:w("@"),S:w("p"),o:w("Hn?"),h:w("ab<d,@>?"),T:w("ab<@,@>?"),P:w("M?"),D:w("cW?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.agW=new B.hN(0,"empty")
C.bra=w(["name","email","phone","employee_reference"],x.s)
C.ah_=new B.wI(C.bra,1,"drivers")
C.aoU=w(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],x.s)
C.GD=new B.wI(C.aoU,0,"vehicles")
C.agX=new B.hN(0,"limit")
C.bdF=w([C.agX],x.l)
C.ah0=new B.wJ(D.hN,C.bdF)
C.agZ=new B.hN(1,"header")
C.bdH=w([C.agZ],x.l)
C.ah1=new B.wJ(D.hN,C.bdH)
C.agY=new B.hN(0,"utf8")
C.bdG=w([C.agY],x.l)
C.ah2=new B.wJ(D.hN,C.bdG)
C.GX=new A.ae("limit",null,null)
C.Ny=w(["receipt_id","registration","date","odometer","distance_unit","quantity","volume_unit","amount","currency","full_tank"],x.s)
C.bqG=w(["csv"],x.s)
C.Sd=w([],x.w)
C.bP0={title:0,ready:1,vehicle:2,unit:3,number:4,date:5,currency:6,reference:7,duplicate:8,known:9,conflict:10,review:11,distinct:12,tank:13,partial:14,skip:15,retry:16}
C.bsf=w(["Fuel receipts","Tankowania","Tankbelege","Tankovania","Tankov\xe1n\xed","Tankol\xe1sok","Aliment\u0103ri","Repostajes","Pleins de carburant","Rifornimenti","\u0417\u0430\u043f\u0440\u0430\u0432\u043a\u0438","Abastecimentos"],x.s)
C.bcD=w(["Ready to import","Do zapisania","Bereit zum Import","Na import","K importu","Import\xe1lhat\xf3","Gata de import","Listo para importar","Pr\xeat \xe0 importer","Da importare","\u0414\u043e \u0456\u043c\u043f\u043e\u0440\u0442\u0443","Pronto a importar"],x.s)
C.bh8=w(["Vehicle unavailable","Pojazd niedost\u0119pny","Fahrzeug nicht verf\xfcgbar","Vozidlo nedostupn\xe9","Vozidlo nen\xed dostupn\xe9","Nem el\xe9rhet\u0151 j\xe1rm\u0171","Vehicul indisponibil","Veh\xedculo no disponible","V\xe9hicule indisponible","Veicolo non disponibile","\u0422\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442\u043d\u0438\u0439 \u0437\u0430\u0441\u0456\u0431 \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0438\u0439","Ve\xedculo indispon\xedvel"],x.s)
C.aXy=w(["Check units","Sprawd\u017a jednostki","Einheiten pr\xfcfen","Skontrolujte jednotky","Zkontrolujte jednotky","Ellen\u0151rizze az egys\xe9geket","Verific\u0103 unit\u0103\u021bile","Revisa las unidades","V\xe9rifiez les unit\xe9s","Verifica le unit\xe0","\u041f\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u043e\u0434\u0438\u043d\u0438\u0446\u0456","Verifique as unidades"],x.s)
C.bw_=w(["Check odometer, volume or cost","Sprawd\u017a licznik, ilo\u015b\u0107 lub koszt","Kilometerstand, Menge oder Kosten pr\xfcfen","Skontrolujte stav po\u010d\xedtadla, objem alebo cenu","Zkontrolujte stav tachometru, objem nebo cenu","Ellen\u0151rizze az \xf3ra\xe1ll\xe1st, a mennyis\xe9get \xe9s az \xe1rat","Verific\u0103 kilometrajul, volumul sau costul","Revisa el kilometraje, el volumen o el coste","V\xe9rifiez le compteur, le volume ou le co\xfbt","Verifica contachilometri, volume o costo","\u041f\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u043f\u0440\u043e\u0431\u0456\u0433, \u043e\u0431\u2019\u0454\u043c \u0430\u0431\u043e \u0432\u0430\u0440\u0442\u0456\u0441\u0442\u044c","Verifique a quilometragem, o volume ou o custo"],x.s)
C.bla=w(["Invalid date","Nieprawid\u0142owa data","Ung\xfcltiges Datum","Neplatn\xfd d\xe1tum","Neplatn\xe9 datum","\xc9rv\xe9nytelen d\xe1tum","Dat\u0103 invalid\u0103","Fecha no v\xe1lida","Date incorrecte","Data non valida","\u041d\u0435\u043a\u043e\u0440\u0435\u043a\u0442\u043d\u0430 \u0434\u0430\u0442\u0430","Data inv\xe1lida"],x.s)
C.bet=w(["Use the fleet currency","U\u017cyj waluty floty","Flottenw\xe4hrung verwenden","Pou\u017eite menu flotily","Pou\u017eijte m\u011bnu vozov\xe9ho parku","Haszn\xe1lja a flotta p\xe9nznem\xe9t","Folose\u0219te moneda flotei","Usa la moneda de la flota","Utilisez la devise de la flotte","Usa la valuta della flotta","\u0412\u0438\u043a\u043e\u0440\u0438\u0441\u0442\u0430\u0439\u0442\u0435 \u0432\u0430\u043b\u044e\u0442\u0443 \u0430\u0432\u0442\u043e\u043f\u0430\u0440\u043a\u0443","Use a moeda da frota"],x.s)
C.aVe=w(["Invalid receipt ID","B\u0142\u0119dny identyfikator rachunku","Ung\xfcltige Beleg-ID","Neplatn\xe9 ID dokladu","Neplatn\xe9 ID dokladu","\xc9rv\xe9nytelen bizonylatazonos\xedt\xf3","ID bon invalid","Identificador de recibo no v\xe1lido","Identifiant du re\xe7u incorrect","ID ricevuta non valido","\u041d\u0435\u0432\u0456\u0440\u043d\u0438\u0439 \u0456\u0434\u0435\u043d\u0442\u0438\u0444\u0456\u043a\u0430\u0442\u043e\u0440 \u0447\u0435\u043a\u0430","ID do recibo inv\xe1lido"],x.s)
C.bdp=w(["Repeated receipt ID in file","Powt\xf3rzony identyfikator w pliku","Doppelte Beleg-ID in der Datei","Duplicitn\xe9 ID v s\xfabore","Duplicitn\xed ID v souboru","Ism\xe9tl\u0151d\u0151 azonos\xedt\xf3 a f\xe1jlban","ID repetat \xeen fi\u0219ier","Identificador repetido en el archivo","Identifiant r\xe9p\xe9t\xe9 dans le fichier","ID ripetuto nel file","\u041f\u043e\u0432\u0442\u043e\u0440 \u0456\u0434\u0435\u043d\u0442\u0438\u0444\u0456\u043a\u0430\u0442\u043e\u0440\u0430 \u0443 \u0444\u0430\u0439\u043b\u0456","ID repetido no ficheiro"],x.s)
C.bgk=w(["Already recorded","Ju\u017c zapisano","Bereits erfasst","U\u017e ulo\u017een\xe9","Ji\u017e ulo\u017eeno","M\xe1r r\xf6gz\xedtve","Deja salvat","Ya registrado","D\xe9j\xe0 enregistr\xe9","Gi\xe0 registrato","\u0423\u0436\u0435 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043d\u043e","J\xe1 registado"],x.s)
C.bp1=w(["Receipt ID already used with different data","Ten rachunek zapisano z innymi danymi","Beleg-ID mit anderen Daten belegt","Doklad m\xe1 in\xe9 ulo\u017een\xe9 \xfadaje","Doklad m\xe1 jin\xe9 ulo\u017een\xe9 \xfadaje","Az azonos\xedt\xf3 m\xe1s adatokkal szerepel","ID folosit cu alte date","Recibo registrado con otros datos","Re\xe7u enregistr\xe9 avec d\u2019autres donn\xe9es","Ricevuta registrata con altri dati","\u0427\u0435\u043a \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043d\u043e \u0437 \u0456\u043d\u0448\u0438\u043c\u0438 \u0434\u0430\u043d\u0438\u043c\u0438","Recibo registado com outros dados"],x.s)
C.aIq=w(["Same date and odometer","Ta sama data i stan licznika","Gleiches Datum und gleicher Kilometerstand","Rovnak\xfd d\xe1tum a stav po\u010d\xedtadla","Stejn\xe9 datum a stav tachometru","Azonos d\xe1tum \xe9s \xf3ra\xe1ll\xe1s","Aceea\u0219i dat\u0103 \u0219i acela\u0219i kilometraj","Misma fecha y kilometraje","M\xeame date et m\xeame kilom\xe9trage","Stessa data e stesso chilometraggio","\u0422\u0430 \u0441\u0430\u043c\u0430 \u0434\u0430\u0442\u0430 \u0456 \u043f\u0440\u043e\u0431\u0456\u0433","Mesma data e quilometragem"],x.s)
C.aoz=w(["I confirm a separate purchase","Potwierdzam osobne tankowanie","Ich best\xe4tige einen weiteren Tankvorgang","Potvrdzujem \u010fal\u0161ie tankovanie","Potvrzuji dal\u0161\xed tankov\xe1n\xed","K\xfcl\xf6n tankol\xe1st igazolok","Confirm o alimentare separat\u0103","Confirmo otro repostaje","Je confirme un plein distinct","Confermo un rifornimento separato","\u041f\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0443\u044e \u043e\u043a\u0440\u0435\u043c\u0443 \u0437\u0430\u043f\u0440\u0430\u0432\u043a\u0443","Confirmo outro abastecimento"],x.s)
C.bau=w(["Full tank","Pe\u0142ny bak","Vollgetankt","Pln\xe1 n\xe1dr\u017e","Pln\xe1 n\xe1dr\u017e","Tele tank","Rezervor plin","Dep\xf3sito lleno","R\xe9servoir plein","Serbatoio pieno","\u041f\u043e\u0432\u043d\u0438\u0439 \u0431\u0430\u043a","Dep\xf3sito cheio"],x.s)
C.bue=w(["Partial fill","Dolewka","Teilbetankung","\u010ciasto\u010dn\xe9 tankovanie","\u010c\xe1ste\u010dn\xe9 tankov\xe1n\xed","R\xe9szleges tankol\xe1s","Alimentare par\u021bial\u0103","Repostaje parcial","Plein partiel","Rifornimento parziale","\u0427\u0430\u0441\u0442\u043a\u043e\u0432\u0430 \u0437\u0430\u043f\u0440\u0430\u0432\u043a\u0430","Abastecimento parcial"],x.s)
C.aOn=w(["Excluded","Pomini\u0119te","Ausgeschlossen","Vynechan\xe9","Vynechan\xe9","Kihagyva","Omise","Excluidos","Exclus","Esclusi","\u041f\u0440\u043e\u043f\u0443\u0449\u0435\u043d\u043e","Exclu\xeddos"],x.s)
C.b6E=w(["Retry the same batch","Pon\xf3w zapis tej samej partii","Denselben Stapel erneut speichern","Zopakova\u0165 t\xfa ist\xfa d\xe1vku","Opakovat stejnou d\xe1vku","Ugyanazon k\xf6teg \xfajrak\xfcld\xe9se","Re\xeencearc\u0103 acela\u0219i lot","Reintentar el mismo lote","R\xe9essayer le m\xeame lot","Riprova lo stesso lotto","\u041f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u0438 \u0442\u043e\u0439 \u0441\u0430\u043c\u0438\u0439 \u043f\u0430\u043a\u0435\u0442","Repetir o mesmo lote"],x.s)
C.ZE=new A.y(C.bP0,[C.bsf,C.bcD,C.bh8,C.aXy,C.bw_,C.bla,C.bet,C.aVe,C.bdp,C.bgk,C.bp1,C.aIq,C.aoz,C.bau,C.bue,C.aOn,C.b6E],A.ak("y<d,w<d>>"))
C.bO_={columns:0,reference:1,duplicate:2,date:3,unit:4,number:5,currency:6,tank:7,vehicle:8,known:9,conflict:10,review:11,ready:12}
C.bXi=new A.cf(C.bO_,13,A.ak("cf<d>"))
C.c3o=new A.pO("YYYY-MM-DD \xb7 km / mi \xb7 l / gal_uk / gal_us",null,null,null,null,null,null,null,null,null,null)
C.c5T=new A.q("fuel-confirm",x.O)
C.c63=new A.q("fuel-csv-open",x.O)
C.c6f=new A.q("fuel-template",x.O)
C.caI=new A.q("fuel-check",x.O)
C.cco=new A.q("trC_csv_preview",x.O)
C.ccp=new A.q("trC_csv_save",x.O)})()};
(a=>{a["l7HF3eQzP5IzD9/D3ni4jYX/u9g="]=a.current})($__dart_deferred_initializers__);