((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
c0e(d){var x,w,v,u=A.bd(d.h(0,"rows")),t=A.bd(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.bn(y.j.a(d.h(0,"errors")));x.q();){w=x.gO()
v=J.aQ(w)
s.push(new B.hN(A.bd(v.h(w,"row")),A.a5(v.h(w,"code"))))}return new B.E8(u,t,s)},
c0f(d){return new B.aAB(d)},
a_n(){var x=0,w=A.o(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$a_n=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.h($.aAl.dg().Jb(C.bhY,D.o3,!1,!0),$async$a_n)
case 3:n=e
m=n==null?null:J.x5(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.f(C.Dp)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.pL(o)
o=new A.J0(A.ty(r,"stream",y.K))
u=6
case 9:x=11
return A.h(o.q(),$async$a_n)
case 11:if(!e){x=10
break}p=o.gO()
if(J.be(q)+J.be(p)>1e6)throw A.f(C.Dp)
J.ds(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.h(o.bE(),$async$a_n)
case 12:x=s.pop()
break
case 8:v=q.r0()
x=1
break
case 5:o=m.c
v=o==null?A.a_(A.ai("File bytes unavailable")):o
x=1
break
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$a_n,w)},
bCt(d,e){return B.cfN(d,e)},
cfN(d,e){var x=0,w=A.o(y.H)
var $async$bCt=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:x=2
return A.h(new A.oQ().nC(new Uint8Array(A.b5(D.bz.cX(e))),"text/csv","csv",D.iu,d),$async$bCt)
case 2:return A.m(null,w)}})
return A.n($async$bCt,w)},
c0d(d,e,f,g){return new B.ue(d,e,g,f,null)},
E8:function E8(d,e,f){this.a=d
this.b=e
this.c=f},
aAA:function aAA(){},
aAB:function aAB(d){this.a=d},
ue:function ue(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
UI:function UI(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
b9I:function b9I(){},
b9K:function b9K(d){this.a=d},
b9L:function b9L(d,e,f){this.a=d
this.b=e
this.c=f},
b9J:function b9J(){},
b9M:function b9M(d,e){this.a=d
this.b=e},
b9N:function b9N(d){this.a=d},
b9O:function b9O(d){this.a=d},
b9D:function b9D(d){this.a=d},
b9E:function b9E(d,e){this.a=d
this.b=e},
b9F:function b9F(d){this.a=d},
b9G:function b9G(d){this.a=d},
b9H:function b9H(d){this.a=d},
b9Q:function b9Q(d){this.a=d},
b9P:function b9P(d,e){this.a=d
this.b=e},
b9R:function b9R(d){this.a=d},
b9S:function b9S(d,e){this.a=d
this.b=e},
c0c(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return C.abp
x=null
try{k=D.aN.cY(a2)
k=A.dS(k,"\r\n","\n")
x=A.dS(k,"\r","\n")}catch(j){if(y.Y.b(A.a6(j)))return C.abr
else throw j}w=J.bXS(x,"\ufeff")?J.bDo(x,1):x
i=J.bXI(w,A.bG("[^\\s]",!0,!1))
if(i<0)return C.abq
h=J.bXJ(w,"\n",i)
k=h<0?null:h
v=D.o.p(J.bXT(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.lV(B.bLl(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.bXD(p,new B.aAx()))continue
if(s==null){a0=J.cR(p,new B.aAy(),f)
a1=A.Q(a0,a0.$ti.i("ar.E"))
s=a1
a0=s
if(A.ju(a0,A.ad(a0).c).a!==J.be(s)||!J.x4(s,D.j.gaf(d))||J.JM(s,new B.aAz(a3))){r=A.b([new B.hN(q,"header")],g)
return new B.ug(D.hn,r)}continue}if(J.be(u)+J.be(t)===1000){r=A.b([new B.hN(q,"limit")],g)
return new B.ug(D.hn,r)}if(J.be(p)!==J.be(s))J.ds(t,new B.hN(q,"columns"))
else{n=A.z(f,e)
J.co(n,"row",q)
for(m=0;m<J.be(p);++m)J.co(n,J.G(s,m),D.o.X(J.G(p,m)))
J.ds(u,n)}}}catch(j){r=A.a6(j)
if(r instanceof B.VL){l=r
J.ds(t,new B.hN(l.a,"quote"))}else throw j}if(J.be(u)===0&&J.be(t)===0)J.ds(t,C.abk)
return new B.ug(u,t)},
bLl(d,e){return new A.jd(B.c0b(d,e),y.i)},
c0b(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bLl(f,a0,a1){if(a0===1){t.push(a1)
v=u}for(;;)switch(v){case 0:i=y.s
h=A.b([],i)
g=new A.dA("")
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
g=new A.dA("")
v=k?8:9
break
case 8:v=10
return f.b=new A.a3(q,h),1
case 10:h=A.b([],i);++r
q=r
case 9:o=!1
v=6
break
case 7:if(o){if(m!==" "&&m!=="\t")throw A.f(B.bGw(q))}else{p=m==='"'
if(p){k=g.a
if(D.o.X(k.charCodeAt(0)==0?k:k).length!==0)throw A.f(B.bGw(q))
g=new A.dA("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.f(B.bGw(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.Q(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.a3(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bGw(d){return new B.VL(d)},
uf:function uf(d,e,f){this.c=d
this.a=e
this.b=f},
hN:function hN(d,e){this.a=d
this.b=e},
ug:function ug(d,e){this.a=d
this.b=e},
aAx:function aAx(){},
aAy:function aAy(){},
aAz:function aAz(d){this.a=d},
VL:function VL(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[9]
B.E8.prototype={
gb76(){var x=this.c
return"\ufeffrow,code\r\n"+new A.a8(x,new B.aAA(),A.ad(x).i("a8<1,d>")).bV(0,"\r\n")+"\r\n"}}
B.aAB.prototype={
Jg(d,e,f,g){return this.be4(d,e,f,g)},
be3(d,e,f){return this.Jg(d,e,f,null)},
be4(d,e,f,g){var x=0,w=A.o(y.o),v,u=this,t
var $async$Jg=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:x=3
return A.h(u.M8(d,e.b,g,f),$async$Jg)
case 3:t=i
v=t==null?null:B.c0e(t)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$Jg,w)},
M8(d,e,f,g){return this.aP8(d,e,f,g)},
aP8(d,e,f,g){var x=0,w=A.o(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$M8=A.k(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.h(s.a.$2("flotaryx_csv_import",A.D(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$M8)
case 7:r=i
n=y.T.a(r)
p=n==null?null:n.dA(0,p,o)
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.a6(l)
if(A.bSS(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$M8,w)}}
B.ue.prototype={
V(){return new B.UI(C.De,D.hn)},
bdL(){return B.cdw().$0()},
zw(d,e){return B.cdx().$2(d,e)}}
B.UI.prototype={
aac(d){var x=this.a
switch(d){case"limit":x=A.L("The file size or row limit was exceeded.","Przekroczono limit rozmiaru lub liczby wierszy.",x.d)
break
case"utf8":x=A.L("Save the file as UTF-8.","Zapisz plik w kodowaniu UTF-8.",x.d)
break
case"header":x=A.L("Check the headers against the template.","Sprawd\u017a nag\u0142\xf3wki wed\u0142ug szablonu.",x.d)
break
case"columns":x=A.L("Incorrect number of columns.","Nieprawid\u0142owa liczba kolumn.",x.d)
break
case"quote":x=A.L("Invalid quoting.","Nieprawid\u0142owe cudzys\u0142owy.",x.d)
break
case"empty":x=A.L("The file contains no data.","Plik nie zawiera danych.",x.d)
break
case"invalid_row":x=A.L("Invalid row.","Nieprawid\u0142owy wiersz.",x.d)
break
case"registration":x=A.L("Invalid registration.","Nieprawid\u0142owa rejestracja.",x.d)
break
case"vin":x=A.L("Enter a 17-character VIN without I, O or Q.","VIN musi mie\u0107 17 znak\xf3w bez I, O i Q.",x.d)
break
case"vehicle_fields":x=A.L("Make or model is too long.","Marka lub model s\u0105 za d\u0142ugie.",x.d)
break
case"date":x=A.L("Enter a valid YYYY-MM-DD date.","U\u017cyj poprawnej daty RRRR-MM-DD.",x.d)
break
case"duplicate_registration":x=A.L("Duplicate registration.","Powt\xf3rzony numer rejestracyjny.",x.d)
break
case"duplicate_vin":x=A.L("Duplicate VIN.","Powt\xf3rzony VIN.",x.d)
break
case"driver_name":x=A.L("Enter the driver\u2019s name.","Podaj imi\u0119 i nazwisko kierowcy.",x.d)
break
case"email":x=A.L("Invalid email address.","Nieprawid\u0142owy adres e-mail.",x.d)
break
case"duplicate_email":x=A.L("Duplicate email address.","Powt\xf3rzony adres e-mail.",x.d)
break
case"driver_fields":x=A.L("Phone or employee reference is too long.","Telefon lub numer pracownika s\u0105 za d\u0142ugie.",x.d)
break
case"vehicle_plan_limit":x=A.L("This import exceeds your plan\u2019s vehicle limit.","Import przekracza limit pojazd\xf3w w planie.",x.d)
break
default:x=A.L("Invalid value.","Nieprawid\u0142owa warto\u015b\u0107.",x.d)
break}return x},
aQX(){var x,w,v=$.JI(),u=J.fe(16,y.S)
for(x=0;x<16;++x)u[x]=v.tH(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.a8(u,new B.b9I(),A.ad(u).i("a8<1,d>")).pC(0)
return D.o.a2(w,0,8)+"-"+D.o.a2(w,8,12)+"-"+D.o.a2(w,12,16)+"-"+D.o.a2(w,16,20)+"-"+D.o.dF(w,20)},
Xh(){var x=this
x.e=D.hn
x.w=x.r=x.f=null},
G_(){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$G_=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.b9K(r))
u=4
x=7
return A.h(r.a.bdL(),$async$G_)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaFk())
p=B.c0c(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.h(l.e.be3(l.c,r.d,p.a),$async$G_)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.b9L(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a6(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.b9M(r,n))}else if(r.c!=null)r.n(new B.b9N(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b9O(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$G_,w)},
LT(){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$LT=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.b9D(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.h(o.Jg(p,n,m,l),$async$LT)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.b9E(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.b9F(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b9G(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$LT,w)},
EB(d,e){return this.aH4(d,e)},
aH4(d,e){var x=0,w=A.o(y.H),v=1,u=[],t=this,s,r
var $async$EB=A.k(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.h(t.a.zw(d,e),$async$EB)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.b9H(t))
x=5
break
case 2:x=1
break
case 5:return A.m(null,w)
case 1:return A.l(u.at(-1),w)}})
return A.n($async$EB,w)},
D(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.cm(p,p,!0,p,p,p,p,p,p,p,A.c(A.L("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.L("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.au(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.L("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.c5(A.c(A.L("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),C.De,x),A.c5(A.c(A.L("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),C.abo,x)],y.C)
k=A.cx(j,k,!1,p,w,p,q.x?p:new B.b9Q(q),p,p,p,x)
j=A.c(A.L("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.b9R(q)
x=A.e3(A.c(A.L("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaUE()
w=A.b([k,D.b3,j,D.ao,A.db(A.b([x,A.bh(A.c(A.L("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),C.bTF,w,p)],m),D.b7,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([D.es,A.b8(p,p,p,A.c(k>0?A.CF(A.L("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.D(["value1",k],j,x)):A.CF(A.L("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.D(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.V,p)],m)
for(v=o.c,u=A.ik(v,0,A.ty(50,"count",y.S),A.ad(v).c),t=u.$ti,u=new A.br(u,u.gu(0),t.i("br<ar.E>")),t=t.i("ar.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.ac(C.aa4,A.c(r===0?q.aac(s):A.CF(A.L("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.D(["value1",r,"value2",q.aac(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.b9S(q,o)
m.push(A.bc(A.c(A.L("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaEa()
m.push(A.bh(A.c(A.L("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),C.bTG,k,p))}D.j.M(w,m)}D.j.M(l,w)}if(q.x)l.push(A.a6L(A.L("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.b8(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.V,p))
return A.bV(n,p,A.ed(!0,A.bC(new A.cJ(D.AJ,A.cb(l,p,p,D.cj,p,p,!1),p),p,p),!0,!1,D.a4,!0,!0),p,p)}}
B.uf.prototype={
I(){return"FleetCsvKind."+this.b}}
B.hN.prototype={}
B.ug.prototype={}
B.VL.prototype={$ibu:1}
var z=a.updateTypes(["H<~>()","d(hN)","~()","v(hN,hN)","~(uf?)","H<dj?>()","H<~>(d,d)"])
B.aAA.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.b9I.prototype={
$1(d){return D.o.dh(D.h.iO(d,16),2,"0")},
$S:64}
B.b9K.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.b9L.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aQX()
s=s.length
t=A.Q(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.x2(x,w)
x=x
J.JQ(x,new B.b9J())
u.f=new B.E8(s,0,x)},
$S:0}
B.b9J.prototype={
$2(d,e){return D.h.cD(d.a,e.a)},
$S:z+3}
B.b9M.prototype={
$0(){var x=this.a
x.Xh()
x.f=new B.E8(0,0,A.b([new B.hN(0,this.b.gqQ()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.b9N.prototype={
$0(){var x=this.a
return x.w=A.L("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.b9O.prototype={
$0(){return this.a.x=!1},
$S:0}
B.b9D.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.b9E.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.b9F.prototype={
$0(){var x=this.a
return x.w=A.L("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.b9G.prototype={
$0(){return this.a.x=!1},
$S:0}
B.b9H.prototype={
$0(){var x=this.a
return x.w=A.L("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.b9Q.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.b9P(x,d))}},
$S:z+4}
B.b9P.prototype={
$0(){var x=this.a
x.d=this.b
x.Xh()},
$S:0}
B.b9R.prototype={
$0(){var x=this.a,w=x.d
return x.EB("flotaryx_"+w.b,"\ufeff"+D.j.bV(w.c,",")+"\r\n")},
$S:0}
B.b9S.prototype={
$0(){return this.a.EB("flotaryx_csv_errors",this.b.gb76())},
$S:0}
B.aAx.prototype={
$1(d){return D.o.X(d).length===0},
$S:12}
B.aAy.prototype={
$1(d){return D.o.X(d).toLowerCase()},
$S:23}
B.aAz.prototype={
$1(d){return!D.j.p(this.a.c,d)},
$S:12};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"cdw","a_n",5)
w(B,"cdx","bCt",6)
var u
v(u=B.UI.prototype,"gaFk","Xh",2)
v(u,"gaUE","G_",0)
v(u,"gaEa","LT",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[B.E8,B.aAB,B.hN,B.ug,B.VL])
x(A.l8,[B.aAA,B.b9I,B.b9Q,B.aAx,B.aAy,B.aAz])
w(B.ue,A.S)
w(B.UI,A.U)
x(A.xC,[B.b9K,B.b9L,B.b9M,B.b9N,B.b9O,B.b9D,B.b9E,B.b9F,B.b9G,B.b9H,B.b9P,B.b9R,B.b9S])
w(B.b9J,A.Dw)
w(B.uf,A.HT)})()
A.aq2(b.typeUniverse,JSON.parse('{"ue":{"S":[],"i":[]},"UI":{"U":["ue"]},"VL":{"bu":[]}}'))
var y=(function rtii(){var x=A.af
return{m:x("hN"),R:x("uf"),Y:x("at"),C:x("B<bF<uf>>"),l:x("B<hN>"),t:x("B<ag<d,@>>"),s:x("B<d>"),a:x("B<dj>"),p:x("B<i>"),j:x("I<@>"),K:x("Y"),N:x("d"),O:x("F<d>"),i:x("jd<+(v,I<d>)>"),z:x("@"),S:x("v"),o:x("E8?"),h:x("ag<d,@>?"),T:x("ag<@,@>?"),X:x("Y?"),D:x("dj?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.aa4=new A.aC(0,4,0,4)
C.abk=new B.hN(0,"empty")
C.biq=x(["name","email","phone","employee_reference"],y.s)
C.abo=new B.uf(C.biq,1,"drivers")
C.ahQ=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
C.De=new B.uf(C.ahQ,0,"vehicles")
C.abl=new B.hN(0,"limit")
C.b5K=x([C.abl],y.l)
C.abp=new B.ug(D.hn,C.b5K)
C.abn=new B.hN(1,"header")
C.b5M=x([C.abn],y.l)
C.abq=new B.ug(D.hn,C.b5M)
C.abm=new B.hN(0,"utf8")
C.b5L=x([C.abm],y.l)
C.abr=new B.ug(D.hn,C.b5L)
C.Dp=new A.at("limit",null,null)
C.bhY=x(["csv"],y.s)
C.bTF=new A.F("trC_csv_preview",y.O)
C.bTG=new A.F("trC_csv_save",y.O)})()};
(a=>{a["9TKEvaWk5Ud0VYoJP+tMO7zSY8I="]=a.current})($__dart_deferred_initializers__);