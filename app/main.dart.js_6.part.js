((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
coe(d,e,f,g,h){var x=new B.aAv(g,d,h,e)
return new B.wd(g,f,new B.aAw(x),new B.aAx(x),new A.p(new A.eK(h,e,g),y.c))},
wd:function wd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aAv:function aAv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAw:function aAw(d){this.a=d},
aAu:function aAu(){},
aAx:function aAx(d){this.a=d},
Xf:function Xf(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=!0
_.as=!1
_.c=_.a=null},
bbH:function bbH(d){this.a=d},
bbI:function bbI(d,e,f){this.a=d
this.b=e
this.c=f},
bbJ:function bbJ(d){this.a=d},
bbK:function bbK(d){this.a=d},
bbA:function bbA(d){this.a=d},
bbL:function bbL(d,e){this.a=d
this.b=e},
bbC:function bbC(d){this.a=d},
bbD:function bbD(d){this.a=d},
bbE:function bbE(d){this.a=d},
bbF:function bbF(d){this.a=d},
bbG:function bbG(d){this.a=d},
bbB:function bbB(d){this.a=d},
bbN:function bbN(d){this.a=d},
bbO:function bbO(d){this.a=d},
bbP:function bbP(d){this.a=d},
bbM:function bbM(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[5],B)
D=c[17]
B.wd.prototype={
R(){return new B.Xf(new A.aq(C.a5,$.a8()),A.b([],y.t),C.f4)},
bmS(d){return this.e.$1(d)},
bj7(d){return this.f.$1(d)}}
B.Xf.prototype={
a1(){this.ac()
this.a_R()},
n(){var x=this.d
x.S$=$.a8()
x.L$=0
this.a8()},
adL(d){var x,w=this
switch(d){case"vehicles":x=A.eL(w.a.d,"vehicles")
break
case"drivers":x=A.eL(w.a.d,"drivers")
break
case"vehicle_assignments":x=A.eL(w.a.d,"assignments")
break
case"issues":x=A.eL(w.a.d,"issues")
break
case"repairs":x=A.eL(w.a.d,"repairs")
break
case"flotaryx_service_costs":x=A.eL(w.a.d,"service_costs")
break
case"flotaryx_vehicle_fine_entries":x=A.eL(w.a.d,"fines")
break
case"audit_export":x=A.eL(w.a.d,"exports")
break
case"audit_retention":x=A.eL(w.a.d,"retention")
break
default:x=d
break}return x},
ada(d){var x,w=this
switch(d){case"insert":x=A.eL(w.a.d,"added")
break
case"update":x=A.eL(w.a.d,"changed")
break
case"delete":x=A.eL(w.a.d,"deleted")
break
case"export":x=A.eL(w.a.d,"exported")
break
case"purge":x=A.eL(w.a.d,"removed_by_retention")
break
default:x=d
break}return x},
By(d){return this.aZl(d)},
a_R(){return this.By(!1)},
aZl(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$By=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:r.l(new B.bbH(r))
u=4
o=r.a
x=o.c==="owner"?7:9
break
case 7:n=y.N
m=y.z
q=A.d2(r.f,n,m)
if(d){l=r.e
J.oA(q,A.A(["p_before_at",C.f.gaS(l).h(0,"occurred_at"),"p_before_id",C.f.gaS(l).h(0,"id")],n,m))}x=10
return A.e(o.bmS(q),$async$By)
case 10:k=f
x=8
break
case 9:k=null
case 8:p=k
if(r.c==null){s=[1]
x=5
break}r.l(new B.bbI(r,p,d))
s.push(6)
x=5
break
case 4:u=3
i=t.pop()
if(r.c!=null)r.l(new B.bbJ(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.bbK(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$By,w)},
aJL(){var x,w,v,u,t=this,s=C.j.O(t.d.a.a),r=s.length!==0
if(r){x=$.clv()
x=!x.b.test(s)}else x=!1
if(x){t.l(new B.bbA(t))
return}w=t.r
x=w==null
v=x?null:w.b
u=A.F(y.N,y.z)
if(r)u.k(0,"p_actor",s)
r=t.w
if(r!=null)u.k(0,"p_table",r)
r=t.x
if(r!=null)u.k(0,"p_operation",r)
if(!x)u.k(0,"p_from",w.a.e2().cG())
if(v!=null)u.k(0,"p_to",A.bh(A.ao(v),A.aE(v),A.aX(v)+1,0,0,0,0).e2().cG())
t.f=u
t.a_R()},
S3(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$S3=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.a4(Date.now(),0,!1)
s=v.c
s.toString
x=2
return A.e(A.c0i(s,A.bh(A.ao(t)-2,1,1,0,0,0,0),null,v.r,t,null),$async$S3)
case 2:u=e
if(u!=null&&v.c!=null)v.l(new B.bbL(v,u))
return A.l(null,w)}})
return A.m($async$S3,w)},
GQ(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$GQ=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(!r.z||r.Q){x=1
break}r.l(new B.bbC(r))
u=4
x=7
return A.e(r.a.bj7(r.f),$async$GQ)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}if(q==null){r.l(new B.bbD(r))
s=[1]
x=5
break}if(J.f(q.h(0,"too_many"),!0)){r.l(new B.bbE(r))
s=[1]
x=5
break}p=new Uint8Array(A.bn(C.bA.d4(A.X(q.h(0,"csv")))))
x=8
return A.e(new A.mq().G0(p,"csv",C.a_k,"flotaryx-audit"),$async$GQ)
case 8:s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null)r.l(new B.bbF(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.bbG(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$GQ,w)},
aQv(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="occurred_at",e="changed_fields",d=A.bo(a0,C.a0,y.y)
d.toString
x=A.b([],y.p)
w=h.e
if(w.length===0&&!h.Q)x.push(A.c(A.eL(h.a.d,"no_events_match_the_filters"),g,g,g,g,g,g,g,g,g))
for(v=w.length,u=y.j,t=y.s,s=y.w,r=y.Y,q=y.l,p=0;p<w.length;w.length===v||(0,A.I)(w),++p){o=w[p]
n=A.c(h.adL(A.X(o.h(0,"source_table")))+" \xb7 "+h.ada(A.X(o.h(0,"operation"))),g,g,g,g,g,g,g,g,g)
m=d.wH(A.h1(A.X(o.h(0,f))).d3())
l=A.h1(A.X(o.h(0,f))).d3()
k=a0.a_(q)
j=k==null?g:r.a(k.r.e.h(0,C.a0))
j.toString
A.aW(a0,C.eO,s).toString
l=j.EF(new A.cv(A.ed(l),A.h5(l)),!1)
j=A.aV(o.h(0,"actor_id"))
if(j==null){j=C.a_7.h(0,h.a.d)
j=(j==null?C.zz:j).h(0,"system")
if(j==null)j="system"}j=A.b([m,l,j],t)
if(J.hc(u.a(o.h(0,e))))j.push(J.a4V(u.a(o.h(0,e)),", "))
i=o.h(0,"record_key")
if(typeof i=="string")j.push(i)
x.push(new A.dG(g,g,g,g,g,g,A.b6(!1,g,g,g,!0,g,g,g,!0,g,g,g,g,g,g,g,g,!1,g,g,g,g,g,A.c(C.f.aU(j," \xb7 "),g,g,g,g,g,g,g,g,g),g,n,g,g,g,g),g))}if(h.as){d=h.Q?g:new B.bbB(h)
x.push(A.aM(A.c(A.eL(h.a.d,"show_more"),g,g,g,g,g,g,g,g,g),g,g,g,d,g,g))}return A.ac(x,C.aM,g,C.w,C.B,0,C.A)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.bo(d,C.a0,y.y)
g.toString
x=i.r
w=A.bW(h,h,!0,h,h,h,h,h,h,h,A.c(A.eL(i.a.d,"audit_log"),h,h,h,h,h,h,h,h,h),h,h)
v=y.p
u=A.b([],v)
if(i.Q)u.push(C.cN)
t=i.y
if(t!=null)u.push(A.aB(h,h,h,A.c(t,h,h,h,h,h,h,h,h,h),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,C.M,h))
if(!i.Q&&!i.z&&i.y==null)u.push(A.c(A.eL(i.a.d,"audit_log_is_unavailable"),h,h,h,h,h,h,h,h,h))
if(!i.z&&i.y!=null){t=i.Q?h:i.gaK5()
u.push(A.aM(A.c(A.eL(i.a.d,"try_again"),h,h,h,h,h,h,h,h,h),h,h,h,t,h,h))}if(i.z){t=A.aw(A.df(h,C.aI,!1,h,!0,C.K,h,A.dk(),i.d,h,h,h,h,h,2,A.an(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eL(i.a.d,"user_uuid"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h),C.a1,!0,h,!0,h,!1,h,C.aK,h,h,h,h,h,h,h,h,h,1,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.ao,h,h,h,h,h,h,h,h,h,h,h,h,!0,C.T,h,C.a_,h,h,h,h),h,280)
s=i.w
if(s==null)s=""
r=A.an(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eL(i.a.d,"table"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
q=y.N
p=y.I
o=A.b([A.cl(A.c(A.eL(i.a.d,"all_tables"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["vehicles","drivers","vehicle_assignments","issues","repairs","flotaryx_service_costs","flotaryx_vehicle_fine_entries","audit_export","audit_retention"],m=n.length,l=y.r,k=0;k<m;++k){j=n[k]
o.push(new A.bv(j,A.c(i.adL(j),h,h,h,h,h,h,h,h,h),C.aq,h,l))}s=A.aw(A.cg(r,24,s,!0,h,o,h,h,new B.bbN(i),h,h,h,q),h,230)
r=i.x
if(r==null)r=""
o=A.an(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eL(i.a.d,"action"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
p=A.b([A.cl(A.c(A.eL(i.a.d,"all_actions"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["insert","update","delete","export","purge"],m=n.length,k=0;k<m;++k){j=n[k]
p.push(new A.bv(j,A.c(i.ada(j),h,h,h,h,h,h,h,h,h),C.aq,h,l))}t=A.cQ(C.az,A.b([t,s,A.aw(A.cg(o,24,r,!0,h,p,h,h,new B.bbO(i),h,h,h,q),h,230)],v),C.aL,12,12)
s=i.Q?h:i.gb3t()
r=x==null
g=A.b([A.d7(A.c(r?A.eL(i.a.d,"date_range"):g.nX(x.a)+" \u2013 "+g.nX(x.b),h,h,h,h,h,h,h,h,h),h,s)],v)
if(!r){s=i.Q?h:new B.bbP(i)
g.push(A.aM(A.c(A.eL(i.a.d,"clear_dates"),h,h,h,h,h,h,h,h,h),h,h,h,s,h,h))}s=i.Q?h:i.gaJK()
g.push(A.aU(A.c(A.eL(i.a.d,"apply_filters"),h,h,h,h,h,h,h,h,h),h,s,h))
s=i.Q?h:i.gaK4()
g.push(A.d7(A.c(A.eL(i.a.d,"export_filtered_csv"),h,h,h,h,h,h,h,h,h),h,s))
C.f.G(u,A.b([t,C.a7,A.cQ(C.az,g,C.aL,8,8),C.a7,i.aQv(d)],v))}return A.bB(w,h,A.dF(!0,new A.c9(C.e3,h,h,new A.cI(D.a8R,A.c8(u,h,h,C.ar,h,h,!1),h),h),!0,!1,C.Z,!0,!0),h,h)}}
var z=a.updateTypes(["x<~>()","x<~>({append:r})","~()"])
B.aAv.prototype={
ayz(d,e){var x=0,w=A.n(y.X),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.a==="owner"){o=s.b.gai().e.a
o=o==null?null:o.r
o=o==null?null:o.a
o=o!==s.c}else o=!0
if(o){v=null
x=1
break}u=4
o=s.b
n=y.z
r=A.F(y.N,n)
J.c_(r,"p_company",s.d)
J.oA(r,e)
x=7
return A.e(o.ak(d,r,n),$async$$2)
case 7:q=g
r=o.gai().e.a
r=r==null?null:r.r
r=r==null?null:r.a
r=r===s.c?q:null
v=r
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
r=A.a0(l)
if(r instanceof A.cd){p=r
if(p.b==="PGRST202"||p.b==="42883"){v=null
x=1
break}throw l}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$2,w)},
$2(d,e){return this.ayz(d,e)},
$S:1374}
B.aAw.prototype={
$1(d){return this.ayB(d)},
ayB(d){var x=0,w=A.n(y.v),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=y.g
x=3
return A.e(u.a.$2("flotaryx_audit_list",d),$async$$1)
case 3:t=s.a(f)
if(t==null)t=null
else{t=J.d6(t,new B.aAu(),y.P)
t=A.R(t,t.$ti.i("ap.E"))}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1375}
B.aAu.prototype={
$1(d){return A.e_(y.f.a(d),y.N,y.z)},
$S:48}
B.aAx.prototype={
$1(d){return this.ayA(d)},
ayA(d){var x=0,w=A.n(y.h),v,u=this,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.e(u.a.$2("flotaryx_audit_export",d),$async$$1)
case 3:t=f
v=t==null?null:A.e_(y.f.a(t),y.N,y.z)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1376}
B.bbH.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.bbI.prototype={
$0(){var x=this.a,w=this.b,v=w==null,u=!v
x.z=u
if(!this.c||v)C.f.ag(x.e)
if(u)C.f.G(x.e,w)
x.as=(v?null:J.b3(w))===50},
$S:0}
B.bbJ.prototype={
$0(){var x=this.a
return x.y=A.eL(x.a.d,"could_not_load_audit_events")},
$S:0}
B.bbK.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.bbA.prototype={
$0(){var x=this.a
return x.y=A.eL(x.a.d,"enter_a_valid_user_uuid")},
$S:0}
B.bbL.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bbC.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.bbD.prototype={
$0(){var x=this.a
x.z=!1
C.f.ag(x.e)},
$S:0}
B.bbE.prototype={
$0(){var x=this.a
return x.y=A.eL(x.a.d,"narrow_the_filters_to_export_up_to_5_000_events")},
$S:0}
B.bbF.prototype={
$0(){var x=this.a
return x.y=A.eL(x.a.d,"could_not_export_csv")},
$S:0}
B.bbG.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.bbB.prototype={
$0(){return this.a.By(!0)},
$S:0}
B.bbN.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.w=x},
$S:3}
B.bbO.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.x=x},
$S:3}
B.bbP.prototype={
$0(){var x=this.a
return x.l(new B.bbM(x))},
$S:0}
B.bbM.prototype={
$0(){return this.a.r=null},
$S:0};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u
var v
x(v=B.Xf.prototype,"gaK5",0,0,null,["$1$append","$0"],["By","a_R"],1,0,0)
w(v,"gaJK","aJL",2)
w(v,"gb3t","S3",0)
w(v,"gaK4","GQ",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.wd,A.L)
x(B.aAv,A.GL)
w(A.kQ,[B.aAw,B.aAu,B.aAx,B.bbN,B.bbO])
x(B.Xf,A.N)
w(A.wo,[B.bbH,B.bbI,B.bbJ,B.bbK,B.bbA,B.bbL,B.bbC,B.bbD,B.bbE,B.bbF,B.bbG,B.bbB,B.bbP,B.bbM])})()
A.a2s(b.typeUniverse,JSON.parse('{"wd":{"L":[],"i":[]},"Xf":{"N":["wd"]}}'))
var y=(function rtii(){var x=A.ak
return{r:x("bv<d>"),I:x("E<bv<d>>"),t:x("E<ab<d,@>>"),s:x("E<d>"),p:x("E<i>"),j:x("w<@>"),P:x("ab<d,@>"),f:x("ab<@,@>"),y:x("aT"),w:x("mH"),N:x("d"),c:x("p<+(d,d,d)>"),l:x("F_"),z:x("@"),v:x("w<ab<d,@>>?"),g:x("w<@>?"),h:x("ab<d,@>?"),Y:x("aT?"),X:x("M?"),H:x("~")}})();(function constants(){D.a8R=new A.ay(0,800,0,1/0)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cO1","clv",()=>A.b7("^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",!1,!1))})()};
(a=>{a["+ED1fzltFFaLCF0Y4ujyPAF6Elw="]=a.current})($__dart_deferred_initializers__);