((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c9r(d,e,f,g,h){var x=new B.awI(g,d,h,e)
return new B.uR(g,f,new B.awJ(x),new B.awK(x),new A.u(new A.fb(h,e,g),y.c))},
uR:function uR(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
awI:function awI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
awJ:function awJ(d){this.a=d},
awH:function awH(){},
awK:function awK(d){this.a=d},
Vc:function Vc(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=!0
_.as=!1
_.c=_.a=null},
b4y:function b4y(d){this.a=d},
b4z:function b4z(d,e,f){this.a=d
this.b=e
this.c=f},
b4A:function b4A(d){this.a=d},
b4B:function b4B(d){this.a=d},
b4r:function b4r(d){this.a=d},
b4C:function b4C(d,e){this.a=d
this.b=e},
b4t:function b4t(d){this.a=d},
b4u:function b4u(d){this.a=d},
b4v:function b4v(d){this.a=d},
b4w:function b4w(d){this.a=d},
b4x:function b4x(d){this.a=d},
b4s:function b4s(d){this.a=d},
b4E:function b4E(d){this.a=d},
b4F:function b4F(d){this.a=d},
b4G:function b4G(d){this.a=d},
b4D:function b4D(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[5],B)
D=c[17]
B.uR.prototype={
S(){return new B.Vc(new A.aJ(C.ar,$.a8()),A.b([],y.t),C.h3)},
bh6(d){return this.e.$1(d)},
bdp(d){return this.f.$1(d)}}
B.Vc.prototype={
a3(){this.ab()
this.YI()},
m(){var x=this.d
x.P$=$.a8()
x.K$=0
this.ad()},
ab_(d){var x,w=this
switch(d){case"vehicles":x=A.eA(w.a.d,"vehicles")
break
case"drivers":x=A.eA(w.a.d,"drivers")
break
case"vehicle_assignments":x=A.eA(w.a.d,"assignments")
break
case"issues":x=A.eA(w.a.d,"issues")
break
case"repairs":x=A.eA(w.a.d,"repairs")
break
case"flotaryx_service_costs":x=A.eA(w.a.d,"service_costs")
break
case"flotaryx_vehicle_fine_entries":x=A.eA(w.a.d,"fines")
break
case"audit_export":x=A.eA(w.a.d,"exports")
break
case"audit_retention":x=A.eA(w.a.d,"retention")
break
default:x=d
break}return x},
aaq(d){var x,w=this
switch(d){case"insert":x=A.eA(w.a.d,"added")
break
case"update":x=A.eA(w.a.d,"changed")
break
case"delete":x=A.eA(w.a.d,"deleted")
break
case"export":x=A.eA(w.a.d,"exported")
break
case"purge":x=A.eA(w.a.d,"removed_by_retention")
break
default:x=d
break}return x},
AJ(d){return this.aUD(d)},
YI(){return this.AJ(!1)},
aUD(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$AJ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:r.n(new B.b4y(r))
u=4
o=r.a
x=o.c==="owner"?7:9
break
case 7:n=y.N
m=y.z
q=A.dh(r.f,n,m)
if(d){l=r.e
J.qZ(q,A.A(["p_before_at",C.h.gaP(l).h(0,"occurred_at"),"p_before_id",C.h.gaP(l).h(0,"id")],n,m))}x=10
return A.e(o.bh6(q),$async$AJ)
case 10:k=f
x=8
break
case 9:k=null
case 8:p=k
if(r.c==null){s=[1]
x=5
break}r.n(new B.b4z(r,p,d))
s.push(6)
x=5
break
case 4:u=3
i=t.pop()
if(r.c!=null)r.n(new B.b4A(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b4B(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$AJ,w)},
aFz(){var x,w,v,u,t=this,s=C.o.U(t.d.a.a),r=s.length!==0
if(r){x=$.c6O()
x=!x.b.test(s)}else x=!1
if(x){t.n(new B.b4r(t))
return}w=t.r
x=w==null
v=x?null:w.b
u=A.E(y.N,y.z)
if(r)u.k(0,"p_actor",s)
r=t.w
if(r!=null)u.k(0,"p_table",r)
r=t.x
if(r!=null)u.k(0,"p_operation",r)
if(!x)u.k(0,"p_from",w.a.f_().ee())
if(v!=null)u.k(0,"p_to",A.bn(A.aA(v),A.aL(v),A.ba(v)+1,0,0,0,0).f_().ee())
t.f=u
t.YI()},
Q6(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Q6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.aw(Date.now(),0,!1)
s=v.c
s.toString
x=2
return A.e(A.bNZ(s,A.bn(A.aA(t)-2,1,1,0,0,0,0),null,v.r,t,null),$async$Q6)
case 2:u=e
if(u!=null&&v.c!=null)v.n(new B.b4C(v,u))
return A.l(null,w)}})
return A.m($async$Q6,w)},
Fv(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$Fv=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(!r.z||r.Q){x=1
break}r.n(new B.b4t(r))
u=4
x=7
return A.e(r.a.bdp(r.f),$async$Fv)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}if(q==null){r.n(new B.b4u(r))
s=[1]
x=5
break}if(J.f(q.h(0,"too_many"),!0)){r.n(new B.b4v(r))
s=[1]
x=5
break}p=new Uint8Array(A.bc(C.bx.cY(A.a5(q.h(0,"csv")))))
x=8
return A.e(new A.lR().EK(p,"csv",C.Zj,"flotaryx-audit"),$async$Fv)
case 8:s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null)r.n(new B.b4w(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b4x(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Fv,w)},
aM6(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="occurred_at",e="changed_fields",d=A.bA(a0,C.a5,y.y)
d.toString
x=A.b([],y.p)
w=h.e
if(w.length===0&&!h.Q)x.push(A.c(A.eA(h.a.d,"no_events_match_the_filters"),g,g,g,g,g,g,g,g,g))
for(v=w.length,u=y.j,t=y.s,s=y.w,r=y.Y,q=y.l,p=0;p<w.length;w.length===v||(0,A.I)(w),++p){o=w[p]
n=A.c(h.ab_(A.a5(o.h(0,"source_table")))+" \xb7 "+h.aaq(A.a5(o.h(0,"operation"))),g,g,g,g,g,g,g,g,g)
m=d.w3(A.mT(A.a5(o.h(0,f))).da())
l=A.mT(A.a5(o.h(0,f))).da()
k=a0.Z(q)
j=k==null?g:r.a(k.r.e.h(0,C.a5))
j.toString
A.aQ(a0,C.eN,s).toString
l=j.Dn(new A.cs(A.ek(l),A.hA(l)),!1)
j=A.bq(o.h(0,"actor_id"))
if(j==null){j=C.Z4.h(0,h.a.d)
j=(j==null?C.yW:j).h(0,"system")
if(j==null)j="system"}j=A.b([m,l,j],t)
if(J.i1(u.a(o.h(0,e))))j.push(J.a2j(u.a(o.h(0,e)),", "))
i=o.h(0,"record_key")
if(typeof i=="string")j.push(i)
x.push(new A.dT(g,g,g,g,g,g,A.b7(!1,g,g,g,!0,g,g,g,!0,g,g,g,g,g,g,g,g,!1,g,g,g,g,g,A.c(C.h.b4(j," \xb7 "),g,g,g,g,g,g,g,g,g),g,n,g,g,g,g),g))}if(h.as){d=h.Q?g:new B.b4s(h)
x.push(A.aU(A.c(A.eA(h.a.d,"show_more"),g,g,g,g,g,g,g,g,g),g,g,g,d,g,g))}return A.ag(x,C.b6,g,C.y,C.F,0,C.G)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.bA(d,C.a5,y.y)
g.toString
x=i.r
w=A.c3(h,h,!0,h,h,h,h,h,h,h,A.c(A.eA(i.a.d,"audit_log"),h,h,h,h,h,h,h,h,h),h)
v=y.p
u=A.b([],v)
if(i.Q)u.push(C.dO)
t=i.y
if(t!=null)u.push(A.aS(h,h,h,A.c(t,h,h,h,h,h,h,h,h,h),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,C.R,h))
if(!i.Q&&!i.z&&i.y==null)u.push(A.c(A.eA(i.a.d,"audit_log_is_unavailable"),h,h,h,h,h,h,h,h,h))
if(!i.z&&i.y!=null){t=i.Q?h:i.gaFT()
u.push(A.aU(A.c(A.eA(i.a.d,"try_again"),h,h,h,h,h,h,h,h,h),h,h,h,t,h,h))}if(i.z){t=A.ar(A.dN(h,C.aO,!1,h,!0,C.M,h,A.dR(),i.d,h,h,h,h,h,2,A.aq(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eA(i.a.d,"user_uuid"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h),C.a4,!0,h,!0,h,!1,h,C.b_,h,h,h,h,h,h,h,h,h,1,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.az,h,h,h,h,h,h,h,h,h,h,h,h,!0,C.W,h,C.a2,h,h,h,h),h,280)
s=i.w
if(s==null)s=""
r=A.aq(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eA(i.a.d,"table"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
q=y.N
p=y.I
o=A.b([A.cd(A.c(A.eA(i.a.d,"all_tables"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["vehicles","drivers","vehicle_assignments","issues","repairs","flotaryx_service_costs","flotaryx_vehicle_fine_entries","audit_export","audit_retention"],m=n.length,l=y.r,k=0;k<m;++k){j=n[k]
o.push(new A.by(j,A.c(i.ab_(j),h,h,h,h,h,h,h,h,h),C.aH,h,l))}s=A.ar(A.cq(r,24,s,!0,h,o,h,h,new B.b4E(i),h,h,h,q),h,230)
r=i.x
if(r==null)r=""
o=A.aq(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eA(i.a.d,"action"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
p=A.b([A.cd(A.c(A.eA(i.a.d,"all_actions"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["insert","update","delete","export","purge"],m=n.length,k=0;k<m;++k){j=n[k]
p.push(new A.by(j,A.c(i.aaq(j),h,h,h,h,h,h,h,h,h),C.aH,h,l))}t=A.de(C.aG,A.b([t,s,A.ar(A.cq(o,24,r,!0,h,p,h,h,new B.b4F(i),h,h,h,q),h,230)],v),C.aW,12,12)
s=i.Q?h:i.gaZq()
r=x==null
g=A.b([A.dt(A.c(r?A.eA(i.a.d,"date_range"):g.nF(x.a)+" \u2013 "+g.nF(x.b),h,h,h,h,h,h,h,h,h),h,s)],v)
if(!r){s=i.Q?h:new B.b4G(i)
g.push(A.aU(A.c(A.eA(i.a.d,"clear_dates"),h,h,h,h,h,h,h,h,h),h,h,h,s,h,h))}s=i.Q?h:i.gaFy()
g.push(A.b2(A.c(A.eA(i.a.d,"apply_filters"),h,h,h,h,h,h,h,h,h),h,s,h))
s=i.Q?h:i.gaFS()
g.push(A.dt(A.c(A.eA(i.a.d,"export_filtered_csv"),h,h,h,h,h,h,h,h,h),h,s))
C.h.J(u,A.b([t,C.ad,A.de(C.aG,g,C.aW,8,8),C.ad,i.aM6(d)],v))}return A.bK(w,h,A.dF(!0,new A.co(C.e_,h,h,new A.cD(D.a7x,A.c1(u,h,h,C.aq,h,h,!1),h),h),!0,!1,C.a1,!0,!0),h,h)}}
var z=a.updateTypes(["B<~>()","B<~>({append:x})","~()"])
B.awI.prototype={
auT(d,e){var x=0,w=A.n(y.X),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.a==="owner"){o=s.b.gaO().e.a
o=o==null?null:o.r
o=o==null?null:o.a
o=o!==s.c}else o=!0
if(o){v=null
x=1
break}u=4
o=s.b
n=y.z
r=A.E(y.N,n)
J.ci(r,"p_company",s.d)
J.qZ(r,e)
x=7
return A.e(o.aQ(d,r,n),$async$$2)
case 7:q=g
r=o.gaO().e.a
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
r=A.a2(l)
if(r instanceof A.d4){p=r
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
$2(d,e){return this.auT(d,e)},
$S:1217}
B.awJ.prototype={
$1(d){return this.auV(d)},
auV(d){var x=0,w=A.n(y.v),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=y.g
x=3
return A.e(u.a.$2("flotaryx_audit_list",d),$async$$1)
case 3:t=s.a(f)
if(t==null)t=null
else{t=J.cJ(t,new B.awH(),y.P)
t=A.N(t,t.$ti.i("al.E"))}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1218}
B.awH.prototype={
$1(d){return A.e2(y.f.a(d),y.N,y.z)},
$S:41}
B.awK.prototype={
$1(d){return this.auU(d)},
auU(d){var x=0,w=A.n(y.h),v,u=this,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.e(u.a.$2("flotaryx_audit_export",d),$async$$1)
case 3:t=f
v=t==null?null:A.e2(y.f.a(t),y.N,y.z)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1219}
B.b4y.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.b4z.prototype={
$0(){var x=this.a,w=this.b,v=w==null,u=!v
x.z=u
if(!this.c||v)C.h.ae(x.e)
if(u)C.h.J(x.e,w)
x.as=(v?null:J.bd(w))===50},
$S:0}
B.b4A.prototype={
$0(){var x=this.a
return x.y=A.eA(x.a.d,"could_not_load_audit_events")},
$S:0}
B.b4B.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.b4r.prototype={
$0(){var x=this.a
return x.y=A.eA(x.a.d,"enter_a_valid_user_uuid")},
$S:0}
B.b4C.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.b4t.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.b4u.prototype={
$0(){var x=this.a
x.z=!1
C.h.ae(x.e)},
$S:0}
B.b4v.prototype={
$0(){var x=this.a
return x.y=A.eA(x.a.d,"narrow_the_filters_to_export_up_to_5_000_events")},
$S:0}
B.b4w.prototype={
$0(){var x=this.a
return x.y=A.eA(x.a.d,"could_not_export_csv")},
$S:0}
B.b4x.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.b4s.prototype={
$0(){return this.a.AJ(!0)},
$S:0}
B.b4E.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.w=x},
$S:3}
B.b4F.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.x=x},
$S:3}
B.b4G.prototype={
$0(){var x=this.a
return x.n(new B.b4D(x))},
$S:0}
B.b4D.prototype={
$0(){return this.a.r=null},
$S:0};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u
var v
x(v=B.Vc.prototype,"gaFT",0,0,null,["$1$append","$0"],["AJ","YI"],1,0,0)
w(v,"gaFy","aFz",2)
w(v,"gaZq","Q6",0)
w(v,"gaFS","Fv",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.uR,A.M)
x(B.awI,A.F1)
w(A.ki,[B.awJ,B.awH,B.awK,B.b4E,B.b4F])
x(B.Vc,A.R)
w(A.v2,[B.b4y,B.b4z,B.b4A,B.b4B,B.b4r,B.b4C,B.b4t,B.b4u,B.b4v,B.b4w,B.b4x,B.b4s,B.b4G,B.b4D])})()
A.a0_(b.typeUniverse,JSON.parse('{"uR":{"M":[],"i":[]},"Vc":{"R":["uR"]}}'))
var y=(function rtii(){var x=A.aj
return{r:x("by<d>"),I:x("H<by<d>>"),t:x("H<ac<d,@>>"),s:x("H<d>"),p:x("H<i>"),j:x("D<@>"),P:x("ac<d,@>"),f:x("ac<@,@>"),y:x("aN"),w:x("m8"),N:x("d"),c:x("u<+(d,d,d)>"),l:x("Dq"),z:x("@"),v:x("D<ac<d,@>>?"),g:x("D<@>?"),h:x("ac<d,@>?"),Y:x("aN?"),X:x("Y?"),H:x("~")}})();(function constants(){D.a7x=new A.av(0,800,0,1/0)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cy5","c6O",()=>A.bp("^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",!1,!1))})()};
(a=>{a["FP0ZJFYqdTNX/jXz/f5iomszc1o="]=a.current})($__dart_deferred_initializers__);