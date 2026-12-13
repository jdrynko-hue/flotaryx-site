((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bZz(d){var x,w,v,u=A.bq(d.h(0,"rows")),t=A.bq(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.br(y.j.a(d.h(0,"errors")));x.q();){w=x.gO()
v=J.aS(w)
s.push(new B.hJ(A.bq(v.h(w,"row")),A.a4(v.h(w,"code"))))}return new B.DP(u,t,s)},
bZA(d){return new B.aA6(d)},
a__(){var x=0,w=A.o(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$a__=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.h($.azR.de().J1(C.bha,D.o1,!1,!0),$async$a__)
case 3:n=e
m=n==null?null:J.wR(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.f(C.Db)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.pC(o)
o=new A.IH(A.tm(r,"stream",y.K))
u=6
case 9:x=11
return A.h(o.q(),$async$a__)
case 11:if(!e){x=10
break}p=o.gO()
if(J.bb(q)+J.bb(p)>1e6)throw A.f(C.Db)
J.dv(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.h(o.bE(),$async$a__)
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
return A.n($async$a__,w)},
bAQ(d,e){return B.ce2(d,e)},
ce2(d,e){var x=0,w=A.o(y.H)
var $async$bAQ=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:x=2
return A.h(new A.oI().nC(new Uint8Array(A.b5(D.bz.cX(e))),"text/csv","csv",D.ip,d),$async$bAQ)
case 2:return A.m(null,w)}})
return A.n($async$bAQ,w)},
bZy(d,e,f,g){return new B.u1(d,e,g,f,null)},
DP:function DP(d,e,f){this.a=d
this.b=e
this.c=f},
aA5:function aA5(){},
aA6:function aA6(d){this.a=d},
u1:function u1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
Um:function Um(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
b96:function b96(){},
b98:function b98(d){this.a=d},
b99:function b99(d,e,f){this.a=d
this.b=e
this.c=f},
b97:function b97(){},
b9a:function b9a(d,e){this.a=d
this.b=e},
b9b:function b9b(d){this.a=d},
b9c:function b9c(d){this.a=d},
b91:function b91(d){this.a=d},
b92:function b92(d,e){this.a=d
this.b=e},
b93:function b93(d){this.a=d},
b94:function b94(d){this.a=d},
b95:function b95(d){this.a=d},
b9e:function b9e(d){this.a=d},
b9d:function b9d(d,e){this.a=d
this.b=e},
b9f:function b9f(d){this.a=d},
b9g:function b9g(d,e){this.a=d
this.b=e},
bZx(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return C.aaX
x=null
try{k=D.aM.cY(a2)
k=A.dS(k,"\r\n","\n")
x=A.dS(k,"\r","\n")}catch(j){if(y.Y.b(A.a5(j)))return C.aaZ
else throw j}w=J.bWa(x,"\ufeff")?J.bBK(x,1):x
i=J.bW0(w,A.bI("[^\\s]",!0,!1))
if(i<0)return C.aaY
h=J.bW1(w,"\n",i)
k=h<0?null:h
v=D.o.p(J.bWb(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.lQ(B.bJH(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.bVW(p,new B.aA2()))continue
if(s==null){a0=J.cT(p,new B.aA3(),f)
a1=A.Q(a0,a0.$ti.i("ar.E"))
s=a1
a0=s
if(A.jr(a0,A.ab(a0).c).a!==J.bb(s)||!J.wQ(s,D.l.gag(d))||J.Js(s,new B.aA4(a3))){r=A.b([new B.hJ(q,"header")],g)
return new B.u3(D.hi,r)}continue}if(J.bb(u)+J.bb(t)===1000){r=A.b([new B.hJ(q,"limit")],g)
return new B.u3(D.hi,r)}if(J.bb(p)!==J.bb(s))J.dv(t,new B.hJ(q,"columns"))
else{n=A.z(f,e)
J.cm(n,"row",q)
for(m=0;m<J.bb(p);++m)J.cm(n,J.E(s,m),D.o.Z(J.E(p,m)))
J.dv(u,n)}}}catch(j){r=A.a5(j)
if(r instanceof B.Vn){l=r
J.dv(t,new B.hJ(l.a,"quote"))}else throw j}if(J.bb(u)===0&&J.bb(t)===0)J.dv(t,C.aaS)
return new B.u3(u,t)},
bJH(d,e){return new A.ja(B.bZw(d,e),y.i)},
bZw(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bJH(f,a0,a1){if(a0===1){t.push(a1)
v=u}for(;;)switch(v){case 0:i=y.s
h=A.b([],i)
g=new A.dz("")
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
g=new A.dz("")
v=k?8:9
break
case 8:v=10
return f.b=new A.ae(q,h),1
case 10:h=A.b([],i);++r
q=r
case 9:o=!1
v=6
break
case 7:if(o){if(m!==" "&&m!=="\t")throw A.f(B.bEQ(q))}else{p=m==='"'
if(p){k=g.a
if(D.o.Z(k.charCodeAt(0)==0?k:k).length!==0)throw A.f(B.bEQ(q))
g=new A.dz("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.f(B.bEQ(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.Q(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.ae(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bEQ(d){return new B.Vn(d)},
u2:function u2(d,e,f){this.c=d
this.a=e
this.b=f},
hJ:function hJ(d,e){this.a=d
this.b=e},
u3:function u3(d,e){this.a=d
this.b=e},
aA2:function aA2(){},
aA3:function aA3(){},
aA4:function aA4(d){this.a=d},
Vn:function Vn(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[9]
B.DP.prototype={
gb6t(){var x=this.c
return"\ufeffrow,code\r\n"+new A.a7(x,new B.aA5(),A.ab(x).i("a7<1,e>")).c6(0,"\r\n")+"\r\n"}}
B.aA6.prototype={
J6(d,e,f,g){return this.bdp(d,e,f,g)},
bdo(d,e,f){return this.J6(d,e,f,null)},
bdp(d,e,f,g){var x=0,w=A.o(y.o),v,u=this,t
var $async$J6=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:x=3
return A.h(u.LU(d,e.b,g,f),$async$J6)
case 3:t=i
v=t==null?null:B.bZz(t)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$J6,w)},
LU(d,e,f,g){return this.aOE(d,e,f,g)},
aOE(d,e,f,g){var x=0,w=A.o(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$LU=A.k(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.h(s.a.$2("flotaryx_csv_import",A.F(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$LU)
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
if(A.bRa(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$LU,w)}}
B.u1.prototype={
V(){return new B.Um(C.D2,D.hi)},
bd5(){return B.cbO().$0()},
zs(d,e){return B.cbP().$2(d,e)}}
B.Um.prototype={
a9V(d){var x=this.a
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
aQs(){var x,w,v=$.Jo(),u=J.fc(16,y.S)
for(x=0;x<16;++x)u[x]=v.tE(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.a7(u,new B.b96(),A.ab(u).i("a7<1,e>")).pC(0)
return D.o.a2(w,0,8)+"-"+D.o.a2(w,8,12)+"-"+D.o.a2(w,12,16)+"-"+D.o.a2(w,16,20)+"-"+D.o.dF(w,20)},
X_(){var x=this
x.e=D.hi
x.w=x.r=x.f=null},
FR(){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$FR=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.b98(r))
u=4
x=7
return A.h(r.a.bd5(),$async$FR)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaEU())
p=B.bZx(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.h(l.e.bdo(l.c,r.d,p.a),$async$FR)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.b99(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a5(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.b9a(r,n))}else if(r.c!=null)r.n(new B.b9b(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b9c(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$FR,w)},
LF(){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$LF=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.b91(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.h(o.J6(p,n,m,l),$async$LF)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.b92(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.b93(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b94(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$LF,w)},
Eu(d,e){return this.aGE(d,e)},
aGE(d,e){var x=0,w=A.o(y.H),v=1,u=[],t=this,s,r
var $async$Eu=A.k(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.h(t.a.zs(d,e),$async$Eu)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.b95(t))
x=5
break
case 2:x=1
break
case 5:return A.m(null,w)
case 1:return A.l(u.at(-1),w)}})
return A.n($async$Eu,w)},
D(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.cr(p,p,!0,p,p,p,p,p,p,p,A.c(A.L("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.L("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.av(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.L("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.c3(A.c(A.L("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),C.D2,x),A.c3(A.c(A.L("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),C.aaW,x)],y.C)
k=A.cy(j,k,!1,p,w,p,q.x?p:new B.b9e(q),p,p,p,x)
j=A.c(A.L("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.b9f(q)
x=A.dZ(A.c(A.L("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaU9()
w=A.b([k,D.b5,j,D.an,A.df(A.b([x,A.bm(A.c(A.L("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),C.bRJ,w,p)],m),D.b7,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([D.eq,A.b7(p,p,p,A.c(k>0?A.Cn(A.L("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.F(["value1",k],j,x)):A.Cn(A.L("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.F(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.U,p)],m)
for(v=o.c,u=A.id(v,0,A.tm(50,"count",y.S),A.ab(v).c),t=u.$ti,u=new A.bn(u,u.gu(0),t.i("bn<ar.E>")),t=t.i("ar.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.ac(C.a9F,A.c(r===0?q.a9V(s):A.Cn(A.L("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.F(["value1",r,"value2",q.a9V(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.b9g(q,o)
m.push(A.bc(A.c(A.L("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaDK()
m.push(A.bm(A.c(A.L("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),C.bRK,k,p))}D.l.M(w,m)}D.l.M(l,w)}if(q.x)l.push(A.a6g(A.L("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.b7(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.U,p))
return A.bW(n,p,A.ep(!0,A.bB(new A.cN(D.Ay,A.cf(l,p,p,D.ci,p,p,!1),p),p,p),!0,!1,D.a6,!0,!0),p,p)}}
B.u2.prototype={
I(){return"FleetCsvKind."+this.b}}
B.hJ.prototype={}
B.u3.prototype={}
B.Vn.prototype={$iby:1}
var z=a.updateTypes(["H<~>()","e(hJ)","~()","v(hJ,hJ)","~(u2?)","H<du?>()","H<~>(e,e)"])
B.aA5.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.b96.prototype={
$1(d){return D.o.dE(D.h.iN(d,16),2,"0")},
$S:64}
B.b98.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.b99.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aQs()
s=s.length
t=A.Q(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.wO(x,w)
x=x
J.Jw(x,new B.b97())
u.f=new B.DP(s,0,x)},
$S:0}
B.b97.prototype={
$2(d,e){return D.h.cD(d.a,e.a)},
$S:z+3}
B.b9a.prototype={
$0(){var x=this.a
x.X_()
x.f=new B.DP(0,0,A.b([new B.hJ(0,this.b.gqQ()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.b9b.prototype={
$0(){var x=this.a
return x.w=A.L("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.b9c.prototype={
$0(){return this.a.x=!1},
$S:0}
B.b91.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.b92.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.b93.prototype={
$0(){var x=this.a
return x.w=A.L("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.b94.prototype={
$0(){return this.a.x=!1},
$S:0}
B.b95.prototype={
$0(){var x=this.a
return x.w=A.L("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.b9e.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.b9d(x,d))}},
$S:z+4}
B.b9d.prototype={
$0(){var x=this.a
x.d=this.b
x.X_()},
$S:0}
B.b9f.prototype={
$0(){var x=this.a,w=x.d
return x.Eu("flotaryx_"+w.b,"\ufeff"+D.l.c6(w.c,",")+"\r\n")},
$S:0}
B.b9g.prototype={
$0(){return this.a.Eu("flotaryx_csv_errors",this.b.gb6t())},
$S:0}
B.aA2.prototype={
$1(d){return D.o.Z(d).length===0},
$S:11}
B.aA3.prototype={
$1(d){return D.o.Z(d).toLowerCase()},
$S:27}
B.aA4.prototype={
$1(d){return!D.l.p(this.a.c,d)},
$S:11};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"cbO","a__",5)
w(B,"cbP","bAQ",6)
var u
v(u=B.Um.prototype,"gaEU","X_",2)
v(u,"gaU9","FR",0)
v(u,"gaDK","LF",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[B.DP,B.aA6,B.hJ,B.u3,B.Vn])
x(A.l3,[B.aA5,B.b96,B.b9e,B.aA2,B.aA3,B.aA4])
w(B.u1,A.R)
w(B.Um,A.T)
x(A.xk,[B.b98,B.b99,B.b9a,B.b9b,B.b9c,B.b91,B.b92,B.b93,B.b94,B.b95,B.b9d,B.b9f,B.b9g])
w(B.b97,A.Dc)
w(B.u2,A.Hz)})()
A.apy(b.typeUniverse,JSON.parse('{"u1":{"R":[],"i":[]},"Um":{"T":["u1"]},"Vn":{"by":[]}}'))
var y=(function rtii(){var x=A.ah
return{m:x("hJ"),R:x("u2"),Y:x("ax"),C:x("B<bF<u2>>"),l:x("B<hJ>"),t:x("B<ai<e,@>>"),s:x("B<e>"),a:x("B<du>"),p:x("B<i>"),j:x("G<@>"),K:x("Y"),N:x("e"),O:x("I<e>"),i:x("ja<+(v,G<e>)>"),z:x("@"),S:x("v"),o:x("DP?"),h:x("ai<e,@>?"),T:x("ai<@,@>?"),X:x("Y?"),D:x("du?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.a9F=new A.aC(0,4,0,4)
C.aaS=new B.hJ(0,"empty")
C.bhC=x(["name","email","phone","employee_reference"],y.s)
C.aaW=new B.u2(C.bhC,1,"drivers")
C.ah6=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
C.D2=new B.u2(C.ah6,0,"vehicles")
C.aaT=new B.hJ(0,"limit")
C.b5_=x([C.aaT],y.l)
C.aaX=new B.u3(D.hi,C.b5_)
C.aaV=new B.hJ(1,"header")
C.b51=x([C.aaV],y.l)
C.aaY=new B.u3(D.hi,C.b51)
C.aaU=new B.hJ(0,"utf8")
C.b50=x([C.aaU],y.l)
C.aaZ=new B.u3(D.hi,C.b50)
C.Db=new A.ax("limit",null,null)
C.bha=x(["csv"],y.s)
C.bRJ=new A.I("trC_csv_preview",y.O)
C.bRK=new A.I("trC_csv_save",y.O)})()};
(a=>{a["I8Iuuq5ipnLtghQnKwZ9sCSHMSU="]=a.current})($__dart_deferred_initializers__);