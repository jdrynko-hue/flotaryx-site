((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bZ_(d){var x,w,v,u=A.bs(d.h(0,"rows")),t=A.bs(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.bo(y.j.a(d.h(0,"errors")));x.q();){w=x.gO()
v=J.aS(w)
s.push(new B.hH(A.bs(v.h(w,"row")),A.a4(v.h(w,"code"))))}return new B.DN(u,t,s)},
bZ0(d){return new B.azS(d)},
ZS(){var x=0,w=A.o(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$ZS=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.h($.azC.de().IU(C.bgU,D.nZ,!1,!0),$async$ZS)
case 3:n=e
m=n==null?null:J.wM(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.f(C.D7)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.agj(o)
o=new A.ID(A.th(r,"stream",y.K))
u=6
case 9:x=11
return A.h(o.q(),$async$ZS)
case 11:if(!e){x=10
break}p=o.gO()
if(J.bb(q)+J.bb(p)>1e6)throw A.f(C.D7)
J.du(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.h(o.bE(),$async$ZS)
case 12:x=s.pop()
break
case 8:v=q.a4l()
x=1
break
case 5:o=m.c
v=o==null?A.a0(A.al("File bytes unavailable")):o
x=1
break
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$ZS,w)},
bAk(d,e){return B.cdh(d,e)},
cdh(d,e){var x=0,w=A.o(y.H)
var $async$bAk=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:x=2
return A.h(new A.qx().oN(new Uint8Array(A.b5(D.bz.cX(e))),"text/csv","csv",D.k2,d),$async$bAk)
case 2:return A.m(null,w)}})
return A.n($async$bAk,w)},
bYZ(d,e,f,g){return new B.tZ(d,e,g,f,null)},
DN:function DN(d,e,f){this.a=d
this.b=e
this.c=f},
azR:function azR(){},
azS:function azS(d){this.a=d},
tZ:function tZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
Ue:function Ue(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
b8T:function b8T(){},
b8V:function b8V(d){this.a=d},
b8W:function b8W(d,e,f){this.a=d
this.b=e
this.c=f},
b8U:function b8U(){},
b8X:function b8X(d,e){this.a=d
this.b=e},
b8Y:function b8Y(d){this.a=d},
b8Z:function b8Z(d){this.a=d},
b8O:function b8O(d){this.a=d},
b8P:function b8P(d,e){this.a=d
this.b=e},
b8Q:function b8Q(d){this.a=d},
b8R:function b8R(d){this.a=d},
b8S:function b8S(d){this.a=d},
b90:function b90(d){this.a=d},
b9_:function b9_(d,e){this.a=d
this.b=e},
b91:function b91(d){this.a=d},
b92:function b92(d,e){this.a=d
this.b=e},
bYY(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return C.aaN
x=null
try{k=D.aM.cY(a2)
k=A.dT(k,"\r\n","\n")
x=A.dT(k,"\r","\n")}catch(j){if(y.Y.b(A.a5(j)))return C.aaP
else throw j}w=J.bVD(x,"\ufeff")?J.bBe(x,1):x
i=J.bVt(w,A.bI("[^\\s]",!0,!1))
if(i<0)return C.aaO
h=J.bVu(w,"\n",i)
k=h<0?null:h
v=D.o.p(J.bVE(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.lN(B.bJ8(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.bVo(p,new B.azO()))continue
if(s==null){a0=J.cQ(p,new B.azP(),f)
a1=A.Q(a0,a0.$ti.i("ar.E"))
s=a1
a0=s
if(A.jq(a0,A.ab(a0).c).a!==J.bb(s)||!J.wL(s,D.l.gag(d))||J.Jp(s,new B.azQ(a3))){r=A.b([new B.hH(q,"header")],g)
return new B.u0(D.hi,r)}continue}if(J.bb(u)+J.bb(t)===1000){r=A.b([new B.hH(q,"limit")],g)
return new B.u0(D.hi,r)}if(J.bb(p)!==J.bb(s))J.du(t,new B.hH(q,"columns"))
else{n=A.z(f,e)
J.cl(n,"row",q)
for(m=0;m<J.bb(p);++m)J.cl(n,J.E(s,m),D.o.Z(J.E(p,m)))
J.du(u,n)}}}catch(j){r=A.a5(j)
if(r instanceof B.Vf){l=r
J.du(t,new B.hH(l.a,"quote"))}else throw j}if(J.bb(u)===0&&J.bb(t)===0)J.du(t,C.aaI)
return new B.u0(u,t)},
bJ8(d,e){return new A.j9(B.bYX(d,e),y.i)},
bYX(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bJ8(f,a0,a1){if(a0===1){t.push(a1)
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
case 7:if(o){if(m!==" "&&m!=="\t")throw A.f(B.bEh(q))}else{p=m==='"'
if(p){k=g.a
if(D.o.Z(k.charCodeAt(0)==0?k:k).length!==0)throw A.f(B.bEh(q))
g=new A.dy("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.f(B.bEh(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.Q(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.ae(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bEh(d){return new B.Vf(d)},
u_:function u_(d,e,f){this.c=d
this.a=e
this.b=f},
hH:function hH(d,e){this.a=d
this.b=e},
u0:function u0(d,e){this.a=d
this.b=e},
azO:function azO(){},
azP:function azP(){},
azQ:function azQ(d){this.a=d},
Vf:function Vf(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[11]
B.DN.prototype={
gb6c(){var x=this.c
return"\ufeffrow,code\r\n"+new A.a7(x,new B.azR(),A.ab(x).i("a7<1,e>")).ck(0,"\r\n")+"\r\n"}}
B.azS.prototype={
IZ(d,e,f,g){return this.bd9(d,e,f,g)},
bd8(d,e,f){return this.IZ(d,e,f,null)},
bd9(d,e,f,g){var x=0,w=A.o(y.o),v,u=this,t
var $async$IZ=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:x=3
return A.h(u.LM(d,e.b,g,f),$async$IZ)
case 3:t=i
v=t==null?null:B.bZ_(t)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$IZ,w)},
LM(d,e,f,g){return this.aOs(d,e,f,g)},
aOs(d,e,f,g){var x=0,w=A.o(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$LM=A.k(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.h(s.a.$2("flotaryx_csv_import",A.G(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$LM)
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
if(A.bQE(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$LM,w)}}
B.tZ.prototype={
V(){return new B.Ue(C.CZ,D.hi)},
bcQ(){return B.cb3().$0()},
zp(d,e){return B.cb4().$2(d,e)}}
B.Ue.prototype={
a9M(d){var x=this.a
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
aQg(){var x,w,v=$.Jl(),u=J.fb(16,y.S)
for(x=0;x<16;++x)u[x]=v.tE(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.a7(u,new B.b8T(),A.ab(u).i("a7<1,e>")).pC(0)
return D.o.a2(w,0,8)+"-"+D.o.a2(w,8,12)+"-"+D.o.a2(w,12,16)+"-"+D.o.a2(w,16,20)+"-"+D.o.dE(w,20)},
WR(){var x=this
x.e=D.hi
x.w=x.r=x.f=null},
FM(){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$FM=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.b8V(r))
u=4
x=7
return A.h(r.a.bcQ(),$async$FM)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaEJ())
p=B.bYY(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.h(l.e.bd8(l.c,r.d,p.a),$async$FM)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.b8W(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a5(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.b8X(r,n))}else if(r.c!=null)r.n(new B.b8Y(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b8Z(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$FM,w)},
Lx(){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$Lx=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.b8O(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.h(o.IZ(p,n,m,l),$async$Lx)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.b8P(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.b8Q(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b8R(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Lx,w)},
Er(d,e){return this.aGt(d,e)},
aGt(d,e){var x=0,w=A.o(y.H),v=1,u=[],t=this,s,r
var $async$Er=A.k(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.h(t.a.zp(d,e),$async$Er)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.b8S(t))
x=5
break
case 2:x=1
break
case 5:return A.m(null,w)
case 1:return A.l(u.at(-1),w)}})
return A.n($async$Er,w)},
E(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.cr(p,p,!0,p,p,p,p,p,p,p,A.c(A.M("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.M("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.av(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.M("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.c4(A.c(A.M("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),C.CZ,x),A.c4(A.c(A.M("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),C.aaM,x)],y.C)
k=A.cx(j,k,!1,p,w,p,q.x?p:new B.b90(q),p,p,p,x)
j=A.c(A.M("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.b91(q)
x=A.e_(A.c(A.M("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaTW()
w=A.b([k,D.b5,j,D.ao,A.df(A.b([x,A.bp(A.c(A.M("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),C.bRg,w,p)],m),D.b7,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([D.eq,A.b8(p,p,p,A.c(k>0?A.Cm(A.M("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.G(["value1",k],j,x)):A.Cm(A.M("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.G(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.V,p)],m)
for(v=o.c,u=A.ic(v,0,A.th(50,"count",y.S),A.ab(v).c),t=u.$ti,u=new A.bm(u,u.gu(0),t.i("bm<ar.E>")),t=t.i("ar.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.aa(C.a9v,A.c(r===0?q.a9M(s):A.Cm(A.M("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.G(["value1",r,"value2",q.a9M(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.b92(q,o)
m.push(A.be(A.c(A.M("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaDz()
m.push(A.bp(A.c(A.M("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),C.bRh,k,p))}D.l.M(w,m)}D.l.M(l,w)}if(q.x)l.push(A.aG8(A.M("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.b8(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,D.V,p))
return A.bY(n,p,A.eu(!0,A.bE(new A.cO(C.a3z,A.ci(l,p,p,D.cn,p,p,!1),p),p,p),!0,!1,D.a8,!0,!0),p,p)}}
B.u_.prototype={
I(){return"FleetCsvKind."+this.b}}
B.hH.prototype={}
B.u0.prototype={}
B.Vf.prototype={$ibx:1}
var z=a.updateTypes(["H<~>()","e(hH)","~()","v(hH,hH)","~(u_?)","H<dE?>()","H<~>(e,e)"])
B.azR.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.b8T.prototype={
$1(d){return D.o.e0(D.h.iN(d,16),2,"0")},
$S:52}
B.b8V.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.b8W.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aQg()
s=s.length
t=A.Q(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.wJ(x,w)
x=x
J.Jt(x,new B.b8U())
u.f=new B.DN(s,0,x)},
$S:0}
B.b8U.prototype={
$2(d,e){return D.h.cD(d.a,e.a)},
$S:z+3}
B.b8X.prototype={
$0(){var x=this.a
x.WR()
x.f=new B.DN(0,0,A.b([new B.hH(0,this.b.gqP()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.b8Y.prototype={
$0(){var x=this.a
return x.w=A.M("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.b8Z.prototype={
$0(){return this.a.x=!1},
$S:0}
B.b8O.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.b8P.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.b8Q.prototype={
$0(){var x=this.a
return x.w=A.M("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.b8R.prototype={
$0(){return this.a.x=!1},
$S:0}
B.b8S.prototype={
$0(){var x=this.a
return x.w=A.M("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.b90.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.b9_(x,d))}},
$S:z+4}
B.b9_.prototype={
$0(){var x=this.a
x.d=this.b
x.WR()},
$S:0}
B.b91.prototype={
$0(){var x=this.a,w=x.d
return x.Er("flotaryx_"+w.b,"\ufeff"+D.l.ck(w.c,",")+"\r\n")},
$S:0}
B.b92.prototype={
$0(){return this.a.Er("flotaryx_csv_errors",this.b.gb6c())},
$S:0}
B.azO.prototype={
$1(d){return D.o.Z(d).length===0},
$S:11}
B.azP.prototype={
$1(d){return D.o.Z(d).toLowerCase()},
$S:25}
B.azQ.prototype={
$1(d){return!D.l.p(this.a.c,d)},
$S:11};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"cb3","ZS",5)
w(B,"cb4","bAk",6)
var u
v(u=B.Ue.prototype,"gaEJ","WR",2)
v(u,"gaTW","FM",0)
v(u,"gaDz","Lx",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[B.DN,B.azS,B.hH,B.u0,B.Vf])
x(A.kk,[B.azR,B.b8T,B.b90,B.azO,B.azP,B.azQ])
w(B.tZ,A.R)
w(B.Ue,A.U)
x(A.tI,[B.b8V,B.b8W,B.b8X,B.b8Y,B.b8Z,B.b8O,B.b8P,B.b8Q,B.b8R,B.b8S,B.b9_,B.b91,B.b92])
w(B.b8U,A.tJ)
w(B.u_,A.w3)})()
A.IQ(b.typeUniverse,JSON.parse('{"tZ":{"R":[],"i":[]},"Ue":{"U":["tZ"]},"Vf":{"bx":[]}}'))
var y=(function rtii(){var x=A.af
return{m:x("hH"),R:x("u_"),Y:x("ax"),C:x("B<bF<u_>>"),l:x("B<hH>"),t:x("B<ai<e,@>>"),s:x("B<e>"),a:x("B<dE>"),p:x("B<i>"),j:x("F<@>"),K:x("Y"),N:x("e"),O:x("I<e>"),i:x("j9<+(v,F<e>)>"),z:x("@"),S:x("v"),o:x("DN?"),h:x("ai<e,@>?"),T:x("ai<@,@>?"),X:x("Y?"),D:x("dE?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.a3z=new A.as(0,680,0,1/0)
C.a9v=new A.aC(0,4,0,4)
C.aaI=new B.hH(0,"empty")
C.bhl=x(["name","email","phone","employee_reference"],y.s)
C.aaM=new B.u_(C.bhl,1,"drivers")
C.agT=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
C.CZ=new B.u_(C.agT,0,"vehicles")
C.aaJ=new B.hH(0,"limit")
C.b4L=x([C.aaJ],y.l)
C.aaN=new B.u0(D.hi,C.b4L)
C.aaL=new B.hH(1,"header")
C.b4N=x([C.aaL],y.l)
C.aaO=new B.u0(D.hi,C.b4N)
C.aaK=new B.hH(0,"utf8")
C.b4M=x([C.aaK],y.l)
C.aaP=new B.u0(D.hi,C.b4M)
C.D7=new A.ax("limit",null,null)
C.bgU=x(["csv"],y.s)
C.bRg=new A.I("trC_csv_preview",y.O)
C.bRh=new A.I("trC_csv_save",y.O)})()};
(a=>{a["rFVpdChqxlUBuZoozguG3FQxio8="]=a.current})($__dart_deferred_initializers__);