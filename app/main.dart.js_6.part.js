((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cf7(d,e,f,g,h){var x=new B.ayh(g,d,h,e)
return new B.vx(g,f,new B.ayi(x),new B.ayj(x),new A.t(new A.f1(h,e,g),y.c))},
vx:function vx(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ayh:function ayh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ayi:function ayi(d){this.a=d},
ayg:function ayg(){},
ayj:function ayj(d){this.a=d},
VZ:function VZ(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=!0
_.as=!1
_.c=_.a=null},
b6X:function b6X(d){this.a=d},
b6Y:function b6Y(d,e,f){this.a=d
this.b=e
this.c=f},
b6Z:function b6Z(d){this.a=d},
b7_:function b7_(d){this.a=d},
b6Q:function b6Q(d){this.a=d},
b70:function b70(d,e){this.a=d
this.b=e},
b6S:function b6S(d){this.a=d},
b6T:function b6T(d){this.a=d},
b6U:function b6U(d){this.a=d},
b6V:function b6V(d){this.a=d},
b6W:function b6W(d){this.a=d},
b6R:function b6R(d){this.a=d},
b72:function b72(d){this.a=d},
b73:function b73(d){this.a=d},
b74:function b74(d){this.a=d},
b71:function b71(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[5],B)
D=c[17]
B.vx.prototype={
R(){return new B.VZ(new A.aC(C.ah,$.aa()),A.b([],y.t),C.f4)},
bjJ(d){return this.e.$1(d)},
bfX(d){return this.f.$1(d)}}
B.VZ.prototype={
a3(){this.ac()
this.ZI()},
n(){var x=this.d
x.P$=$.aa()
x.N$=0
this.aa()},
acd(d){var x,w=this
switch(d){case"vehicles":x=A.eF(w.a.d,"vehicles")
break
case"drivers":x=A.eF(w.a.d,"drivers")
break
case"vehicle_assignments":x=A.eF(w.a.d,"assignments")
break
case"issues":x=A.eF(w.a.d,"issues")
break
case"repairs":x=A.eF(w.a.d,"repairs")
break
case"flotaryx_service_costs":x=A.eF(w.a.d,"service_costs")
break
case"flotaryx_vehicle_fine_entries":x=A.eF(w.a.d,"fines")
break
case"audit_export":x=A.eF(w.a.d,"exports")
break
case"audit_retention":x=A.eF(w.a.d,"retention")
break
default:x=d
break}return x},
abD(d){var x,w=this
switch(d){case"insert":x=A.eF(w.a.d,"added")
break
case"update":x=A.eF(w.a.d,"changed")
break
case"delete":x=A.eF(w.a.d,"deleted")
break
case"export":x=A.eF(w.a.d,"exported")
break
case"purge":x=A.eF(w.a.d,"removed_by_retention")
break
default:x=d
break}return x},
B3(d){return this.aWZ(d)},
ZI(){return this.B3(!1)},
aWZ(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$B3=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:r.m(new B.b6X(r))
u=4
o=r.a
x=o.c==="owner"?7:9
break
case 7:n=y.N
m=y.z
q=A.di(r.f,n,m)
if(d){l=r.e
J.pI(q,A.B(["p_before_at",C.h.gaQ(l).h(0,"occurred_at"),"p_before_id",C.h.gaQ(l).h(0,"id")],n,m))}x=10
return A.e(o.bjJ(q),$async$B3)
case 10:k=f
x=8
break
case 9:k=null
case 8:p=k
if(r.c==null){s=[1]
x=5
break}r.m(new B.b6Y(r,p,d))
s.push(6)
x=5
break
case 4:u=3
i=t.pop()
if(r.c!=null)r.m(new B.b6Z(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new B.b7_(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$B3,w)},
aHC(){var x,w,v,u,t=this,s=C.m.T(t.d.a.a),r=s.length!==0
if(r){x=$.cco()
x=!x.b.test(s)}else x=!1
if(x){t.m(new B.b6Q(t))
return}w=t.r
x=w==null
v=x?null:w.b
u=A.D(y.N,y.z)
if(r)u.k(0,"p_actor",s)
r=t.w
if(r!=null)u.k(0,"p_table",r)
r=t.x
if(r!=null)u.k(0,"p_operation",r)
if(!x)u.k(0,"p_from",w.a.eg().dQ())
if(v!=null)u.k(0,"p_to",A.bq(A.au(v),A.aF(v),A.aZ(v)+1,0,0,0,0).eg().dQ())
t.f=u
t.ZI()},
QT(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$QT=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.al(Date.now(),0,!1)
s=v.c
s.toString
x=2
return A.e(A.bST(s,A.bq(A.au(t)-2,1,1,0,0,0,0),null,v.r,t,null),$async$QT)
case 2:u=e
if(u!=null&&v.c!=null)v.m(new B.b70(v,u))
return A.l(null,w)}})
return A.m($async$QT,w)},
G3(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$G3=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(!r.z||r.Q){x=1
break}r.m(new B.b6S(r))
u=4
x=7
return A.e(r.a.bfX(r.f),$async$G3)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}if(q==null){r.m(new B.b6T(r))
s=[1]
x=5
break}if(J.f(q.h(0,"too_many"),!0)){r.m(new B.b6U(r))
s=[1]
x=5
break}p=new Uint8Array(A.bg(C.by.d_(A.a5(q.h(0,"csv")))))
x=8
return A.e(new A.m6().Fg(p,"csv",C.ZS,"flotaryx-audit"),$async$G3)
case 8:s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null)r.m(new B.b6V(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new B.b6W(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$G3,w)},
aOf(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="occurred_at",e="changed_fields",d=A.bA(a0,C.a4,y.y)
d.toString
x=A.b([],y.p)
w=h.e
if(w.length===0&&!h.Q)x.push(A.c(A.eF(h.a.d,"no_events_match_the_filters"),g,g,g,g,g,g,g,g,g))
for(v=w.length,u=y.j,t=y.s,s=y.w,r=y.Y,q=y.l,p=0;p<w.length;w.length===v||(0,A.I)(w),++p){o=w[p]
n=A.c(h.acd(A.a5(o.h(0,"source_table")))+" \xb7 "+h.abD(A.a5(o.h(0,"operation"))),g,g,g,g,g,g,g,g,g)
m=d.wr(A.n5(A.a5(o.h(0,f))).dc())
l=A.n5(A.a5(o.h(0,f))).dc()
k=a0.a_(q)
j=k==null?g:r.a(k.r.e.h(0,C.a4))
j.toString
A.aT(a0,C.eN,s).toString
l=j.DV(new A.cu(A.ep(l),A.hE(l)),!1)
j=A.bp(o.h(0,"actor_id"))
if(j==null){j=C.ZF.h(0,h.a.d)
j=(j==null?C.zi:j).h(0,"system")
if(j==null)j="system"}j=A.b([m,l,j],t)
if(J.i9(u.a(o.h(0,e))))j.push(J.a3k(u.a(o.h(0,e)),", "))
i=o.h(0,"record_key")
if(typeof i=="string")j.push(i)
x.push(new A.e6(g,g,g,g,g,g,A.ba(!1,g,g,g,!0,g,g,g,!0,g,g,g,g,g,g,g,g,!1,g,g,g,g,g,A.c(C.h.b_(j," \xb7 "),g,g,g,g,g,g,g,g,g),g,n,g,g,g,g),g))}if(h.as){d=h.Q?g:new B.b6R(h)
x.push(A.aS(A.c(A.eF(h.a.d,"show_more"),g,g,g,g,g,g,g,g,g),g,g,g,d,g,g))}return A.ad(x,C.aY,g,C.w,C.F,0,C.E)},
B(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.bA(d,C.a4,y.y)
g.toString
x=i.r
w=A.c1(h,h,!0,h,h,h,h,h,h,h,A.c(A.eF(i.a.d,"audit_log"),h,h,h,h,h,h,h,h,h),h,h)
v=y.p
u=A.b([],v)
if(i.Q)u.push(C.dD)
t=i.y
if(t!=null)u.push(A.aH(h,h,h,A.c(t,h,h,h,h,h,h,h,h,h),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,C.P,h))
if(!i.Q&&!i.z&&i.y==null)u.push(A.c(A.eF(i.a.d,"audit_log_is_unavailable"),h,h,h,h,h,h,h,h,h))
if(!i.z&&i.y!=null){t=i.Q?h:i.gaHW()
u.push(A.aS(A.c(A.eF(i.a.d,"try_again"),h,h,h,h,h,h,h,h,h),h,h,h,t,h,h))}if(i.z){t=A.as(A.dN(h,C.aK,!1,h,!0,C.M,h,A.dW(),i.d,h,h,h,h,h,2,A.ar(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eF(i.a.d,"user_uuid"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h),C.a3,!0,h,!0,h,!1,h,C.b_,h,h,h,h,h,h,h,h,h,1,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.aA,h,h,h,h,h,h,h,h,h,h,h,h,!0,C.V,h,C.a2,h,h,h,h),h,280)
s=i.w
if(s==null)s=""
r=A.ar(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eF(i.a.d,"table"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
q=y.N
p=y.I
o=A.b([A.ce(A.c(A.eF(i.a.d,"all_tables"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["vehicles","drivers","vehicle_assignments","issues","repairs","flotaryx_service_costs","flotaryx_vehicle_fine_entries","audit_export","audit_retention"],m=n.length,l=y.r,k=0;k<m;++k){j=n[k]
o.push(new A.bx(j,A.c(i.acd(j),h,h,h,h,h,h,h,h,h),C.aG,h,l))}s=A.as(A.cl(r,24,s,!0,h,o,h,h,new B.b72(i),h,h,h,q),h,230)
r=i.x
if(r==null)r=""
o=A.ar(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.eF(i.a.d,"action"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
p=A.b([A.ce(A.c(A.eF(i.a.d,"all_actions"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["insert","update","delete","export","purge"],m=n.length,k=0;k<m;++k){j=n[k]
p.push(new A.bx(j,A.c(i.abD(j),h,h,h,h,h,h,h,h,h),C.aG,h,l))}t=A.d9(C.aF,A.b([t,s,A.as(A.cl(o,24,r,!0,h,p,h,h,new B.b73(i),h,h,h,q),h,230)],v),C.aR,12,12)
s=i.Q?h:i.gb0R()
r=x==null
g=A.b([A.dr(A.c(r?A.eF(i.a.d,"date_range"):g.nQ(x.a)+" \u2013 "+g.nQ(x.b),h,h,h,h,h,h,h,h,h),h,s)],v)
if(!r){s=i.Q?h:new B.b74(i)
g.push(A.aS(A.c(A.eF(i.a.d,"clear_dates"),h,h,h,h,h,h,h,h,h),h,h,h,s,h,h))}s=i.Q?h:i.gaHB()
g.push(A.b1(A.c(A.eF(i.a.d,"apply_filters"),h,h,h,h,h,h,h,h,h),h,s,h))
s=i.Q?h:i.gaHV()
g.push(A.dr(A.c(A.eF(i.a.d,"export_filtered_csv"),h,h,h,h,h,h,h,h,h),h,s))
C.h.G(u,A.b([t,C.ac,A.d9(C.aF,g,C.aR,8,8),C.ac,i.aOf(d)],v))}return A.bH(w,h,A.dI(!0,new A.ck(C.e0,h,h,new A.cC(D.a88,A.c6(u,h,h,C.ao,h,h,!1),h),h),!0,!1,C.a0,!0,!0),h,h)}}
var z=a.updateTypes(["C<~>()","C<~>({append:u})","~()"])
B.ayh.prototype={
awI(d,e){var x=0,w=A.n(y.X),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.a==="owner"){o=s.b.gaw().e.a
o=o==null?null:o.r
o=o==null?null:o.a
o=o!==s.c}else o=!0
if(o){v=null
x=1
break}u=4
o=s.b
n=y.z
r=A.D(y.N,n)
J.c4(r,"p_company",s.d)
J.pI(r,e)
x=7
return A.e(o.aR(d,r,n),$async$$2)
case 7:q=g
r=o.gaw().e.a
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
r=A.a_(l)
if(r instanceof A.cO){p=r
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
$2(d,e){return this.awI(d,e)},
$S:1263}
B.ayi.prototype={
$1(d){return this.awK(d)},
awK(d){var x=0,w=A.n(y.v),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=y.g
x=3
return A.e(u.a.$2("flotaryx_audit_list",d),$async$$1)
case 3:t=s.a(f)
if(t==null)t=null
else{t=J.cQ(t,new B.ayg(),y.P)
t=A.P(t,t.$ti.i("an.E"))}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1264}
B.ayg.prototype={
$1(d){return A.ec(y.f.a(d),y.N,y.z)},
$S:46}
B.ayj.prototype={
$1(d){return this.awJ(d)},
awJ(d){var x=0,w=A.n(y.h),v,u=this,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.e(u.a.$2("flotaryx_audit_export",d),$async$$1)
case 3:t=f
v=t==null?null:A.ec(y.f.a(t),y.N,y.z)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1265}
B.b6X.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.b6Y.prototype={
$0(){var x=this.a,w=this.b,v=w==null,u=!v
x.z=u
if(!this.c||v)C.h.ad(x.e)
if(u)C.h.G(x.e,w)
x.as=(v?null:J.b4(w))===50},
$S:0}
B.b6Z.prototype={
$0(){var x=this.a
return x.y=A.eF(x.a.d,"could_not_load_audit_events")},
$S:0}
B.b7_.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.b6Q.prototype={
$0(){var x=this.a
return x.y=A.eF(x.a.d,"enter_a_valid_user_uuid")},
$S:0}
B.b70.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.b6S.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.b6T.prototype={
$0(){var x=this.a
x.z=!1
C.h.ad(x.e)},
$S:0}
B.b6U.prototype={
$0(){var x=this.a
return x.y=A.eF(x.a.d,"narrow_the_filters_to_export_up_to_5_000_events")},
$S:0}
B.b6V.prototype={
$0(){var x=this.a
return x.y=A.eF(x.a.d,"could_not_export_csv")},
$S:0}
B.b6W.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.b6R.prototype={
$0(){return this.a.B3(!0)},
$S:0}
B.b72.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.w=x},
$S:3}
B.b73.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.x=x},
$S:3}
B.b74.prototype={
$0(){var x=this.a
return x.m(new B.b71(x))},
$S:0}
B.b71.prototype={
$0(){return this.a.r=null},
$S:0};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u
var v
x(v=B.VZ.prototype,"gaHW",0,0,null,["$1$append","$0"],["B3","ZI"],1,0,0)
w(v,"gaHB","aHC",2)
w(v,"gb0R","QT",0)
w(v,"gaHV","G3",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.vx,A.L)
x(B.ayh,A.FJ)
w(A.kx,[B.ayi,B.ayg,B.ayj,B.b72,B.b73])
x(B.VZ,A.O)
w(A.vI,[B.b6X,B.b6Y,B.b6Z,B.b7_,B.b6Q,B.b70,B.b6S,B.b6T,B.b6U,B.b6V,B.b6W,B.b6R,B.b74,B.b71])})()
A.a0U(b.typeUniverse,JSON.parse('{"vx":{"L":[],"i":[]},"VZ":{"O":["vx"]}}'))
var y=(function rtii(){var x=A.ai
return{r:x("bx<d>"),I:x("H<bx<d>>"),t:x("H<a9<d,@>>"),s:x("H<d>"),p:x("H<i>"),j:x("y<@>"),P:x("a9<d,@>"),f:x("a9<@,@>"),y:x("aQ"),w:x("mm"),N:x("d"),c:x("t<+(d,d,d)>"),l:x("E2"),z:x("@"),v:x("y<a9<d,@>>?"),g:x("y<@>?"),h:x("a9<d,@>?"),Y:x("aQ?"),X:x("V?"),H:x("~")}})();(function constants(){D.a88=new A.ax(0,800,0,1/0)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cEf","cco",()=>A.bc("^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",!1,!1))})()};
(a=>{a["FIssbVXHN7cSUx48x91I7Q6yoUo="]=a.current})($__dart_deferred_initializers__);