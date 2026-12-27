((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c6l(d,e,f,g,h){var x=new B.avM(g,d,h,e)
return new B.uC(g,f,new B.avN(x),new B.avO(x),new A.x(new A.fq(h,e,g),y.c))},
uC:function uC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
avM:function avM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
avN:function avN(d){this.a=d},
avL:function avL(){},
avO:function avO(d){this.a=d},
UB:function UB(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=!0
_.as=!1
_.c=_.a=null},
b3e:function b3e(d){this.a=d},
b3f:function b3f(d,e,f){this.a=d
this.b=e
this.c=f},
b3g:function b3g(d){this.a=d},
b3h:function b3h(d){this.a=d},
b37:function b37(d){this.a=d},
b3i:function b3i(d,e){this.a=d
this.b=e},
b39:function b39(d){this.a=d},
b3a:function b3a(d){this.a=d},
b3b:function b3b(d){this.a=d},
b3c:function b3c(d){this.a=d},
b3d:function b3d(d){this.a=d},
b38:function b38(d){this.a=d},
b3k:function b3k(d){this.a=d},
b3l:function b3l(d){this.a=d},
b3m:function b3m(d){this.a=d},
b3j:function b3j(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[5],B)
D=c[17]
B.uC.prototype={
U(){return new B.UB(new A.aH(C.ap,$.a8()),A.b([],y.t),C.h_)},
bf4(d){return this.e.$1(d)},
bbo(d){return this.f.$1(d)}}
B.UB.prototype={
a5(){this.ab()
this.Y0()},
m(){var x=this.d
x.P$=$.a8()
x.K$=0
this.ah()},
aad(d){var x,w=this
switch(d){case"vehicles":x=A.ex(w.a.d,"vehicles")
break
case"drivers":x=A.ex(w.a.d,"drivers")
break
case"vehicle_assignments":x=A.ex(w.a.d,"assignments")
break
case"issues":x=A.ex(w.a.d,"issues")
break
case"repairs":x=A.ex(w.a.d,"repairs")
break
case"flotaryx_service_costs":x=A.ex(w.a.d,"service_costs")
break
case"flotaryx_vehicle_fine_entries":x=A.ex(w.a.d,"fines")
break
case"audit_export":x=A.ex(w.a.d,"exports")
break
case"audit_retention":x=A.ex(w.a.d,"retention")
break
default:x=d
break}return x},
a9E(d){var x,w=this
switch(d){case"insert":x=A.ex(w.a.d,"added")
break
case"update":x=A.ex(w.a.d,"changed")
break
case"delete":x=A.ex(w.a.d,"deleted")
break
case"export":x=A.ex(w.a.d,"exported")
break
case"purge":x=A.ex(w.a.d,"removed_by_retention")
break
default:x=d
break}return x},
Ax(d){return this.aT4(d)},
Y0(){return this.Ax(!1)},
aT4(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Ax=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:r.n(new B.b3e(r))
u=4
o=r.a
x=o.c==="owner"?7:9
break
case 7:n=y.N
m=y.z
q=A.dh(r.f,n,m)
if(d){l=r.e
J.ut(q,A.B(["p_before_at",C.h.gaO(l).h(0,"occurred_at"),"p_before_id",C.h.gaO(l).h(0,"id")],n,m))}x=10
return A.f(o.bf4(q),$async$Ax)
case 10:k=f
x=8
break
case 9:k=null
case 8:p=k
if(r.c==null){s=[1]
x=5
break}r.n(new B.b3f(r,p,d))
s.push(6)
x=5
break
case 4:u=3
i=t.pop()
if(r.c!=null)r.n(new B.b3g(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b3h(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ax,w)},
aEg(){var x,w,v,u,t=this,s=C.o.W(t.d.a.a),r=s.length!==0
if(r){x=$.c3I()
x=!x.b.test(s)}else x=!1
if(x){t.n(new B.b37(t))
return}w=t.r
x=w==null
v=x?null:w.b
u=A.C(y.N,y.z)
if(r)u.k(0,"p_actor",s)
r=t.w
if(r!=null)u.k(0,"p_table",r)
r=t.x
if(r!=null)u.k(0,"p_operation",r)
if(!x)u.k(0,"p_from",w.a.fe().ew())
if(v!=null)u.k(0,"p_to",A.bk(A.aC(v),A.aN(v),A.bd(v)+1,0,0,0,0).fe().ew())
t.f=u
t.Y0()},
Pw(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Pw=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.ax(Date.now(),0,!1)
s=v.c
s.toString
x=2
return A.f(A.bL4(s,A.bk(A.aC(t)-2,1,1,0,0,0,0),null,v.r,t,null),$async$Pw)
case 2:u=e
if(u!=null&&v.c!=null)v.n(new B.b3i(v,u))
return A.l(null,w)}})
return A.m($async$Pw,w)},
Fb(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$Fb=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(!r.z||r.Q){x=1
break}r.n(new B.b39(r))
u=4
x=7
return A.f(r.a.bbo(r.f),$async$Fb)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}if(q==null){r.n(new B.b3a(r))
s=[1]
x=5
break}if(J.e(q.h(0,"too_many"),!0)){r.n(new B.b3b(r))
s=[1]
x=5
break}p=new Uint8Array(A.ba(C.bz.cY(A.a6(q.h(0,"csv")))))
x=8
return A.f(new A.mJ().LH(p,"csv",C.YB,"flotaryx-audit"),$async$Fb)
case 8:s.push(6)
x=5
break
case 4:u=3
n=t.pop()
if(r.c!=null)r.n(new B.b3c(r))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.b3d(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Fb,w)},
aKG(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="occurred_at",e="changed_fields",d=A.bC(a0,C.a3,y.y)
d.toString
x=A.b([],y.p)
w=h.e
if(w.length===0&&!h.Q)x.push(A.c(A.ex(h.a.d,"no_events_match_the_filters"),g,g,g,g,g,g,g,g,g))
for(v=w.length,u=y.j,t=y.s,s=y.w,r=y.Y,q=y.l,p=0;p<w.length;w.length===v||(0,A.I)(w),++p){o=w[p]
n=A.c(h.aad(A.a6(o.h(0,"source_table")))+" \xb7 "+h.a9E(A.a6(o.h(0,"operation"))),g,g,g,g,g,g,g,g,g)
m=d.vU(A.ra(A.a6(o.h(0,f))).dv())
l=A.ra(A.a6(o.h(0,f))).dv()
k=a0.Z(q)
j=k==null?g:r.a(k.r.e.h(0,C.a3))
j.toString
A.aP(a0,C.eL,s).toString
l=j.D7(new A.cp(A.eh(l),A.hx(l)),!1)
j=A.bn(o.h(0,"actor_id"))
if(j==null){j=C.Yo.h(0,h.a.d)
j=(j==null?C.yF:j).h(0,"system")
if(j==null)j="system"}j=A.b([m,l,j],t)
if(J.ij(u.a(o.h(0,e))))j.push(J.a1z(u.a(o.h(0,e)),", "))
i=o.h(0,"record_key")
if(typeof i=="string")j.push(i)
x.push(new A.dW(g,g,g,g,g,g,A.b7(!1,g,g,g,!0,g,g,g,!0,g,g,g,g,g,g,g,g,!1,g,g,g,g,g,A.c(C.h.b9(j," \xb7 "),g,g,g,g,g,g,g,g,g),g,n,g,g,g,g),g))}if(h.as){d=h.Q?g:new B.b38(h)
x.push(A.b_(A.c(A.ex(h.a.d,"show_more"),g,g,g,g,g,g,g,g,g),g,g,g,d,g,g))}return A.ak(x,C.b7,g,C.z,C.F,0,C.I)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.bC(d,C.a3,y.y)
g.toString
x=i.r
w=A.c5(h,h,!0,h,h,h,h,h,h,h,A.c(A.ex(i.a.d,"audit_log"),h,h,h,h,h,h,h,h,h),h)
v=y.p
u=A.b([],v)
if(i.Q)u.push(C.eV)
t=i.y
if(t!=null)u.push(A.aY(h,h,h,A.c(t,h,h,h,h,h,h,h,h,h),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,C.R,h))
if(!i.Q&&!i.z&&i.y==null)u.push(A.c(A.ex(i.a.d,"audit_log_is_unavailable"),h,h,h,h,h,h,h,h,h))
if(!i.z&&i.y!=null){t=i.Q?h:i.gaEA()
u.push(A.b_(A.c(A.ex(i.a.d,"try_again"),h,h,h,h,h,h,h,h,h),h,h,h,t,h,h))}if(i.z){t=A.aq(A.dL(h,C.aP,!1,h,!0,C.M,h,A.dN(),i.d,h,h,h,h,h,2,A.ao(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.ex(i.a.d,"user_uuid"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h),C.a1,!0,h,!0,h,!1,h,C.aZ,h,h,h,h,h,h,h,h,h,1,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.az,h,h,h,h,h,h,h,h,h,h,h,h,!0,C.W,h,C.Z,h,h,h,h),h,280)
s=i.w
if(s==null)s=""
r=A.ao(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.ex(i.a.d,"table"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
q=y.N
p=y.I
o=A.b([A.cb(A.c(A.ex(i.a.d,"all_tables"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["vehicles","drivers","vehicle_assignments","issues","repairs","flotaryx_service_costs","flotaryx_vehicle_fine_entries","audit_export","audit_retention"],m=n.length,l=y.r,k=0;k<m;++k){j=n[k]
o.push(new A.by(j,A.c(i.aad(j),h,h,h,h,h,h,h,h,h),C.aI,h,l))}s=A.aq(A.cs(r,24,s,!0,h,o,h,h,new B.b3k(i),h,h,h,q),h,230)
r=i.x
if(r==null)r=""
o=A.ao(h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,A.ex(i.a.d,"action"),!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
p=A.b([A.cb(A.c(A.ex(i.a.d,"all_actions"),h,h,h,h,h,h,h,h,h),"",q)],p)
for(n=["insert","update","delete","export","purge"],m=n.length,k=0;k<m;++k){j=n[k]
p.push(new A.by(j,A.c(i.a9E(j),h,h,h,h,h,h,h,h,h),C.aI,h,l))}t=A.de(C.aG,A.b([t,s,A.aq(A.cs(o,24,r,!0,h,p,h,h,new B.b3l(i),h,h,h,q),h,230)],v),C.aX,12,12)
s=i.Q?h:i.gaXP()
r=x==null
g=A.b([A.dG(A.c(r?A.ex(i.a.d,"date_range"):g.ns(x.a)+" \u2013 "+g.ns(x.b),h,h,h,h,h,h,h,h,h),h,s)],v)
if(!r){s=i.Q?h:new B.b3m(i)
g.push(A.b_(A.c(A.ex(i.a.d,"clear_dates"),h,h,h,h,h,h,h,h,h),h,h,h,s,h,h))}s=i.Q?h:i.gaEf()
g.push(A.b6(A.c(A.ex(i.a.d,"apply_filters"),h,h,h,h,h,h,h,h,h),h,s,h))
s=i.Q?h:i.gaEz()
g.push(A.dG(A.c(A.ex(i.a.d,"export_filtered_csv"),h,h,h,h,h,h,h,h,h),h,s))
C.h.L(u,A.b([t,C.ah,A.de(C.aG,g,C.aX,8,8),C.ah,i.aKG(d)],v))}return A.bP(w,h,A.dI(!0,new A.cr(C.eb,h,h,new A.cA(D.a6U,A.c2(u,h,h,C.ay,h,h,!1),h),h),!0,!1,C.a2,!0,!0),h,h)}}
var z=a.updateTypes(["E<~>()","E<~>({append:y})","~()"])
B.avM.prototype={
atH(d,e){var x=0,w=A.n(y.X),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(s.a==="owner"){o=s.b.gaP().e.a
o=o==null?null:o.r
o=o==null?null:o.a
o=o!==s.c}else o=!0
if(o){v=null
x=1
break}u=4
o=s.b
n=y.z
r=A.C(y.N,n)
J.cm(r,"p_company",s.d)
J.ut(r,e)
x=7
return A.f(o.aT(d,r,n),$async$$2)
case 7:q=g
r=o.gaP().e.a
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
if(r instanceof A.d3){p=r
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
$2(d,e){return this.atH(d,e)},
$S:1187}
B.avN.prototype={
$1(d){return this.atJ(d)},
atJ(d){var x=0,w=A.n(y.v),v,u=this,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:s=y.g
x=3
return A.f(u.a.$2("flotaryx_audit_list",d),$async$$1)
case 3:t=s.a(f)
if(t==null)t=null
else{t=J.cH(t,new B.avL(),y.P)
t=A.N(t,t.$ti.i("an.E"))}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1188}
B.avL.prototype={
$1(d){return A.eG(y.f.a(d),y.N,y.z)},
$S:39}
B.avO.prototype={
$1(d){return this.atI(d)},
atI(d){var x=0,w=A.n(y.h),v,u=this,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.f(u.a.$2("flotaryx_audit_export",d),$async$$1)
case 3:t=f
v=t==null?null:A.eG(y.f.a(t),y.N,y.z)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1189}
B.b3e.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.b3f.prototype={
$0(){var x=this.a,w=this.b,v=w==null,u=!v
x.z=u
if(!this.c||v)C.h.ac(x.e)
if(u)C.h.L(x.e,w)
x.as=(v?null:J.bb(w))===50},
$S:0}
B.b3g.prototype={
$0(){var x=this.a
return x.y=A.ex(x.a.d,"could_not_load_audit_events")},
$S:0}
B.b3h.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.b37.prototype={
$0(){var x=this.a
return x.y=A.ex(x.a.d,"enter_a_valid_user_uuid")},
$S:0}
B.b3i.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.b39.prototype={
$0(){var x=this.a
x.Q=!0
x.y=null},
$S:0}
B.b3a.prototype={
$0(){var x=this.a
x.z=!1
C.h.ac(x.e)},
$S:0}
B.b3b.prototype={
$0(){var x=this.a
return x.y=A.ex(x.a.d,"narrow_the_filters_to_export_up_to_5_000_events")},
$S:0}
B.b3c.prototype={
$0(){var x=this.a
return x.y=A.ex(x.a.d,"could_not_export_csv")},
$S:0}
B.b3d.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.b38.prototype={
$0(){return this.a.Ax(!0)},
$S:0}
B.b3k.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.w=x},
$S:3}
B.b3l.prototype={
$1(d){var x=(d==null?null:d.length!==0)===!0?d:null
return this.a.x=x},
$S:3}
B.b3m.prototype={
$0(){var x=this.a
return x.n(new B.b3j(x))},
$S:0}
B.b3j.prototype={
$0(){return this.a.r=null},
$S:0};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u
var v
x(v=B.UB.prototype,"gaEA",0,0,null,["$1$append","$0"],["Ax","Y0"],1,0,0)
w(v,"gaEf","aEg",2)
w(v,"gaXP","Pw",0)
w(v,"gaEz","Fb",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.uC,A.R)
x(B.avM,A.EE)
w(A.kb,[B.avN,B.avL,B.avO,B.b3k,B.b3l])
x(B.UB,A.T)
w(A.uN,[B.b3e,B.b3f,B.b3g,B.b3h,B.b37,B.b3i,B.b39,B.b3a,B.b3b,B.b3c,B.b3d,B.b38,B.b3m,B.b3j])})()
A.a_i(b.typeUniverse,JSON.parse('{"uC":{"R":[],"i":[]},"UB":{"T":["uC"]}}'))
var y=(function rtii(){var x=A.ag
return{r:x("by<d>"),I:x("G<by<d>>"),t:x("G<ad<d,@>>"),s:x("G<d>"),p:x("G<i>"),j:x("H<@>"),P:x("ad<d,@>"),f:x("ad<@,@>"),y:x("aM"),w:x("lZ"),N:x("d"),c:x("x<+(d,d,d)>"),l:x("D5"),z:x("@"),v:x("H<ad<d,@>>?"),g:x("H<@>?"),h:x("ad<d,@>?"),Y:x("aM?"),X:x("Y?"),H:x("~")}})();(function constants(){D.a6U=new A.av(0,800,0,1/0)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cuR","c3I",()=>A.bm("^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",!1,!1))})()};
(a=>{a["mStRptfUXzgn0/gO0/6/zmyF6pY="]=a.current})($__dart_deferred_initializers__);