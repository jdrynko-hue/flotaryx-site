((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cre(d){var w,v,u,t=A.b8(d.h(0,"rows")),s=A.b8(d.h(0,"imported")),r=A.b([],x.l)
for(w=J.aK(x.j.a(d.h(0,"errors")));w.q();){v=w.gH()
u=J.aA(v)
r.push(new B.hN(A.b8(u.h(v,"row")),A.X(u.h(v,"code"))))}return new B.Hm(t,s,r)},
crf(d){return new B.aIb(d)},
a4s(){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$a4s=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.e($.a9F.cR().Fb(C.bqE,D.p5,!1,!0),$async$a4s)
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
return A.e(n.q(),$async$a4s)
case 11:if(!e){w=10
break}o=n.gH()
if(J.b3(p)+J.b3(o)>1e6)throw A.h(C.GX)
J.cX(p,o)
w=9
break
case 10:r.push(8)
w=7
break
case 6:r=[2]
case 7:t=2
w=12
return A.e(n.b0(),$async$a4s)
case 12:w=r.pop()
break
case 8:u=p.rZ()
w=1
break
case 5:n=l.c
u=n==null?A.U(A.ai("File bytes unavailable")):n
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a4s,v)},
c08(d,e){return B.cIL(d,e)},
cIL(d,e){var w=0,v=A.n(x.H)
var $async$c08=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=2
return A.e(new A.mq().ol(new Uint8Array(A.bn(D.bA.d4(e))),"text/csv","csv",D.j4,d),$async$c08)
case 2:return A.l(null,v)}})
return A.m($async$c08,v)},
crd(d,e,f,g,h){return new B.wH(d,f,h,g,e,null)},
Hm:function Hm(d,e,f){this.a=d
this.b=e
this.c=f},
aIa:function aIa(){},
aIb:function aIb(d){this.a=d},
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
boF:function boF(){},
boH:function boH(d){this.a=d},
boI:function boI(d,e,f){this.a=d
this.b=e
this.c=f},
boG:function boG(){},
boJ:function boJ(d,e){this.a=d
this.b=e},
boK:function boK(d){this.a=d},
boL:function boL(d){this.a=d},
boA:function boA(d){this.a=d},
boB:function boB(d,e){this.a=d
this.b=e},
boC:function boC(d){this.a=d},
boD:function boD(d){this.a=d},
boE:function boE(d){this.a=d},
boN:function boN(d){this.a=d},
boM:function boM(d,e){this.a=d
this.b=e},
boO:function boO(d){this.a=d},
boP:function boP(d,e){this.a=d
this.b=e},
ca_(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.length
if(a3===0)throw A.h(A.bf("Empty CSV schema",null))
if(a4.length>1e6)return C.ah0
w=null
try{j=D.aZ.dd(a4)
j=A.bV(j,"\r\n","\n")
w=A.bV(j,"\r","\n")}catch(i){if(x.Y.b(A.a0(i)))return C.ah2
else throw i}v=J.c7Y(w,"\ufeff")?J.c7Z(w,1):w
h=J.cnH(v,A.b7("[^\\s]",!0,!1))
if(h<0)return C.ah1
g=J.cnI(v,"\n",h)
j=g<0?null:g
u=D.j.p(J.cnR(v,h,j),";")?";":","
t=A.b([],x.t)
f=x.l
s=A.b([],f)
r=null
try{for(j=new A.lk(B.c9Z(v,u).a()),e=x.N,d=x.z;j.q();){q=j.b
p=null
o=null
n=q
p=n.a
o=n.b
if(J.cnC(o,new B.aI7()))continue
if(r==null){a0=J.d6(o,new B.aI8(),e)
a1=A.R(a0,a0.$ti.i("ap.E"))
r=a1
a0=r
a2=!0
if(A.kq(a0,A.af(a0).c).a===J.b3(r))if(J.w6(r,D.f.gae(a5)))a0=a6&&J.b3(r)!==a3||J.jI(r,new B.aI9(a5))
else a0=a2
else a0=a2
if(a0){q=A.b([new B.hN(p,"header")],f)
return new B.wJ(D.hN,q)}continue}if(J.b3(t)+J.b3(s)===1000){q=A.b([new B.hN(p,"limit")],f)
return new B.wJ(D.hN,q)}if(J.b3(o)!==J.b3(r))J.cX(s,new B.hN(p,"columns"))
else{m=A.F(e,d)
J.c_(m,"row",p)
for(l=0;l<J.b3(o);++l)J.c_(m,J.J(r,l),D.j.O(J.J(o,l)))
J.cX(t,m)}}}catch(i){q=A.a0(i)
if(q instanceof B.a_j){k=q
J.cX(s,new B.hN(k.a,"quote"))}else throw i}if(J.b3(t)===0&&J.b3(s)===0)J.cX(s,C.agW)
return new B.wJ(t,s)},
c9Z(d,e){return new A.j6(B.crc(d,e),x.i)},
crc(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return function $async$c9Z(a0,a1,a2){if(a1===1){s.push(a2)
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
case 7:if(n){if(l!==" "&&l!=="\t")throw A.h(B.c4G(p))}else{o=l==='"'
if(o){j=f.a
if(D.j.O(j.charCodeAt(0)==0?j:j).length!==0)throw A.h(B.c4G(p))
f=new A.dX("")}else f.a+=l}case 6:case 3:++m
u=2
break
case 4:if(o)throw A.h(B.c4G(p))
u=g.length!==0||f.a.length!==0||n?11:12
break
case 11:h=A.R(g,x.N)
r=f.a
h.push(r.charCodeAt(0)==0?r:r)
u=13
return a0.b=new A.a2(p,h),1
case 13:case 12:return 0
case 1:return a0.c=s.at(-1),3}}}},
c4G(d){return new B.a_j(d)},
wI:function wI(d,e,f){this.c=d
this.a=e
this.b=f},
hN:function hN(d,e){this.a=d
this.b=e},
wJ:function wJ(d,e){this.a=d
this.b=e},
aI7:function aI7(){},
aI8:function aI8(){},
aI9:function aI9(d){this.a=d},
a_j:function a_j(d){this.a=d},
cgw(d){var w=d.h(0,"full_tank")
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
bqk:function bqk(d,e,f){this.a=d
this.b=e
this.c=f},
bqj:function bqj(d,e){this.a=d
this.b=e},
bql:function bql(d){this.a=d},
ol:function ol(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
EP:function EP(d,e,f){this.c=d
this.d=e
this.a=f},
Zg:function Zg(d,e){var _=this
_.d=!1
_.e=d
_.f=e
_.c=_.a=_.x=_.w=_.r=null},
bqm:function bqm(d){this.a=d},
bqs:function bqs(d){this.a=d},
bqt:function bqt(d){this.a=d},
bqu:function bqu(d){this.a=d},
bqx:function bqx(d){this.a=d},
bqy:function bqy(){},
bqz:function bqz(d,e){this.a=d
this.b=e},
bqA:function bqA(d){this.a=d},
bqB:function bqB(){},
bqC:function bqC(d,e){this.a=d
this.b=e},
bqD:function bqD(d,e){this.a=d
this.b=e},
bqE:function bqE(d){this.a=d},
bqF:function bqF(d){this.a=d},
bqn:function bqn(d){this.a=d},
bqo:function bqo(d,e,f){this.a=d
this.b=e
this.c=f},
bqp:function bqp(d){this.a=d},
bqq:function bqq(d){this.a=d},
bqr:function bqr(d){this.a=d},
bqw:function bqw(d,e){this.a=d
this.b=e},
bqv:function bqv(d,e,f){this.a=d
this.b=e
this.c=f},
bqG:function bqG(d,e){this.a=d
this.b=e},
axi:function axi(){},
oz(d,e){var w=D.f.eM(D.iU,e),v=C.ZE.h(0,d)
v.toString
return v[w<0?0:w]}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[12]
B.Hm.prototype={
gbiU(){var w=this.c
return"\ufeffrow,code\r\n"+new A.ad(w,new B.aIa(),A.af(w).i("ad<1,d>")).aU(0,"\r\n")+"\r\n"}}
B.aIb.prototype={
MB(d,e,f,g){return this.bql(d,e,f,g)},
bqk(d,e,f){return this.MB(d,e,f,null)},
bql(d,e,f,g){var w=0,v=A.n(x.o),u,t=this,s
var $async$MB=A.j(function(h,i){if(h===1)return A.k(i,v)
for(;;)switch(w){case 0:w=3
return A.e(t.PK(d,e.b,g,f),$async$MB)
case 3:s=i
u=s==null?null:B.cre(s)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$MB,v)},
PK(d,e,f,g){return this.aYs(d,e,f,g)},
aYs(d,e,f,g){var w=0,v=A.n(x.h),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$PK=A.j(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
o=x.N
n=x.z
w=7
return A.e(r.a.$2("flotaryx_csv_import",A.A(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],o,n)),$async$PK)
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
if(A.ciH(p)){u=null
w=1
break}throw k
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$PK,v)}}
B.wH.prototype={
R(){return new B.YZ(C.GD,D.hN)},
bpX(){return B.ci0().$0()},
qC(d,e){return B.ci1().$2(d,e)}}
B.YZ.prototype={
a0O(d){var w=this.a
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
akp(){var w,v,u=$.zw(),t=J.fm(16,x.S)
for(w=0;w<16;++w)t[w]=u.pp(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.ad(t,new B.boF(),A.af(t).i("ad<1,d>")).ms(0)
return D.j.X(v,0,8)+"-"+D.j.X(v,8,12)+"-"+D.j.X(v,12,16)+"-"+D.j.X(v,16,20)+"-"+D.j.df(v,20)},
a0P(){var w=this
w.e=D.hN
w.w=w.r=w.f=null},
IO(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$IO=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:q.l(new B.boH(q))
t=4
w=7
return A.e(q.a.bpX(),$async$IO)
case 7:p=e
if(p==null||q.c==null){r=[1]
w=5
break}q.l(q.gaNR())
o=B.ca_(p,q.d.c,!1)
w=o.a.length===0?8:10
break
case 8:l=null
w=9
break
case 10:k=q.a
w=11
return A.e(k.e.bqk(k.c,q.d,o.a),$async$IO)
case 11:l=e
case 9:n=l
if(q.c==null){r=[1]
w=5
break}q.l(new B.boI(q,o,n))
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
k=A.a0(i)
if(x.Y.b(k)){m=k
if(q.c!=null)q.l(new B.boJ(q,m))}else if(q.c!=null)q.l(new B.boK(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.boL(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$IO,v)},
Pu(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$Pu=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:q.l(new B.boA(q))
t=4
o=q.a
n=o.e
o=o.c
m=q.d
l=q.e
k=q.r
k.toString
w=7
return A.e(n.MB(o,m,l,k),$async$Pu)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new B.boB(q,p))
if(p!=null&&p.b>0)q.a.w.$0()
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
if(q.c!=null)q.l(new B.boC(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.boD(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Pu,v)},
H9(d,e){return this.aPN(d,e)},
aPN(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q
var $async$H9=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.e(s.a.qC(d,e),$async$H9)
case 6:u=1
w=5
break
case 3:u=2
q=t.pop()
if(s.c!=null)s.l(new B.boE(s))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$H9,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.f,k=A.bW(m,m,!0,m,m,m,m,m,m,m,A.c(A.P("CSV import","Import CSV",n.a.d),m,m,m,m,m,m,m,m,m),m,m),j=x.p,i=A.b([],j)
if(n.y)i.push(A.c(A.P("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",n.a.d),m,m,m,m,m,m,m,m,m))
else{w=A.b([],j)
v=n.a
u=v.c
w.push(new B.Qu(u,v.d,v.e.a,v.x,B.ci0(),B.ci1(),n.gb_H(),n.gaNQ(),v.w,n.x,new A.p(u,x.O)))
v=n.d
u=A.an(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.P("Data type","Rodzaj danych",n.a.d),!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
t=x.R
s=A.b([A.cl(A.c(A.P("Vehicles","Pojazdy",n.a.d),m,m,m,m,m,m,m,m,m),C.GD,t),A.cl(A.c(A.P("Drivers","Kierowcy",n.a.d),m,m,m,m,m,m,m,m,m),C.ah_,t)],x.C)
w.push(A.cg(u,24,v,!1,m,s,m,m,n.x?m:new B.boN(n),m,m,m,t))
w.push(D.b5)
w.push(A.c(A.P(y.f,y.i,n.a.d),m,m,m,m,m,m,m,m,m))
w.push(D.a7)
v=n.x?m:new B.boO(n)
v=A.d7(A.c(A.P("Download template","Pobierz szablon",n.a.d),m,m,m,m,m,m,m,m,m),m,v)
u=n.x?m:n.gb3U()
w.push(A.cQ(D.az,A.b([v,A.aU(A.c(A.P("Choose and validate file","Wybierz plik i sprawd\u017a",n.a.d),m,m,m,m,m,m,m,m,m),C.ccm,u,m)],j),D.aL,8,8))
if(l!=null){v=l.b
u=x.N
t=x.P
s=n.a
j=A.b([D.e_,A.aB(m,m,m,A.c(v>0?A.FL(A.P("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",s.d),A.A(["value1",v],u,t)):A.FL(A.P("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",s.d),A.A(["value1",l.a,"value2",l.c.length],u,t)),m,m,m,m,m,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,D.M,m)],j)
for(s=l.c,r=A.ib(s,0,A.rX(50,"count",x.S),A.af(s).c),q=r.$ti,r=new A.bi(r,r.gu(0),q.i("bi<ap.E>")),q=q.i("ap.E");r.q();){p=r.d
if(p==null)p=q.a(p)
o=p.a
p=p.b
j.push(new A.V(D.wt,A.c(o===0?n.a0O(p):A.FL(A.P("Row {value1}: {value2}","Wiersz {value1}: {value2}",n.a.d),A.A(["value1",o,"value2",n.a0O(p)],u,t)),m,m,m,m,m,m,m,m,m),m))}if(s.length!==0){v=n.x?m:new B.boP(n,l)
j.push(A.aM(A.c(A.P("Download error report","Pobierz raport b\u0142\u0119d\xf3w",n.a.d),m,m,m,m,m,m,m,m,m),m,m,m,v,m,m))}else if(l.a>0&&v===0){v=n.x?m:n.gaMA()
j.push(A.aU(A.c(A.P("Save import","Zapisz import",n.a.d),m,m,m,m,m,m,m,m,m),C.ccn,v,m))}D.f.G(w,j)}D.f.G(i,w)}if(n.x)i.push(A.RW(A.P("Processing","Przetwarzanie",n.a.d),m))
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
bsg(d,e){return this.e.$2(d,e)},
Du(){return this.f.$0()}}
B.Zf.prototype={
a1(){var w=this
w.ac()
w.e=w.a.Du()
w.d=w.H0()},
aE(d){var w,v,u=this
u.aQ(d)
w=u.a.Du()
if(d.c===u.a.c){v=u.e
v===$&&A.a()
v=w===v}else v=!1
if(v)return
u.e=w;++u.f
u.lL()
u.d=u.H0()},
Qr(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Qr=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:r=!0
if(t.c!=null){s=t.a
if(!s.Q){r=t.e
r===$&&A.a()
r=!r||!s.Du()}}if(r){w=1
break}r=t.a
r.toString
w=3
return A.e(t.a9i(new B.bqj(r,new B.bqk(t,t.f,r)),x.H),$async$Qr)
case 3:case 1:return A.l(u,v)}})
return A.m($async$Qr,v)},
H0(){var w=0,v=A.n(x.y),u,t=2,s=[],r=this,q,p,o,n
var $async$H0=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
if(!r.a.Du()){u=!1
w=1
break}p=r.a
w=7
return A.e(p.bsg("flotaryx_fuel_csv_v1",A.A(["p_company",p.c,"p_rows",D.hM,"p_batch",null],x.N,x.z)).b2(D.aT),$async$H0)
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
return A.m($async$H0,v)},
A(d){var w=this.d
w===$&&A.a()
return new A.bp(w,new B.bql(this),null,x.X)}}
B.ol.prototype={}
B.EP.prototype={
R(){return new B.Zg(C.Sd,A.aI(x.S))},
wp(){return this.c.$0()}}
B.Zg.prototype={
aRT(d){var w=d.b
if(w!=="ready")w=w==="review"&&this.f.p(0,d.a)
else w=!0
return w},
C6(){var w=this
w.e=C.Sd
w.f.ag(0)
w.w=w.r=w.x=null},
qT(){if(this.c==null)return
this.l(new B.bqm(this))},
Q1(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n
var $async$Q1=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!q.d)p=!(q.c!=null&&q.a.wp())
else p=!0
if(p){w=1
break}q.l(new B.bqs(q))
t=4
w=7
return A.e(q.a.d.w.$2("flotaryx_fuel","\ufeff"+D.f.aU(C.Ny,",")+"\r\n"),$async$Q1)
case 7:r.push(6)
w=5
break
case 4:t=3
n=s.pop()
if(q.c==null){r=[1]
w=5
break}q.l(new B.bqt(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.bqu(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Q1,v)},
HA(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$HA=A.j(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)A:switch(w){case 0:if(q.d||q.x!=null){w=1
break}if(!(q.c!=null&&q.a.wp())){u=q.qT()
w=1
break}q.l(new B.bqx(q))
t=4
w=7
return A.e(q.a.d.r.$0(),$async$HA)
case 7:p=b2
if(p==null){r=[1]
w=5
break}if(!(q.c!=null&&q.a.wp())){l=q.qT()
u=l
r=[1]
w=5
break}q.l(q.gaRS())
o=B.ca_(p,C.Ny,!0)
if(o.a.length===0||D.f.c5(o.b,new B.bqy())){q.l(new B.bqz(q,o))
r=[1]
w=5
break}a4=q.a.d
a5=x.N
w=8
return A.e(a4.e.$2("flotaryx_fuel_csv_v1",A.A(["p_company",a4.c,"p_rows",o.a,"p_batch",null],a5,x.z)).b2(D.aT),$async$HA)
case 8:n=b2
if(!(q.c!=null&&q.a.wp())){l=q.qT()
u=l
r=[1]
w=5
break}a4=x.f
if(!a4.b(n)||!x.j.b(n.h(0,"rows"))){l=q.qT()
u=l
r=[1]
w=5
break}m=x.j.a(n.h(0,"rows"))
if(J.b3(m)!==o.a.length){l=q.qT()
u=l
r=[1]
w=5
break}l=A.b([],x.w)
for(a6=o.b,a7=a6.length,a8=0;a8<a6.length;a6.length===a7||(0,A.I)(a6),++a8){k=a6[a8]
J.cX(l,new B.ol(k.a,k.b,D.f4,null))}j=l
i=A.F(a5,a5)
h=A.aI(a5)
for(g=0;g<J.b3(m);++g){f=J.J(m,g)
e=o.a[g]
l=!0
if(a4.b(f))if(C.bXg.p(0,f.h(0,"status")))l=f.a5("company_id")&&!J.f(f.h(0,"company_id"),q.a.d.c)
if(l){l=q.qT()
u=l
r=[1]
w=5
break A}d=A.X(f.h(0,"status"))
a0=f.h(0,"vehicle_id")
if(J.f(d,"ready")||J.f(d,"review")){a1=A.X(J.J(e,"receipt_id")).toUpperCase()
a2=A.X(J.J(e,"registration")).toUpperCase()
if(typeof a0!="string"||D.j.O(a0).length===0||J.b3(a2)===0||J.b3(a1)===0||B.cgw(e)==null||!J.cX(h,a1)||i.dg(a2,new B.bqA(a0))!==a0){l=q.qT()
u=l
r=[1]
w=5
break A}}J.cX(j,new B.ol(A.b8(J.J(e,"row")),d,e,A.aV(a0)))}J.Nn(j,new B.bqB())
q.l(new B.bqC(q,j))
r.push(6)
w=5
break
case 4:t=3
b0=s.pop()
l=A.a0(b0)
if(x.Y.b(l)){a3=l
if(q.c==null){r=[1]
w=5
break}q.l(new B.bqD(q,a3))}else{if(q.c==null){r=[1]
w=5
break}q.l(new B.bqE(q))}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.bqF(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$HA,v)},
Qq(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$Qq=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d||!D.f.c5(q.e,q.ga2_())){w=1
break}if(!(q.c!=null&&q.a.wp())){u=q.qT()
w=1
break}q.l(new B.bqn(q))
t=4
m=q.a.d
w=7
return A.e(m.e.$2("flotaryx_fuel_csv_v1",A.A(["p_company",m.c,"p_rows",q.x,"p_batch",q.r],x.N,x.z)).b2(D.aT),$async$Qq)
case 7:p=e
if(!(q.c!=null&&q.a.wp())){m=q.qT()
u=m
r=[1]
w=5
break}if(!x.f.b(p)||!J.f(p.h(0,"batch"),q.r)||!J.f(p.h(0,"imported"),q.x.length)){m=A.ai("Unconfirmed import")
throw A.h(m)}o=q.r
q.l(new B.bqo(q,p,o))
q.a.d.z.$0()
r.push(6)
w=5
break
case 4:t=3
k=s.pop()
n=A.a0(k)
if(q.c!=null&&q.a.wp())m=n instanceof A.cd&&n.b==="42501"
else m=!0
if(m){m=q.qT()
u=m
r=[1]
w=5
break}if(n instanceof A.cd&&n.b==="22023")q.l(new B.bqp(q))
else if(q.x!=null)q.l(new B.bqq(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new B.bqr(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Qq,v)},
aZ6(d){var w,v,u,t,s,r,q=this,p=null,o=d.c,n=d.b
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
r=B.cgw(o)
if(A.hE(r)){s=r?"tank":"partial"
w.push(A.c(B.oz(s,q.a.d.d),p,p,p,p,p,p,p,p,p))}D.f.G(t,w)}if(n==="review"){n=A.c(B.oz("distinct",q.a.d.d),p,p,p,p,p,p,p,p,p)
v=q.f.p(0,v)
w=q.d||q.x!=null?p:new B.bqw(q,d)
t.push(A.kP(D.Z,p,new A.p("fuel-distinct-"+u,x.O),w,p,n,v))}return A.by(new A.V(D.br,A.ac(t,D.U,p,D.w,D.B,0,D.A),p),p,p,p,p,p,p,p)},
A(d){var w,v,u=this,t=null
if(!(u.c!=null&&u.a.wp()))return A.bB(A.bW(t,t,!0,t,t,t,t,t,t,t,t,t,t),t,A.bw(A.c(A.P("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",u.a.d.d),t,t,t,t,t,t,t,t,t),t,t),t,t)
w=u.e
v=new A.aH(w,u.ga2_(),A.af(w).i("aH<1>")).gu(0)
return A.bB(A.bW(t,t,!0,t,t,t,t,t,t,t,A.c(B.oz("title",u.a.d.d)+" \xb7 CSV",t,t,t,t,t,t,t,t,t),t,t),t,A.dF(!0,A.bw(new A.cI(D.vr,A.xr(new B.bqG(u,v),1+u.e.length,D.ar,t,t,!1),t),t,t),!0,!1,D.Z,!0,!0),t,t)}}
B.axi.prototype={
n(){this.lL()
this.a8()}}
var z=a.updateTypes(["x<~>()","~()","d(hN)","d(d)","d()","q(hN,hN)","~(wI?)","EP(D)","r(ol)","r(hN)","q(ol,ol)","x<cW?>()","x<~>(d,d)"])
B.aIa.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+2}
B.boF.prototype={
$1(d){return D.j.b5(D.h.iF(d,16),2,"0")},
$S:42}
B.boH.prototype={
$0(){var w=this.a
w.x=!0
w.w=null},
$S:0}
B.boI.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b,r=s.a
t.y=r.length!==0&&u.c==null
t.e=r
t.r=t.akp()
r=r.length
s=A.R(s.b,x.m)
w=s
s=u.c
v=s==null?null:s.c
if(v!=null)J.oA(w,v)
w=w
J.Nn(w,new B.boG())
t.f=new B.Hm(r,0,w)},
$S:0}
B.boG.prototype={
$2(d,e){return D.h.bd(d.a,e.a)},
$S:z+5}
B.boJ.prototype={
$0(){var w=this.a
w.a0P()
w.f=new B.Hm(0,0,A.b([new B.hN(0,this.b.gqt()==="limit"?"limit":"utf8")],x.l))},
$S:0}
B.boK.prototype={
$0(){var w=this.a
return w.w=A.P("Could not validate the file. Try again.",y.g,w.a.d)},
$S:0}
B.boL.prototype={
$0(){return this.a.x=!1},
$S:0}
B.boA.prototype={
$0(){var w=this.a
w.x=!0
w.w=null},
$S:0}
B.boB.prototype={
$0(){var w=this.a,v=this.b
w.y=v==null
w.f=v},
$S:0}
B.boC.prototype={
$0(){var w=this.a
return w.w=A.P(y.h,y.j,w.a.d)},
$S:0}
B.boD.prototype={
$0(){return this.a.x=!1},
$S:0}
B.boE.prototype={
$0(){var w=this.a
return w.w=A.P("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",w.a.d)},
$S:0}
B.boN.prototype={
$1(d){var w
if(d!=null){w=this.a
w.l(new B.boM(w,d))}},
$S:z+6}
B.boM.prototype={
$0(){var w=this.a
w.d=this.b
w.a0P()},
$S:0}
B.boO.prototype={
$0(){var w=this.a,v=w.d
return w.H9("flotaryx_"+v.b,"\ufeff"+D.f.aU(v.c,",")+"\r\n")},
$S:0}
B.boP.prototype={
$0(){return this.a.H9("flotaryx_csv_errors",this.b.gbiU())},
$S:0}
B.aI7.prototype={
$1(d){return D.j.O(d).length===0},
$S:15}
B.aI8.prototype={
$1(d){return D.j.O(d).toLowerCase()},
$S:20}
B.aI9.prototype={
$1(d){return!D.f.p(this.a,d)},
$S:15}
B.bqk.prototype={
$0(){var w=this.a
return w.c!=null&&this.b===w.f&&this.c.f.$0()&&w.a.Du()},
$S:13}
B.bqj.prototype={
$1(d){return new B.EP(this.b,this.a,null)},
$S:z+7}
B.bql.prototype={
$2(d,e){var w,v,u=null
if(e.a!==D.b3||e.b!==!0||!this.a.a.Du())return D.aj
w=this.a
v=w.a
w=v.Q?u:w.gaRQ()
return new A.V(D.FY,A.dV(D.xY,C.c61,A.c(B.oz("title",v.d)+" \xb7 CSV",u,u,u,u,u,u,u,u,u),w,u),u)},
$S:1365}
B.bqm.prototype={
$0(){var w=this.a
w.C6()
w.w=A.P("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",w.a.d.d)},
$S:0}
B.bqs.prototype={
$0(){return this.a.d=!0},
$S:0}
B.bqt.prototype={
$0(){var w=this.a
return w.w=A.P("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",w.a.d.d)},
$S:0}
B.bqu.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bqx.prototype={
$0(){return this.a.d=!0},
$S:0}
B.bqy.prototype={
$1(d){return d.b!=="columns"},
$S:z+9}
B.bqz.prototype={
$0(){var w,v,u,t,s=A.b([],x.w)
for(v=this.b.b,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){w=v[t]
J.cX(s,new B.ol(w.a,w.b,D.f4,null))}return this.a.e=s},
$S:0}
B.bqA.prototype={
$0(){return this.a},
$S:16}
B.bqB.prototype={
$2(d,e){return D.h.bd(d.a,e.a)},
$S:z+10}
B.bqC.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.bqD.prototype={
$0(){var w,v,u=this.a
u.C6()
w=u.a.d
v=this.b.gqt()==="limit"?"limit":"utf8"
u.w=w.y.$1(v)},
$S:0}
B.bqE.prototype={
$0(){var w=this.a
w.C6()
w.w=A.P("Could not validate the file. Try again.",y.g,w.a.d.d)},
$S:0}
B.bqF.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bqn.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this.a
o.d=!0
o.w=null
if(o.r==null)o.r=o.a.d.x.$0()
if(o.x==null){w=A.b([],x.t)
for(v=D.f.gT(o.e),u=new A.iG(v,o.ga2_()),t=x.N,s=x.z;u.q();){r=v.gH()
q=r.c
p=A.Cg(null,null,t,s)
p.G(0,q)
p.k(0,"vehicle_id",r.d)
if(r.b==="review")p.k(0,"distinct_receipt",!0)
w.push(p)}o.x=w}},
$S:0}
B.bqo.prototype={
$0(){var w,v,u=this.a
u.C6()
w=A.P("Records imported: {value1}.","Zaimportowano rekord\xf3w: {value1}.",u.a.d.d)
v=J.at(this.b.h(0,"imported"))
u.w=A.bV(w,"{value1}",v)+"\nCSV \xb7 "+A.u(this.c)},
$S:0}
B.bqp.prototype={
$0(){var w=this.a
w.C6()
w.w=A.P("Could not validate the file. Try again.","Odczytaj plik ponownie, dane mog\u0142y si\u0119 zmieni\u0107.",w.a.d.d)},
$S:0}
B.bqq.prototype={
$0(){var w=this.a
return w.w=A.P(y.h,y.j,w.a.d.d)},
$S:0}
B.bqr.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bqw.prototype={
$1(d){var w=this.a
return w.l(new B.bqv(w,d,this.b))},
$S:32}
B.bqv.prototype={
$0(){var w=this.a.f,v=this.c.a
if(this.b===!0)w.D(0,v)
else w.P(0,v)},
$S:0}
B.bqG.prototype={
$2(d,e){var w,v,u,t,s,r,q=null
if(e>0){w=this.a
return w.aZ6(w.e[e-1])}w=this.a
v=A.c(A.P(y.f,y.i,w.a.d.d),q,q,q,q,q,q,q,q,q)
u=A.c(B.oz("tank",w.a.d.d)+" = true \xb7 "+B.oz("partial",w.a.d.d)+" = false",q,q,q,q,q,q,q,q,q)
t=w.d?q:w.gaPM()
t=A.d7(A.c(A.P("Download template","Pobierz szablon",w.a.d.d),q,q,q,q,q,q,q,q,q),C.c6d,t)
s=w.d||w.x!=null?q:w.gaRR()
r=x.p
s=A.b([v,C.c3m,u,D.a7,A.cQ(D.az,A.b([t,A.a9H(A.c(A.P("Choose and validate file","Wybierz i sprawd\u017a plik",w.a.d.d),q,q,q,q,q,q,q,q,q),C.caG,s)],r),D.aL,8,8)],r)
if(w.d)s.push(D.cN)
v=w.w
if(v!=null)s.push(A.aB(q,q,q,A.c(v,q,q,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,D.M,q))
if(w.e.length!==0){v=this.b
u=""+v
r=A.b([D.b5,A.aB(q,q,q,A.c(B.oz("ready",w.a.d.d)+" \xb7 "+u+" / "+w.e.length+"\n"+B.oz("skip",w.a.d.d)+" \xb7 "+(w.e.length-v),q,q,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,D.M,q)],r)
if(v>0){v=w.d?q:w.gaRP()
t=w.x
w=w.a
r.push(A.aU(A.c(t==null?A.P("Save import","Zapisz import",w.d.d)+" ("+u+")":B.oz("retry",w.d.d),q,q,q,q,q,q,q,q,q),C.c5R,v,q))}D.f.G(s,r)}return A.ac(s,D.U,q,D.w,D.B,0,D.A)},
$S:64};(function installTearOffs(){var w=a._static_0,v=a._static_2,u=a._instance_1u,t=a._instance_0u
w(B,"ci0","a4s",11)
v(B,"ci1","c08",12)
var s
u(s=B.YZ.prototype,"gaNQ","a0O",3)
t(s,"gb_H","akp",4)
t(s,"gaNR","a0P",1)
t(s,"gb3U","IO",0)
t(s,"gaMA","Pu",0)
t(B.Zf.prototype,"gaRQ","Qr",0)
u(s=B.Zg.prototype,"ga2_","aRT",8)
t(s,"gaRS","C6",1)
t(s,"gaPM","Q1",0)
t(s,"gaRR","HA",0)
t(s,"gaRP","Qq",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.M,[B.Hm,B.aIb,B.hN,B.wJ,B.a_j,B.ol])
v(A.kQ,[B.aIa,B.boF,B.boN,B.aI7,B.aI8,B.aI9,B.bqj,B.bqy,B.bqw])
v(A.L,[B.wH,B.Qu,B.EP])
v(A.N,[B.YZ,B.axi,B.Zg])
v(A.wo,[B.boH,B.boI,B.boJ,B.boK,B.boL,B.boA,B.boB,B.boC,B.boD,B.boE,B.boM,B.boO,B.boP,B.bqk,B.bqm,B.bqs,B.bqt,B.bqu,B.bqx,B.bqz,B.bqA,B.bqC,B.bqD,B.bqE,B.bqF,B.bqn,B.bqo,B.bqp,B.bqq,B.bqr,B.bqv])
v(A.GL,[B.boG,B.bql,B.bqB,B.bqG])
u(B.wI,A.YQ)
u(B.Zf,B.axi)
w(B.axi,A.tN)})()
A.a2s(b.typeUniverse,JSON.parse('{"wH":{"L":[],"i":[]},"YZ":{"N":["wH"]},"a_j":{"br":[]},"Qu":{"L":[],"i":[]},"EP":{"L":[],"i":[]},"Zf":{"N":["Qu"]},"Zg":{"N":["EP"]}}'))
var y={h:"Could not confirm the import. Retry saving this file.",j:"Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",g:"Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",f:"UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.",i:"UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB."}
var x=(function rtii(){var w=A.ak
return{m:w("hN"),R:w("wI"),Y:w("ae"),X:w("bp<r>"),C:w("E<bv<wI>>"),l:w("E<hN>"),t:w("E<ab<d,@>>"),s:w("E<d>"),a:w("E<cW>"),p:w("E<i>"),w:w("E<ol>"),j:w("w<@>"),f:w("ab<@,@>"),K:w("M"),N:w("d"),O:w("p<d>"),i:w("j6<+(q,w<d>)>"),y:w("r"),z:w("@"),S:w("q"),o:w("Hm?"),h:w("ab<d,@>?"),T:w("ab<@,@>?"),P:w("M?"),D:w("cW?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.agW=new B.hN(0,"empty")
C.br8=w(["name","email","phone","employee_reference"],x.s)
C.ah_=new B.wI(C.br8,1,"drivers")
C.aoS=w(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],x.s)
C.GD=new B.wI(C.aoS,0,"vehicles")
C.agX=new B.hN(0,"limit")
C.bdD=w([C.agX],x.l)
C.ah0=new B.wJ(D.hN,C.bdD)
C.agZ=new B.hN(1,"header")
C.bdF=w([C.agZ],x.l)
C.ah1=new B.wJ(D.hN,C.bdF)
C.agY=new B.hN(0,"utf8")
C.bdE=w([C.agY],x.l)
C.ah2=new B.wJ(D.hN,C.bdE)
C.GX=new A.ae("limit",null,null)
C.Ny=w(["receipt_id","registration","date","odometer","distance_unit","quantity","volume_unit","amount","currency","full_tank"],x.s)
C.bqE=w(["csv"],x.s)
C.Sd=w([],x.w)
C.bOZ={title:0,ready:1,vehicle:2,unit:3,number:4,date:5,currency:6,reference:7,duplicate:8,known:9,conflict:10,review:11,distinct:12,tank:13,partial:14,skip:15,retry:16}
C.bsd=w(["Fuel receipts","Tankowania","Tankbelege","Tankovania","Tankov\xe1n\xed","Tankol\xe1sok","Aliment\u0103ri","Repostajes","Pleins de carburant","Rifornimenti","\u0417\u0430\u043f\u0440\u0430\u0432\u043a\u0438","Abastecimentos"],x.s)
C.bcB=w(["Ready to import","Do zapisania","Bereit zum Import","Na import","K importu","Import\xe1lhat\xf3","Gata de import","Listo para importar","Pr\xeat \xe0 importer","Da importare","\u0414\u043e \u0456\u043c\u043f\u043e\u0440\u0442\u0443","Pronto a importar"],x.s)
C.bh6=w(["Vehicle unavailable","Pojazd niedost\u0119pny","Fahrzeug nicht verf\xfcgbar","Vozidlo nedostupn\xe9","Vozidlo nen\xed dostupn\xe9","Nem el\xe9rhet\u0151 j\xe1rm\u0171","Vehicul indisponibil","Veh\xedculo no disponible","V\xe9hicule indisponible","Veicolo non disponibile","\u0422\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442\u043d\u0438\u0439 \u0437\u0430\u0441\u0456\u0431 \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0438\u0439","Ve\xedculo indispon\xedvel"],x.s)
C.aXw=w(["Check units","Sprawd\u017a jednostki","Einheiten pr\xfcfen","Skontrolujte jednotky","Zkontrolujte jednotky","Ellen\u0151rizze az egys\xe9geket","Verific\u0103 unit\u0103\u021bile","Revisa las unidades","V\xe9rifiez les unit\xe9s","Verifica le unit\xe0","\u041f\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u043e\u0434\u0438\u043d\u0438\u0446\u0456","Verifique as unidades"],x.s)
C.bvY=w(["Check odometer, volume or cost","Sprawd\u017a licznik, ilo\u015b\u0107 lub koszt","Kilometerstand, Menge oder Kosten pr\xfcfen","Skontrolujte stav po\u010d\xedtadla, objem alebo cenu","Zkontrolujte stav tachometru, objem nebo cenu","Ellen\u0151rizze az \xf3ra\xe1ll\xe1st, a mennyis\xe9get \xe9s az \xe1rat","Verific\u0103 kilometrajul, volumul sau costul","Revisa el kilometraje, el volumen o el coste","V\xe9rifiez le compteur, le volume ou le co\xfbt","Verifica contachilometri, volume o costo","\u041f\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u043f\u0440\u043e\u0431\u0456\u0433, \u043e\u0431\u2019\u0454\u043c \u0430\u0431\u043e \u0432\u0430\u0440\u0442\u0456\u0441\u0442\u044c","Verifique a quilometragem, o volume ou o custo"],x.s)
C.bl8=w(["Invalid date","Nieprawid\u0142owa data","Ung\xfcltiges Datum","Neplatn\xfd d\xe1tum","Neplatn\xe9 datum","\xc9rv\xe9nytelen d\xe1tum","Dat\u0103 invalid\u0103","Fecha no v\xe1lida","Date incorrecte","Data non valida","\u041d\u0435\u043a\u043e\u0440\u0435\u043a\u0442\u043d\u0430 \u0434\u0430\u0442\u0430","Data inv\xe1lida"],x.s)
C.ber=w(["Use the fleet currency","U\u017cyj waluty floty","Flottenw\xe4hrung verwenden","Pou\u017eite menu flotily","Pou\u017eijte m\u011bnu vozov\xe9ho parku","Haszn\xe1lja a flotta p\xe9nznem\xe9t","Folose\u0219te moneda flotei","Usa la moneda de la flota","Utilisez la devise de la flotte","Usa la valuta della flotta","\u0412\u0438\u043a\u043e\u0440\u0438\u0441\u0442\u0430\u0439\u0442\u0435 \u0432\u0430\u043b\u044e\u0442\u0443 \u0430\u0432\u0442\u043e\u043f\u0430\u0440\u043a\u0443","Use a moeda da frota"],x.s)
C.aVc=w(["Invalid receipt ID","B\u0142\u0119dny identyfikator rachunku","Ung\xfcltige Beleg-ID","Neplatn\xe9 ID dokladu","Neplatn\xe9 ID dokladu","\xc9rv\xe9nytelen bizonylatazonos\xedt\xf3","ID bon invalid","Identificador de recibo no v\xe1lido","Identifiant du re\xe7u incorrect","ID ricevuta non valido","\u041d\u0435\u0432\u0456\u0440\u043d\u0438\u0439 \u0456\u0434\u0435\u043d\u0442\u0438\u0444\u0456\u043a\u0430\u0442\u043e\u0440 \u0447\u0435\u043a\u0430","ID do recibo inv\xe1lido"],x.s)
C.bdn=w(["Repeated receipt ID in file","Powt\xf3rzony identyfikator w pliku","Doppelte Beleg-ID in der Datei","Duplicitn\xe9 ID v s\xfabore","Duplicitn\xed ID v souboru","Ism\xe9tl\u0151d\u0151 azonos\xedt\xf3 a f\xe1jlban","ID repetat \xeen fi\u0219ier","Identificador repetido en el archivo","Identifiant r\xe9p\xe9t\xe9 dans le fichier","ID ripetuto nel file","\u041f\u043e\u0432\u0442\u043e\u0440 \u0456\u0434\u0435\u043d\u0442\u0438\u0444\u0456\u043a\u0430\u0442\u043e\u0440\u0430 \u0443 \u0444\u0430\u0439\u043b\u0456","ID repetido no ficheiro"],x.s)
C.bgi=w(["Already recorded","Ju\u017c zapisano","Bereits erfasst","U\u017e ulo\u017een\xe9","Ji\u017e ulo\u017eeno","M\xe1r r\xf6gz\xedtve","Deja salvat","Ya registrado","D\xe9j\xe0 enregistr\xe9","Gi\xe0 registrato","\u0423\u0436\u0435 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043d\u043e","J\xe1 registado"],x.s)
C.bp_=w(["Receipt ID already used with different data","Ten rachunek zapisano z innymi danymi","Beleg-ID mit anderen Daten belegt","Doklad m\xe1 in\xe9 ulo\u017een\xe9 \xfadaje","Doklad m\xe1 jin\xe9 ulo\u017een\xe9 \xfadaje","Az azonos\xedt\xf3 m\xe1s adatokkal szerepel","ID folosit cu alte date","Recibo registrado con otros datos","Re\xe7u enregistr\xe9 avec d\u2019autres donn\xe9es","Ricevuta registrata con altri dati","\u0427\u0435\u043a \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043d\u043e \u0437 \u0456\u043d\u0448\u0438\u043c\u0438 \u0434\u0430\u043d\u0438\u043c\u0438","Recibo registado com outros dados"],x.s)
C.aIo=w(["Same date and odometer","Ta sama data i stan licznika","Gleiches Datum und gleicher Kilometerstand","Rovnak\xfd d\xe1tum a stav po\u010d\xedtadla","Stejn\xe9 datum a stav tachometru","Azonos d\xe1tum \xe9s \xf3ra\xe1ll\xe1s","Aceea\u0219i dat\u0103 \u0219i acela\u0219i kilometraj","Misma fecha y kilometraje","M\xeame date et m\xeame kilom\xe9trage","Stessa data e stesso chilometraggio","\u0422\u0430 \u0441\u0430\u043c\u0430 \u0434\u0430\u0442\u0430 \u0456 \u043f\u0440\u043e\u0431\u0456\u0433","Mesma data e quilometragem"],x.s)
C.aox=w(["I confirm a separate purchase","Potwierdzam osobne tankowanie","Ich best\xe4tige einen weiteren Tankvorgang","Potvrdzujem \u010fal\u0161ie tankovanie","Potvrzuji dal\u0161\xed tankov\xe1n\xed","K\xfcl\xf6n tankol\xe1st igazolok","Confirm o alimentare separat\u0103","Confirmo otro repostaje","Je confirme un plein distinct","Confermo un rifornimento separato","\u041f\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0443\u044e \u043e\u043a\u0440\u0435\u043c\u0443 \u0437\u0430\u043f\u0440\u0430\u0432\u043a\u0443","Confirmo outro abastecimento"],x.s)
C.bas=w(["Full tank","Pe\u0142ny bak","Vollgetankt","Pln\xe1 n\xe1dr\u017e","Pln\xe1 n\xe1dr\u017e","Tele tank","Rezervor plin","Dep\xf3sito lleno","R\xe9servoir plein","Serbatoio pieno","\u041f\u043e\u0432\u043d\u0438\u0439 \u0431\u0430\u043a","Dep\xf3sito cheio"],x.s)
C.buc=w(["Partial fill","Dolewka","Teilbetankung","\u010ciasto\u010dn\xe9 tankovanie","\u010c\xe1ste\u010dn\xe9 tankov\xe1n\xed","R\xe9szleges tankol\xe1s","Alimentare par\u021bial\u0103","Repostaje parcial","Plein partiel","Rifornimento parziale","\u0427\u0430\u0441\u0442\u043a\u043e\u0432\u0430 \u0437\u0430\u043f\u0440\u0430\u0432\u043a\u0430","Abastecimento parcial"],x.s)
C.aOl=w(["Excluded","Pomini\u0119te","Ausgeschlossen","Vynechan\xe9","Vynechan\xe9","Kihagyva","Omise","Excluidos","Exclus","Esclusi","\u041f\u0440\u043e\u043f\u0443\u0449\u0435\u043d\u043e","Exclu\xeddos"],x.s)
C.b6C=w(["Retry the same batch","Pon\xf3w zapis tej samej partii","Denselben Stapel erneut speichern","Zopakova\u0165 t\xfa ist\xfa d\xe1vku","Opakovat stejnou d\xe1vku","Ugyanazon k\xf6teg \xfajrak\xfcld\xe9se","Re\xeencearc\u0103 acela\u0219i lot","Reintentar el mismo lote","R\xe9essayer le m\xeame lot","Riprova lo stesso lotto","\u041f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u0438 \u0442\u043e\u0439 \u0441\u0430\u043c\u0438\u0439 \u043f\u0430\u043a\u0435\u0442","Repetir o mesmo lote"],x.s)
C.ZE=new A.y(C.bOZ,[C.bsd,C.bcB,C.bh6,C.aXw,C.bvY,C.bl8,C.ber,C.aVc,C.bdn,C.bgi,C.bp_,C.aIo,C.aox,C.bas,C.buc,C.aOl,C.b6C],A.ak("y<d,w<d>>"))
C.bNY={columns:0,reference:1,duplicate:2,date:3,unit:4,number:5,currency:6,tank:7,vehicle:8,known:9,conflict:10,review:11,ready:12}
C.bXg=new A.cf(C.bNY,13,A.ak("cf<d>"))
C.c3m=new A.pO("YYYY-MM-DD \xb7 km / mi \xb7 l / gal_uk / gal_us",null,null,null,null,null,null,null,null,null,null)
C.c5R=new A.p("fuel-confirm",x.O)
C.c61=new A.p("fuel-csv-open",x.O)
C.c6d=new A.p("fuel-template",x.O)
C.caG=new A.p("fuel-check",x.O)
C.ccm=new A.p("trC_csv_preview",x.O)
C.ccn=new A.p("trC_csv_save",x.O)})()};
(a=>{a["Tdylsi7EseBRF3VbS1pS6DeOZww="]=a.current})($__dart_deferred_initializers__);