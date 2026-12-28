((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cbX(d){var x,w,v,u=A.be(d.h(0,"rows")),t=A.be(d.h(0,"imported")),s=A.b([],y.l)
for(x=J.b8(y.j.a(d.h(0,"errors")));x.q();){w=x.gN()
v=J.aG(w)
s.push(new B.i3(A.be(v.h(w,"row")),A.a5(v.h(w,"code"))))}return new B.FE(u,t,s)},
cbY(d){return new B.aDV(d)},
a1J(){var x=0,w=A.n(y.D),v,u=2,t=[],s=[],r,q,p,o,n,m
var $async$a1J=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.e($.a6X.d4().DR(D.bn8,C.oN,!1,!0),$async$a1J)
case 3:n=e
m=n==null?null:J.qX(n.a)
if(m==null){v=null
x=1
break}if(m.e>1e6)throw A.h(D.FP)
r=m.d
x=r!=null?4:5
break
case 4:o=A.b([],y.a)
q=new A.qB(o)
o=new A.KF(A.qP(r,"stream",y.K))
u=6
case 9:x=11
return A.e(o.q(),$async$a1J)
case 11:if(!e){x=10
break}p=o.gN()
if(J.bc(q)+J.bc(p)>1e6)throw A.h(D.FP)
J.df(q,p)
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=12
return A.e(o.bc(),$async$a1J)
case 12:x=s.pop()
break
case 8:v=q.rs()
x=1
break
case 5:o=m.c
v=o==null?A.a_(A.ah("File bytes unavailable")):o
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a1J,w)},
bNm(d,e){return B.csn(d,e)},
csn(d,e){var x=0,w=A.n(y.H)
var $async$bNm=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.e(new A.lM().o1(new Uint8Array(A.bb(C.bx.cY(e))),"text/csv","csv",C.iR,d),$async$bNm)
case 2:return A.l(null,w)}})
return A.m($async$bNm,w)},
cbW(d,e,f,g){return new B.vi(d,e,g,f,null)},
FE:function FE(d,e,f){this.a=d
this.b=e
this.c=f},
aDU:function aDU(){},
aDV:function aDV(d){this.a=d},
vi:function vi(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.a=h},
WH:function WH(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.c=_.a=null},
bfH:function bfH(){},
bfJ:function bfJ(d){this.a=d},
bfK:function bfK(d,e,f){this.a=d
this.b=e
this.c=f},
bfI:function bfI(){},
bfL:function bfL(d,e){this.a=d
this.b=e},
bfM:function bfM(d){this.a=d},
bfN:function bfN(d){this.a=d},
bfC:function bfC(d){this.a=d},
bfD:function bfD(d,e){this.a=d
this.b=e},
bfE:function bfE(d){this.a=d},
bfF:function bfF(d){this.a=d},
bfG:function bfG(d){this.a=d},
bfP:function bfP(d){this.a=d},
bfO:function bfO(d,e){this.a=d
this.b=e},
bfQ:function bfQ(d){this.a=d},
bfR:function bfR(d,e){this.a=d
this.b=e},
cbV(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
if(a2.length>1e6)return D.afk
x=null
try{k=C.aS.d5(a2)
k=A.d1(k,"\r\n","\n")
x=A.d1(k,"\r","\n")}catch(j){if(y.Y.b(A.a1(j)))return D.afm
else throw j}w=J.bUG(x,"\ufeff")?J.bOn(x,1):x
i=J.c8p(w,A.bo("[^\\s]",!0,!1))
if(i<0)return D.afl
h=J.c8q(w,"\n",i)
k=h<0?null:h
v=C.o.p(J.c8z(w,i,k),";")?";":","
u=A.b([],y.t)
g=y.l
t=A.b([],g)
s=null
try{for(k=new A.mu(B.bWD(w,v).a()),f=y.N,e=y.z,d=a3.c;k.q();){r=k.b
q=null
p=null
o=r
q=o.a
p=o.b
if(J.c8k(p,new B.aDR()))continue
if(s==null){a0=J.cJ(p,new B.aDS(),f)
a1=A.O(a0,a0.$ti.i("al.E"))
s=a1
a0=s
if(A.jT(a0,A.ab(a0).c).a!==J.bc(s)||!J.yi(s,C.h.gab(d))||J.nM(s,new B.aDT(a3))){r=A.b([new B.i3(q,"header")],g)
return new B.vk(C.hF,r)}continue}if(J.bc(u)+J.bc(t)===1000){r=A.b([new B.i3(q,"limit")],g)
return new B.vk(C.hF,r)}if(J.bc(p)!==J.bc(s))J.df(t,new B.i3(q,"columns"))
else{n=A.E(f,e)
J.ci(n,"row",q)
for(m=0;m<J.bc(p);++m)J.ci(n,J.J(s,m),C.o.U(J.J(p,m)))
J.df(u,n)}}}catch(j){r=A.a1(j)
if(r instanceof B.XS){l=r
J.df(t,new B.i3(l.a,"quote"))}else throw j}if(J.bc(u)===0&&J.bc(t)===0)J.df(t,D.aff)
return new B.vk(u,t)},
bWD(d,e){return new A.jB(B.cbU(d,e),y.i)},
cbU(d,e){return function(){var x=d,w=e
var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
return function $async$bWD(f,a0,a1){if(a0===1){t.push(a1)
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
case 7:if(o){if(m!==" "&&m!=="\t")throw A.h(B.bRF(q))}else{p=m==='"'
if(p){k=g.a
if(C.o.U(k.charCodeAt(0)==0?k:k).length!==0)throw A.h(B.bRF(q))
g=new A.dM("")}else g.a+=m}case 6:case 3:++n
v=2
break
case 4:if(p)throw A.h(B.bRF(q))
v=h.length!==0||g.a.length!==0||o?11:12
break
case 11:i=A.O(h,y.N)
s=g.a
i.push(s.charCodeAt(0)==0?s:s)
v=13
return f.b=new A.a4(q,i),1
case 13:case 12:return 0
case 1:return f.c=t.at(-1),3}}}},
bRF(d){return new B.XS(d)},
vj:function vj(d,e,f){this.c=d
this.a=e
this.b=f},
i3:function i3(d,e){this.a=d
this.b=e},
vk:function vk(d,e){this.a=d
this.b=e},
aDR:function aDR(){},
aDS:function aDS(){},
aDT:function aDT(d){this.a=d},
XS:function XS(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[12]
B.FE.prototype={
gbcY(){var x=this.c
return"\ufeffrow,code\r\n"+new A.aa(x,new B.aDU(),A.ab(x).i("aa<1,d>")).b9(0,"\r\n")+"\r\n"}}
B.aDV.prototype={
KU(d,e,f,g){return this.bkf(d,e,f,g)},
bke(d,e,f){return this.KU(d,e,f,null)},
bkf(d,e,f,g){var x=0,w=A.n(y.o),v,u=this,t
var $async$KU=A.j(function(h,i){if(h===1)return A.k(i,w)
for(;;)switch(x){case 0:x=3
return A.e(u.NU(d,e.b,g,f),$async$KU)
case 3:t=i
v=t==null?null:B.cbX(t)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$KU,w)},
NU(d,e,f,g){return this.aTA(d,e,f,g)},
aTA(d,e,f,g){var x=0,w=A.n(y.h),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$NU=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
p=y.N
o=y.z
x=7
return A.e(s.a.$2("flotaryx_csv_import",A.A(["p_company",d,"p_kind",e,"p_rows",g,"p_commit",f!=null,"p_request",f],p,o)),$async$NU)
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
q=A.a1(l)
if(A.c3x(q)){v=null
x=1
break}throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$NU,w)}}
B.vi.prototype={
S(){return new B.WH(D.Fu,C.hF)},
bjT(){return B.cpR().$0()},
ur(d,e){return B.cpS().$2(d,e)}}
B.WH.prototype={
acQ(d){var x=this.a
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
aVB(){var x,w,v=$.E9(),u=J.fk(16,y.S)
for(x=0;x<16;++x)u[x]=v.ri(256)
u[6]=u[6]&15|64
u[8]=u[8]&63|128
w=new A.aa(u,new B.bfH(),A.ab(u).i("aa<1,d>")).oZ(0)
return C.o.a1(w,0,8)+"-"+C.o.a1(w,8,12)+"-"+C.o.a1(w,12,16)+"-"+C.o.a1(w,16,20)+"-"+C.o.dI(w,20)},
Zw(){var x=this
x.e=C.hF
x.w=x.r=x.f=null},
Hg(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$Hg=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bfJ(r))
u=4
x=7
return A.e(r.a.bjT(),$async$Hg)
case 7:q=e
if(q==null||r.c==null){s=[1]
x=5
break}r.n(r.gaJp())
p=B.cbV(q,r.d)
x=p.a.length===0?8:10
break
case 8:m=null
x=9
break
case 10:l=r.a
x=11
return A.e(l.e.bke(l.c,r.d,p.a),$async$Hg)
case 11:m=e
case 9:o=m
if(r.c==null){s=[1]
x=5
break}r.n(new B.bfK(r,p,o))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
l=A.a1(j)
if(y.Y.b(l)){n=l
if(r.c!=null)r.n(new B.bfL(r,n))}else if(r.c!=null)r.n(new B.bfM(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bfN(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Hg,w)},
NE(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$NE=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:r.n(new B.bfC(r))
u=4
p=r.a
o=p.e
p=p.c
n=r.d
m=r.e
l=r.r
l.toString
x=7
return A.e(o.KU(p,n,m,l),$async$NE)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}r.n(new B.bfD(r,q))
if(q!=null&&q.b>0)r.a.w.$0()
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
if(r.c!=null)r.n(new B.bfE(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.bfF(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$NE,w)},
FJ(d,e){return this.aLh(d,e)},
aLh(d,e){var x=0,w=A.n(y.H),v=1,u=[],t=this,s,r
var $async$FJ=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.e(t.a.ur(d,e),$async$FJ)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
if(t.c!=null)t.n(new B.bfG(t))
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$FJ,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f,n=A.c3(p,p,!0,p,p,p,p,p,p,p,A.c(A.P("CSV import","Import CSV",q.a.d),p,p,p,p,p,p,p,p,p),p),m=y.p,l=A.b([],m),k=q.y,j=q.a
if(k)l.push(A.c(A.P("Import is currently unavailable.","Import jest teraz niedost\u0119pny.",j.d),p,p,p,p,p,p,p,p,p))
else{k=q.d
j=A.aq(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.P("Data type","Rodzaj danych",j.d),!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
x=y.R
w=A.b([A.cc(A.c(A.P("Vehicles","Pojazdy",q.a.d),p,p,p,p,p,p,p,p,p),D.Fu,x),A.cc(A.c(A.P("Drivers","Kierowcy",q.a.d),p,p,p,p,p,p,p,p,p),D.afj,x)],y.C)
k=A.ct(j,24,k,!1,p,w,p,p,q.x?p:new B.bfP(q),p,p,p,x)
j=A.c(A.P("UTF-8, comma or semicolon. Up to 1,000 rows and 1 MB.","UTF-8, przecinek lub \u015brednik. Maksymalnie 1000 wierszy i 1 MB.",q.a.d),p,p,p,p,p,p,p,p,p)
x=q.x?p:new B.bfQ(q)
x=A.dt(A.c(A.P("Download template","Pobierz szablon",q.a.d),p,p,p,p,p,p,p,p,p),p,x)
w=q.x?p:q.gaZD()
w=A.b([k,C.b2,j,C.af,A.dj(C.aG,A.b([x,A.b2(A.c(A.P("Choose and validate file","Wybierz plik i sprawd\u017a",q.a.d),p,p,p,p,p,p,p,p,p),D.c5B,w,p)],m),C.aX,8,8)],m)
if(o!=null){k=o.b
j=y.N
x=y.X
v=q.a
m=A.b([C.ed,A.aS(p,p,p,A.c(k>0?A.E2(A.P("Records imported: {value1}.","Zaimportowane rekordy: {value1}.",v.d),A.A(["value1",k],j,x)):A.E2(A.P("Rows checked: {value1}. Errors: {value2}.","Sprawdzone wiersze: {value1}. B\u0142\u0119dy: {value2}.",v.d),A.A(["value1",o.a,"value2",o.c.length],j,x)),p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.R,p)],m)
for(v=o.c,u=A.id(v,0,A.qP(50,"count",y.S),A.ab(v).c),t=u.$ti,u=new A.bs(u,u.gu(0),t.i("bs<al.E>")),t=t.i("al.E");u.q();){s=u.d
if(s==null)s=t.a(s)
r=s.a
s=s.b
m.push(new A.a2(C.w3,A.c(r===0?q.acQ(s):A.E2(A.P("Row {value1}: {value2}","Wiersz {value1}: {value2}",q.a.d),A.A(["value1",r,"value2",q.acQ(s)],j,x)),p,p,p,p,p,p,p,p,p),p))}if(v.length!==0){k=q.x?p:new B.bfR(q,o)
m.push(A.aX(A.c(A.P("Download error report","Pobierz raport b\u0142\u0119d\xf3w",q.a.d),p,p,p,p,p,p,p,p,p),p,p,p,k,p,p))}else if(o.a>0&&k===0){k=q.x?p:q.gaIa()
m.push(A.b2(A.c(A.P("Save import","Zapisz import",q.a.d),p,p,p,p,p,p,p,p,p),D.c5C,k,p))}C.h.J(w,m)}C.h.J(l,w)}if(q.x)l.push(A.PJ(A.P("Processing","Przetwarzanie",q.a.d),p))
m=q.w
if(m!=null)l.push(A.aS(p,p,p,A.c(m,p,p,p,p,p,p,p,p,p),!1,p,p,p,!1,p,!1,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.R,p))
return A.bN(n,p,A.dF(!0,A.bF(new A.cD(C.CS,A.c0(l,p,p,C.ch,p,p,!1),p),p,p),!0,!1,C.a1,!0,!0),p,p)}}
B.vj.prototype={
H(){return"FleetCsvKind."+this.b}}
B.i3.prototype={}
B.vk.prototype={}
B.XS.prototype={$ibn:1}
var z=a.updateTypes(["B<~>()","d(i3)","~()","w(i3,i3)","~(vj?)","B<cM?>()","B<~>(d,d)"])
B.aDU.prototype={
$1(d){return""+d.a+","+d.b},
$S:z+1}
B.bfH.prototype={
$1(d){return C.o.bx(C.f.iK(d,16),2,"0")},
$S:40}
B.bfJ.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bfK.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b,s=t.a
u.y=s.length!==0&&v.c==null
u.e=s
u.r=u.aVB()
s=s.length
t=A.O(t.b,y.m)
x=t
t=v.c
w=t==null?null:t.c
if(w!=null)J.qW(x,w)
x=x
J.Lt(x,new B.bfI())
u.f=new B.FE(s,0,x)},
$S:0}
B.bfI.prototype={
$2(d,e){return C.f.bY(d.a,e.a)},
$S:z+3}
B.bfL.prototype={
$0(){var x=this.a
x.Zw()
x.f=new B.FE(0,0,A.b([new B.i3(0,this.b.grg()==="limit"?"limit":"utf8")],y.l))},
$S:0}
B.bfM.prototype={
$0(){var x=this.a
return x.w=A.P("Could not validate the file. Try again.","Nie uda\u0142o si\u0119 sprawdzi\u0107 pliku. Spr\xf3buj ponownie.",x.a.d)},
$S:0}
B.bfN.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bfC.prototype={
$0(){var x=this.a
x.x=!0
x.w=null},
$S:0}
B.bfD.prototype={
$0(){var x=this.a,w=this.b
x.y=w==null
x.f=w},
$S:0}
B.bfE.prototype={
$0(){var x=this.a
return x.w=A.P("Could not confirm the import. Retry saving this file.","Nie uda\u0142o si\u0119 potwierdzi\u0107 importu. Pon\xf3w zapis tego samego pliku.",x.a.d)},
$S:0}
B.bfF.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bfG.prototype={
$0(){var x=this.a
return x.w=A.P("Could not download the file.","Nie uda\u0142o si\u0119 pobra\u0107 pliku.",x.a.d)},
$S:0}
B.bfP.prototype={
$1(d){var x
if(d!=null){x=this.a
x.n(new B.bfO(x,d))}},
$S:z+4}
B.bfO.prototype={
$0(){var x=this.a
x.d=this.b
x.Zw()},
$S:0}
B.bfQ.prototype={
$0(){var x=this.a,w=x.d
return x.FJ("flotaryx_"+w.b,"\ufeff"+C.h.b9(w.c,",")+"\r\n")},
$S:0}
B.bfR.prototype={
$0(){return this.a.FJ("flotaryx_csv_errors",this.b.gbcY())},
$S:0}
B.aDR.prototype={
$1(d){return C.o.U(d).length===0},
$S:13}
B.aDS.prototype={
$1(d){return C.o.U(d).toLowerCase()},
$S:20}
B.aDT.prototype={
$1(d){return!C.h.p(this.a.c,d)},
$S:13};(function installTearOffs(){var x=a._static_0,w=a._static_2,v=a._instance_0u
x(B,"cpR","a1J",5)
w(B,"cpS","bNm",6)
var u
v(u=B.WH.prototype,"gaJp","Zw",2)
v(u,"gaZD","Hg",0)
v(u,"gaIa","NE",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[B.FE,B.aDV,B.i3,B.vk,B.XS])
x(A.kf,[B.aDU,B.bfH,B.bfP,B.aDR,B.aDS,B.aDT])
w(B.vi,A.N)
w(B.WH,A.R)
x(A.v_,[B.bfJ,B.bfK,B.bfL,B.bfM,B.bfN,B.bfC,B.bfD,B.bfE,B.bfF,B.bfG,B.bfO,B.bfQ,B.bfR])
w(B.bfI,A.EZ)
w(B.vj,A.WA)})()
A.a_U(b.typeUniverse,JSON.parse('{"vi":{"N":[],"i":[]},"WH":{"R":["vi"]},"XS":{"bn":[]}}'))
var y=(function rtii(){var x=A.aj
return{m:x("i3"),R:x("vj"),Y:x("ak"),C:x("H<bz<vj>>"),l:x("H<i3>"),t:x("H<ad<d,@>>"),s:x("H<d>"),a:x("H<cM>"),p:x("H<i>"),j:x("G<@>"),K:x("Y"),N:x("d"),O:x("u<d>"),i:x("jB<+(w,G<d>)>"),z:x("@"),S:x("w"),o:x("FE?"),h:x("ad<d,@>?"),T:x("ad<@,@>?"),X:x("Y?"),D:x("cM?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aff=new B.i3(0,"empty")
D.bnC=x(["name","email","phone","employee_reference"],y.s)
D.afj=new B.vj(D.bnC,1,"drivers")
D.amx=x(["registration","vin","make","model","inspection_due_date","service_due_date","insurance_expiry_date"],y.s)
D.Fu=new B.vj(D.amx,0,"vehicles")
D.afg=new B.i3(0,"limit")
D.baH=x([D.afg],y.l)
D.afk=new B.vk(C.hF,D.baH)
D.afi=new B.i3(1,"header")
D.baJ=x([D.afi],y.l)
D.afl=new B.vk(C.hF,D.baJ)
D.afh=new B.i3(0,"utf8")
D.baI=x([D.afh],y.l)
D.afm=new B.vk(C.hF,D.baI)
D.FP=new A.ak("limit",null,null)
D.bn8=x(["csv"],y.s)
D.c5B=new A.u("trC_csv_preview",y.O)
D.c5C=new A.u("trC_csv_save",y.O)})()};
(a=>{a["ehGlXmpc846ofZKeTD93J7WoJpI="]=a.current})($__dart_deferred_initializers__);