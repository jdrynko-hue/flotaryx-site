((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cok(d,e,f,g,h){var x=new B.aAw(g,d,h,e)
return new B.wd(g,f,new B.aAx(x),new B.aAy(x),new A.q(new A.eL(h,e,g),y.c))},
wd:function wd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aAw:function aAw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAx:function aAx(d){this.a=d},
aAv:function aAv(){},
aAy:function aAy(d){this.a=d},
Xf:function Xf(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=!0
_.as=!1
_.c=_.a=null},
bbO:function bbO(d){this.a=d},
bbP:function bbP(d,e,f){this.a=d
this.b=e
this.c=f},
bbQ:function bbQ(d){this.a=d},
bbR:function bbR(d){this.a=d},
bbH:function bbH(d){this.a=d},
bbS:function bbS(d,e){this.a=d
this.b=e},
bbJ:function bbJ(d){this.a=d},
bbK:function bbK(d){this.a=d},
bbL:function bbL(d){this.a=d},
bbM:function bbM(d){this.a=d},
bbN:function bbN(d){this.a=d},
bbI:function bbI(d){this.a=d},
bbU:function bbU(d){this.a=d},
bbV:function bbV(d){this.a=d},
bbW:function bbW(d){this.a=d},
bbT:function bbT(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[5],B)
D=c[17]
B.wd.prototype={
R(){return new B.Xf(new A.aq(C.a5,$.a8()),A.b([],y.t),C.f4)},
bn1(d){return this.e.$1(d)},
bjf(d){return this.f.$1(d)}}
B.Xf.prototype={
a1(){this.ad()
this.a_W()},
n(){var x=this.d
x.S$=$.a8()
x.L$=0
this.a8()},
adR(d){var x,w=this
switch(d){case"vehicles":x=A.eM(w.a.d,"vehicles")
break
case"drivers":x=A.eM(w.a.d,"drivers")
break
case"vehicle_assignments":x=A.eM(w.a.d,"assignments")
break
case"issues":x=A.eM(w.a.d,"issues")
break
case"repairs":x=A.eM(w.a.d,"repairs")
break
case"flotaryx_service_costs":x=A.eM(w.a.d,"service_costs")
break
case"flotaryx_vehicle_fine_entries":x=A.eM(w.a.d,"fines")
break
case"audit_export":x=A.eM(w.a.d,"exports")
break
case"audit_retention":x=A.eM(w.a.d,"retention")
break
default:x=d
break}return x},
adh(d){var x,w=this
switch(d){case"insert":x=A.eM(w.a.d,"added")
break
case"update":x=A.eM(w.a.d,"changed")
break
case"delete":x=A.eM(w.a.d,"deleted")
break
case"export":x=A.eM(w.a.d,"exported")
break
case"purge":x=A.eM(w.a.d,"removed_by_retention")
break
default:x=d
break}return x},
Bz(d){return this.aZs(d)},
a_W(){return this.Bz(!1)},
aZs(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Bz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:r.l(new B.bbO(r))
u=4
o=r.a
x=o.c==="owner"?7:9
break
case 7:n=y.N
m=y.z
q=A.d2(r.f,n,m)
if(d){l=r.e
J.oA(q,A.A(["p_before_at",C.f.gaS(l).h(0,"occurred_at"),"p_before_id",C.f.gaS(l).h(0,"id")],n,m))}x=10
return A.e(o.bn1(q),$async$Bz)
case 10:k=f
x=8
break
case 9:k=null
case 8:p=k
if(r.c==null){s=[1]
x=5
break}r.l(new B.bbP(r,p,d))
s.push(6)
x=5
break
case 4:u=3
i=t.pop()
if(r.c!=null)r.l(new B.bbQ(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.bbR(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Bz,w)},
aJR(){var x,w,v,u,t=this,s=C.j.O(t.d.a.a),r=s.length!==0
if(r){x=$.clB()
x=!x.b.test(s)}else x=!1
if(x){t.l(new B.bbH(t))
return}w=t.r
x=w==null
v=x?null:w.b
u=A.E(y.N,y.z)
if(r)u.k(0,"p_actor",s)
r=t.w
if(r!=null)u.k(0,"p_table",r)
r=t.x
if(r!=null)u.k(0,"p_operation",r)
if(!x)u.k(0,"p_from",w.a.e2().cG())
if(v!=null)u.k(0,"p_to",A.bh(A.ao(v),A.aE(v),A.aX(v)+1,0,0,0,0).e2().cG())
t.f=u
t.a_W()},
S4(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$S4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.a4(Date.now(),0,!1)
s=v.c
s.toString
x=2
return A.e(A.c0p(s,A.bh(A.ao(t)-2,1,1,0,0,0,0),null,v.r,t,null),$async$S4)
case 2:u=e
if(u!=null&&v.c!=null)v.l(new B.bbS(v,u))
return A.l(null,w)}})
return A.m($async$S4,w)},
GR(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$GR=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(!r.z||r.Q){x=1
break}r.l(new B.bbJ(r))
u=4
x=7
return A.e(r.a.bjf(r.f),$async$GR)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}if(q==null){r.l(new B.bbK(r))
s=[1]
x=5
break}if(J.f(q.h(0,"too_many"),!0)){r.l(new B.bbL(r))
s=[1]
x=5
break}p=new Uint8Array(A.bn(C.bA.d4(A.U(q.h(0,"csv")))))
x=8
return A.e(new A.mr().G0(p,"csv",C.a_k,"flotaryx-audit"),$async$GR)
case 8:s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null)r.l(new B.bbM(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.bbN(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$GR,w)},
aQC(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="occurred_at",e="changed_fields",d=A.bo(a0,C.a0,y.y)
d.toString
x=A.b([],y.p)
w=h.e
if(w.length===0&&!h.Q)x.push(A.c(A.eM(h.a.d,"no_events_match_the_filters"),g,g,g,g,g,g,g,g,g))
for(v=w.length,u=y.j,t=y.s,s=y.w,r=y.Y,q=y.l,p=0;p<w.length;w.length===v||(0,A.I)(w),++p){o=w[p]
n=A.c(h.adR(A.U(o.h(0,"source_table")))+" \xb7 "+h.adh(A.U(o.h(0,"operation"))),g,g,g,g,g,g,g,g,g)
m=d.wH(A.h2(A.U(o.h(0,f))).d3())
l=A.h2(A.U(o.h(0,f))).d3()
k=a0.a_(q)
j=k==null?g:r.a(k.r.e.h(0,C.a0))
j.toString
A.aW(a0,C.eO,s).toString
l=j.EF(new A.cv(A.ed(l),A.h5(l)),!1)
j=A.aV(o.h(0,"actor_id"))
if(j==null){j=C.a_7.h(0,h.a.d)
j=(j==null?C.zz:j).h(0,"system")
if(j==null)j="system"}j=A.b([m,l,j],t)
if(J.hd(u.a(o.h(0,e))))j.push(J.a4W(u.a(o.h(0,e)),", "))
i=o.h(0,"record_key")
if(typeof i=="string")j.push(i)
x.push(new A.dG(g,g,g,g,g,g,A.b8(!1,g,g,g,!0,g,g,g,!0,g,g,g,g,g,g,g,g,!1,g,g,g,g,g,A.c(C.f.aU(j," \xb7 "),g,g,g,g,g,g,g,g,g),g,n,g,g,g,g),g))}if(h.as){d=h.Q?g:new B.bbI(h)
x.push(A.aM(A.c(A.eM(h.a.d,"show_more"),g,g,g,g,g,g,g,g,g),g,g,g,d,g,g))}return A.ac(x,C.aM,g,C.w,C.B,0,C.A)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.bo(d,C.a0,y.y)
g.toString
x=i.r
w=A.bW(h,h,!0,h,h,h,h,h,h,h,A.c(A.eM(i.a.d,"audit_log"),h,h,h,h,h,h,h,h,h),h,h)
v=y.p
u=A.b([],v)
if(i.Q)u.push(C.cN)
t=i.y
if(t!=null)u.push(A.aB(h,h,h,A.c(t,h,h,h,h,h,h,h,h,h),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,C.M,h))
if(!i.Q&&!i.z&&i.y==null)u.push(A.c(A.eM(i.a.d,"audit_log_is_unavailable"),h,h,h,h,h,h,h,h,h))
if(!i.z&&i.y!=null){t=i.Q?h:i.gaKb()
u.push(A.aM(A.c(A.eM(i.a.d,"try_again"),h,h,h,h,h,h,h,h,h),h,h,h,t,h,h))}if(i.z){t=A.aw(A.df(h,C.aI,!1,h,!0,C.K,h,A.dk(),i.d,h,h,h,h,h,2,A.an(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eM(i.a.d,"user_uuid"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h),C.a1,!0,h,!0,h,!1,h,C.aK,h,h,h,h,h,h,h,h,h,1,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.ao,h,h,h,h,h,h,h,h,h,h,h,h,!0,C.T,h,C.a_,h,h,h,h),h,280)
s=i.w
if(s==null)s=""
r=A.an(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eM(i.a.d,"table"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
q=y.N
p=y.I
o=A.b([A.cl(A.c(A.eM(i.a.d,"all_tables"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["vehicles","drivers","vehicle_assignments","issues","repairs","flotaryx_service_costs","flotaryx_vehicle_fine_entries","audit_export","audit_retention"],m=n.length,l=y.r,k=0;k<m;++k){j=n[k]
o.push(new A.bv(j,A.c(i.adR(j),h,h,h,h,h,h,h,h,h),C.aq,h,l))}s=A.aw(A.cg(r,24,s,!0,h,o,h,h,new B.bbU(i),h,h,h,q),h,230)
r=i.x
if(r==null)r=""
o=A.an(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eM(i.a.d,"action"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
p=A.b([A.cl(A.c(A.eM(i.a.d,"all_actions"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["insert","update","delete","export","purge"],m=n.length,k=0;k<m;++k){j=n[k]
p.push(new A.bv(j,A.c(i.adh(j),h,h,h,h,h,h,h,h,h),C.aq,h,l))}t=A.cQ(C.az,A.b([t,s,A.aw(A.cg(o,24,r,!0,h,p,h,h,new B.bbV(i),h,h,h,q),h,230)],v),C.aL,12,12)
s=i.Q?h:i.gb3A()
r=x==null
g=A.b([A.d7(A.c(r?A.eM(i.a.d,"date_range"):g.nX(x.a)+" \u2013 "+g.nX(x.b),h,h,h,h,h,h,h,h,h),h,s)],v)
if(!r){s=i.Q?h:new B.bbW(i)
g.push(A.aM(A.c(A.eM(i.a.d,"clear_dates"),h,h,h,h,h,h,h,h,h),h,h,h,s,h,h))}s=i.Q?h:i.gaJQ()
g.push(A.aU(A.c(A.eM(i.a.d,"apply_filters"),h,h,h,h,h,h,h,h,h),h,s,h))
s=i.Q?h:i.gaKa()
g.push(A.d7(A.c(A.eM(i.a.d,"export_filtered_csv"),h,h,h,h,h,h,h,h,h),h,s))
C.f.G(u,A.b([t,C.a7,A.cQ(C.az,g,C.aL,8,8),C.a7,i.aQC(d)],v))}return A.bB(w,h,A.dF(!0,new A.c9(C.e3,h,h,new A.cI(D.a8R,A.c8(u,h,h,C.ar,h,h,!1),h),h),!0,!1,C.Z,!0,!0),h,h)}}
var z=a.updateTypes(["x<~>()","x<~>({append:r})","~()"])
B.aAw.prototype={
ayF(d,e){var x=0,w=A.n(y.X),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.a==="owner"){o=s.b.gah().e.a
o=o==null?null:o.r
o=o==null?null:o.a
o=o!==s.c}else o=!0
if(o){v=null
x=1
break}u=4
o=s.b
n=y.z
r=A.E(y.N,n)
J.c_(r,"p_company",s.d)
J.oA(r,e)
x=7
return A.e(o.ak(d,r,n),$async$$2)
case 7:q=g
r=o.gah().e.a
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
$2(d,e){return this.ayF(d,e)},
$S:1378}
B.aAx.prototype={
$1(d){return this.ayH(d)},
ayH(d){var x=0,w=A.n(y.v),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=y.g
x=3
return A.e(u.a.$2("flotaryx_audit_list",d),$async$$1)
case 3:t=s.a(f)
if(t==null)t=null
else{t=J.d6(t,new B.aAv(),y.P)
t=A.R(t,t.$ti.i("ap.E"))}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1379}
B.aAv.prototype={
$1(d){return A.e_(y.f.a(d),y.N,y.z)},
$S:48}
B.aAy.prototype={
$1(d){return this.ayG(d)},
ayG(d){var x=0,w=A.n(y.h),v,u=this,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.e(u.a.$2("flotaryx_audit_export",d),$async$$1)
case 3:t=f
v=t==null?null:A.e_(y.f.a(t),y.N,y.z)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1380}
B.bbO.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.bbP.prototype={
$0(){var x=this.a,w=this.b,v=w==null,u=!v
x.z=u
if(!this.c||v)C.f.ag(x.e)
if(u)C.f.G(x.e,w)
x.as=(v?null:J.b5(w))===50},
$S:0}
B.bbQ.prototype={
$0(){var x=this.a
return x.y=A.eM(x.a.d,"could_not_load_audit_events")},
$S:0}
B.bbR.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.bbH.prototype={
$0(){var x=this.a
return x.y=A.eM(x.a.d,"enter_a_valid_user_uuid")},
$S:0}
B.bbS.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bbJ.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.bbK.prototype={
$0(){var x=this.a
x.z=!1
C.f.ag(x.e)},
$S:0}
B.bbL.prototype={
$0(){var x=this.a
return x.y=A.eM(x.a.d,"narrow_the_filters_to_export_up_to_5_000_events")},
$S:0}
B.bbM.prototype={
$0(){var x=this.a
return x.y=A.eM(x.a.d,"could_not_export_csv")},
$S:0}
B.bbN.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.bbI.prototype={
$0(){return this.a.Bz(!0)},
$S:0}
B.bbU.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.w=x},
$S:3}
B.bbV.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.x=x},
$S:3}
B.bbW.prototype={
$0(){var x=this.a
return x.l(new B.bbT(x))},
$S:0}
B.bbT.prototype={
$0(){return this.a.r=null},
$S:0};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u
var v
x(v=B.Xf.prototype,"gaKb",0,0,null,["$1$append","$0"],["Bz","a_W"],1,0,0)
w(v,"gaJQ","aJR",2)
w(v,"gb3A","S4",0)
w(v,"gaKa","GR",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.wd,A.L)
x(B.aAw,A.GM)
w(A.kQ,[B.aAx,B.aAv,B.aAy,B.bbU,B.bbV])
x(B.Xf,A.N)
w(A.wo,[B.bbO,B.bbP,B.bbQ,B.bbR,B.bbH,B.bbS,B.bbJ,B.bbK,B.bbL,B.bbM,B.bbN,B.bbI,B.bbW,B.bbT])})()
A.a2t(b.typeUniverse,JSON.parse('{"wd":{"L":[],"i":[]},"Xf":{"N":["wd"]}}'))
var y=(function rtii(){var x=A.ak
return{r:x("bv<d>"),I:x("F<bv<d>>"),t:x("F<ab<d,@>>"),s:x("F<d>"),p:x("F<i>"),j:x("w<@>"),P:x("ab<d,@>"),f:x("ab<@,@>"),y:x("aT"),w:x("mI"),N:x("d"),c:x("q<+(d,d,d)>"),l:x("F0"),z:x("@"),v:x("w<ab<d,@>>?"),g:x("w<@>?"),h:x("ab<d,@>?"),Y:x("aT?"),X:x("M?"),H:x("~")}})();(function constants(){D.a8R=new A.ay(0,800,0,1/0)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cO9","clB",()=>A.b2("^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",!1,!1))})()};
(a=>{a["CqQxmwGGKYwJOkxfWc4pp2AzPyM="]=a.current})($__dart_deferred_initializers__);