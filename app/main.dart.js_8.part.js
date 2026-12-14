((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
c3b(d){var x,w,v,u=A.bd(d.h(0,"rows")),t=A.bd(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.bo(y.j.a(d.h(0,"errors")));x.q();){w=x.gO()
v=J.aL(w)
s.push(new B.hS(A.bd(v.h(w,"row")),A.a4(v.h(w,"code"))))}return new B.Ey(u,t,s)},
c3c(d){return new B.aBn(d)},
a_V(){var x=0,w=A.n(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$a_V=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.f($.a52.de().D9(C.bjP,D.oj,!1,!0),$async$a_V)
case 3:n=e
m=n==null?null:J.qh(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.h(C.EV)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.pW(o)
o=new A.Jr(A.tL(r,"stream",y.K))
u=6
case 9:x=11
return A.f(o.q(),$async$a_V)
case 11:if(!e){x=10
break}p=o.gO()
if(J.bf(q)+J.bf(p)>1e6)throw A.h(C.EV)
J.du(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.f(o.bu(),$async$a_V)
case 12:x=s.pop()
break
case 8:v=q.r7()
x=1
break
case 5:o=m.c
v=o==null?A.a0(A.ah("File bytes unavailable")):o
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a_V,w)},
bF9(d,e){return B.cj0(d,e)},
cj0(d,e){var x=0,w=A.n(y.H)
var $async$bF9=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.f(new A.mh().nD(new Uint8Array(A.b6(D.bx.cT(e))),"text/csv","csv",D.ix,d),$async$bF9)
case 2:return A.l(null,w)}})
return A.m($async$bF9,w)},
c3a(d,e,f,g){return new B.uu(d,e,g,f,null)},
Ey:function Ey(d,e,f){this.a=d
this.b=e
this.c=f},
aBm:function aBm(){},
aBn:function aBn(d){this.a=d},
uu:function uu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
Vc:function Vc(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
bbG:function bbG(){},
bbI:function bbI(d){this.a=d},
bbJ:function bbJ(d,e,f){this.a=d
this.b=e
this.c=f},
bbH:function bbH(){},
bbK:function bbK(d,e){this.a=d
this.b=e},
bbL:function bbL(d){this.a=d},
bbM:function bbM(d){this.a=d},
bbB:function bbB(d){this.a=d},
bbC:function bbC(d,e){this.a=d
this.b=e},
bbD:function bbD(d){this.a=d},
bbE:function bbE(d){this.a=d},
bbF:function bbF(d){this.a=d},
bbO:function bbO(d){this.a=d},
bbN:function bbN(d,e){this.a=d
this.b=e},
bbP:function bbP(d){this.a=d},
bbQ:function bbQ(d,e){this.a=d
this.b=e},
c39(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return C.ad4
x=null
try{k=D.aR.d_(a2)
k=A.dk(k,"\r\n","\n")
x=A.dk(k,"\r","\n")}catch(j){if(y.Y.b(A.a6(j)))return C.ad6
else throw j}w=J.c_O(x,"\ufeff")?J.bG6(x,1):x
i=J.c_E(w,A.bz("[^\\s]",!0,!1))
if(i<0)return C.ad5
h=J.c_F(w,"\n",i)
k=h<0?null:h
v=D.o.p(J.c_P(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.lY(B.bO5(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.c_z(p,new B.aBj()))continue
if(s==null){a0=J.cT(p,new B.aBk(),f)
a1=A.P(a0,a0.$ti.i("ap.E"))
s=a1
a0=s
if(A.jx(a0,A.ad(a0).c).a!==J.bf(s)||!J.xl(s,D.i.gag(d))||J.qf(s,new B.aBl(a3))){r=A.b([new B.hS(q,"header")],g)
return new B.uw(D.hp,r)}continue}if(J.bf(u)+J.bf(t)===1000){r=A.b([new B.hS(q,"limit")],g)
return new B.uw(D.hp,r)}if(J.bf(p)!==J.bf(s))J.du(t,new B.hS(q,"columns"))
else{n=A.A(f,e)
J.c2(n,"row",q)
for(m=0;m<J.bf(p);++m)J.c2(n,J.I(s,m),D.o.X(J.I(p,m)))
J.du(u,n)}}}catch(j){r=A.a6(j)
if(r instanceof B.Wg){l=r
J.du(t,new B.hS(l.a,"quote"))}else throw j}if(J.bf(u)===0&&J.bf(t)===0)J.du(t,C.ad_)
return new B.uw(u,t)},
bO5(d,e){return new A.jh(B.c38(d,e),y.i)},
c38(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bO5(f,a0,a1){if(a0===1){t.push(a1)
v=u}for(;;)switch(v){case 0:i=y.s
h=A.b([],i)
g=new A.dF("")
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
g=new A.dF("")
v=k?8:9
break
case 8:v=10
return f.b=new A.a3(q,h),1
case 10:h=A.b([],i);++r
q=r
case 9:o=!1
v=6
break
case 7:if(o){if(m!==" "&&m!=="\t")throw A.h(B.bJc(q))}else{p=m==='"'
if(p){k=g.a
if(D.o.X(k.charCodeAt(0)==0?k:k).length!==0)throw A.h(B.bJc(q))
g=new A.dF("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.h(B.bJc(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.P(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.a3(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bJc(d){return new B.Wg(d)},
uv:function uv(d,e,f){this.c=d
this.a=e
this.b=f},
hS:function hS(d,e){this.a=d
this.b=e},
uw:function uw(d,e){this.a=d
this.b=e},
aBj:function aBj(){},
aBk:function aBk(){},
aBl:function aBl(d){this.a=d},
Wg:function Wg(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[12]
B.Ey.prototype={
gb8l(){var x=this.c
return"\ufeffrow,code\r\n"+new A.a7(x,new B.aBm(),A.ad(x).i("a7<1,d>")).bK(0,"\r\n")+"\r\n"}}
B.aBn.prototype={
JE(d,e,f,g){return this.bfo(d,e,f,g)},
bfn(d,e,f){return this.JE(d,e,f,null)},
bfo(d,e,f,g){var x=0,w=A.n(y.o),v,u=this,t
var $async$JE=A.j(function(h,i){if(h===1)return A.k(i,w)
for(;;)switch(x){case 0:x=3
return A.f(u.MB(d,e.b,g,f),$async$JE)
case 3:t=i
v=t==null?null:B.c3b(t)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$JE,w)},
MB(d,e,f,g){return this.aQ8(d,e,f,g)},
aQ8(d,e,f,g){var x=0,w=A.n(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$MB=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.f(s.a.$2("flotaryx_csv_import",A.E(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$MB)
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
if(A.bVN(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$MB,w)}}
B.uu.prototype={
V(){return new B.Vc(C.EK,D.hp)},
bf3(){return B.cgG().$0()},
zH(d,e){return B.cgH().$2(d,e)}}
B.Vc.prototype={
aaS(d){var x=this.a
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
aS0(){var x,w,v=$.D7(),u=J.f8(16,y.S)
for(x=0;x<16;++x)u[x]=v.qZ(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.a7(u,new B.bbG(),A.ad(u).i("a7<1,d>")).oC(0)
return D.o.a1(w,0,8)+"-"+D.o.a1(w,8,12)+"-"+D.o.a1(w,12,16)+"-"+D.o.a1(w,16,20)+"-"+D.o.dG(w,20)},
XS(){var x=this
x.e=D.hp
x.w=x.r=x.f=null},
Gm(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$Gm=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bbI(r))
u=4
x=7
return A.f(r.a.bf3(),$async$Gm)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaGj())
p=B.c39(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.f(l.e.bfn(l.c,r.d,p.a),$async$Gm)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.bbJ(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a6(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.bbK(r,n))}else if(r.c!=null)r.n(new B.bbL(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bbM(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Gm,w)},
Ml(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$Ml=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bbB(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.f(o.JE(p,n,m,l),$async$Ml)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.bbC(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.bbD(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bbE(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ml,w)},
EY(d,e){return this.aI3(d,e)},
aI3(d,e){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r
var $async$EY=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.f(t.a.zH(d,e),$async$EY)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.bbF(t))
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$EY,w)},
D(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.c9(p,p,!0,p,p,p,p,p,p,p,A.c(A.M("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.M("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.as(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.M("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.ca(A.c(A.M("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),C.EK,x),A.ca(A.c(A.M("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),C.ad3,x)],y.C)
k=A.cv(j,k,!1,p,w,p,q.x?p:new B.bbO(q),p,p,p,x)
j=A.c(A.M("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.bbP(q)
x=A.e6(A.c(A.M("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaVP()
w=A.b([k,D.b7,j,D.ao,A.dt(D.aI,A.b([x,A.bi(A.c(A.M("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),C.bXu,w,p)],m),D.b4,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([D.ex,A.b4(p,p,p,A.c(k>0?A.D0(A.M("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.E(["value1",k],j,x)):A.D0(A.M("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.E(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.T,p)],m)
for(v=o.c,u=A.io(v,0,A.tL(50,"count",y.S),A.ad(v).c),t=u.$ti,u=new A.bs(u,u.gt(0),t.i("bs<ap.E>")),t=t.i("ap.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.aa(C.abH,A.c(r===0?q.aaS(s):A.D0(A.M("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.E(["value1",r,"value2",q.aaS(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.bbQ(q,o)
m.push(A.b7(A.c(A.M("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaF8()
m.push(A.bi(A.c(A.M("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),C.bXv,k,p))}D.i.M(w,m)}D.i.M(l,w)}if(q.x)l.push(A.a7k(A.M("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.b4(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.T,p))
return A.bS(n,p,A.dZ(!0,A.bE(new A.cC(D.Cc,A.c3(l,p,p,D.cl,p,p,!1),p),p,p),!0,!1,D.a5,!0,!0),p,p)}}
B.uv.prototype={
H(){return"FleetCsvKind."+this.b}}
B.hS.prototype={}
B.uw.prototype={}
B.Wg.prototype={$ibv:1}
var z=a.updateTypes(["F<~>()","d(hS)","~()","v(hS,hS)","~(uv?)","F<cX?>()","F<~>(d,d)"])
B.aBm.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.bbG.prototype={
$1(d){return D.o.d4(D.h.iz(d,16),2,"0")},
$S:49}
B.bbI.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bbJ.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aS0()
s=s.length
t=A.P(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.tT(x,w)
x=x
J.Kd(x,new B.bbH())
u.f=new B.Ey(s,0,x)},
$S:0}
B.bbH.prototype={
$2(d,e){return D.h.cF(d.a,e.a)},
$S:z+3}
B.bbK.prototype={
$0(){var x=this.a
x.XS()
x.f=new B.Ey(0,0,A.b([new B.hS(0,this.b.gqX()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.bbL.prototype={
$0(){var x=this.a
return x.w=A.M("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.bbM.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bbB.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bbC.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.bbD.prototype={
$0(){var x=this.a
return x.w=A.M("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.bbE.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bbF.prototype={
$0(){var x=this.a
return x.w=A.M("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.bbO.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.bbN(x,d))}},
$S:z+4}
B.bbN.prototype={
$0(){var x=this.a
x.d=this.b
x.XS()},
$S:0}
B.bbP.prototype={
$0(){var x=this.a,w=x.d
return x.EY("flotaryx_"+w.b,"\ufeff"+D.i.bK(w.c,",")+"\r\n")},
$S:0}
B.bbQ.prototype={
$0(){return this.a.EY("flotaryx_csv_errors",this.b.gb8l())},
$S:0}
B.aBj.prototype={
$1(d){return D.o.X(d).length===0},
$S:12}
B.aBk.prototype={
$1(d){return D.o.X(d).toLowerCase()},
$S:19}
B.aBl.prototype={
$1(d){return!D.i.p(this.a.c,d)},
$S:12};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"cgG","a_V",5)
w(B,"cgH","bF9",6)
var u
v(u=B.Vc.prototype,"gaGj","XS",2)
v(u,"gaVP","Gm",0)
v(u,"gaF8","Ml",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.X,[B.Ey,B.aBn,B.hS,B.uw,B.Wg])
x(A.jT,[B.aBm,B.bbG,B.bbO,B.aBj,B.aBk,B.aBl])
w(B.uu,A.S)
w(B.Vc,A.U)
x(A.ud,[B.bbI,B.bbJ,B.bbK,B.bbL,B.bbM,B.bbB,B.bbC,B.bbD,B.bbE,B.bbF,B.bbN,B.bbP,B.bbQ])
w(B.bbH,A.DT)
w(B.uv,A.Ij)})()
A.Za(b.typeUniverse,JSON.parse('{"uu":{"S":[],"i":[]},"Vc":{"U":["uu"]},"Wg":{"bv":[]}}'))
var y=(function rtii(){var x=A.ag
return{m:x("hS"),R:x("uv"),Y:x("an"),C:x("C<bB<uv>>"),l:x("C<hS>"),t:x("C<af<d,@>>"),s:x("C<d>"),a:x("C<cX>"),p:x("C<i>"),j:x("H<@>"),K:x("X"),N:x("d"),O:x("D<d>"),i:x("jh<+(v,H<d>)>"),z:x("@"),S:x("v"),o:x("Ey?"),h:x("af<d,@>?"),T:x("af<@,@>?"),X:x("X?"),D:x("cX?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.abH=new A.aC(0,4,0,4)
C.ad_=new B.hS(0,"empty")
C.bkh=x(["name","email","phone","employee_reference"],y.s)
C.ad3=new B.uv(C.bkh,1,"drivers")
C.ajH=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
C.EK=new B.uv(C.ajH,0,"vehicles")
C.ad0=new B.hS(0,"limit")
C.b7A=x([C.ad0],y.l)
C.ad4=new B.uw(D.hp,C.b7A)
C.ad2=new B.hS(1,"header")
C.b7C=x([C.ad2],y.l)
C.ad5=new B.uw(D.hp,C.b7C)
C.ad1=new B.hS(0,"utf8")
C.b7B=x([C.ad1],y.l)
C.ad6=new B.uw(D.hp,C.b7B)
C.EV=new A.an("limit",null,null)
C.bjP=x(["csv"],y.s)
C.bXu=new A.D("trC_csv_preview",y.O)
C.bXv=new A.D("trC_csv_save",y.O)})()};
(a=>{a["HLpBHAIf8ZJKGEKlD21Yb5RiYcM="]=a.current})($__dart_deferred_initializers__);