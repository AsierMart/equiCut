(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=r(i);fetch(i.href,a)}})();typeof Math.imul>"u"&&(Math.imul=function(t,r){return(t&4294901760)*(r&65535)+(t&65535)*(r|0)|0});typeof ArrayBuffer.isView>"u"&&(ArrayBuffer.isView=function(e){return e!=null&&e.__proto__!=null&&e.__proto__.__proto__===Int8Array.prototype.__proto__});typeof Math.hypot>"u"&&(Math.hypot=function(){for(var e=0,t=arguments.length,r=0;r<t;r++){if(arguments[r]===1/0||arguments[r]===-1/0)return 1/0;e+=arguments[r]*arguments[r]}return Math.sqrt(e)});var Vt=Math.imul,ew=ArrayBuffer.isView;La(uu,"CharSequence");La(bi,"Comparable");Me(wa,"Number");Ut(lu,"Unit");Me(nm,"Char",ie,ie,[bi]);La(In,"List");xi(cw);Me(Cr,"Enum",ie,ie,[bi]);xi(im);Me(Ee,"Long",ie,wa,[wa,bi]);La(cu,"Comparator");Me(zn,"AbstractCollection");Me(gi,"AbstractMutableCollection",ie,zn);Me(Ua,"IteratorImpl");Me($n,"AbstractMutableList",ie,gi,[gi,In]);xi(gm);Me(ut,"ArrayList",yi,$n,[$n,In]);Me(an,"Exception",_m,Error);Me(_t,"RuntimeException",Em,an);Me(kn,"IllegalArgumentException",$m,_t);Me(Tn,"IndexOutOfBoundsException",xm,_t);Me(Wa,"IllegalStateException",Sm,_t);Me(Fa,"UnsupportedOperationException",pu,_t);Me(Ga,"NoSuchElementException",Ii,_t);Me(Cn,"ArithmeticException",Im,_t);Me(Ha,"NoWhenBranchMatchedException",hu,_t);Me(Va,"ClassCastException",mu,_t);Me(An,"StringBuilder",gu,ie,[uu]);xi(ki);Ut(Or,"EmptyList",ie,ie,[In]);Ut(Ka,"EmptyIterator");Ut(Za,"NaturalOrderComparator",ie,ie,[cu]);function uu(){}function bi(){}function wa(){}function lu(){}q(lu).toString=function(){return"kotlin.Unit"};var vn;function tw(e){return e.length-1|0}function rw(e,t,r,n,i,a,s){return t=t===ie?", ":t,r=r===ie?"":r,n=n===ie?"":n,i=i===ie?-1:i,a=a===ie?"...":a,s=s===ie?null:s,nw(e,gu(),t,r,n,i,a,s).toString()}function nw(e,t,r,n,i,a,s,o){r=r===ie?", ":r,n=n===ie?"":n,i=i===ie?"":i,a=a===ie?-1:a,s=s===ie?"...":s,o=o===ie?null:o,t.b(n);var u=0,d=0,p=e.length;e:for(;d<p;){var f=e[d];if(d=d+1|0,u=u+1|0,u>1&&t.b(r),a<0||u<=a)Am(t,f,o);else break e}return a>=0&&u>a&&t.b(s),t.b(i),t}function iw(e,t,r,n,i,a,s){return t=t===ie?", ":t,r=r===ie?"":r,n=n===ie?"":n,i=i===ie?-1:i,a=a===ie?"...":a,s=s===ie?null:s,aw(e,gu(),t,r,n,i,a,s).toString()}function aw(e,t,r,n,i,a,s,o){r=r===ie?", ":r,n=n===ie?"":n,i=i===ie?"":i,a=a===ie?-1:a,s=s===ie?"...":s,o=o===ie?null:o,t.b(n);var u=0,d=e.c();e:for(;d.d();){var p=d.e();if(u=u+1|0,u>1&&t.b(r),a<0||u<=a)Am(t,p,o);else break e}return a>=0&&u>a&&t.b(s),t.b(i),t}function Es(e,t,r){if(t>r)throw lr("Cannot coerce value to an empty range: maximum "+r+" is less than minimum "+t+".");return e<t?t:e>r?r:e}function Tr(e,t,r){if(t>r)throw lr("Cannot coerce value to an empty range: maximum "+r+" is less than minimum "+t+".");return e<t?t:e>r?r:e}function sw(e,t){return e>t?t:e}function ow(e,t){return e<t?t:e}function uw(e,t){return e<t?t:e}function lw(e,t,r){return e<t?t:e>r?r:e}function dw(e){return String.fromCharCode(e)}function nm(){}function In(){}function cw(){}function Cr(e,t){this.i_1=e,this.j_1=t}q(Cr).k=function(e){return am(this.j_1,e.j_1)};q(Cr).a=function(e){return this.k(e instanceof Cr?e:Lt())};q(Cr).equals=function(e){return this===e};q(Cr).toString=function(){return this.i_1};function $i(e){var t=e==null?null:Pt(e);return t??"null"}function im(){Ro=this,this.l_1=new Ee(0,-2147483648),this.m_1=new Ee(-1,2147483647),this.n_1=8,this.o_1=64}var Ro;function pw(){return Ro==null&&new im,Ro}function Ee(e,t){pw(),wa.call(this),this.p_1=e,this.q_1=t}q(Ee).r=function(e){return Pa(this,e)};q(Ee).a=function(e){return this.r(e instanceof Ee?e:Lt())};q(Ee).s=function(e){return ba(this,e)};q(Ee).t=function(e){return Iw(this,e)};q(Ee).u=function(){return this.s(new Ee(1,0))};q(Ee).v=function(){return this.w().s(new Ee(1,0))};q(Ee).w=function(){return new Ee(~this.p_1,~this.q_1)};q(Ee).x=function(){return this.p_1};q(Ee).y=function(){return hi(this)};q(Ee).toString=function(){return Do(this,10)};q(Ee).equals=function(e){var t;return e instanceof Ee?t=Rt(this,e):t=!1,t};q(Ee).valueOf=function(){return this.y()};function fw(e){for(var t=1,r=[],n=0,i=e.length;n<i;){var a=e[n];n=n+1|0;var s=t,o=a.prototype.$imask$,u=o??a.$imask$;u!=null&&(r.push(u),s=u.length);var d=a.$metadata$.iid,p;d==null?p=null:p=hw(d);var f=p;f!=null&&(r.push(f),s=Math.max(s,f.length)),s>t&&(t=s)}return mw(t,r)}function hw(e){var t=e>>5,r=new Int32Array(t+1|0),n=e&31,i=1<<n;return r[t]=r[t]|i,r}function mw(e,t){for(var r=0,n=new Int32Array(e);r<e;){for(var i=r,a=0,s=0,o=t.length;s<o;){var u=t[s];s=s+1|0,i<u.length&&(a=a|u[i])}n[i]=a,r=r+1|0}return n}function gw(e,t){var r=t>>5;if(r>e.length)return!1;var n=t&31,i=1<<n;return(e[r]&i)!==0}function pi(e,t){var r=0,n=e.length-1|0;if(r<=n)do{var i=r;r=r+1|0,e[i]=t}while(i!==n);return e}function yw(e){var t="BooleanArray",r=pi(Array(e),!1);return r.$type$=t,r}function vw(e,t){var r=e,n=t;if(r===n)return!0;if(r==null||n==null||!fm(n)||r.length!=n.length)return!1;var i=0,a=r.length;if(i<a)do{var s=i;if(i=i+1|0,!Et(r[s],n[s]))return!1}while(i<a);return!0}function _w(e){return rw(e,", ","[","]",ie,ie,ww)}function ww(e){return Pt(e)}function am(e,t){var r;switch(typeof e){case"number":var n;typeof t=="number"?n=jd(e,t):t instanceof Ee?n=jd(e,t.y()):n=Kd(e,t),r=n;break;case"string":case"boolean":r=Kd(e,t);break;default:r=bw(e,t);break}return r}function jd(e,t){var r;if(e<t)r=-1;else if(e>t)r=1;else if(e===t){var n;if(e!==0)n=0;else{var i=1/e,a;i===1/t?a=0:i<0?a=-1:a=1,n=a}r=n}else e!==e?r=t!==t?0:1:r=-1;return r}function Kd(e,t){return e<t?-1:e>t?1:0}function bw(e,t){return e.a(t)}function et(e){return e=e===ie?null:e,Object.create(e)}function Et(e,t){if(e==null)return t==null;if(t==null)return!1;if(typeof e=="object"&&typeof e.equals=="function")return e.equals(t);if(e!==e)return t!==t;if(typeof e=="number"&&typeof t=="number"){var r;if(e===t){var n;if(e!==0)n=!0;else{var i=1/e;n=i===1/t}r=n}else r=!1;return r}return e===t}function Pt(e){var t;return e==null?t="null":fm(e)?t="[...]":typeof e.toString!="function"?t=$w(e):t=e.toString(),t}function $w(e){return Object.prototype.toString.call(e)}function Fe(e,t){Error.captureStackTrace!=null?Error.captureStackTrace(e,t):e.stack=new Error().stack}function q(e){return e.prototype}function sm(e,t,r){Error.call(e),xw(e,t,r)}function xw(e,t,r){var n=hm(Object.getPrototypeOf(e));if((n&1)===0){var i;if(t==null){var a;if(t!==null){var s=null;a=s??ie}else a=ie;i=a}else i=t;e.message=i}(n&2)===0&&(e.cause=r),e.name=Object.getPrototypeOf(e).constructor.name}function Sw(){throw hu()}function Lt(){throw mu()}function or(){return Pe(),om}var om;function ji(){return Pe(),um}var um;function Zd(){return Pe(),lm}var lm;function Ew(){return Pe(),dm}var dm;function Zt(){return Pe(),cm}var cm;function Qd(){return Pe(),pm}var pm;function Pa(e,t){if(Pe(),Rt(e,t))return 0;var r=St(e),n=St(t);return r&&!n?-1:!r&&n?1:St(fi(e,t))?-1:1}function ba(e,t){Pe();var r=e.q_1>>>16|0,n=e.q_1&65535,i=e.p_1>>>16|0,a=e.p_1&65535,s=t.q_1>>>16|0,o=t.q_1&65535,u=t.p_1>>>16|0,d=t.p_1&65535,p=0,f=0,h=0,m=0;return m=m+(a+d|0)|0,h=h+(m>>>16|0)|0,m=m&65535,h=h+(i+u|0)|0,f=f+(h>>>16|0)|0,h=h&65535,f=f+(n+o|0)|0,p=p+(f>>>16|0)|0,f=f&65535,p=p+(r+s|0)|0,p=p&65535,new Ee(h<<16|m,p<<16|f)}function fi(e,t){return Pe(),ba(e,t.v())}function kr(e,t){if(Pe(),Kr(e))return or();if(Kr(t))return or();if(Rt(e,Zt()))return Xd(t)?Zt():or();if(Rt(t,Zt()))return Xd(e)?Zt():or();if(St(e)){var r;return St(t)?r=kr(at(e),at(t)):r=at(kr(at(e),t)),r}else if(St(t))return at(kr(e,at(t)));if(Yd(e,Qd())&&Yd(t,Qd()))return mi(hi(e)*hi(t));var n=e.q_1>>>16|0,i=e.q_1&65535,a=e.p_1>>>16|0,s=e.p_1&65535,o=t.q_1>>>16|0,u=t.q_1&65535,d=t.p_1>>>16|0,p=t.p_1&65535,f=0,h=0,m=0,g=0;return g=g+Vt(s,p)|0,m=m+(g>>>16|0)|0,g=g&65535,m=m+Vt(a,p)|0,h=h+(m>>>16|0)|0,m=m&65535,m=m+Vt(s,d)|0,h=h+(m>>>16|0)|0,m=m&65535,h=h+Vt(i,p)|0,f=f+(h>>>16|0)|0,h=h&65535,h=h+Vt(a,d)|0,f=f+(h>>>16|0)|0,h=h&65535,h=h+Vt(s,u)|0,f=f+(h>>>16|0)|0,h=h&65535,f=f+(((Vt(n,p)+Vt(i,d)|0)+Vt(a,u)|0)+Vt(s,o)|0)|0,f=f&65535,new Ee(m<<16|g,f<<16|h)}function Iw(e,t){if(Pe(),Kr(t))throw bm("division by zero");if(Kr(e))return or();if(Rt(e,Zt())){if(Rt(t,ji())||Rt(t,Zd()))return Zt();if(Rt(t,Zt()))return ji();var r=Tw(e,1),n=kw(r.t(t),1);if(Rt(n,or()))return St(t)?ji():Zd();var i=fi(e,kr(t,n));return ba(n,i.t(t))}else if(Rt(t,Zt()))return or();if(St(e)){var a;return St(t)?a=at(e).t(at(t)):a=at(at(e).t(t)),a}else if(St(t))return at(e.t(at(t)));for(var s=or(),o=e;Aw(o,t);){for(var u=hi(o)/hi(t),d=Math.max(1,Math.floor(u)),p=Math.ceil(Math.log(d)/Math.LN2),f=p<=48?1:Math.pow(2,p-48),h=mi(d),m=kr(h,t);St(m)||Cw(m,o);)d=d-f,h=mi(d),m=kr(h,t);Kr(h)&&(h=ji()),s=ba(s,h),o=fi(o,m)}return s}function kw(e,t){Pe();var r=t&63;return new Ee(e.p_1<<r,e.q_1<<r|(e.p_1>>>(32-r|0)|0))}function Tw(e,t){Pe();var r=t&63;return new Ee(e.p_1>>>r|0|e.q_1<<(32-r|0),e.q_1>>r)}function hi(e){return Pe(),e.q_1*4294967296+zw(e)}function Do(e,t){if(Pe(),Kr(e))return"0";if(St(e))if(Rt(e,Zt())){var r=ii(t),n=e.t(r),i=fi(kr(n,r),e).x(),a=Do(n,t);return a+i.toString(t)}else return"-"+Do(at(e),t);for(var s=9,o=mi(Math.pow(t,s)),u=e,d="";;){var p=u.t(o),f=fi(u,kr(p,o)).x(),h=f.toString(t);if(u=p,Kr(u))return h+d;for(;h.length<s;)h="0"+h;d=h+d}}function Rt(e,t){return Pe(),e.q_1===t.q_1&&e.p_1===t.p_1}function ii(e){return Pe(),new Ee(e,e<0?-1:0)}function St(e){return Pe(),e.q_1<0}function Kr(e){return Pe(),e.q_1===0&&e.p_1===0}function Xd(e){return Pe(),(e.p_1&1)===1}function at(e){return Pe(),e.v()}function Yd(e,t){return Pe(),Pa(e,t)<0}function mi(e){if(Pe(),qw(e))return or();if(e<=-9223372036854776e3)return Zt();if(e+1>=9223372036854776e3)return Ew();if(e<0)return at(mi(-e));var t=4294967296,r=e%t|0,n=e/t|0;return new Ee(r,n)}function Cw(e,t){return Pe(),Pa(e,t)>0}function Aw(e,t){return Pe(),Pa(e,t)>=0}function zw(e){return Pe(),e.p_1>=0?e.p_1:4294967296+e.p_1}var Jd;function Pe(){Jd||(Jd=!0,om=ii(0),um=ii(1),lm=ii(-1),dm=new Ee(-1,2147483647),cm=new Ee(0,-2147483648),pm=ii(16777216))}function Ow(e,t,r,n,i,a){var s=ie,o=e==="interface"?Bw():ie;return{kind:e,simpleName:t,associatedObjectKey:n,associatedObjects:i,suspendArity:a,$kClass$:s,defaultConstructor:r,iid:o}}function Bw(){return Vn===ie&&(Vn=0),Vn=Vn+1|0,Vn}var Vn;function du(e,t,r,n,i,a,s,o,u){i!=null&&(t.prototype=Object.create(i.prototype),t.prototype.constructor=t);var d=Ow(e,r,n,o,u,s);if(t.$metadata$=d,a!=null){var p=Et(d.iid,ie)?t.prototype:t;p.$imask$=fw(a)}}function Me(e,t,r,n,i,a,s,o){var u="class";du(u,e,t,r,n,i,a,s,o)}function Ut(e,t,r,n,i,a,s,o){var u="object";du(u,e,t,r,n,i,a,s,o)}function La(e,t,r,n,i,a,s,o){var u="interface";du(u,e,t,r,n,i,a,s,o)}function xi(e,t,r,n){Ut(e,"Companion",ie,t,r,n,ie,ie)}function It(e){var t;return e instanceof Ee?t=e.x():t=Mw(e),t}function Mw(e){var t;return e>2147483647?t=2147483647:e<-2147483648?t=-2147483648:t=e|0,t}function fm(e){return Rw(e)||ew(e)}function Rw(e){return Array.isArray(e)}function Si(e,t){return Dw(e,t.$metadata$.iid)}function Dw(e,t){var r=e.$imask$,n;if(r==null)return!1;n=r;var i=n;return gw(i,t)}function Nw(e){var t;return typeof e=="number"?t=!0:t=e instanceof Ee,t}function ec(e){var t=typeof e;return t==="string"||t==="boolean"||Nw(e)||Si(e,bi)}function Pw(e){return typeof e=="string"||Si(e,uu)}function hm(e){var t=e.constructor,r=t==null?null:t.$metadata$,n=r==null?null:r.errorInfo;if(n!=null)return n;var i=0;if(tc(e,"message")&&(i=i|1),tc(e,"cause")&&(i=i|2),i!==3){var a=Lw(e);a!=Error.prototype&&(i=i|hm(a))}return r!=null&&(r.errorInfo=i),i}function tc(e,t){return e.hasOwnProperty(t)}function Lw(e){return Object.getPrototypeOf(e)}var ie;function Uw(e,t){return vw(e,t)}function Ki(e,t,r){return ja.a1(t,r,e.length),e.slice(t,r)}function cu(){}function qw(e){return e!==e}function mm(e){return hb(e)}function Ww(e){Fw(e,yb())}function Fw(e,t){if(e.f()<=1)return vn;var r=Gw(e);Qw(r,t);var n=0,i=r.length;if(n<i)do{var a=n;n=n+1|0,e.b1(a,r[a])}while(n<i)}function Gw(e){var t;return e.toArray!==void 0?t=e.toArray():t=mm(e),t}function Hw(e){return e<0&&gb(),e}function gi(){zn.call(this)}q(gi).toJSON=function(){return this.toArray()};function Ua(e){this.e1_1=e,this.c1_1=0,this.d1_1=-1}q(Ua).d=function(){return this.c1_1<this.e1_1.f()};q(Ua).e=function(){if(!this.d())throw Ii();var e=this,t=this.c1_1;return this.c1_1=t+1|0,e.d1_1=t,this.e1_1.h(this.d1_1)};function $n(){gi.call(this),this.f1_1=0}q($n).c=function(){return new Ua(this)};q($n).equals=function(e){return e===this?!0:e!=null&&Si(e,In)?ja.g1(this,e):!1};function gm(){No=this;var e=this,t=Ei(0);t.j1_1=!0,e.k1_1=t}var No;function Vw(){return No==null&&new gm,No}function jw(e){var t=[];return ut.call(e,t),e}function yi(){return jw(et(q(ut)))}function Kw(e,t){var r=[];if(ut.call(t,r),!(e>=0)){var n="Negative initial capacity: "+e;throw lr(Pt(n))}return t}function Ei(e){return Kw(e,et(q(ut)))}function Zw(e,t){var r=e.f();return e.i1_1.length=e.f()+t|0,r}function ym(e,t){return ja.l1(t,e.f()),t}function ut(e){Vw(),$n.call(this),this.i1_1=e,this.j1_1=!1}q(ut).f=function(){return this.i1_1.length};q(ut).h=function(e){var t=this.i1_1[ym(this,e)];return t==null||t!=null?t:Lt()};q(ut).b1=function(e,t){this.m1(),ym(this,e);var r=this.i1_1[e];this.i1_1[e]=t;var n=r;return n==null||n!=null?n:Lt()};q(ut).n1=function(e){return this.m1(),this.i1_1.push(e),this.f1_1=this.f1_1+1|0,!0};q(ut).o1=function(e){if(this.m1(),e.g())return!1;for(var t=Zw(this,e.f()),r=0,n=e.c();n.d();){var i=n.e(),a=r;r=a+1|0;var s=Hw(a);this.i1_1[t+s|0]=i}return this.f1_1=this.f1_1+1|0,!0};q(ut).toString=function(){return _w(this.i1_1)};q(ut).p1=function(){return[].slice.call(this.i1_1)};q(ut).toArray=function(){return this.p1()};q(ut).m1=function(){if(this.j1_1)throw pu()};var fa;function Qw(e,t){if(Xw()){var r=Jw(t);e.sort(r)}else Yw(e,0,tw(e),t)}function Xw(){var e=fa;if(e!=null)return e;fa=!1;var t=[],r=0;if(r<600)do{var n=r;r=r+1|0,t.push(n)}while(r<600);var i=eb;t.sort(i);var a=1,s=t.length;if(a<s)do{var o=a;a=a+1|0;var u=t[o-1|0],d=t[o];if((u&3)===(d&3)&&u>=d)return!1}while(a<s);return fa=!0,!0}function Yw(e,t,r,n){var i=e.length,a=pi(Array(i),null),s=Po(e,a,t,r,n);if(s!==e){var o=t;if(o<=r)do{var u=o;o=o+1|0,e[u]=s[u]}while(u!==r)}}function Po(e,t,r,n,i){if(r===n)return e;var a=(r+n|0)/2|0,s=Po(e,t,r,a,i),o=Po(e,t,a+1|0,n,i),u=s===t?e:t,d=r,p=a+1|0,f=r;if(f<=n)do{var h=f;if(f=f+1|0,d<=a&&p<=n){var m=s[d],g=o[p];i.compare(m,g)<=0?(u[h]=m,d=d+1|0):(u[h]=g,p=p+1|0)}else d<=a?(u[h]=s[d],d=d+1|0):(u[h]=o[p],p=p+1|0)}while(h!==n);return u}function Jw(e){return function(t,r){return e.compare(t,r)}}function eb(e,t){return(e&3)-(t&3)|0}function vm(e){return sm(e),an.call(e),e}function _m(){var e=vm(et(q(an)));return Fe(e,_m),e}function wm(e,t){return sm(t,e),an.call(t),t}function bm(e){var t=wm(e,et(q(an)));return Fe(t,bm),t}function an(){Fe(this,an)}function tb(e){return hr(e),kn.call(e),e}function $m(){var e=tb(et(q(kn)));return Fe(e,$m),e}function rb(e,t){return fu(e,t),kn.call(t),t}function lr(e){var t=rb(e,et(q(kn)));return Fe(t,lr),t}function kn(){Fe(this,kn)}function nb(e){return hr(e),Tn.call(e),e}function xm(){var e=nb(et(q(Tn)));return Fe(e,xm),e}function ib(e,t){return fu(e,t),Tn.call(t),t}function qa(e){var t=ib(e,et(q(Tn)));return Fe(t,qa),t}function Tn(){Fe(this,Tn)}function ab(e){return hr(e),Wa.call(e),e}function Sm(){var e=ab(et(q(Wa)));return Fe(e,Sm),e}function Wa(){Fe(this,Wa)}function sb(e){return hr(e),Fa.call(e),e}function pu(){var e=sb(et(q(Fa)));return Fe(e,pu),e}function Fa(){Fe(this,Fa)}function hr(e){return vm(e),_t.call(e),e}function Em(){var e=hr(et(q(_t)));return Fe(e,Em),e}function fu(e,t){return wm(e,t),_t.call(t),t}function _t(){Fe(this,_t)}function ob(e){return hr(e),Ga.call(e),e}function Ii(){var e=ob(et(q(Ga)));return Fe(e,Ii),e}function Ga(){Fe(this,Ga)}function ub(e){return hr(e),Cn.call(e),e}function Im(){var e=ub(et(q(Cn)));return Fe(e,Im),e}function lb(e,t){return fu(e,t),Cn.call(t),t}function km(e){var t=lb(e,et(q(Cn)));return Fe(t,km),t}function Cn(){Fe(this,Cn)}function db(e){return hr(e),Ha.call(e),e}function hu(){var e=db(et(q(Ha)));return Fe(e,hu),e}function Ha(){Fe(this,Ha)}function cb(e){return hr(e),Va.call(e),e}function mu(){var e=cb(et(q(Va)));return Fe(e,mu),e}function Va(){Fe(this,Va)}function pb(e){return An.call(e,""),e}function gu(){return pb(et(q(An)))}function An(e){this.s1_1=e!==void 0?e:""}q(An).t1=function(e){return this.s1_1=this.s1_1+dw(e),this};q(An).b=function(e){return this.s1_1=this.s1_1+$i(e),this};q(An).toString=function(){return this.s1_1};function fb(e){return function(t){return t===e?"(this Collection)":$i(t)}}function zn(){}q(zn).g=function(){return this.f()===0};q(zn).toString=function(){return iw(this,", ","[","]",ie,ie,fb(this))};q(zn).toArray=function(){return mm(this)};function ki(){this.z_1=2147483639}q(ki).l1=function(e,t){if(e<0||e>=t)throw qa("index: "+e+", size: "+t)};q(ki).a1=function(e,t,r){if(e<0||t>r)throw qa("fromIndex: "+e+", toIndex: "+t+", size: "+r);if(e>t)throw lr("fromIndex: "+e+" > toIndex: "+t)};q(ki).g1=function(e,t){if(e.f()!==t.f())return!1;for(var r=t.c(),n=e.c();n.d();){var i=n.e(),a=r.e();if(!Et(i,a))return!1}return!0};var ja;function hb(e){if(e.g())return[];for(var t=e.f(),r=pi(Array(t),null),n=e.c(),i=0;n.d();){var a=i;i=a+1|0,r[a]=n.e()}return r}function Lo(){return mb()}function Or(){Uo=this,this.u1_1=new Ee(-1478467534,-1720727600)}q(Or).equals=function(e){var t;return e!=null&&Si(e,In)?t=e.g():t=!1,t};q(Or).toString=function(){return"[]"};q(Or).f=function(){return 0};q(Or).g=function(){return!0};q(Or).h=function(e){throw qa("Empty list doesn't contain element at index "+e+".")};q(Or).c=function(){return Tm};var Uo;function mb(){return Uo==null&&new Or,Uo}function Ka(){}q(Ka).d=function(){return!1};q(Ka).e=function(){throw Ii()};var Tm;function gb(){throw km("Index overflow has happened.")}function yb(){var e=Cm;return Si(e,cu)?e:Lt()}function Za(){}q(Za).v1=function(e,t){return am(e,t)};q(Za).compare=function(e,t){var r=e!=null&&ec(e)?e:Lt();return this.v1(r,t!=null&&ec(t)?t:Lt())};var Cm;function Am(e,t,r){r!=null?e.b(r(t)):t==null||Pw(t)?e.b(t):t instanceof nm?e.t1(t.w1_1):e.b($i(t))}vn=new lu;fa=null;ja=new ki;Tm=new Ka;Cm=new Za;var de=Math.imul,vb=Math.hypot;Me(Je,"Point2D");Me(Zr,"LineSegment");Me(ha,"CutMode",ie,Cr);Me(_n,"CutRequest");Me(wn,"PortionStats");Me(dr,"CutResult");xi(Qa);Me(cr,"Mask2D");Ut(_u,"ContrastShapeSegmenter");Ut(wu,"BspGridSolver");Ut(bu,"ParallelSolver");Ut($u,"RadialSolver");Ut(xu,"ShapeDividerEngine");Me(lt,"JsCutResult");Ut(On,"EquiCutGeometry");function Je(e,t){this.x1_1=e,this.y1_1=t}q(Je).toString=function(){return"Point2D(x="+this.x1_1+", y="+this.y1_1+")"};q(Je).equals=function(e){if(this===e)return!0;if(!(e instanceof Je))return!1;var t=e instanceof Je?e:Lt();return!(!Et(this.x1_1,t.x1_1)||!Et(this.y1_1,t.y1_1))};function Zr(e,t){this.z1_1=e,this.a2_1=t}q(Zr).toString=function(){return"LineSegment(start="+this.z1_1.toString()+", end="+this.a2_1.toString()+")"};q(Zr).equals=function(e){if(this===e)return!0;if(!(e instanceof Zr))return!1;var t=e instanceof Zr?e:Lt();return!(!this.z1_1.equals(t.z1_1)||!this.a2_1.equals(t.a2_1))};var zm,Om,Bm,rc;function yu(){if(rc)return vn;rc=!0,zm=new ha("RADIAL",0),Om=new ha("PARALLEL",1),Bm=new ha("BSP_GRID",2)}function ha(e,t){Cr.call(this,e,t)}function _n(e,t,r,n,i){if(n=n===ie?0:n,i=i===ie?null:i,this.b2_1=e,this.c2_1=t,this.d2_1=r,this.e2_1=n,this.f2_1=i,!(this.c2_1>=2)){var a="Portions must be at least 2, got "+this.c2_1;throw lr(Pt(a))}}q(_n).toString=function(){return"CutRequest(mask="+Pt(this.b2_1)+", portions="+this.c2_1+", mode="+this.d2_1.toString()+", angleDegrees="+this.e2_1+", customCenter="+$i(this.f2_1)+")"};q(_n).equals=function(e){if(this===e)return!0;if(!(e instanceof _n))return!1;var t=e instanceof _n?e:Lt();return!(!Et(this.b2_1,t.b2_1)||this.c2_1!==t.c2_1||!this.d2_1.equals(t.d2_1)||!Et(this.e2_1,t.e2_1)||!Et(this.f2_1,t.f2_1))};function wn(e,t,r,n){this.g2_1=e,this.h2_1=t,this.i2_1=r,this.j2_1=n}q(wn).toString=function(){return"PortionStats(index="+this.g2_1+", pixelCount="+this.h2_1+", percentage="+this.i2_1+", labelPosition="+this.j2_1.toString()+")"};q(wn).equals=function(e){if(this===e)return!0;if(!(e instanceof wn))return!1;var t=e instanceof wn?e:Lt();return!(this.g2_1!==t.g2_1||this.h2_1!==t.h2_1||!Et(this.i2_1,t.i2_1)||!this.j2_1.equals(t.j2_1))};function dr(e,t,r,n,i,a,s){this.k2_1=e,this.l2_1=t,this.m2_1=r,this.n2_1=n,this.o2_1=i,this.p2_1=a,this.q2_1=s}q(dr).r2=function(){if(this.o2_1.g())return 0;var e=100/this.o2_1.f(),t=this.o2_1.c();if(!t.d())throw Ii();for(var r=t.e().i2_1-e,n=Math.abs(r);t.d();){var i=t.e().i2_1-e,a=Math.abs(i),s=n;n=Math.max(s,a)}return n};q(dr).equals=function(e){return this===e?!0:e instanceof dr?this.k2_1===e.k2_1&&this.l2_1===e.l2_1&&Et(this.m2_1,e.m2_1)&&Uw(this.n2_1,e.n2_1)&&Et(this.o2_1,e.o2_1)&&Et(this.p2_1,e.p2_1)&&this.q2_1===e.q2_1:!1};q(dr).toString=function(){return"CutResult(width="+this.k2_1+", height="+this.l2_1+", segments="+Pt(this.m2_1)+", regionMap="+Pt(this.n2_1)+", portionStats="+Pt(this.o2_1)+", centerUsed="+$i(this.p2_1)+", totalAreaPixels="+this.q2_1+")"};function nc(){return yu(),zm}function _b(){return yu(),Om}function wb(){return yu(),Bm}function Qa(){}q(Qa).s2=function(e,t,r){var n=new Int8Array(de(e,t));if(r.f()<3)return new cr(e,t,n);for(var i=r.f(),a=new Float32Array(i),s=t,o=0,u=r.c();u.d();){var d=u.e(),p=It(d.y1_1);p<s&&(s=p),p>o&&(o=p)}var f=s-1|0,h=Math.max(0,f),m=t-1|0,g=o+1|0,b=Math.min(m,g),x=h;if(x<=b)do{var w=x;x=x+1|0;var _=w+.5,k=0,I=i-1|0,E=0;if(E<i)do{var T=E;E=E+1|0;var A=r.h(T),$=r.h(I),M=A.y1_1<=_&&$.y1_1>_||$.y1_1<=_&&A.y1_1>_;if(M){var P=(_-A.y1_1)/($.y1_1-A.y1_1),H=k;k=H+1|0,a[H]=A.x1_1+P*($.x1_1-A.x1_1)}I=T}while(E<i);var W=1,j=k;if(W<j)do{var z=W;W=W+1|0;for(var U=a[z],K=z-1|0;K>=0&&a[K]>U;)a[K+1|0]=a[K],K=K-1|0;a[K+1|0]=U}while(W<j);for(var D=de(w,e),J=0;(J+1|0)<k;){var Y=a[J]-.5,ee=Math.ceil(Y),L=It(ee),V=Math.max(0,L),Q=e-1|0,G=a[J+1|0]-.5,se=Math.floor(G),Te=It(se),ye=Math.min(Q,Te),ve=V;if(ve<=ye)do{var ge=ve;ve=ve+1|0,n[D+ge|0]=1}while(ge!==ye);J=J+2|0}}while(w!==b);return new cr(e,t,n)};q(Qa).t2=function(e,t,r,n){var i=new Int8Array(de(e,t)),a=n*n,s=0;if(s<t)do{var o=s;s=s+1|0;var u=o+.5-r.y1_1,d=u*u,p=de(o,e),f=0;if(f<e)do{var h=f;f=f+1|0;var m=h+.5-r.x1_1;m*m+d<=a&&(i[p+h|0]=1)}while(f<e)}while(s<t);return new cr(e,t,i)};var vu;function cr(e,t,r){if(this.u2_1=e,this.v2_1=t,this.w2_1=r,!(this.u2_1>0&&this.v2_1>0)){var n="Mask dimensions must be positive: "+this.u2_1+"x"+this.v2_1;throw lr(Pt(n))}if(this.w2_1.length!==de(this.u2_1,this.v2_1)){var i="Pixel array size ("+this.w2_1.length+") must equal width * height ("+de(this.u2_1,this.v2_1)+")";throw lr(Pt(i))}}q(cr).x2=function(e,t){return e<0||e>=this.u2_1||t<0||t>=this.v2_1?!1:this.w2_1[de(t,this.u2_1)+e|0]!==0};q(cr).y2=function(){for(var e=0,t=this.w2_1,r=0,n=t.length;r<n;){var i=t[r];r=r+1|0,i!==0&&(e=e+1|0)}return e};q(cr).z2=function(){var e=0,t=0,r=new Ee(0,0),n=0,i=this.v2_1;if(n<i)do{var a=n;n=n+1|0;var s=de(a,this.u2_1),o=0,u=this.u2_1;if(o<u)do{var d=o;o=o+1|0,this.w2_1[s+d|0]!==0&&(e=e+(d+.5),t=t+(a+.5),r=r.u())}while(o<u)}while(n<i);return r.equals(new Ee(0,0))?null:new Je(e/r.y(),t/r.y())};function Zi(e,t,r,n,i,a,s){var o=bb(e,t,r,n,i,a,s);return Math.sqrt(o)}function bb(e,t,r,n,i,a,s){var o=t-i,u=r-a,d=n-s;return o*o+u*u+d*d}function $b(e,t,r,n,i){var a=0,s=t.length-1|0;if(a<=s)do{var o=a;a=a+1|0;var u=t[o],d=Is(e,((u>>>16|0)&255)/255),p=Is(e,((u>>>8|0)&255)/255),f=Is(e,(u&255)/255),h=(d*.4124564+p*.3575761+f*.1804375)/.95047,m=(d*.2126729+p*.7151522+f*.072175)/1,g=(d*.0193339+p*.119192+f*.9503041)/1.08883,b=ks(e,h),x=ks(e,m),w=ks(e,g);r[o]=116*x-16,n[o]=500*(b-x),i[o]=200*(x-w)}while(a<=s)}function Is(e,t){var r;if(t<=.04045)r=t/12.92;else{var n=(t+.055)/1.055,i=n*n;r=i*Math.sqrt(n)}return r}function ks(e,t){var r;return t>.008856?r=Math.cbrt(t):r=7.787*t+16/116,r}function xb(e,t,r,n,i){var a=n,s=0;if(s<i)do{s=s+1|0;var o=new Int8Array(a.length),u=0;if(u<r)do{var d=u;u=u+1|0;var p=d-1|0,f=Math.max(0,p),h=r-1|0,m=d+1|0,g=Math.min(h,m),b=de(d,t),x=0;if(x<t)e:do{var w=x;if(x=x+1|0,a[b+w|0]!==0){o[b+w|0]=1;continue e}var _=w-1|0,k=Math.max(0,_),I=t-1|0,E=w+1|0,T=Math.min(I,E),A=!1,$=f;if($<=g)t:do{var M=$;$=$+1|0;var P=de(M,t),H=k;if(H<=T)do{var W=H;if(H=H+1|0,a[P+W|0]!==0){A=!0;break t}}while(W!==T)}while(M!==g);A&&(o[b+w|0]=1)}while(x<t)}while(u<r);a=o}while(s<i);return a}function Sb(e,t,r,n,i){var a=n,s=0;if(s<i)do{s=s+1|0;var o=new Int8Array(a.length),u=1,d=r-1|0;if(u<d)do{var p=u;u=u+1|0;var f=de(p,t),h=1,m=t-1|0;if(h<m)e:do{var g=h;if(h=h+1|0,a[f+g|0]===0)continue e;a[(f+g|0)-1|0]!==0&&a[(f+g|0)+1|0]!==0&&a[(f-t|0)+g|0]!==0&&a[(f+t|0)+g|0]!==0&&(o[f+g|0]=1)}while(h<m)}while(u<d);a=o}while(s<i);return a}function Eb(e,t,r,n){var i=xb(e,t,r,n,1);return Sb(e,t,r,i,1)}function Ib(e,t,r,n){var i=de(t,r),a=new Int8Array(i),s=new Int32Array(i),o=0,u={_v:0},d=0;if(d<t)do{var p=d;d=d+1|0,$r(t,n,a,s,u,p,0),$r(t,n,a,s,u,p,r-1|0)}while(d<t);var f=0;if(f<r)do{var h=f;f=f+1|0,$r(t,n,a,s,u,0,h),$r(t,n,a,s,u,t-1|0,h)}while(f<r);for(;o<u._v;){var m=o;o=m+1|0;var g=s[m],b=g%t|0,x=g/t|0;b>0&&$r(t,n,a,s,u,b-1|0,x),b<(t-1|0)&&$r(t,n,a,s,u,b+1|0,x),x>0&&$r(t,n,a,s,u,b,x-1|0),x<(r-1|0)&&$r(t,n,a,s,u,b,x+1|0)}var w=new Int8Array(i),_=0;if(_<i)do{var k=_;_=_+1|0,a[k]===0&&(w[k]=1)}while(_<i);return w}function kb(e,t,r,n,i,a){var s=de(t,r),o=de(a,t)+i|0;if(n[o]===0)return n;var u=new Int8Array(s),d=new Int32Array(s),p=0,f={_v:0};u[o]=1;var h=f._v;for(f._v=h+1|0,d[h]=o;p<f._v;){var m=p;p=m+1|0;var g=d[m],b=g%t|0,x=g/t|0;b>0&&Qi(t,n,u,d,f,b-1|0,x),b<(t-1|0)&&Qi(t,n,u,d,f,b+1|0,x),x>0&&Qi(t,n,u,d,f,b,x-1|0),x<(r-1|0)&&Qi(t,n,u,d,f,b,x+1|0)}return u}function $r(e,t,r,n,i,a,s){var o=de(s,e)+a|0;if(t[o]===0&&r[o]===0){r[o]=1;var u=i._v;i._v=u+1|0,n[u]=o}}function Qi(e,t,r,n,i,a,s){var o=de(s,e)+a|0;if(t[o]!==0&&r[o]===0){r[o]=1;var u=i._v;i._v=u+1|0,n[u]=o}}function _u(){}q(_u).a3=function(e,t,r,n,i,a){if(r.length!==de(e,t)){var s="Failed requirement.";throw lr(Pt(s))}var o=Tr(n,0,e-1|0),u=Tr(i,0,t-1|0),d=de(e,t),p=new Float32Array(d),f=new Float32Array(d),h=new Float32Array(d);$b(this,r,p,f,h);var m=0,g=0,b=0,x=0,w=-3;if(w<=3)e:do{var _=w;w=w+1|0;var k=u+_|0;if(!(0<=k&&k<t))continue e;var I=de(k,e),E=-3;if(E<=3)t:do{var T=E;E=E+1|0;var A=o+T|0;if(!(0<=A&&A<e))continue t;var $=I+A|0;m=m+p[$],g=g+f[$],b=b+h[$],x=x+1|0}while(E<=3)}while(w<=3);var M=m/x,P=g/x,H=b/x,W=0,j=-3;if(j<=3)e:do{var z=j;j=j+1|0;var U=u+z|0;if(!(0<=U&&U<t))continue e;var K=de(U,e),D=-3;if(D<=3)t:do{var J=D;D=D+1|0;var Y=o+J|0;if(!(0<=Y&&Y<e))continue t;var ee=K+Y|0,L=Zi(this,p[ee],f[ee],h[ee],M,P,H);W=W+L*L}while(D<=3)}while(j<=3);var V=W/x,Q=Math.sqrt(V),G=0,se=0,Te=Math.min(e,t)*.7,ye=0;if(ye<16)do{var ve=ye;ye=ye+1|0;var ge=ve*2*3.141592653589793/16,Le=Math.cos(ge),Ie=Math.sin(ge),ke=0,Ce=0,me=0,tt=2;e:for(;tt<Te;){var Tt=It(o+Le*tt),qt=It(u+Ie*tt);if(!(0<=Tt&&Tt<e)||!(0<=qt&&qt<t))break e;var Qe=de(qt,e)+Tt|0,dt=Zi(this,p[Qe],f[Qe],h[Qe],M,P,H),Xt=dt-me;Xt>ke&&dt>14&&(ke=Xt,Ce=dt),me=dt,tt=tt+2}ke>10&&(G=G+Ce,se=se+1|0)}while(ye<16);var bt=se>=4?G/se:48,gr=Es(a,.05,1),ln=Es(bt*(.28+.52*gr)+Q*1.1,12+gr*14,88),Mn=Es(ln*.52,10,34),Ci=sw(ln*1.45,96),ct=new Int8Array(d),Rn=new Int32Array(d),yr=0,Wt=0,Ai=de(u,e)+o|0;ct[Ai]=1;var Yt=Wt;Wt=Yt+1|0,Rn[Yt]=Ai;for(var es=new Int32Array([1,-1,0,0]),zi=new Int32Array([0,0,1,-1]);yr<Wt;){var Dn=yr;yr=Dn+1|0;var Jt=Rn[Dn],Nn=Jt%e|0,ts=Jt/e|0,rs=p[Jt],ns=f[Jt],is=h[Jt],Rr=0;if(Rr<4)e:do{var Oi=Rr;Rr=Rr+1|0;var dn=Nn+es[Oi]|0,cn=ts+zi[Oi]|0;if(!(0<=dn&&dn<e)||!(0<=cn&&cn<t))continue e;var vr=de(cn,e)+dn|0;if(ct[vr]!==0)continue e;var Pn=p[vr],Ln=f[vr],Un=h[vr],Ue=Zi(this,Pn,Ln,Un,M,P,H),qn=Zi(this,Pn,Ln,Un,rs,ns,is),Bi=Ue<=ln&&qn<=Mn*1.4||Ue<=Ci&&qn<=Mn*.55;if(Bi){ct[vr]=1;var Wn=Wt;Wt=Wn+1|0,Rn[Wn]=vr}}while(Rr<4)}var Mi=Eb(this,e,t,ct),Ri=Ib(this,e,t,Mi),Di=kb(this,e,t,Ri,o,u);return new cr(e,t,Di)};var Mm;function Gr(e,t,r,n,i,a,s,o,u,d){if(u<=1||o.length<=1){for(var p=0,f=o.length;p<f;){var h=o[p];p=p+1|0,e[h]=d}return vn}for(var m=u/2|0,g=u-m|0,b=17976931348623157e292,x=-17976931348623157e292,w=17976931348623157e292,_=-17976931348623157e292,k=0,I=o.length;k<I;){var E=o[k];k=k+1|0;var T=(E%t|0)+.5,A=(E/t|0)+.5,$=T*r+A*n,M=T*i+A*a;$<b&&(b=$),$>x&&(x=$),M<w&&(w=M),M>_&&(_=M)}var P=x-b>=_-w,H=P?r:i,W=P?n:a,j=P?b:w,z=P?x:_,U=z-j;if(U<=1e-5){var K=de(o.length,m)/u|0;return Gr(e,t,r,n,i,a,s,Ki(o,0,K),m,d),Gr(e,t,r,n,i,a,s,Ki(o,K,o.length),g,d+m|0),vn}var D=new Int32Array(1024),J=new Float64Array(o.length),Y=0,ee=o.length-1|0;if(Y<=ee)do{var L=Y;Y=Y+1|0;var V=o[L],Q=(V%t|0)+.5,G=(V/t|0)+.5,se=Q*H+G*W;J[L]=se;var Te=Tr(It((se-j)/U*1024),0,1023);D[Te]=D[Te]+1|0}while(Y<=ee);var ye=o.length*m/u,ve=Eu(D,j,z,ye);s.o1(Lm(o,t,H,W,ve));var ge=0,Le=0,Ie=J.length-1|0;if(Le<=Ie)do{var ke=Le;Le=Le+1|0,J[ke]<ve&&(ge=ge+1|0)}while(Le<=Ie);if(ge===0||ge===o.length){var Ce=Tr(de(o.length,m)/u|0,1,o.length-1|0);return Gr(e,t,r,n,i,a,s,Ki(o,0,Ce),m,d),Gr(e,t,r,n,i,a,s,Ki(o,Ce,o.length),g,d+m|0),vn}var me=new Int32Array(ge),tt=new Int32Array(o.length-ge|0),Tt=0,qt=0,Qe=0,dt=o.length-1|0;if(Qe<=dt)do{var Xt=Qe;if(Qe=Qe+1|0,J[Xt]<ve){var bt=Tt;Tt=bt+1|0,me[bt]=o[Xt]}else{var gr=qt;qt=gr+1|0,tt[gr]=o[Xt]}}while(Qe<=dt);Gr(e,t,r,n,i,a,s,me,m,d),Gr(e,t,r,n,i,a,s,tt,g,d+m|0)}function wu(){this.b3_1=1024}q(wu).c3=function(e,t){var r=e.b2_1,n=r.u2_1,i=r.v2_1,a=e.c2_1,s=e.e2_1*3.141592653589793/180,o=Math.cos(s),u=Math.sin(s),d=-u,p=o,f=new Int32Array(t),h=0,m=0,g=r.w2_1.length-1|0;if(m<=g)do{var b=m;if(m=m+1|0,r.w2_1[b]!==0){var x=h;h=x+1|0,f[x]=b}}while(m<=g);for(var w=0,_=de(n,i),k=new Int32Array(_);w<_;)k[w]=-1,w=w+1|0;var I=k,E=yi();Gr(I,n,o,u,d,p,E,f,a,0);var T=Su(n,i,a,I,t);return new dr(n,i,E,I,T,null,t)};var Rm;function bu(){this.d3_1=2048}q(bu).c3=function(e,t){var r=e.b2_1,n=r.u2_1,i=r.v2_1,a=e.c2_1,s=e.e2_1*3.141592653589793/180,o=Math.cos(s),u=Math.sin(s),d=new Int32Array(t),p=new Float64Array(t),f=17976931348623157e292,h=-17976931348623157e292,m=0,g=0;if(g<i)do{var b=g;g=g+1|0;var x=b+.5,w=de(b,n),_=0;if(_<n)do{var k=_;_=_+1|0;var I=w+k|0;if(r.w2_1[I]!==0){var E=(k+.5)*o+x*u;d[m]=I,p[m]=E,E<f&&(f=E),E>h&&(h=E),m=m+1|0}}while(_<n)}while(g<i);var T=uw(h-f,1e-6),A=new Int32Array(2048),$=0;if($<t)do{var M=$;$=$+1|0;var P=Tr(It((p[M]-f)/T*2048),0,2047);A[P]=A[P]+1|0}while($<t);var H=new Float64Array(a-1|0),W=1;if(W<a)do{var j=W;W=W+1|0;var z=t*j/a;H[j-1|0]=Eu(A,f,h,z)}while(W<a);for(var U=0,K=de(n,i),D=new Int32Array(K);U<K;)D[U]=-1,U=U+1|0;var J=D,Y=0;if(Y<t)do{var ee=Y;Y=Y+1|0;for(var L=p[ee],V=0;V<H.length&&L>=H[V];)V=V+1|0;J[d[ee]]=V}while(Y<t);for(var Q=Ei(a),G=0,se=H.length;G<se;){var Te=H[G];G=G+1|0,Q.o1(Lm(d,n,o,u,Te))}var ye=Su(n,i,a,J,t);return new dr(n,i,Q,J,ye,null,t)};var Dm;function Tb(e,t,r){for(var n=0,i=r.length-1|0;n<i;){var a=((n+i|0)+1|0)>>>1|0;r[a]<=t?n=a:i=a-1|0}return n}function Cb(e,t,r,n,i){for(var a=Math.cos(n),s=Math.sin(n),o=.5,u=3,d=yi(),p=!1,f=0,h=0,m=0,g=0;g<=i;){var b=It(r.x1_1+a*g),x=It(r.y1_1+s*g),w=t.x2(b,x);w?(p||(p=!0,f=g),h=g,m=0):p&&(m=m+1|0,m>u&&(h-f>=1.5&&d.n1(ic(e,r,a,s,f,h)),p=!1)),g=g+o}return p&&h-f>=1.5&&d.n1(ic(e,r,a,s,f,h)),d}function ic(e,t,r,n,i,a){return new Zr(new Je(t.x1_1+r*i,t.y1_1+n*i),new Je(t.x1_1+r*a,t.y1_1+n*a))}function Xi(e,t){var r=t%6.283185307179586;return r<0&&(r=r+6.283185307179586),r}function $u(){this.e3_1=6.283185307179586,this.f3_1=3600}q($u).c3=function(e,t){var r=e.b2_1,n=r.u2_1,i=r.v2_1,a=e.c2_1,s=e.f2_1,o=s??r.z2(),u=o??new Je(n/2,i/2),d=Xi(this,e.e2_1*3.141592653589793/180),p=new Int32Array(3600),f=0;if(f<i)do{var h=f;f=f+1|0;var m=h+.5-u.y1_1,g=de(h,n),b=0;if(b<n)do{var x=b;if(b=b+1|0,r.w2_1[g+x|0]!==0){var w=x+.5-u.x1_1,_=Math.atan2(m,w),k=Xi(this,_-d),I=Tr(It(k/6.283185307179586*3600),0,3599);p[I]=p[I]+1|0}}while(b<n)}while(f<i);var E=new Float64Array(a);E[0]=0;var T=1;if(T<a)do{var A=T;T=T+1|0;var $=t*A/a;E[A]=Eu(p,0,6.283185307179586,$)}while(T<a);for(var M=0,P=de(n,i),H=new Int32Array(P);M<P;)H[M]=-1,M=M+1|0;var W=H,j=0;if(j<i)do{var z=j;j=j+1|0;var U=z+.5-u.y1_1,K=de(z,n),D=0;if(D<n)do{var J=D;D=D+1|0;var Y=K+J|0;if(r.w2_1[Y]!==0){var ee=J+.5-u.x1_1,L=Math.atan2(U,ee),V=Xi(this,L-d);W[Y]=Tb(this,V,E)}}while(D<n)}while(j<i);var Q=vb(n,i),G=Ei(a),se=0;if(se<a)do{var Te=se;se=se+1|0;var ye=Xi(this,d+E[Te]);G.o1(Cb(this,r,u,ye,Q))}while(se<a);var ve=Su(n,i,a,W,t);return new dr(n,i,G,W,ve,u,t)};var Nm;function xu(){}q(xu).g3=function(e){var t=e.b2_1.y2();if(t===0){for(var r=Lo(),n=0,i=de(e.b2_1.u2_1,e.b2_1.v2_1),a=new Int32Array(i);n<i;)a[n]=-1,n=n+1|0;return new dr(e.b2_1.u2_1,e.b2_1.v2_1,r,a,Lo(),null,0)}var s;switch(e.d2_1.j_1){case 0:s=Nm.c3(e,t);break;case 1:s=Dm.c3(e,t);break;case 2:s=Rm.c3(e,t);break;default:Sw();break}return s};var Pm;function Su(e,t,r,n,i){var a=new Int32Array(r),s=new Float64Array(r),o=new Float64Array(r),u=0;if(u<t)do{var d=u;u=u+1|0;var p=de(d,e),f=0;if(f<e)do{var h=f;f=f+1|0;var m=n[p+h|0];0<=m&&m<r&&(a[m]=a[m]+1|0,s[m]=s[m]+(h+.5),o[m]=o[m]+(d+.5))}while(f<e)}while(u<t);for(var g=0,b=pi(Array(r),null);g<r;){var x=g,w;a[x]>0?w=new Je(s[x]/a[x],o[x]/a[x]):w=new Je(e/2,t/2),b[x]=w,g=g+1|0}for(var _=b,k=0,I=yw(r);k<r;){var E=k,T;if(a[E]===0)T=!1;else{var A=Tr(It(_[E].x1_1),0,e-1|0),$=Tr(It(_[E].y1_1),0,t-1|0);T=n[de($,e)+A|0]!==E}I[E]=T,k=k+1|0}var M=I,P;e:{for(var H=0,W=M.length;H<W;){var j=M[H];if(H=H+1|0,j){P=!0;break e}}P=!1}if(P){for(var z=0,U=new Float32Array(r);z<r;)U[z]=34028235e31,z=z+1|0;for(var K=U,D=0,J=pi(Array(r),null);D<r;){var Y=D;J[Y]=_[Y],D=D+1|0}var ee=J,L=0;if(L<t)do{var V=L;L=L+1|0;var Q=de(V,e),G=0;if(G<e)do{var se=G;G=G+1|0;var Te=n[Q+se|0];if(0<=Te&&Te<r&&M[Te]){var ye=se+.5-_[Te].x1_1,ve=V+.5-_[Te].y1_1,ge=ye*ye+ve*ve;ge<K[Te]&&(K[Te]=ge,ee[Te]=new Je(se+.5,V+.5))}}while(G<e)}while(L<t);var Le=0;if(Le<r)do{var Ie=Le;Le=Le+1|0,M[Ie]&&(_[Ie]=ee[Ie])}while(Le<r)}var ke=Ei(r),Ce=0;if(Ce<r)do{var me=Ce;Ce=Ce+1|0;var tt=i>0?a[me]*100/i:0,Tt=new wn(me,a[me],tt,_[me]);ke.n1(Tt)}while(Ce<r);return ke}function Lm(e,t,r,n,i,a,s){a=a===ie?1.25:a,s=s===ie?3.5:s;for(var o=-n,u=r,d=yi(),p=0,f=e.length;p<f;){var h=e[p];p=p+1|0;var m=(h%t|0)+.5,g=(h/t|0)+.5,b=m*r+g*n,x=b-i;Math.abs(x)<=a&&d.n1(m*o+g*u)}if(d.f()<2)return Lo();Ww(d);var w=yi(),_=d.h(0),k=d.h(0),I=1,E=d.f();if(I<E)do{var T=I;I=I+1|0;var A=d.h(T);A-k>s&&(k-_>=1.5&&w.n1(ac(i,_,k,r,n,o,u)),_=A),k=A}while(I<E);return k-_>=1.5&&w.n1(ac(i,_,k,r,n,o,u)),w}function ac(e,t,r,n,i,a,s){var o=e*n+t*a,u=e*i+t*s,d=e*n+r*a,p=e*i+r*s;return new Zr(new Je(o,u),new Je(d,p))}function Eu(e,t,r,n){var i=e.length,a=r-t;if(a<=1e-9)return t;var s=0,o=0;if(o<i)do{var u=o;o=o+1|0;var d=e[u];if(s+d>=n&&d>0){var p=lw((n-s)/d,0,1);return t+(u+p)/i*a}s=s+d}while(o<i);return r}function lt(e,t,r,n,i,a,s,o,u,d,p,f){this.width=e,this.height=t,this.totalAreaPixels=r,this.maxErrorPercent=n,this.hasCenter=i,this.centerX=a,this.centerY=s,this.segmentsFlat=o,this.regionMap=u,this.portionCounts=d,this.portionPercentages=p,this.labelPositionsFlat=f}q(lt).h3=function(){return this.width};q(lt).i3=function(){return this.height};q(lt).j3=function(){return this.totalAreaPixels};q(lt).k3=function(){return this.maxErrorPercent};q(lt).l3=function(){return this.hasCenter};q(lt).m3=function(){return this.centerX};q(lt).n3=function(){return this.centerY};q(lt).o3=function(){return this.segmentsFlat};q(lt).p3=function(){return this.regionMap};q(lt).q3=function(){return this.portionCounts};q(lt).r3=function(){return this.portionPercentages};q(lt).s3=function(){return this.labelPositionsFlat};function Iu(e,t){var r=new Int8Array(t.length),n=0,i=t.length-1|0;if(n<=i)do{var a=n;n=n+1|0,r[a]=t[a]}while(n<=i);return r}function On(){}q(On).maskFromPolygon=function(e,t,r){var n=r.length/2|0,i=Ei(n),a=0;if(a<n)do{var s=a;a=a+1|0;var o=r[de(s,2)],u=r[de(s,2)+1|0];i.n1(new Je(o,u))}while(a<n);var d=vu.s2(e,t,i);return Iu(this,d.w2_1)};q(On).maskFromCircle=function(e,t,r,n,i){var a=vu.t2(e,t,new Je(r,n),i);return Iu(this,a.w2_1)};q(On).segmentContrastTap=function(e,t,r,n,i,a){for(var s=0,o=r.length,u=new Int32Array(o);s<o;){var d=s;u[d]=r[d],s=s+1|0}var p=u,f=Mm.a3(e,t,p,n,i,a);return Iu(this,f.w2_1)};q(On).divideMask=function(e,t,r,n,i,a,s,o,u){for(var d=0,p=r.length,f=new Int8Array(p);d<p;){var h=d;f[h]=r[h],d=d+1|0}var m=f,g=new cr(e,t,m),b;switch(i.toUpperCase()){case"PARALLEL":b=_b();break;case"BSP_GRID":b=wb();break;default:b=nc();break}var x;u&&b.equals(nc())?x=new Je(s,o):x=null;var w=x,_=Pm.g3(new _n(g,ow(n,2),b,a,w)),k=new Float32Array(de(_.m2_1.f(),4)),I=0,E=_.m2_1.f()-1|0;if(I<=E)do{var T=I;I=I+1|0;var A=_.m2_1.h(T);k[de(T,4)]=A.z1_1.x1_1,k[de(T,4)+1|0]=A.z1_1.y1_1,k[de(T,4)+2|0]=A.a2_1.x1_1,k[de(T,4)+3|0]=A.a2_1.y1_1}while(I<=E);var $=new Int32Array(_.n2_1.length),M=0,P=_.n2_1.length-1|0;if(M<=P)do{var H=M;M=M+1|0,$[H]=_.n2_1[H]}while(M<=P);var W=_.o2_1.f(),j=new Int32Array(W),z=new Float32Array(W),U=new Float32Array(de(W,2)),K=0;if(K<W)do{var D=K;K=K+1|0;var J=_.o2_1.h(D);j[D]=J.h2_1,z[D]=J.i2_1,U[de(D,2)]=J.j2_1.x1_1,U[de(D,2)+1|0]=J.j2_1.y1_1}while(K<W);var Y=_.r2(),ee=_.p2_1!=null,L=_.p2_1,V=L==null?null:L.x1_1,Q=V??0,G=_.p2_1,se=G==null?null:G.y1_1;return new lt(_.k2_1,_.l2_1,_.q2_1,Y,ee,Q,se??0,k,$,j,z,U)};var Um;function Ab(){return Um}vu=new Qa;Mm=new _u;Rm=new wu;Dm=new bu;Nm=new $u;Pm=new xu;Um=new On;var zb={getInstance:Ab};/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var ku=Object.defineProperty,Ob=Object.getOwnPropertyDescriptor,Bb=Object.getOwnPropertyNames,Mb=Object.prototype.hasOwnProperty,Rb=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),F=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}},Bn=(e,t)=>{for(var r in t)ku(e,r,{get:t[r],enumerable:!0})},Db=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Bb(t))!Mb.call(e,i)&&i!==r&&ku(e,i,{get:()=>t[i],enumerable:!(n=Ob(t,i))||n.enumerable});return e},vi=e=>Db(ku({},"__esModule",{value:!0}),e),fn,rr,Ts,mn,Cs,qm,Wm,Tu=F(()=>{"use strict";fn=new Map,rr=[],Ts=new WeakMap,mn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=fn.get(e);if(n===void 0)fn.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=rr.indexOf(e);i!==-1&&rr.splice(i,1);for(let a=0;a<rr.length;a++)if(fn.get(rr[a]).priority<=r){rr.splice(a,0,e);return}rr.push(e)}return}throw new TypeError("not a valid backend")},Cs=async e=>{let t=fn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let n=t.backend,i=Ts.get(n);t.initPromise=i?i.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),Ts.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},qm=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?rr:r,i,a=[],s=new Set;for(let u of n){let d=await Cs(u);typeof d=="string"?a.push({name:u,err:d}):(i||(i=d),i===d&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:d}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${d}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,d)=>d==="executionProviders"?o:Reflect.get(u,d)})]},Wm=async()=>{let e=[];for(let r of rr){if(typeof fn.get(r).backend.createLoraAdapterHandler!="function")continue;let n=await Cs(r);if(typeof n!="string")return n;e.push({name:r,err:n})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),Nb=F(()=>{"use strict";Tu()}),Fm,Pb=F(()=>{"use strict";Fm="1.31.1"}),As,Xe,Gm=F(()=>{"use strict";Pb(),As="warning",Xe={wasm:{},webgl:{},webgpu:{},versions:{common:Fm},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);As=e}},get logLevel(){return As}},Object.defineProperty(Xe,"logLevel",{enumerable:!0})}),Oe,Lb=F(()=>{"use strict";Gm(),Oe=Xe}),$a,zs,kt,mt,Qr,Xr,Cu=F(()=>{"use strict";Gm(),$a=(e,t)=>{(typeof Xe.trace>"u"?!Xe.wasm.trace:!Xe.trace)||console.timeStamp(`${e}::ORT::${t}`)},zs=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],n=!1;for(let i=0;i<r.length;i++){if(n&&!r[i].includes("TRACE_FUNC")){let a=`FUNC_${e}::${r[i].trim().split(" ")[1]}`;t&&(a+=`::${t}`),$a("CPU",a);return}r[i].includes("TRACE_FUNC")&&(n=!0)}},kt=e=>{(typeof Xe.trace>"u"?!Xe.wasm.trace:!Xe.trace)||zs("BEGIN",e)},mt=e=>{(typeof Xe.trace>"u"?!Xe.wasm.trace:!Xe.trace)||zs("END",e)},Qr=e=>{(typeof Xe.trace>"u"?!Xe.wasm.trace:!Xe.trace)||console.time(`ORT::${e}`)},Xr=e=>{(typeof Xe.trace>"u"?!Xe.wasm.trace:!Xe.trace)||console.timeEnd(`ORT::${e}`)}}),Au,Hm=F(()=>{"use strict";Tu(),Cu(),Au=class Vm{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(kt(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await Wm(),n=await r.createLoraAdapterHandler(t);return mt(),new Vm(r,n)}async release(){return this.handler.dispose()}}}),jm,Km,Ub=F(()=>{"use strict";jm=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",o=t?.norm,u,d;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let p=a*i,f=0,h=p,m=p*2,g=-1;s==="RGBA"?(f=0,h=p,m=p*2,g=p*3):s==="RGB"?(f=0,h=p,m=p*2):s==="RBG"&&(f=0,m=p,h=p*2);for(let b=0;b<a;b++)for(let x=0;x<i;x++){let w=(e.data[f++]-d[0])*u[0],_=(e.data[h++]-d[1])*u[1],k=(e.data[m++]-d[2])*u[2],I=g===-1?255:(e.data[g++]-d[3])*u[3];n.fillStyle="rgba("+w+","+_+","+k+","+I+")",n.fillRect(x,b,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Km=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t?.norm,d,p;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?p=[0,0,0,0]:typeof u.bias=="number"?p=[u.bias,u.bias,u.bias,u.bias]:(p=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(p[3]=u.bias[3]));let f=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let h=4,m=0,g=1,b=2,x=3,w=0,_=f,k=f*2,I=-1;o==="RGBA"?(w=0,_=f,k=f*2,I=f*3):o==="RGB"?(w=0,_=f,k=f*2):o==="RBG"&&(w=0,k=f,_=f*2),n=r.createImageData(i,a);for(let E=0;E<a*i;m+=h,g+=h,b+=h,x+=h,E++)n.data[m]=(e.data[w++]-p[0])*d[0],n.data[g]=(e.data[_++]-p[1])*d[1],n.data[b]=(e.data[k++]-p[2])*d[2],n.data[x]=I===-1?255:(e.data[I++]-p[3])*d[3]}else throw new Error("Can not access image data");return n}}),Yi,Zm,Qm,Xm,Ym,Jm,qb=F(()=>{"use strict";zu(),Yi=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=r*n,p=u==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),f=4,h=0,m=1,g=2,b=3,x=0,w=d,_=d*2,k=-1;o==="RGB"&&(f=3,h=0,m=1,g=2,b=-1),u==="RGBA"?k=d*3:u==="RBG"?(x=0,_=d,w=d*2):u==="BGR"&&(_=0,w=d,x=d*2);for(let I=0;I<d;I++,h+=f,g+=f,m+=f,b+=f)p[x++]=(e[h]+s[0])/a[0],p[w++]=(e[m]+s[1])/a[1],p[_++]=(e[g]+s[2])/a[2],k!==-1&&b!==-1&&(p[k++]=(e[b]+s[3])/a[3]);return u==="RGBA"?new ft("float32",p,[1,4,r,n]):new ft("float32",p,[1,3,r,n])},Zm=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=p=>typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||p instanceof OffscreenCanvas?p.getContext("2d"):null;if(r){let p=u();p.width=e.width,p.height=e.height;let f=d(p);if(f!=null){let h=e.height,m=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(h=t.resizedHeight,m=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=h,o.width=m}else o.tensorFormat="RGBA",o.height=h,o.width=m;f.drawImage(e,0,0),s=f.getImageData(0,0,m,h).data}else throw new Error("Can not access image data")}else if(n){let p,f;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(p=t.resizedHeight,f=t.resizedWidth):(p=e.height,f=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=p,o.width=f,t!==void 0){let h=u();h.width=f,h.height=p;let m=d(h);if(m!=null)m.putImageData(e,0,0),s=m.getImageData(0,0,f,p).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let p=u();p.width=e.width,p.height=e.height;let f=d(p);if(f!=null){let h=e.height,m=e.width;return f.drawImage(e,0,0,m,h),s=f.getImageData(0,0,m,h).data,o.height=h,o.width=m,Yi(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((p,f)=>{let h=u(),m=d(h);if(!e||!m)return f();let g=new Image;g.crossOrigin="Anonymous",g.src=e,g.onload=()=>{h.width=g.width,h.height=g.height,m.drawImage(g,0,0,h.width,h.height);let b=m.getImageData(0,0,h.width,h.height);o.height=h.height,o.width=h.width,p(Yi(b.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return Yi(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},Qm=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new ft({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},Xm=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new ft({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},Ym=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new ft({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},Jm=(e,t,r)=>new ft({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),Hr,ai,Os,eg,Wb=F(()=>{"use strict";Hr=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),ai=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Os=!1,eg=()=>{if(!Os){Os=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(Hr.set("int64",BigInt64Array),ai.set(BigInt64Array,"int64")),t&&(Hr.set("uint64",BigUint64Array),ai.set(BigUint64Array,"uint64")),n?(Hr.set("float16",r),ai.set(r,"float16")):Hr.set("float16",Uint16Array)}}}),tg,rg,Fb=F(()=>{"use strict";zu(),tg=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},rg=(e,t)=>{switch(e.location){case"cpu":return new ft(e.type,e.data,t);case"cpu-pinned":return new ft({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new ft({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new ft({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new ft({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),ft,zu=F(()=>{"use strict";Ub(),qb(),Wb(),Fb(),ft=class{constructor(e,t,r){eg();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=Hr.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=Hr.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=ai.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=tg(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return Zm(e,t)}static fromTexture(e,t){return Qm(e,t)}static fromGpuBuffer(e,t){return Xm(e,t)}static fromMLTensor(e,t){return Ym(e,t)}static fromPinnedBuffer(e,t,r){return Jm(e,t,r)}toDataURL(e){return jm(this,e)}toImageData(e){return Km(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return rg(this,e)}}}),rt,ng=F(()=>{"use strict";zu(),rt=ft}),ig,Gb=F(()=>{"use strict";Tu(),Hm(),ng(),Cu(),ig=class ag{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,n){kt(),Qr("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof rt||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof rt)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let p of r){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);i[p]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,f=Object.getOwnPropertyNames(r);for(let h of this.outputNames)if(f.indexOf(h)!==-1){let m=r[h];(m===null||m instanceof rt)&&(p=!0,s=!1,i[h]=m)}if(p){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of this.inputNames)if(typeof t[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(s)for(let p of this.outputNames)i[p]=null;let o;if(a.activeLoraAdapters!==void 0){if(!Array.isArray(a.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=a.activeLoraAdapters.map(p=>{if(!(p instanceof Au))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(p.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return p.handler})}let u=await this.handler.run(t,i,a,o),d={};for(let p in u)if(Object.hasOwnProperty.call(u,p)){let f=u[p];f instanceof rt?d[p]=f:d[p]=new rt(f.type,f.data,f.dims)}return Xr("InferenceSession.run"),mt(),d}async release(){return this.handler.dispose()}static async create(t,r,n,i){kt(),Qr("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let p=t,f=0,h=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(f=r,!Number.isSafeInteger(f))throw new RangeError("'byteOffset' must be an integer.");if(f<0||f>=p.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${p.byteLength}).`);if(h=t.byteLength-f,typeof n=="number"){if(h=n,!Number.isSafeInteger(h))throw new RangeError("'byteLength' must be an integer.");if(h<=0||f+h>p.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${p.byteLength-f}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(p,f,h)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await qm(s),d=await o.createInferenceSessionHandler(a,u);return Xr("InferenceSession.create"),mt(),new ag(d,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),xa,Hb=F(()=>{"use strict";Gb(),xa=ig}),sg,Vb=F(()=>{"use strict";Hm(),sg=Au}),jb=F(()=>{"use strict"}),Kb=F(()=>{"use strict"}),Zb=F(()=>{"use strict"}),Qb=F(()=>{"use strict"}),Xb={};Bn(Xb,{InferenceSession:()=>xa,LoraAdapter:()=>sg,TRACE:()=>$a,TRACE_EVENT_BEGIN:()=>Qr,TRACE_EVENT_END:()=>Xr,TRACE_FUNC_BEGIN:()=>kt,TRACE_FUNC_END:()=>mt,Tensor:()=>rt,env:()=>Oe,registerBackend:()=>mn});var wt=F(()=>{"use strict";Nb(),Lb(),Hb(),Vb(),ng(),jb(),Kb(),Cu(),Zb(),Qb()}),Ou=F(()=>{"use strict"}),og={};Bn(og,{default:()=>ug});var Bs,Ms,ug,Yb=F(()=>{"use strict";y1(),sn(),Bu(),Bs="ort-wasm-proxy-worker",Ms=globalThis.self?.name===Bs,Ms&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":Mu(r.wasm).then(()=>{Xu(r).then(()=>{postMessage({type:t})},n=>{postMessage({type:t,err:n})})},n=>{postMessage({type:t,err:n})});break;case"init-ep":{let{epName:n,env:i}=r;Yu(i,n).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})});break}case"copy-from":{let{buffer:n}=r,i=Aa(n);postMessage({type:t,out:i});break}case"create":{let{model:n,options:i}=r;Ju(n,i).then(a=>{postMessage({type:t,out:a})},a=>{postMessage({type:t,err:a})});break}case"release":el(r),postMessage({type:t});break;case"run":{let{sessionId:n,inputIndices:i,inputs:a,outputIndices:s,options:o}=r;tl(n,i,a,s,new Array(s.length).fill(null),o).then(u=>{u.some(d=>d[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:u},nl([...a,...u]))},u=>{postMessage({type:t,err:u})});break}case"end-profiling":rl(r),postMessage({type:t});break;default:}}catch(n){postMessage({type:t,err:n})}}),ug=Ms?null:e=>new Worker(e??pt,{type:"module",name:Bs})}),lg={};Bn(lg,{default:()=>dg});async function sc(e={}){var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&self.name?.startsWith("em-pthread");t.mountExternalData=(l,c)=>{l.startsWith("./")&&(l=l.substring(2)),(t.jd||(t.jd=new Map)).set(l,c)},t.unmountExternalData=()=>{delete t.jd,delete t.ke,delete t.je,delete t.le},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=l=>async(...c)=>{try{if(t.hd)throw Error("Session already started");let v=t.hd={Vd:c[0],errors:[]},y=await l(...c);if(t.hd!==v)throw Error("Session mismatch");t.pd?.flush();let S=v.errors;if(0<S.length){let C=await Promise.all(S);if(C=C.filter(O=>O),0<C.length)throw Error(C.join(`
`))}return y}finally{t.hd=null}};t.jsepInit=(l,c)=>{if(l==="webgpu"){[t.pd,t.Ld,t.Pd,t.rd,t.Od,t.ic,t.Qd,t.Sd,t.Md,t.Nd,t.Rd]=c;let v=t.pd;t.jsepRegisterBuffer=(y,S,C,O)=>v.registerBuffer(y,S,C,O),t.jsepGetBuffer=y=>v.getBuffer(y),t.jsepCreateDownloader=(y,S,C)=>v.createDownloader(y,S,C),t.jsepOnCreateSession=y=>{v.onCreateSession(y)},t.jsepOnReleaseSession=y=>{v.onReleaseSession(y)},t.jsepOnRunStart=y=>v.onRunStart(y),t.Td=(y,S)=>{v.upload(y,S)}}else if(l==="webnn"){let v=c[0];[t.ce,t.Cd,t.webnnEnsureTensor,t.Dd,t.webnnDownloadTensor,t.be,t.webnnEnableTraceEvent]=c.slice(1),t.webnnReleaseTensorId=t.Cd,t.webnnUploadTensor=t.Dd,t.webnnRegisterMLContext=t.be,t.webnnOnRunStart=y=>v.onRunStart(y),t.webnnOnRunEnd=v.onRunEnd.bind(v),t.webnnOnReleaseSession=y=>{v.onReleaseSession(y)},t.webnnCreateMLTensorDownloader=(y,S)=>v.createMLTensorDownloader(y,S),t.webnnRegisterMLTensor=(y,S,C,O)=>v.registerMLTensor(y,S,C,O),t.webnnCreateMLContext=y=>v.createMLContext(y),t.webnnRegisterGraphInput=v.registerGraphInput.bind(v),t.webnnIsGraphInput=v.isGraphInput.bind(v),t.webnnRegisterGraphOutput=v.registerGraphOutput.bind(v),t.webnnIsGraphOutput=v.isGraphOutput.bind(v),t.webnnCreateTemporaryTensor=v.createTemporaryTensor.bind(v),t.webnnIsGraphInputOutputTypeSupported=v.isGraphInputOutputTypeSupported.bind(v)}};let s=()=>{let l=c=>(...v)=>{let y=Gt;return v=c(...v),Gt!=y?new Promise((S,C)=>{ps={resolve:S,reject:C}}):v};(c=>{for(let v of c)t[v]=l(t[v])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),a!==void 0&&(t._OrtRun=a(t._OrtRun),t._OrtRunWithBinding=a(t._OrtRunWithBinding)),s=void 0};t.asyncInit=()=>{s?.()};var o,u,d=(l,c)=>{throw c},p=import.meta.url,f="";if(r||n){try{f=new URL(".",p).href}catch{}n&&(u=l=>{var c=new XMLHttpRequest;return c.open("GET",l,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),o=async l=>{if(A(l))return new Promise((v,y)=>{var S=new XMLHttpRequest;S.open("GET",l,!0),S.responseType="arraybuffer",S.onload=()=>{S.status==200||S.status==0&&S.response?v(S.response):y(S.status)},S.onerror=y,S.send(null)});var c=await fetch(l,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw Error(c.status+" : "+c.url)}}var h,m,g,b,x,w,_=console.log.bind(console),k=console.error.bind(console),I=_,E=k,T=!1,A=l=>l.startsWith("file://");function $(){ct.buffer!=P.buffer&&V()}if(i){let l=function(c){try{var v=c.data,y=v.bd;if(y==="load"){let S=[];self.onmessage=C=>S.push(C),w=()=>{postMessage({bd:"loaded"});for(let C of S)l(C);self.onmessage=l};for(let C of v.Hd)t[C]&&!t[C].proxy||(t[C]=(...O)=>{postMessage({bd:"callHandler",Fd:C,args:O})},C=="print"&&(I=t[C]),C=="printErr"&&(E=t[C]));ct=v.Zd,V(),m=v.$d,Te(),Vi()}else if(y==="run"){(function(S){var C=($(),U)[S+52>>>2>>>0];S=($(),U)[S+56>>>2>>>0],td(C,C-S),pe(C)})(v.ad),ys(v.ad,0,0,1,0,0),ln(),ls(v.ad),M||(Zl(),M=!0);try{Rn(v.Xd,v.nd)}catch(S){if(S!="unwind")throw S}}else v.target!=="setimmediate"&&(y==="checkMailbox"?M&&Li():y&&(E(`worker: received unknown command ${y}`),E(v)))}catch(S){throw Ql(),S}};var M=!1;self.onunhandledrejection=c=>{throw c.reason||c},self.onmessage=l}var P,H,W,j,z,U,K,D,J,Y,ee,L=!1;function V(){var l=ct.buffer;t.HEAP8=P=new Int8Array(l),W=new Int16Array(l),t.HEAPU8=H=new Uint8Array(l),j=new Uint16Array(l),t.HEAP32=z=new Int32Array(l),t.HEAPU32=U=new Uint32Array(l),K=new Float32Array(l),D=new Float64Array(l),J=new BigInt64Array(l),Y=new BigUint64Array(l)}function Q(){L=!0,i?w():tr.vb()}function G(l){throw E(l="Aborted("+l+")"),T=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),x?.(l),l}function se(){return{a:{na:f_,jb:p_,g:Ai,G:es,f:ts,o:rs,h:ns,$:is,b:Rr,S:Oi,Ja:cn,n:vr,aa:qn,_a:Bi,Fa:Wn,Ha:Mi,$a:Ri,Ya:Di,Ra:yl,Xa:vl,la:_l,Ga:wl,Da:bl,Za:$l,Ea:xl,eb:ev,ga:tv,ya:rv,wa:iv,fa:sv,N:ov,I:uv,xa:lv,_:gv,za:yv,Ua:vv,Ba:wv,Ka:bv,ua:$v,ha:xv,Ta:ls,bb:Sv,Q:Tv,r:Bv,c:os,kb:Mv,y:Rv,M:Dv,D:Nv,m:Pv,s:zl,lb:Lv,J:Uv,R:qv,j:Wv,u:Fv,q:Gv,k:Hv,Oa:Vv,Pa:jv,Qa:Kv,Ma:Rl,Na:Dl,va:Nl,gb:Qv,db:Yv,v:Jv,ba:e_,ia:t_,cb:Xv,V:r_,ab:n_,Ca:i_,F:Zv,U:a_,ma:Gi,Aa:o_,ib:s_,hb:u_,Va:ql,Wa:Wl,Ia:qt,T:Fl,La:Gl,ka:Hl,Sa:Vl,ja:jl,nb:X_,oa:V_,ob:Q_,pa:H_,H:M_,e:y_,t:m_,w:h_,B:T_,pb:W_,Z:q_,x:b_,qa:F_,X:j_,ca:U_,qb:L_,ea:__,O:C_,sb:D_,ra:P_,tb:R_,L:O_,Y:G_,d:g_,A:w_,l:v_,mb:Y_,p:x_,z:S_,C:$_,E:E_,K:A_,sa:B_,P:K_,da:z_,W:Z_,ub:k_,ta:I_,rb:N_,i:d_,a:ct,fb:tt}}}async function Te(){function l(y,S){var C=tr=y.exports;y={};for(let[O,R]of Object.entries(C))typeof R=="function"?(C=Ev(R),y[O]=C):y[O]=R;return tr=y,tr=(function(){var O=tr,R=X=>ce=>X(ce)>>>0,Z=X=>()=>X()>>>0;return(O=Object.assign({},O)).wb=R(O.wb),O.ec=Z(O.ec),O.gc=R(O.gc),O.uc=R(O.uc),O.vc=Z(O.vc),O.zc=R(O.zc),O})(),Xt.push(tr.hc),Kl=(y=tr).wb,Zl=y.xb,t._OrtInit=y.yb,t._OrtGetLastError=y.zb,t._OrtCreateSessionOptions=y.Ab,t._OrtAppendExecutionProvider=y.Bb,t._OrtGetEpDevices=y.Cb,t._OrtEpDevice_EpName=y.Db,t._OrtAppendExecutionProviderV2=y.Eb,t._OrtAddFreeDimensionOverride=y.Fb,t._OrtAddSessionConfigEntry=y.Gb,t._OrtReleaseSessionOptions=y.Hb,t._OrtCreateSession=y.Ib,t._OrtReleaseSession=y.Jb,t._OrtGetInputOutputCount=y.Kb,t._OrtGetInputOutputMetadata=y.Lb,t._OrtFree=y.Mb,t._OrtCreateTensor=y.Nb,t._OrtGetTensorData=y.Ob,t._OrtReleaseTensor=y.Pb,t._OrtCreateLoraAdapter=y.Qb,t._OrtReleaseLoraAdapter=y.Rb,t._OrtCreateRunOptions=y.Sb,t._OrtAddRunConfigEntry=y.Tb,t._OrtRunOptionsAddActiveLoraAdapter=y.Ub,t._OrtReleaseRunOptions=y.Vb,t._OrtCreateBinding=y.Wb,t._OrtBindInput=y.Xb,t._OrtBindOutput=y.Yb,t._OrtClearBoundOutputs=y.Zb,t._OrtReleaseBinding=y._b,t._OrtRunWithBinding=y.$b,t._OrtRun=y.ac,t._OrtEndProfiling=y.bc,t._JsepOutput=y.cc,t._JsepGetNodeName=y.dc,Hi=y.ec,Ht=t._free=y.fc,Gn=t._malloc=y.gc,ys=y.jc,Ql=y.kc,Xl=y.lc,Yl=y.mc,vs=y.nc,Jl=y.oc,ed=y.pc,he=y.qc,Hn=y.rc,td=y.sc,pe=y.tc,_s=y.uc,fe=y.vc,rd=y.wc,ws=y.xc,nd=y.yc,id=y.zc,ad=y.Ac,bs=y.Bc,sd=y.Cc,od=y.Dc,ud=y.Ec,ld=y.Fc,dd=y.Gc,cd=y.Hc,pd=y.Ic,fd=y.Jc,hd=y.Kc,md=y.Lc,gd=y.Mc,yd=y.Nc,vd=y.Oc,_d=y.Pc,wd=y.Qc,bd=y.Rc,$d=y.Sc,xd=y.Tc,Sd=y.Uc,Ed=y.Vc,Id=y.Wc,kd=y.Xc,Td=y.Yc,Cd=y._c,Ad=y.$c,zd=y.kd,Od=y.ld,Bd=y.qd,Md=y.vd,Rd=y.wd,Dd=y.xd,Nd=y.yd,Pd=y.zd,Ld=y.Ad,Ud=y.Bd,qd=y.Gd,Wd=y.Jd,Fd=y.fe,Gd=y.ge,Hd=y.he,Vd=y.ie,m=S,tr}var c,v=se();return t.instantiateWasm?new Promise(y=>{t.instantiateWasm(v,(S,C)=>{y(l(S,C))})}):i?l(new WebAssembly.Instance(m,se()),m):(ee??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",f):f+"ort-wasm-simd-threaded.jsep.wasm":new URL(""+new URL("ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href,import.meta.url).href,c=await(async function(y){var S=ee;if(!h&&!A(S))try{var C=fetch(S,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(C,y)}catch(O){E(`wasm streaming compile failed: ${O}`),E("falling back to ArrayBuffer instantiation")}return(async function(O,R){try{var Z=await(async function(X){if(!h)try{var ce=await o(X);return new Uint8Array(ce)}catch{}if(X==ee&&h)X=new Uint8Array(h);else{if(!u)throw"both async and sync fetching of the wasm failed";X=u(X)}return X})(O);return await WebAssembly.instantiate(Z,R)}catch(X){E(`failed to asynchronously prepare wasm: ${X}`),G(X)}})(S,y)})(v),l(c.instance,c.module))}class ye{name="ExitStatus";constructor(c){this.message=`Program terminated with exit(${c})`,this.status=c}}var ve=l=>{l.terminate(),l.onmessage=()=>{}},ge=[],Le=0,Ie=null,ke=l=>{Qe.length==0&&(Ci(),Mn(Qe[0]));var c=Qe.pop();if(!c)return 6;dt.push(c),bt[l.ad]=c,c.ad=l.ad;var v={bd:"run",Xd:l.Wd,nd:l.nd,ad:l.ad};return c.postMessage(v,l.ud),0},Ce=0,me=(l,c,...v)=>{var y,S=16*v.length,C=fe(),O=_s(S),R=O>>>3;for(y of v)typeof y=="bigint"?(($(),J)[R++>>>0]=1n,($(),J)[R++>>>0]=y):(($(),J)[R++>>>0]=0n,($(),D)[R++>>>0]=y);return l=Xl(l,0,S,O,c),pe(C),l};function tt(l){if(i)return me(0,1,l);if(g=l,!(0<Ce)){for(var c of dt)ve(c);for(c of Qe)ve(c);Qe=[],dt=[],bt={},T=!0}d(0,new ye(l))}function Tt(l){if(i)return me(1,0,l);qt(l)}var qt=l=>{if(g=l,i)throw Tt(l),"unwind";tt(l)},Qe=[],dt=[],Xt=[],bt={},gr=l=>{var c=l.ad;delete bt[c],Qe.push(l),dt.splice(dt.indexOf(l),1),l.ad=0,Yl(c)};function ln(){Xt.forEach(l=>l())}var Mn=l=>new Promise(c=>{l.onmessage=S=>{var C=S.data;if(S=C.bd,C.md&&C.md!=Hi()){var O=bt[C.md];O?O.postMessage(C,C.ud):E(`Internal error! Worker sent a message "${S}" to target pthread ${C.md}, but that thread no longer exists!`)}else S==="checkMailbox"?Li():S==="spawnThread"?ke(C):S==="cleanupThread"?Pi(()=>{gr(bt[C.Yd])}):S==="loaded"?(l.loaded=!0,c(l)):C.target==="setimmediate"?l.postMessage(C):S==="uncaughtException"?l.onerror(C.error):S==="callHandler"?t[C.Fd](...C.args):S&&E(`worker sent an unknown command ${S}`)},l.onerror=S=>{throw E(`worker sent an error! ${S.filename}:${S.lineno}: ${S.message}`),S};var v,y=[];for(v of[])t.propertyIsEnumerable(v)&&y.push(v);l.postMessage({bd:"load",Hd:y,Zd:ct,$d:m})});function Ci(){var l=new Worker((()=>{let c=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new c("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});Qe.push(l)}var ct,Rn=(l,c)=>{Ce=0,l=bs(l,c),0<Ce?g=l:vs(l)},yr=[],Wt=0;function Ai(l){var c=new Jt(l>>>=0);return($(),P)[c.cd+12>>>0]==0&&(zi(c,!0),Wt--),Dn(c,!1),yr.push(c),id(l)}var Yt=0,es=()=>{he(0,0);var l=yr.pop();rd(l.od),Yt=0};function zi(l,c){c=c?1:0,($(),P)[l.cd+12>>>0]=c}function Dn(l,c){c=c?1:0,($(),P)[l.cd+13>>>0]=c}class Jt{constructor(c){this.od=c,this.cd=c-24}}var Nn=l=>{var c=Yt;if(!c)return Hn(0),0;var v=new Jt(c);($(),U)[v.cd+16>>>2>>>0]=c;var y=($(),U)[v.cd+4>>>2>>>0];if(!y)return Hn(0),c;for(var S of l){if(S===0||S===y)break;if(nd(S,y,v.cd+16))return Hn(S),c}return Hn(y),c};function ts(){return Nn([])}function rs(l){return Nn([l>>>0])}function ns(l,c,v,y){return Nn([l>>>0,c>>>0,v>>>0,y>>>0])}var is=()=>{var l=yr.pop();l||G("no exception to throw");var c=l.od;throw($(),P)[l.cd+13>>>0]==0&&(yr.push(l),Dn(l,!0),zi(l,!1),Wt++),ws(c),Yt=c};function Rr(l,c,v){var y=new Jt(l>>>=0);throw c>>>=0,v>>>=0,($(),U)[y.cd+16>>>2>>>0]=0,($(),U)[y.cd+4>>>2>>>0]=c,($(),U)[y.cd+8>>>2>>>0]=v,ws(l),Wt++,Yt=l}var Oi=()=>Wt;function dn(l,c,v,y){return i?me(2,1,l,c,v,y):cn(l,c,v,y)}function cn(l,c,v,y){if(l>>>=0,c>>>=0,v>>>=0,y>>>=0,!globalThis.SharedArrayBuffer)return 6;var S=[];return i&&S.length===0?dn(l,c,v,y):(l={Wd:v,ad:l,nd:y,ud:S},i?(l.bd="spawnThread",postMessage(l,S),0):ke(l))}function vr(l){throw Yt||=l>>>0,Yt}var Pn=globalThis.TextDecoder&&new TextDecoder,Ln=(l,c,v,y)=>{if(v=c+v,y)return v;for(;l[c]&&!(c>=v);)++c;return c},Un=(l,c=0,v,y)=>{if(16<(v=Ln(l,c>>>=0,v,y))-c&&l.buffer&&Pn)return Pn.decode(l.buffer instanceof ArrayBuffer?l.subarray(c,v):l.slice(c,v));for(y="";c<v;){var S=l[c++];if(128&S){var C=63&l[c++];if((224&S)==192)y+=String.fromCharCode((31&S)<<6|C);else{var O=63&l[c++];65536>(S=(240&S)==224?(15&S)<<12|C<<6|O:(7&S)<<18|C<<12|O<<6|63&l[c++])?y+=String.fromCharCode(S):(S-=65536,y+=String.fromCharCode(55296|S>>10,56320|1023&S))}}else y+=String.fromCharCode(S)}return y},Ue=(l,c,v)=>(l>>>=0)?Un(($(),H),l,c,v):"";function qn(l,c,v){return i?me(3,1,l,c,v):0}function Bi(l,c){if(i)return me(4,1,l,c)}function Wn(l,c){if(i)return me(5,1,l,c)}function Mi(l,c,v){if(i)return me(6,1,l,c,v)}function Ri(l,c,v){return i?me(7,1,l,c,v):0}function Di(l,c){if(i)return me(8,1,l,c)}function yl(l,c,v){if(i)return me(9,1,l,c,v)}function vl(l,c,v,y){if(i)return me(10,1,l,c,v,y)}function _l(l,c,v,y){if(i)return me(11,1,l,c,v,y)}function wl(l,c,v,y){if(i)return me(12,1,l,c,v,y)}function bl(l){if(i)return me(13,1,l)}function $l(l,c){if(i)return me(14,1,l,c)}function xl(l,c,v){if(i)return me(15,1,l,c,v)}var ev=()=>G(""),Ft=l=>{l>>>=0;for(var c="";;){var v=($(),H)[l++>>>0];if(!v)return c;c+=String.fromCharCode(v)}},as={},ss={},pn=class extends Error{constructor(l){super(l),this.name="BindingError"}};function er(l,c,v={}){return(function(y,S,C={}){var O=S.name;if(!y)throw new pn(`type "${O}" must have a positive integer typeid pointer`);if(ss.hasOwnProperty(y)){if(C.Id)return;throw new pn(`Cannot register type '${O}' twice`)}ss[y]=S,as.hasOwnProperty(y)&&(S=as[y],delete as[y],S.forEach(R=>R()))})(l,c,v)}var Sl=(l,c,v)=>{switch(c){case 1:return v?y=>($(),P)[y>>>0]:y=>($(),H)[y>>>0];case 2:return v?y=>($(),W)[y>>>1>>>0]:y=>($(),j)[y>>>1>>>0];case 4:return v?y=>($(),z)[y>>>2>>>0]:y=>($(),U)[y>>>2>>>0];case 8:return v?y=>($(),J)[y>>>3>>>0]:y=>($(),Y)[y>>>3>>>0];default:throw new TypeError(`invalid integer width (${c}): ${l}`)}};function tv(l,c,v,y,S){l>>>=0,v>>>=0,c=Ft(c>>>0);let C=O=>O;if(y=y===0n){let O=8*v;C=R=>BigInt.asUintN(O,R),S=C(S)}er(l,{name:c,Zc:C,ed:(O,R)=>(typeof R=="number"&&(R=BigInt(R)),R),dd:Sl(c,v,!y),gd:null})}function rv(l,c,v,y){er(l>>>=0,{name:c=Ft(c>>>0),Zc:function(S){return!!S},ed:function(S,C){return C?v:y},dd:function(S){return this.Zc(($(),H)[S>>>0])},gd:null})}var El=[],Dr=[0,1,,1,null,1,!0,1,!1,1];function os(l){9<(l>>>=0)&&--Dr[l+1]===0&&(Dr[l]=void 0,El.push(l))}var $t=l=>{if(!l)throw new pn(`Cannot use deleted val. handle = ${l}`);return Dr[l]},Ct=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let c=El.pop()||Dr.length;return Dr[c]=l,Dr[c+1]=1,c}};function us(l){return this.Zc(($(),U)[l>>>2>>>0])}var nv={name:"emscripten::val",Zc:l=>{var c=$t(l);return os(l),c},ed:(l,c)=>Ct(c),dd:us,gd:null};function iv(l){return er(l>>>0,nv)}var av=(l,c)=>{switch(c){case 4:return function(v){return this.Zc(($(),K)[v>>>2>>>0])};case 8:return function(v){return this.Zc(($(),D)[v>>>3>>>0])};default:throw new TypeError(`invalid float width (${c}): ${l}`)}};function sv(l,c,v){v>>>=0,er(l>>>=0,{name:c=Ft(c>>>0),Zc:y=>y,ed:(y,S)=>S,dd:av(c,v),gd:null})}function ov(l,c,v,y,S){l>>>=0,v>>>=0,c=Ft(c>>>0);let C=R=>R;if(y===0){var O=32-8*v;C=R=>R<<O>>>O,S=C(S)}er(l,{name:c,Zc:C,ed:(R,Z)=>Z,dd:Sl(c,v,y!==0),gd:null})}function uv(l,c,v){function y(C){var O=($(),U)[C>>>2>>>0];return C=($(),U)[C+4>>>2>>>0],new S(($(),P).buffer,C,O)}var S=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][c];er(l>>>=0,{name:v=Ft(v>>>0),Zc:y,dd:y},{Id:!0})}var _r=(l,c,v)=>{var y=($(),H);if(c>>>=0,0<v){var S=c;v=c+v-1;for(var C=0;C<l.length;++C){var O=l.codePointAt(C);if(127>=O){if(c>=v)break;y[c++>>>0]=O}else if(2047>=O){if(c+1>=v)break;y[c++>>>0]=192|O>>6,y[c++>>>0]=128|63&O}else if(65535>=O){if(c+2>=v)break;y[c++>>>0]=224|O>>12,y[c++>>>0]=128|O>>6&63,y[c++>>>0]=128|63&O}else{if(c+3>=v)break;y[c++>>>0]=240|O>>18,y[c++>>>0]=128|O>>12&63,y[c++>>>0]=128|O>>6&63,y[c++>>>0]=128|63&O,C++}}y[c>>>0]=0,l=c-S}else l=0;return l},Ni=l=>{for(var c=0,v=0;v<l.length;++v){var y=l.charCodeAt(v);127>=y?c++:2047>=y?c+=2:55296<=y&&57343>=y?(c+=4,++v):c+=3}return c};function lv(l,c){er(l>>>=0,{name:c=Ft(c>>>0),Zc(v){var y=($(),U)[v>>>2>>>0];return y=Ue(v+4,y,!0),Ht(v),y},ed(v,y){y instanceof ArrayBuffer&&(y=new Uint8Array(y));var S=typeof y=="string";if(!(S||ArrayBuffer.isView(y)&&y.BYTES_PER_ELEMENT==1))throw new pn("Cannot pass non-string to std::string");var C=S?Ni(y):y.length,O=Gn(4+C+1),R=O+4;return($(),U)[O>>>2>>>0]=C,S?_r(y,R,C+1):($(),H).set(y,R>>>0),v!==null&&v.push(Ht,O),O},dd:us,gd(v){Ht(v)}})}var Il=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,dv=(l,c,v)=>{if(l>>>=1,16<(c=Ln(($(),j),l,c/2,v))-l&&Il)return Il.decode(($(),j).slice(l,c));for(v="";l<c;++l){var y=($(),j)[l>>>0];v+=String.fromCharCode(y)}return v},cv=(l,c,v)=>{if(v??=2147483647,2>v)return 0;var y=c;v=(v-=2)<2*l.length?v/2:l.length;for(var S=0;S<v;++S){var C=l.charCodeAt(S);($(),W)[c>>>1>>>0]=C,c+=2}return($(),W)[c>>>1>>>0]=0,c-y},pv=l=>2*l.length,fv=(l,c,v)=>{var y="";l>>>=2;for(var S=0;!(S>=c/4);S++){var C=($(),U)[l+S>>>0];if(!C&&!v)break;y+=String.fromCodePoint(C)}return y},hv=(l,c,v)=>{if(c>>>=0,v??=2147483647,4>v)return 0;var y=c;v=y+v-4;for(var S=0;S<l.length;++S){var C=l.codePointAt(S);if(65535<C&&S++,($(),z)[c>>>2>>>0]=C,(c+=4)+4>v)break}return($(),z)[c>>>2>>>0]=0,c-y},mv=l=>{for(var c=0,v=0;v<l.length;++v)65535<l.codePointAt(v)&&v++,c+=4;return c};function gv(l,c,v){if(l>>>=0,c>>>=0,v=Ft(v>>>=0),c===2)var y=dv,S=cv,C=pv;else y=fv,S=hv,C=mv;er(l,{name:v,Zc:O=>{var R=($(),U)[O>>>2>>>0];return R=y(O+4,R*c,!0),Ht(O),R},ed:(O,R)=>{if(typeof R!="string")throw new pn(`Cannot pass non-string to C++ string type ${v}`);var Z=C(R),X=Gn(4+Z+c);return($(),U)[X>>>2>>>0]=Z/c,S(R,X+4,Z+c),O!==null&&O.push(Ht,X),X},dd:us,gd(O){Ht(O)}})}function yv(l,c){er(l>>>=0,{Kd:!0,name:c=Ft(c>>>0),Zc:()=>{},ed:()=>{}})}function vv(l){ys(l>>>0,!n,1,!r,131072,!1),ln()}var Pi=l=>{if(!T)try{if(l(),!(0<Ce))try{i?Hi()&&vs(g):qt(g)}catch(c){c instanceof ye||c=="unwind"||d(0,c)}}catch(c){c instanceof ye||c=="unwind"||d(0,c)}},_v=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function ls(l){l>>>=0,_v||(Atomics.waitAsync(($(),z),l>>>2,l).value.then(Li),l+=128,Atomics.store(($(),z),l>>>2,1))}var Li=()=>Pi(()=>{var l=Hi();l&&(ls(l),ed())});function wv(l,c){(l>>>=0)==c>>>0?setTimeout(Li):i?postMessage({md:l,bd:"checkMailbox"}):(l=bt[l])&&l.postMessage({bd:"checkMailbox"})}var ds=[];function bv(l,c,v,y,S){for(c>>>=0,S>>>=0,ds.length=0,v=S>>>3,y=S+y>>>3;v<y;){var C;C=($(),J)[v++>>>0]?($(),J)[v++>>>0]:($(),D)[v++>>>0],ds.push(C)}return(c?$s[c]:c_[l])(...ds)}var $v=()=>{Ce=0};function xv(l){l>>>=0,i?postMessage({bd:"cleanupThread",Yd:l}):gr(bt[l])}function Sv(l){}var Ui=l=>{try{l()}catch(c){G(c)}};function Ev(l){var c=(...v)=>{qi.push(l);try{return l(...v)}finally{T||(qi.pop(),Gt&&wr===1&&qi.length===0&&(wr=0,Ce+=1,Ui(Gd),typeof Fibers<"u"&&Fibers.ne()))}};return Cl.set(l,c),c}var wr=0,Gt=null,kl=0,qi=[],cs=new Map,Tl=new Map,Cl=new Map,Iv=0,ps=null,kv=[],Al=l=>(function(c){if(!T){if(wr===0){var v=!1,y=!1;c((S=0)=>{if(!T&&(kl=S,v=!0,y)){wr=2,Ui(()=>Hd(Gt)),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.resume(),S=!1;try{var C=(function(){var Z=($(),z)[Gt+8>>>2>>>0];return Z=Tl.get(Z),Z=Cl.get(Z),--Ce,Z()})()}catch(Z){C=Z,S=!0}var O=!1;if(!Gt){var R=ps;R&&(ps=null,(S?R.reject:R.resolve)(C),O=!0)}if(S&&!O)throw C}}),y=!0,v||(wr=1,Gt=(function(){var S=Gn(65548),C=S+12;if(($(),U)[S>>>2>>>0]=C,($(),U)[S+4>>>2>>>0]=C+65536,C=qi[0],!cs.has(C)){var O=Iv++;cs.set(C,O),Tl.set(O,C)}return C=cs.get(C),($(),z)[S+8>>>2>>>0]=C,S})(),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.pause(),Ui(()=>Fd(Gt)))}else wr===2?(wr=0,Ui(Vd),Ht(Gt),Gt=null,kv.forEach(Pi)):G(`invalid state: ${wr}`);return kl}})(c=>{l().then(c)});function Tv(l){return l>>>=0,Al(async()=>{var c=await $t(l);return Ct(c)})}var fs=[],Cv=l=>{var c=fs.length;return fs.push(l),c},Av=(l,c)=>{for(var v=Array(l),y=0;y<l;++y){var S=y,C=($(),U)[c+4*y>>>2>>>0],O=ss[C];if(O===void 0)throw l=`parameter ${y}`,C=Kl(C),c=Ft(C),Ht(C),new pn(`${l} has unknown type ${c}`);v[S]=O}return v},zv=(l,c,v)=>{var y=[];return l=l(y,v),y.length&&(($(),U)[c>>>2>>>0]=Ct(y)),l},Ov={},Wi=l=>{var c=Ov[l];return c===void 0?Ft(l):c};function Bv(l,c,v){var[y,...S]=Av(l,c>>>0);c=y.ed.bind(y);var C=S.map(Z=>Z.dd.bind(Z));l--;var O={toValue:$t};switch(l=C.map((Z,X)=>{var ce=`argFromPtr${X}`;return O[ce]=Z,`${ce}(args${X?"+"+8*X:""})`}),v){case 0:var R="toValue(handle)";break;case 2:R="new (toValue(handle))";break;case 3:R="";break;case 1:O.getStringOrSymbol=Wi,R="toValue(handle)[getStringOrSymbol(methodName)]"}return R+=`(${l})`,y.Kd||(O.toReturnWire=c,O.emval_returnValue=zv,R=`return emval_returnValue(toReturnWire, destructorsRef, ${R})`),R=`return function (handle, methodName, destructorsRef, args) {
  ${R}
  }`,v=new Function(Object.keys(O),R)(...Object.values(O)),R=`methodCaller<(${S.map(Z=>Z.name)}) => ${y.name}>`,Cv(Object.defineProperty(v,"name",{value:R}))}function Mv(l,c){return c>>>=0,(l=$t(l>>>0))==$t(c)}function Rv(l){return(l>>>=0)?(l=Wi(l),Ct(globalThis[l])):Ct(globalThis)}function Dv(l){return l=Wi(l>>>0),Ct(t[l])}function Nv(l,c){return c>>>=0,l=$t(l>>>0),c=$t(c),Ct(l[c])}function Pv(l){9<(l>>>=0)&&(Dr[l+1]+=1)}function zl(l,c,v,y,S){return fs[l>>>0](c>>>0,v>>>0,y>>>0,S>>>0)}function Lv(l,c,v,y,S){return zl(l>>>0,c>>>0,v>>>0,y>>>0,S>>>0)}function Uv(){return Ct([])}function qv(l){l=$t(l>>>0);for(var c=Array(l.length),v=0;v<l.length;v++)c[v]=l[v];return Ct(c)}function Wv(l){return Ct(Wi(l>>>0))}function Fv(){return Ct({})}function Gv(l){for(var c=$t(l>>>=0);c.length;){var v=c.pop();c.pop()(v)}os(l)}function Hv(l,c,v){c>>>=0,v>>>=0,l=$t(l>>>0),c=$t(c),v=$t(v),l[c]=v}function Vv(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),($(),z)[c>>>2>>>0]=l.getUTCSeconds(),($(),z)[c+4>>>2>>>0]=l.getUTCMinutes(),($(),z)[c+8>>>2>>>0]=l.getUTCHours(),($(),z)[c+12>>>2>>>0]=l.getUTCDate(),($(),z)[c+16>>>2>>>0]=l.getUTCMonth(),($(),z)[c+20>>>2>>>0]=l.getUTCFullYear()-1900,($(),z)[c+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,($(),z)[c+28>>>2>>>0]=l}var Ol=l=>l%4==0&&(l%100!=0||l%400==0),Bl=[0,31,60,91,121,152,182,213,244,274,305,335],Ml=[0,31,59,90,120,151,181,212,243,273,304,334];function jv(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),($(),z)[c>>>2>>>0]=l.getSeconds(),($(),z)[c+4>>>2>>>0]=l.getMinutes(),($(),z)[c+8>>>2>>>0]=l.getHours(),($(),z)[c+12>>>2>>>0]=l.getDate(),($(),z)[c+16>>>2>>>0]=l.getMonth(),($(),z)[c+20>>>2>>>0]=l.getFullYear()-1900,($(),z)[c+24>>>2>>>0]=l.getDay();var v=(Ol(l.getFullYear())?Bl:Ml)[l.getMonth()]+l.getDate()-1|0;($(),z)[c+28>>>2>>>0]=v,($(),z)[c+36>>>2>>>0]=-60*l.getTimezoneOffset(),v=new Date(l.getFullYear(),6,1).getTimezoneOffset();var y=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(v!=y&&l.getTimezoneOffset()==Math.min(y,v)),($(),z)[c+32>>>2>>>0]=l}function Kv(l){l>>>=0;var c=new Date(($(),z)[l+20>>>2>>>0]+1900,($(),z)[l+16>>>2>>>0],($(),z)[l+12>>>2>>>0],($(),z)[l+8>>>2>>>0],($(),z)[l+4>>>2>>>0],($(),z)[l>>>2>>>0],0),v=($(),z)[l+32>>>2>>>0],y=c.getTimezoneOffset(),S=new Date(c.getFullYear(),6,1).getTimezoneOffset(),C=new Date(c.getFullYear(),0,1).getTimezoneOffset(),O=Math.min(C,S);return 0>v?($(),z)[l+32>>>2>>>0]=+(S!=C&&O==y):0<v!=(O==y)&&(S=Math.max(C,S),c.setTime(c.getTime()+6e4*((0<v?O:S)-y))),($(),z)[l+24>>>2>>>0]=c.getDay(),v=(Ol(c.getFullYear())?Bl:Ml)[c.getMonth()]+c.getDate()-1|0,($(),z)[l+28>>>2>>>0]=v,($(),z)[l>>>2>>>0]=c.getSeconds(),($(),z)[l+4>>>2>>>0]=c.getMinutes(),($(),z)[l+8>>>2>>>0]=c.getHours(),($(),z)[l+12>>>2>>>0]=c.getDate(),($(),z)[l+16>>>2>>>0]=c.getMonth(),($(),z)[l+20>>>2>>>0]=c.getYear(),l=c.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function Rl(l,c,v,y,S,C,O){return i?me(16,1,l,c,v,y,S,C,O):-52}function Dl(l,c,v,y,S,C){if(i)return me(17,1,l,c,v,y,S,C)}var Fn={},Zv=()=>performance.timeOrigin+performance.now();function Nl(l,c){if(i)return me(18,1,l,c);if(Fn[l]&&(clearTimeout(Fn[l].id),delete Fn[l]),!c)return 0;var v=setTimeout(()=>{delete Fn[l],Pi(()=>Jl(l,performance.timeOrigin+performance.now()))},c);return Fn[l]={id:v,me:c},0}function Qv(l,c,v,y){l>>>=0,c>>>=0,v>>>=0,y>>>=0;var S=new Date().getFullYear(),C=new Date(S,0,1).getTimezoneOffset();S=new Date(S,6,1).getTimezoneOffset();var O=Math.max(C,S);($(),U)[l>>>2>>>0]=60*O,($(),z)[c>>>2>>>0]=+(C!=S),l=(c=R=>{var Z=Math.abs(R);return`UTC${0<=R?"-":"+"}${String(Math.floor(Z/60)).padStart(2,"0")}${String(Z%60).padStart(2,"0")}`})(C),c=c(S),S<C?(_r(l,v,17),_r(c,y,17)):(_r(l,y,17),_r(c,v,17))}var Xv=()=>Date.now();function Yv(l,c,v){return v>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),($(),J)[v>>>3>>>0]=BigInt(l),0):28}var hs=[],Pl=(l,c)=>{hs.length=0;for(var v;v=($(),H)[l++>>>0];){var y=v!=105;c+=(y&=v!=112)&&c%8?4:0,hs.push(v==112?($(),U)[c>>>2>>>0]:v==106?($(),J)[c>>>3>>>0]:v==105?($(),z)[c>>>2>>>0]:($(),D)[c>>>3>>>0]),c+=y?8:4}return hs};function Jv(l,c,v){return l>>>=0,c=Pl(c>>>0,v>>>0),$s[l](...c)}function e_(l,c,v){return l>>>=0,c=Pl(c>>>0,v>>>0),$s[l](...c)}var t_=()=>{};function r_(l,c){return E(Ue(l>>>0,c>>>0))}var n_=()=>{throw Ce+=1,"unwind"};function i_(){return 4294901760}var a_=()=>navigator.hardwareConcurrency,Nr={},Fi=l=>{var c;return(c=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+c[1]:(c=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+c[1]:0},Ll=l=>{for(var c of l)(l=Fi(c))&&(Nr[l]=c)};function s_(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),Ll(l),Nr.sd=Fi(l[3]),Nr.Ud=l,Nr.sd}function Gi(l){if(!(l=Nr[l>>>0]))return 0;var c;if(c=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=c[1];else if(c=/^\s+at (.*) \(.*\)$/.exec(l))l=c[1];else{if(!(c=/^(.+?)@/.exec(l)))return 0;l=c[1]}Ht(Gi.td??0),c=Ni(l)+1;var v=Gn(c);return v&&_r(l,v,c),Gi.td=v,Gi.td}function o_(l){l>>>=0;var c=($(),H).length;if(l<=c||4294901760<l)return!1;for(var v=1;4>=v;v*=2){var y=c*(1+.2/v);y=Math.min(y,l+100663296);e:{y=(Math.min(4294901760,65536*Math.ceil(Math.max(l,y)/65536))-ct.buffer.byteLength+65535)/65536|0;try{ct.grow(y),V();var S=1;break e}catch{}S=void 0}if(S)return!0}return!1}function u_(l,c,v){if(l>>>=0,c>>>=0,Nr.sd==l)var y=Nr.Ud;else(y=Error().stack.toString().split(`
`))[0]=="Error"&&y.shift(),Ll(y);for(var S=3;y[S]&&Fi(y[S])!=l;)++S;for(l=0;l<v&&y[l+S];++l)($(),z)[c+4*l>>>2>>>0]=Fi(y[l+S]);return l}var ms,gs={},Ul=()=>{if(!ms){var l,c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in gs)gs[l]===void 0?delete c[l]:c[l]=gs[l];var v=[];for(l in c)v.push(`${l}=${c[l]}`);ms=v}return ms};function ql(l,c){if(i)return me(19,1,l,c);l>>>=0,c>>>=0;var v,y=0,S=0;for(v of Ul()){var C=c+y;($(),U)[l+S>>>2>>>0]=C,y+=_r(v,C,1/0)+1,S+=4}return 0}function Wl(l,c){if(i)return me(20,1,l,c);l>>>=0,c>>>=0;var v=Ul();for(var y of(($(),U)[l>>>2>>>0]=v.length,l=0,v))l+=Ni(y)+1;return($(),U)[c>>>2>>>0]=l,0}function Fl(l){return i?me(21,1,l):52}function Gl(l,c,v,y,S){return i?me(22,1,l,c,v,y,S):52}function Hl(l,c,v,y){return i?me(23,1,l,c,v,y):52}function Vl(l,c,v,y){return i?me(24,1,l,c,v,y):70}var l_=[null,[],[]];function jl(l,c,v,y){if(i)return me(25,1,l,c,v,y);c>>>=0,v>>>=0,y>>>=0;for(var S=0,C=0;C<v;C++){var O=($(),U)[c>>>2>>>0],R=($(),U)[c+4>>>2>>>0];c+=8;for(var Z=0;Z<R;Z++){var X=l,ce=($(),H)[O+Z>>>0],be=l_[X];ce===0||ce===10?((X===1?I:E)(Un(be)),be.length=0):be.push(ce)}S+=R}return($(),U)[y>>>2>>>0]=S,0}function d_(l){return l>>>0}i||(function(){for(var l=t.numThreads-1;l--;)Ci();ge.push(async()=>{var c=(async function(){if(!i)return Promise.all(Qe.map(Mn))})();Le++,await c,--Le==0&&Ie&&(c=Ie,Ie=null,c())})})(),i||(ct=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),V()),t.wasmBinary&&(h=t.wasmBinary),t.stackSave=()=>fe(),t.stackRestore=l=>pe(l),t.stackAlloc=l=>_s(l),t.setValue=function(l,c,v="i8"){switch(v.endsWith("*")&&(v="*"),v){case"i1":case"i8":($(),P)[l>>>0]=c;break;case"i16":($(),W)[l>>>1>>>0]=c;break;case"i32":($(),z)[l>>>2>>>0]=c;break;case"i64":($(),J)[l>>>3>>>0]=BigInt(c);break;case"float":($(),K)[l>>>2>>>0]=c;break;case"double":($(),D)[l>>>3>>>0]=c;break;case"*":($(),U)[l>>>2>>>0]=c;break;default:G(`invalid type for setValue: ${v}`)}},t.getValue=function(l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":return($(),P)[l>>>0];case"i16":return($(),W)[l>>>1>>>0];case"i32":return($(),z)[l>>>2>>>0];case"i64":return($(),J)[l>>>3>>>0];case"float":return($(),K)[l>>>2>>>0];case"double":return($(),D)[l>>>3>>>0];case"*":return($(),U)[l>>>2>>>0];default:G(`invalid type for getValue: ${c}`)}},t.UTF8ToString=Ue,t.stringToUTF8=_r,t.lengthBytesUTF8=Ni;var Kl,Zl,Hi,Ht,Gn,ys,Ql,Xl,Yl,vs,Jl,ed,he,Hn,td,pe,_s,fe,rd,ws,nd,id,ad,bs,sd,od,ud,ld,dd,cd,pd,fd,hd,md,gd,yd,vd,_d,wd,bd,$d,xd,Sd,Ed,Id,kd,Td,Cd,Ad,zd,Od,Bd,Md,Rd,Dd,Nd,Pd,Ld,Ud,qd,Wd,Fd,Gd,Hd,Vd,tr,c_=[tt,Tt,dn,qn,Bi,Wn,Mi,Ri,Di,yl,vl,_l,wl,bl,$l,xl,Rl,Dl,Nl,ql,Wl,Fl,Gl,Hl,Vl,jl],$s={1124124:(l,c,v,y,S)=>{if(t===void 0||!t.jd)return 1;if((l=Ue(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.jd.get(l)))return 2;if(c=Number(c>>>0),v=Number(v>>>0),y=Number(y>>>0),c+v>l.byteLength)return 3;try{let C=l.subarray(c,c+v);switch(S){case 0:($(),H).set(C,y>>>0);break;case 1:t.ae?t.ae(y,C):t.Td(y,C);break;default:return 4}return 0}catch{return 4}},1124948:()=>typeof navigator<"u"&&navigator.de?1:0,1125020:(l,c,v)=>{t.Dd(l,($(),H).subarray(c>>>0,c+v>>>0))},1125084:()=>t.ce(),1125126:l=>{t.Cd(l)},1125163:()=>{t.Md()},1125194:()=>{t.Nd()},1125223:()=>{t.Rd()},1125248:l=>t.Ld(l),1125281:l=>t.Pd(l),1125313:(l,c,v)=>{t.rd(Number(l),Number(c),Number(v),!0)},1125376:(l,c,v)=>{t.rd(Number(l),Number(c),Number(v))},1125433:()=>typeof wasmOffsetConverter<"u",1125490:l=>{t.ic("Abs",l,void 0)},1125541:l=>{t.ic("Neg",l,void 0)},1125592:l=>{t.ic("Floor",l,void 0)},1125645:l=>{t.ic("Ceil",l,void 0)},1125697:l=>{t.ic("Reciprocal",l,void 0)},1125755:l=>{t.ic("Sqrt",l,void 0)},1125807:l=>{t.ic("Exp",l,void 0)},1125858:l=>{t.ic("Erf",l,void 0)},1125909:l=>{t.ic("Sigmoid",l,void 0)},1125964:(l,c,v)=>{t.ic("HardSigmoid",l,{alpha:c,beta:v})},1126043:l=>{t.ic("HardSwish",l,void 0)},1126100:l=>{t.ic("Log",l,void 0)},1126151:l=>{t.ic("Sin",l,void 0)},1126202:l=>{t.ic("Cos",l,void 0)},1126253:l=>{t.ic("Tan",l,void 0)},1126304:l=>{t.ic("Asin",l,void 0)},1126356:l=>{t.ic("Acos",l,void 0)},1126408:l=>{t.ic("Atan",l,void 0)},1126460:l=>{t.ic("Sinh",l,void 0)},1126512:l=>{t.ic("Cosh",l,void 0)},1126564:l=>{t.ic("Asinh",l,void 0)},1126617:l=>{t.ic("Acosh",l,void 0)},1126670:l=>{t.ic("Atanh",l,void 0)},1126723:l=>{t.ic("Tanh",l,void 0)},1126775:l=>{t.ic("Not",l,void 0)},1126826:(l,c,v)=>{t.ic("Clip",l,{min:c,max:v})},1126895:l=>{t.ic("Clip",l,void 0)},1126947:(l,c)=>{t.ic("Elu",l,{alpha:c})},1127005:l=>{t.ic("Gelu",l,void 0)},1127057:l=>{t.ic("Relu",l,void 0)},1127109:(l,c)=>{t.ic("LeakyRelu",l,{alpha:c})},1127173:(l,c)=>{t.ic("ThresholdedRelu",l,{alpha:c})},1127243:(l,c)=>{t.ic("Cast",l,{to:c})},1127301:l=>{t.ic("Add",l,void 0)},1127352:l=>{t.ic("Sub",l,void 0)},1127403:l=>{t.ic("Mul",l,void 0)},1127454:l=>{t.ic("Div",l,void 0)},1127505:l=>{t.ic("Pow",l,void 0)},1127556:l=>{t.ic("Equal",l,void 0)},1127609:l=>{t.ic("Greater",l,void 0)},1127664:l=>{t.ic("GreaterOrEqual",l,void 0)},1127726:l=>{t.ic("Less",l,void 0)},1127778:l=>{t.ic("LessOrEqual",l,void 0)},1127837:(l,c,v,y,S)=>{t.ic("ReduceMean",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1128012:(l,c,v,y,S)=>{t.ic("ReduceMax",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1128186:(l,c,v,y,S)=>{t.ic("ReduceMin",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1128360:(l,c,v,y,S)=>{t.ic("ReduceProd",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1128535:(l,c,v,y,S)=>{t.ic("ReduceSum",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1128709:(l,c,v,y,S)=>{t.ic("ReduceL1",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1128882:(l,c,v,y,S)=>{t.ic("ReduceL2",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1129055:(l,c,v,y,S)=>{t.ic("ReduceLogSum",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1129232:(l,c,v,y,S)=>{t.ic("ReduceSumSquare",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1129412:(l,c,v,y,S)=>{t.ic("ReduceLogSumExp",l,{keepDims:!!c,noopWithEmptyAxes:!!v,axes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1129592:l=>{t.ic("Where",l,void 0)},1129645:(l,c,v)=>{t.ic("Transpose",l,{perm:c?Array.from(($(),z).subarray(Number(c)>>>0,Number(v)>>>0)):[]})},1129769:(l,c,v,y)=>{t.ic("DepthToSpace",l,{blocksize:c,mode:Ue(v),format:y?"NHWC":"NCHW"})},1129902:(l,c,v,y)=>{t.ic("DepthToSpace",l,{blocksize:c,mode:Ue(v),format:y?"NHWC":"NCHW"})},1130035:(l,c,v,y)=>{t.ic("DFT",l,{axis:c,inverse:v,onesided:y})},1130127:(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re,br)=>{t.ic("ConvTranspose",l,{format:Z?"NHWC":"NCHW",autoPad:c,dilations:[v],group:y,kernelShape:[S],pads:[C,O],strides:[R],wIsConst:()=>!!($(),P)[X>>>0],outputPadding:ce?Array.from(($(),z).subarray(Number(ce)>>>0,Number(be)>>>0)):[],outputShape:ze?Array.from(($(),z).subarray(Number(ze)>>>0,Number(Re)>>>0)):[],activation:Ue(br)})},1130560:(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re)=>{t.ic("ConvTranspose",l,{format:R?"NHWC":"NCHW",autoPad:c,dilations:Array.from(($(),z).subarray(Number(v)>>>0,(Number(v)>>>0)+2>>>0)),group:y,kernelShape:Array.from(($(),z).subarray(Number(S)>>>0,(Number(S)>>>0)+2>>>0)),pads:Array.from(($(),z).subarray(Number(C)>>>0,(Number(C)>>>0)+4>>>0)),strides:Array.from(($(),z).subarray(Number(O)>>>0,(Number(O)>>>0)+2>>>0)),wIsConst:()=>!!($(),P)[Z>>>0],outputPadding:X?Array.from(($(),z).subarray(Number(X)>>>0,Number(ce)>>>0)):[],outputShape:be?Array.from(($(),z).subarray(Number(be)>>>0,Number(ze)>>>0)):[],activation:Ue(Re)})},1131221:(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re,br)=>{t.ic("ConvTranspose",l,{format:Z?"NHWC":"NCHW",autoPad:c,dilations:[v],group:y,kernelShape:[S],pads:[C,O],strides:[R],wIsConst:()=>!!($(),P)[X>>>0],outputPadding:ce?Array.from(($(),z).subarray(Number(ce)>>>0,Number(be)>>>0)):[],outputShape:ze?Array.from(($(),z).subarray(Number(ze)>>>0,Number(Re)>>>0)):[],activation:Ue(br)})},1131654:(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re)=>{t.ic("ConvTranspose",l,{format:R?"NHWC":"NCHW",autoPad:c,dilations:Array.from(($(),z).subarray(Number(v)>>>0,(Number(v)>>>0)+2>>>0)),group:y,kernelShape:Array.from(($(),z).subarray(Number(S)>>>0,(Number(S)>>>0)+2>>>0)),pads:Array.from(($(),z).subarray(Number(C)>>>0,(Number(C)>>>0)+4>>>0)),strides:Array.from(($(),z).subarray(Number(O)>>>0,(Number(O)>>>0)+2>>>0)),wIsConst:()=>!!($(),P)[Z>>>0],outputPadding:X?Array.from(($(),z).subarray(Number(X)>>>0,Number(ce)>>>0)):[],outputShape:be?Array.from(($(),z).subarray(Number(be)>>>0,Number(ze)>>>0)):[],activation:Ue(Re)})},1132315:(l,c)=>{t.ic("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},1132406:(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re)=>{t.ic("AveragePool",l,{format:Re?"NHWC":"NCHW",auto_pad:c,ceil_mode:v,count_include_pad:y,storage_order:S,dilations:C?Array.from(($(),z).subarray(Number(C)>>>0,Number(O)>>>0)):[],kernel_shape:R?Array.from(($(),z).subarray(Number(R)>>>0,Number(Z)>>>0)):[],pads:X?Array.from(($(),z).subarray(Number(X)>>>0,Number(ce)>>>0)):[],strides:be?Array.from(($(),z).subarray(Number(be)>>>0,Number(ze)>>>0)):[]})},1132885:(l,c)=>{t.ic("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},1132976:(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re)=>{t.ic("AveragePool",l,{format:Re?"NHWC":"NCHW",auto_pad:c,ceil_mode:v,count_include_pad:y,storage_order:S,dilations:C?Array.from(($(),z).subarray(Number(C)>>>0,Number(O)>>>0)):[],kernel_shape:R?Array.from(($(),z).subarray(Number(R)>>>0,Number(Z)>>>0)):[],pads:X?Array.from(($(),z).subarray(Number(X)>>>0,Number(ce)>>>0)):[],strides:be?Array.from(($(),z).subarray(Number(be)>>>0,Number(ze)>>>0)):[]})},1133455:(l,c)=>{t.ic("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},1133542:(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re)=>{t.ic("MaxPool",l,{format:Re?"NHWC":"NCHW",auto_pad:c,ceil_mode:v,count_include_pad:y,storage_order:S,dilations:C?Array.from(($(),z).subarray(Number(C)>>>0,Number(O)>>>0)):[],kernel_shape:R?Array.from(($(),z).subarray(Number(R)>>>0,Number(Z)>>>0)):[],pads:X?Array.from(($(),z).subarray(Number(X)>>>0,Number(ce)>>>0)):[],strides:be?Array.from(($(),z).subarray(Number(be)>>>0,Number(ze)>>>0)):[]})},1134017:(l,c)=>{t.ic("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},1134104:(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re)=>{t.ic("MaxPool",l,{format:Re?"NHWC":"NCHW",auto_pad:c,ceil_mode:v,count_include_pad:y,storage_order:S,dilations:C?Array.from(($(),z).subarray(Number(C)>>>0,Number(O)>>>0)):[],kernel_shape:R?Array.from(($(),z).subarray(Number(R)>>>0,Number(Z)>>>0)):[],pads:X?Array.from(($(),z).subarray(Number(X)>>>0,Number(ce)>>>0)):[],strides:be?Array.from(($(),z).subarray(Number(be)>>>0,Number(ze)>>>0)):[]})},1134579:(l,c,v,y,S)=>{t.ic("Gemm",l,{alpha:c,beta:v,transA:y,transB:S})},1134683:l=>{t.ic("MatMul",l,void 0)},1134737:(l,c,v,y)=>{t.ic("ArgMax",l,{keepDims:!!c,selectLastIndex:!!v,axis:y})},1134845:(l,c,v,y)=>{t.ic("ArgMin",l,{keepDims:!!c,selectLastIndex:!!v,axis:y})},1134953:(l,c)=>{t.ic("Softmax",l,{axis:c})},1135016:(l,c)=>{t.ic("Concat",l,{axis:c})},1135076:(l,c,v,y,S)=>{t.ic("Split",l,{axis:c,numOutputs:v,splitSizes:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1135232:l=>{t.ic("Expand",l,void 0)},1135286:(l,c)=>{t.ic("Gather",l,{axis:Number(c)})},1135357:(l,c)=>{t.ic("GatherElements",l,{axis:Number(c)})},1135436:(l,c)=>{t.ic("GatherND",l,{batch_dims:Number(c)})},1135515:(l,c,v,y,S,C,O,R,Z,X,ce)=>{t.ic("Resize",l,{antialias:c,axes:v?Array.from(($(),z).subarray(Number(v)>>>0,Number(y)>>>0)):[],coordinateTransformMode:Ue(S),cubicCoeffA:C,excludeOutside:O,extrapolationValue:R,keepAspectRatioPolicy:Ue(Z),mode:Ue(X),nearestMode:Ue(ce)})},1135877:(l,c,v,y,S,C,O)=>{t.ic("Slice",l,{starts:c?Array.from(($(),z).subarray(Number(c)>>>0,Number(v)>>>0)):[],ends:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[],axes:C?Array.from(($(),z).subarray(Number(C)>>>0,Number(O)>>>0)):[]})},1136141:l=>{t.ic("Tile",l,void 0)},1136193:(l,c,v)=>{t.ic("InstanceNormalization",l,{epsilon:c,format:v?"NHWC":"NCHW"})},1136307:(l,c,v)=>{t.ic("InstanceNormalization",l,{epsilon:c,format:v?"NHWC":"NCHW"})},1136421:l=>{t.ic("Range",l,void 0)},1136474:(l,c)=>{t.ic("Einsum",l,{equation:Ue(c)})},1136555:(l,c,v,y,S)=>{t.ic("Pad",l,{mode:c,value:v,pads:y?Array.from(($(),z).subarray(Number(y)>>>0,Number(S)>>>0)):[]})},1136698:(l,c,v,y,S,C)=>{t.ic("BatchNormalization",l,{epsilon:c,momentum:v,spatial:!!S,trainingMode:!!y,format:C?"NHWC":"NCHW"})},1136867:(l,c,v,y,S,C)=>{t.ic("BatchNormalization",l,{epsilon:c,momentum:v,spatial:!!S,trainingMode:!!y,format:C?"NHWC":"NCHW"})},1137036:(l,c,v)=>{t.ic("CumSum",l,{exclusive:Number(c),reverse:Number(v)})},1137133:(l,c,v)=>{t.ic("DequantizeLinear",l,{axis:c,blockSize:v})},1137223:(l,c,v,y,S)=>{t.ic("GridSample",l,{align_corners:c,mode:Ue(v),padding_mode:Ue(y),format:S?"NHWC":"NCHW"})},1137393:(l,c,v,y,S)=>{t.ic("GridSample",l,{align_corners:c,mode:Ue(v),padding_mode:Ue(y),format:S?"NHWC":"NCHW"})},1137563:(l,c)=>{t.ic("ScatterND",l,{reduction:Ue(c)})},1137648:(l,c,v,y,S,C,O,R,Z)=>{t.ic("Attention",l,{numHeads:c,isUnidirectional:v,maskFilterValue:y,scale:S,doRotary:C,qkvHiddenSizes:O?Array.from(($(),z).subarray(Number(R)>>>0,Number(R)+O>>>0)):[],pastPresentShareBuffer:!!Z})},1137920:l=>{t.ic("BiasAdd",l,void 0)},1137975:l=>{t.ic("BiasSplitGelu",l,void 0)},1138036:l=>{t.ic("FastGelu",l,void 0)},1138092:(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re,br,xs)=>{t.ic("Conv",l,{format:be?"NHWC":"NCHW",auto_pad:c,dilations:v?Array.from(($(),z).subarray(Number(v)>>>0,Number(y)>>>0)):[],group:S,kernel_shape:C?Array.from(($(),z).subarray(Number(C)>>>0,Number(O)>>>0)):[],pads:R?Array.from(($(),z).subarray(Number(R)>>>0,Number(Z)>>>0)):[],strides:X?Array.from(($(),z).subarray(Number(X)>>>0,Number(ce)>>>0)):[],w_is_const:()=>!!($(),P)[Number(ze)>>>0],activation:Ue(Re),activation_params:br?Array.from(($(),K).subarray(Number(br)>>>0,Number(xs)>>>0)):[]})},1138676:l=>{t.ic("Gelu",l,void 0)},1138728:(l,c,v,y,S,C,O,R,Z)=>{t.ic("GroupQueryAttention",l,{numHeads:c,kvNumHeads:v,scale:y,softcap:S,doRotary:C,rotaryInterleaved:O,smoothSoftmax:R,localWindowSize:Z})},1138945:(l,c,v,y)=>{t.ic("LayerNormalization",l,{axis:c,epsilon:v,simplified:!!y})},1139056:(l,c,v,y)=>{t.ic("LayerNormalization",l,{axis:c,epsilon:v,simplified:!!y})},1139167:(l,c,v,y,S,C)=>{t.ic("MatMulNBits",l,{k:c,n:v,accuracyLevel:y,bits:S,blockSize:C})},1139294:(l,c,v,y,S,C)=>{t.ic("MultiHeadAttention",l,{numHeads:c,isUnidirectional:v,maskFilterValue:y,scale:S,doRotary:C})},1139453:(l,c)=>{t.ic("QuickGelu",l,{alpha:c})},1139517:(l,c,v,y,S)=>{t.ic("RotaryEmbedding",l,{interleaved:!!c,numHeads:v,rotaryEmbeddingDim:y,scale:S})},1139656:(l,c,v)=>{t.ic("SkipLayerNormalization",l,{epsilon:c,simplified:!!v})},1139758:(l,c,v)=>{t.ic("SkipLayerNormalization",l,{epsilon:c,simplified:!!v})},1139860:(l,c,v,y)=>{t.ic("GatherBlockQuantized",l,{gatherAxis:c,quantizeAxis:v,blockSize:y})},1139981:l=>{t.Qd(l)},1140015:(l,c)=>t.Sd(Number(l),Number(c),t.hd.Vd,t.hd.errors)};function p_(l,c,v){return Al(async()=>{await t.Od(Number(l),Number(c),Number(v))})}function f_(){return typeof wasmOffsetConverter<"u"}function h_(l,c,v,y){var S=fe();try{return hd(l,c,v,y)}catch(C){if(pe(S),C!==C+0)throw C;he(1,0)}}function m_(l,c,v){var y=fe();try{return pd(l,c,v)}catch(S){if(pe(y),S!==S+0)throw S;he(1,0)}}function g_(l){var c=fe();try{dd(l)}catch(v){if(pe(c),v!==v+0)throw v;he(1,0)}}function y_(l,c){var v=fe();try{return bs(l,c)}catch(y){if(pe(v),y!==y+0)throw y;he(1,0)}}function v_(l,c,v){var y=fe();try{ad(l,c,v)}catch(S){if(pe(y),S!==S+0)throw S;he(1,0)}}function __(l,c,v,y){var S=fe();try{return _d(l,c,v,y)}catch(C){if(pe(S),C!==C+0)throw C;he(1,0)}}function w_(l,c){var v=fe();try{md(l,c)}catch(y){if(pe(v),y!==y+0)throw y;he(1,0)}}function b_(l,c,v,y,S,C,O){var R=fe();try{return fd(l,c,v,y,S,C,O)}catch(Z){if(pe(R),Z!==Z+0)throw Z;he(1,0)}}function $_(l,c,v,y,S,C){var O=fe();try{sd(l,c,v,y,S,C)}catch(R){if(pe(O),R!==R+0)throw R;he(1,0)}}function x_(l,c,v,y){var S=fe();try{ud(l,c,v,y)}catch(C){if(pe(S),C!==C+0)throw C;he(1,0)}}function S_(l,c,v,y,S){var C=fe();try{cd(l,c,v,y,S)}catch(O){if(pe(C),O!==O+0)throw O;he(1,0)}}function E_(l,c,v,y,S,C,O){var R=fe();try{yd(l,c,v,y,S,C,O)}catch(Z){if(pe(R),Z!==Z+0)throw Z;he(1,0)}}function I_(l,c,v,y,S,C,O){var R=fe();try{vd(l,c,v,y,S,C,O)}catch(Z){if(pe(R),Z!==Z+0)throw Z;he(1,0)}}function k_(l,c,v,y,S,C,O,R){var Z=fe();try{xd(l,c,v,y,S,C,O,R)}catch(X){if(pe(Z),X!==X+0)throw X;he(1,0)}}function T_(l,c,v,y,S){var C=fe();try{return gd(l,c,v,y,S)}catch(O){if(pe(C),O!==O+0)throw O;he(1,0)}}function C_(l,c,v){var y=fe();try{return ld(l,c,v)}catch(S){if(pe(y),S!==S+0)throw S;he(1,0)}}function A_(l,c,v,y,S,C,O,R){var Z=fe();try{Sd(l,c,v,y,S,C,O,R)}catch(X){if(pe(Z),X!==X+0)throw X;he(1,0)}}function z_(l,c,v,y,S,C,O,R,Z,X,ce,be){var ze=fe();try{wd(l,c,v,y,S,C,O,R,Z,X,ce,be)}catch(Re){if(pe(ze),Re!==Re+0)throw Re;he(1,0)}}function O_(l,c,v){var y=fe();try{return Ed(l,c,v)}catch(S){if(pe(y),S!==S+0)throw S;return he(1,0),0n}}function B_(l,c,v,y,S,C,O,R,Z){var X=fe();try{od(l,c,v,y,S,C,O,R,Z)}catch(ce){if(pe(X),ce!==ce+0)throw ce;he(1,0)}}function M_(l){var c=fe();try{return Id(l)}catch(v){if(pe(c),v!==v+0)throw v;he(1,0)}}function R_(l,c){var v=fe();try{return qd(l,c)}catch(y){if(pe(v),y!==y+0)throw y;return he(1,0),0n}}function D_(l,c,v,y){var S=fe();try{return kd(l,c,v,y)}catch(C){if(pe(S),C!==C+0)throw C;he(1,0)}}function N_(l,c,v,y,S,C,O){var R=fe();try{Wd(l,c,v,y,S,C,O)}catch(Z){if(pe(R),Z!==Z+0)throw Z;he(1,0)}}function P_(l){var c=fe();try{return Td(l)}catch(v){if(pe(c),v!==v+0)throw v;return he(1,0),0n}}function L_(l,c,v,y,S){var C=fe();try{return Md(l,c,v,y,S)}catch(O){if(pe(C),O!==O+0)throw O;he(1,0)}}function U_(l,c,v,y,S,C){var O=fe();try{return Rd(l,c,v,y,S,C)}catch(R){if(pe(O),R!==R+0)throw R;he(1,0)}}function q_(l,c,v,y,S,C){var O=fe();try{return bd(l,c,v,y,S,C)}catch(R){if(pe(O),R!==R+0)throw R;he(1,0)}}function W_(l,c,v,y,S,C){var O=fe();try{return Dd(l,c,v,y,S,C)}catch(R){if(pe(O),R!==R+0)throw R;he(1,0)}}function F_(l,c,v,y,S,C,O,R){var Z=fe();try{return $d(l,c,v,y,S,C,O,R)}catch(X){if(pe(Z),X!==X+0)throw X;he(1,0)}}function G_(l,c,v,y,S){var C=fe();try{return Nd(l,c,v,y,S)}catch(O){if(pe(C),O!==O+0)throw O;return he(1,0),0n}}function H_(l,c,v,y){var S=fe();try{return Pd(l,c,v,y)}catch(C){if(pe(S),C!==C+0)throw C;he(1,0)}}function V_(l,c,v,y){var S=fe();try{return Ld(l,c,v,y)}catch(C){if(pe(S),C!==C+0)throw C;he(1,0)}}function j_(l,c,v,y,S,C,O,R,Z,X,ce,be){var ze=fe();try{return Ud(l,c,v,y,S,C,O,R,Z,X,ce,be)}catch(Re){if(pe(ze),Re!==Re+0)throw Re;he(1,0)}}function K_(l,c,v,y,S,C,O,R,Z,X,ce){var be=fe();try{Od(l,c,v,y,S,C,O,R,Z,X,ce)}catch(ze){if(pe(be),ze!==ze+0)throw ze;he(1,0)}}function Z_(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re,br,xs){var J_=fe();try{Bd(l,c,v,y,S,C,O,R,Z,X,ce,be,ze,Re,br,xs)}catch(Ss){if(pe(J_),Ss!==Ss+0)throw Ss;he(1,0)}}function Q_(l,c,v){var y=fe();try{return Cd(l,c,v)}catch(S){if(pe(y),S!==S+0)throw S;he(1,0)}}function X_(l,c,v){var y=fe();try{return Ad(l,c,v)}catch(S){if(pe(y),S!==S+0)throw S;he(1,0)}}function Y_(l,c,v,y){var S=fe();try{zd(l,c,v,y)}catch(C){if(pe(S),C!==C+0)throw C;he(1,0)}}function Vi(){if(0<Le)Ie=Vi;else if(i)b?.(t),Q();else{for(var l=ge;0<l.length;)l.shift()(t);0<Le?Ie=Vi:(t.calledRun=!0,T||(Q(),b?.(t)))}}return i||(tr=await Te(),Vi()),t.PTR_SIZE=4,L?t:new Promise((l,c)=>{b=l,x=c})}var dg,oc,Jb=F(()=>{"use strict";dg=sc,oc=globalThis.self?.name?.startsWith("em-pthread"),oc&&sc()}),Rs,qo,uc,pt,cg,Ji,lc,dc,Ds,cc,Ns,pg,Ps,fg,Bu=F(()=>{"use strict";Ou(),Rs=typeof location>"u"?void 0:location.origin,qo=import.meta.url>"file:"&&import.meta.url<"file;",uc=()=>{if(qo){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,Rs).href}return import.meta.url},pt=uc(),cg=()=>{if(pt&&!pt.startsWith("blob:"))return pt.substring(0,pt.lastIndexOf("/")+1)},Ji=(e,t)=>{try{let r=t??pt;return(r?new URL(e,r):new URL(e)).origin===Rs}catch{return!1}},lc=(e,t)=>{let r=t??pt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},dc=(e,t)=>`${t??"./"}${e}`,Ds=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},cc=async e=>(await import(e)).default,Ns=(Yb(),vi(og)).default,pg=async()=>{if(!pt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Ji(pt))return[void 0,Ns()];let e=await Ds(pt);return[e,Ns(e)]},Ps=(Jb(),vi(lg)).default,fg=async(e,t,r,n)=>{let i=Ps&&!(e||t);if(i)if(pt)i=Ji(pt)||n&&!r;else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,Ps];{let a="ort-wasm-simd-threaded.jsep.mjs",s=e??lc(a,t),o=r&&s&&!Ji(s,t),u=o?await Ds(s):s??dc(a,t);return[o?u:void 0,await cc(u)]}}}),Ls,ea,jn,Us,pc,fc,hc,Mu,Ae,sn=F(()=>{"use strict";Bu(),ea=!1,jn=!1,Us=!1,pc=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},fc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},hc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Mu=async e=>{if(ea)return Promise.resolve();if(jn)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Us)throw new Error("previous call to 'initializeWebAssembly()' failed.");jn=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!hc())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!fc())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=pc();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i?.mjs,o=s?.href??s,u=i?.wasm,d=u?.href??u,p=e.wasmBinary,[f,h]=await fg(o,a,r>1,!!p||!!d),m=!1,g=[];if(t>0&&g.push(new Promise(b=>{setTimeout(()=>{m=!0,b()},t)})),g.push(new Promise((b,x)=>{let w={numThreads:r};if(p)w.wasmBinary=p,w.locateFile=_=>_;else if(d||a)w.locateFile=_=>d??a+_;else if(o&&o.indexOf("blob:")!==0)w.locateFile=_=>new URL(_,o).href;else if(f){let _=cg();_&&(w.locateFile=k=>_+k)}h(w).then(_=>{jn=!1,ea=!0,Ls=_,b(),f&&URL.revokeObjectURL(f)},_=>{jn=!1,Us=!0,x(_)})})),await Promise.race(g),m)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Ae=()=>{if(ea&&Ls)return Ls;throw new Error("WebAssembly is not initialized yet.")}}),Dt,Sa,xe,Ru=F(()=>{"use strict";sn(),Dt=(e,t)=>{let r=Ae(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},Sa=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")Sa(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},xe=e=>{let t=Ae(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),hg,e$=F(()=>{"use strict";sn(),Ru(),hg=(e,t)=>{let r=Ae(),n=0,i=[],a=e||{};try{if(e?.logSeverityLevel===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(a.terminate=!1);let s=0;e?.tag!==void 0&&(s=Dt(e.tag,i)),n=r._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),n===0&&xe("Can't create run options."),e?.extra!==void 0&&Sa(e.extra,"",new WeakSet,(o,u)=>{let d=Dt(o,i),p=Dt(u,i);r._OrtAddRunConfigEntry(n,d,p)!==0&&xe(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(n,o)!==0&&xe("Can't add an active LoRA adapter.");return[n,i]}catch(s){throw n!==0&&r._OrtReleaseRunOptions(n),i.forEach(o=>r._free(o)),s}}}),mc,gc,yc,Pr,vc,mg,t$=F(()=>{"use strict";sn(),Ru(),mc=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},gc=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},yc=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Pr=(e,t,r,n)=>{let i=Dt(t,n),a=Dt(r,n);Ae()._OrtAddSessionConfigEntry(e,i,a)!==0&&xe(`Can't set a session config entry: ${t} - ${r}.`)},vc=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[],o;switch(a){case"webnn":if(a="WEBNN",Pr(e,"session.disable_quant_qdq","1",r),Pr(e,"session.disable_qdq_constant_folding","1",r),typeof i!="string"){let h=i?.deviceType;h&&Pr(e,"deviceType",h,r)}break;case"webgpu":if(a="JS",typeof i!="string"){let h=i;if(h?.preferredLayout){if(h.preferredLayout!=="NCHW"&&h.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${h.preferredLayout}`);Pr(e,"preferredLayout",h.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let u=s.length,d=0,p=0;if(u>0){d=Ae()._malloc(u*Ae().PTR_SIZE),r.push(d),p=Ae()._malloc(u*Ae().PTR_SIZE),r.push(p);for(let h=0;h<u;h++)Ae().setValue(d+h*Ae().PTR_SIZE,s[h][0],"*"),Ae().setValue(p+h*Ae().PTR_SIZE,s[h][1],"*")}let f;if(o===void 0){let h=Dt(a,r);f=await Ae()._OrtAppendExecutionProvider(e,h,d,p,u)}f!==0&&xe(`Can't append execution provider: ${a}.`)}},mg=async e=>{let t=Ae(),r=0,n=[],i=e||{};yc(i);try{let a=mc(i.graphOptimizationLevel??"all"),s=gc(i.executionMode??"sequential"),o=typeof i.logId=="string"?Dt(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let d=i.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let p=typeof i.optimizedModelFilePath=="string"?Dt(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,d,p),r===0&&xe("Can't create session options."),i.executionProviders&&await vc(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);Pr(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[f,h]of Object.entries(i.freeDimensionOverrides)){if(typeof f!="string")throw new Error(`free dimension override name must be a string: ${f}`);if(typeof h!="number"||!Number.isInteger(h)||h<0)throw new Error(`free dimension override value must be a non-negative integer: ${h}`);let m=Dt(f,n);t._OrtAddFreeDimensionOverride(r,m,h)!==0&&xe(`Can't set a free dimension override: ${f} - ${h}.`)}return i.extra!==void 0&&Sa(i.extra,"",new WeakSet,(f,h)=>{Pr(r,f,h,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&xe("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),Vr,sr,jr,Xa,Ea,Du,Nu,Wo,ae=F(()=>{"use strict";Vr=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},sr=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},jr=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},Xa=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Ea=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Du=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Nu=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Wo=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Ya,Pu=F(()=>{"use strict";Ou(),Ya=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let d=u.byteLength;new Uint8Array(a,s,d).set(u),s+=d}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),_c,wc,bc,$c,Lu,xc,we,mr=F(()=>{"use strict";ae(),_c=["V","I","W","E","F"],wc=(e,t)=>{console.log(`[${_c[e]},${new Date().toISOString()}]${t}`)},Lu=(e,t)=>{bc=e,$c=t},xc=(e,t)=>{let r=Ea(e),n=Ea(bc);r>=n&&wc(r,typeof t=="function"?t():t)},we=(...e)=>{$c&&xc(...e)}}),Sc,xn,B,Ia,gg,yg,vg,oe=F(()=>{"use strict";Sc=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},xn=class{static calcShape(e,t,r=!1){let n=e.length,i=t.length;if(n===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),s=new Array(a);if(r){if(n<2||i<2)return;let o=Sc.calcMatMulShape([e[n-2],e[n-1]],[t[i-2],t[i-1]]);if(o===void 0)return;[s[a-2],s[a-1]]=o}for(let o=r?3:1;o<=a;o++){let u=n-o<0?1:e[n-o],d=i-o<0?1:t[i-o];if(u!==d&&u>1&&d>1)return;let p=Math.max(u,d);if(u&&d)s[a-o]=Math.max(u,d);else{if(p>1)return;s[a-o]=0}}return s}static isValidBroadcast(e,t){let r=e.length,n=t.length;if(r>n)return!1;for(let i=1;i<=r;i++)if(e[r-i]!==1&&e[r-i]!==t[n-i])return!1;return!0}},B=class ma{static size(t){return ma.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let n=t.length;if(n===0)return[];let i=new Array(n),a=n-1;for(;a>=0;){if(t[a]%r===0){i[a]=t[a]/r;break}if(r%t[a]!==0)throw new Error("cannot convert shape");i[a]=1,r/=t[a],a--}for(a--;a>=0;a--)i[a]=t[a];return i}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return ma.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return ma.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,n){let i=1;for(let a=r;a<n;a++){if(t[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");i*=Number(t[a])}return i}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let n=new Array(r);n[r-1]=1,n[r-2]=t[r-1];for(let i=r-3;i>=0;--i)n[i]=n[i+1]*t[i+1];return n}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(n=>this.normalizeAxis(n,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(n=>t[n]):t.slice().reverse()}static padShape(t,r){let n=t.length;return t.map((i,a)=>i+r[a]+r[a+n])}static areEqual(t,r){return t.length!==r.length?!1:t.every((n,i)=>n===r[i])}},Ia=class Ir{static adjustPoolAttributes(t,r,n,i,a,s){if(!t&&n.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=n.length?n.push(r[o+2]):n[o]=r[o+2];for(let o=0;o<n.length;o++)if(o<i.length){if(i[o]<0)throw new Error("strides should be greater than or equal to 1")}else i.push(1);for(let o=0;o<n.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<n.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<n.length;o++){if(n[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=n[o]||s[o+n.length]>=n[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,n,i,a,s,o){if(o){if(a.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)Ir.adjustPadAndReturnShape(t[u+(s?1:2)],r[u],n[u],i[u],a,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,n,i,a,s,o,u=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let d=[r[0],r[1]];return Ir.computeShapeHelper(t,r,d,n,i,a,s,o,u),d}static computeConvOutputShape(t,r,n,i,a,s,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return Ir.computeShapeHelper(!1,t,u,n,i,a,s,o),u}static computeShapeHelper(t,r,n,i,a,s,o,u,d=0){if(t)for(let p=0;p<r.length-2;p++)n.push(1);else for(let p=0;p<r.length-2;p++)n.push(Ir.adjustPadAndReturnShape(r[p+2],i[p],a[p],s[p],o,p,p+r.length-2,u,d))}static computeOutputSize(t,r,n,i,a){let s=Math.floor(t/r)+1;return a===1&&(s=Math.ceil(t/r)+1,(s-1)*r>=n+i&&(s-=1)),s}static adjustPadAndReturnShape(t,r,n,i,a,s,o,u,d=0){let p=n*(i-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return a[s]=0,a[o]=0,Ir.computeOutputSize(t-p,r,t,0,d);case"SAME_LOWER":case"SAME_UPPER":if(n!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=(Math.floor((t+r-1)/r)-1)*r+i-t;return a[s]=Math.floor(u==="SAME_LOWER"?(f+1)/2:f/2),a[o]=f-a[s],Ir.computeOutputSize(t+a[s]+a[o]-p,r,t,a[s],d)}default:throw new Error("Unsupported AutoPad type")}else return Ir.computeOutputSize(t+a[s]+a[o]-p,r,t,a[s],d)}},gg=class{static getShapeOfGemmResult(e,t,r,n,i){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let a,s,o;t?(a=e[1],s=e[0]):(a=e[0],s=e[1]);let u=-1;if(n?(o=r[0],u=1):(o=r[1],u=0),r[u]!==s)throw new Error("dimension mismatch");if(a<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(i&&!xn.isValidBroadcast(i,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,s]}},yg=-34028234663852886e22,vg=34028234663852886e22}),Uu,_g=F(()=>{"use strict";ae(),Uu=(e,t)=>new(Xa(t))(e)}),qs,Ec,Ws,Ic,Fs,kc,Gs,Hs,Vs,Tc,wg,r$=F(()=>{"use strict";ae(),mr(),qs=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Ec=(e,t)=>{if(t==="int32")return e;let r=qs.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(Xa(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Ws=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Ic=1,Fs=()=>Ic++,kc=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Gs=(e,t)=>{let r=qs.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},Hs=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Gs(this.dataType,this.tensorShape)}destroy(){we("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Ws(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},Vs=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!a?.input.dataTypes.includes(t)){if(s=kc.get(t),!s||!a?.input.dataTypes.includes(s))throw new Error(`WebNN backend does not support data type: ${t}`);we("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==Gs(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Ec(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else we("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Ws(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Tc=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Fs();return this.tensorTrackersById.set(e,new Vs(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){we("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){we("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=Fs(),s=new Hs({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new Vs(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[d,p]of this.freeTensors.entries())if(p.canReuseTensor(o,t,r)){we("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let f=this.freeTensors.splice(d,1)[0];return f.sessionId=e,f}we("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new Hs({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},wg=(...e)=>new Tc(...e)}),Kn,Cc,bg,n$=F(()=>{"use strict";ae(),sn(),_g(),r$(),mr(),Kn=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Cc=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},bg=class{constructor(e){this.tensorManager=wg(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Lu(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){we("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){we("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)we("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>Cc(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){we("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=Kn.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){we("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=Kn.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!Ae().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");we("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Uu(r,t)}}registerMLTensor(e,t,r,n){let i=Kn.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return we("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=Kn.get(Vr(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!i?.input.dataTypes.includes(n):!!i?.output.dataTypes.includes(n)}flush(){}}}),qu=F(()=>{"use strict"}),js,ta,ra,Ac,zc,Ks,Fo,Oc,$g,i$=F(()=>{"use strict";mr(),qu(),js=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),ta=[],ra=e=>Math.ceil(Number(e)/16)*16,Ac=e=>{for(let t=0;t<ta.length;t++){let r=ta[t];if(e<=r)return r}return Math.ceil(e/16)*16},zc=1,Ks=()=>zc++,Fo=async(e,t,r,n)=>{let i=ra(r),a=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,a,0,i),e.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(n){let u=n();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{a.destroy()}},Oc=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of js)ta.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,n=t.byteOffset,i=t.byteLength,a=ra(i),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==i)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${i}`);if(a===i&&n%4===0)this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,r,n,i);else{let o=new Uint8Array(a);o.set(t),this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,o,0,a)}we("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let n=this.storageCache.get(t);if(!n)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==n.originalSize)throw new Error("inconsistent source and destination gpu data size");let i=ra(r.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(r.gpuData.buffer,0,n.gpuData.buffer,0,i)}registerExternalBuffer(e,t,r){let n;if(r){if(n=r[0],e===r[1])return we("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, buffer is the same, skip.`),n;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else n=Ks();return this.storageCache.set(n,{gpuData:{id:n,type:0,buffer:e},originalSize:t}),we("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, registered.`),n}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),we("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Ac(e),n,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||a){let o=(i?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?n=o.pop():n=this.backend.device.createBuffer({size:r,usage:t}):n=this.backend.device.createBuffer({size:r,usage:t})}else n=this.backend.device.createBuffer({size:r,usage:t});let s={id:Ks(),type:0,buffer:n};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),we("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return we("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Fo(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=js.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(we("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},$g=(...e)=>new Oc(...e)}),Bc,Se,Ge=F(()=>{"use strict";Bc=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Se=e=>new Bc(e)}),Sn,na,Ze,Ke,ne,We,Go,gn,Ar,re,Zn,N,te,xg,Wu,Mc,Sg,le=F(()=>{"use strict";ae(),oe(),Sn=64,na=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Ze=(e,t=1)=>{let r=na(e,t);return typeof r=="string"?r:r[0]},Ke=(e,t=1)=>{let r=na(e,t);return typeof r=="string"?r:r[1]},ne=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:B.computeStrides(r)})}),t},We=e=>e%4===0?4:e%2===0?2:1,Go=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,gn=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Ar=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,re=(e,t,r,n)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?n==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:n==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Zn=(e,t,r,n,i)=>{let a=typeof r=="number",s=a?r:r.length,o=[...new Array(s).keys()],u=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,d=na(t,i),p=typeof d=="string"?d:d[1],f=typeof d=="string"?d:d[0],h={indices:u,value:p,storage:f,tensor:t},m=L=>typeof L=="string"?L:`${L}u`,g={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=a?"uniforms.":"",x=`${b}${e}_shape`,w=`${b}${e}_strides`,_="";for(let L=0;L<s-1;L++)_+=`
    let dim${L} = current / ${re(w,L,s)};
    let rest${L} = current % ${re(w,L,s)};
    indices[${L}] = dim${L};
    current = rest${L};
    `;_+=`indices[${s-1}] = current;`;let k=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${h.indices} {
    var indices: ${h.indices};
    var current = offset;
    ${_}
    return indices;
  }`,I=L=>(g.offsetToIndices=!0,s<2?L:`o2i_${e}(${L})`),E=[];if(s>=2)for(let L=s-1;L>=0;L--)E.push(`${re(w,L,s)} * (indices[${L}])`);let T=s<2?"":`
  fn i2o_${e}(indices: ${h.indices}) -> u32 {
    return ${E.join("+")};
  }`,A=L=>(g.indicesToOffset=!0,s<2?L:`i2o_${e}(${L})`),$=(...L)=>s===0?"0u":`${h.indices}(${L.map(m).join(",")})`,M=(L,V)=>s<2?`${L}`:`${re(L,V,s)}`,P=(L,V,Q)=>s<2?`${L}=${Q};`:`${re(L,V,s)}=${Q};`,H={},W=(L,V)=>{g.broadcastedIndicesToOffset=!0;let Q=`${V.name}broadcastedIndicesTo${e}Offset`;if(Q in H)return`${Q}(${L})`;let G=[];for(let se=s-1;se>=0;se--){let Te=V.indicesGet("outputIndices",se+V.rank-s);G.push(`${M(w,se)} * (${Te} % ${M(x,se)})`)}return H[Q]=`fn ${Q}(outputIndices: ${V.type.indices}) -> u32 {
             return ${G.length>0?G.join("+"):"0u"};
           }`,`${Q}(${L})`},j=(L,V)=>(()=>{if(h.storage===h.value)return`${e}[${L}]=${V};`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`${e}[${L}]=vec2<u32>(u32(${V}), select(0u, 0xFFFFFFFFu, ${V} < 0));`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`${e}[${L}]=vec2<u32>(u32(${V}), 0u);`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`${e}[${L}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${V}));`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),z=L=>(()=>{if(h.storage===h.value)return`${e}[${L}]`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`i32(${e}[${L}].x)`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`u32(${e}[${L}].x)`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${L}] & 0xFFu), bool(${e}[${L}] & 0xFF00u), bool(${e}[${L}] & 0xFF0000u), bool(${e}[${L}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),U=s<2?"":`
  fn get_${e}ByIndices(indices: ${h.indices}) -> ${p} {
    return ${z(`i2o_${e}(indices)`)};
  }`,K=s<2?"":(()=>{let L=o.map(Q=>`d${Q}: u32`).join(", "),V=o.map(Q=>`d${Q}`).join(", ");return`
  fn get_${e}(${L}) -> ${p} {
    return get_${e}ByIndices(${$(V)});
  }`})(),D=(...L)=>{if(L.length!==s)throw new Error(`indices length must be ${s}`);let V=L.map(m).join(",");return s===0?z("0u"):s===1?z(V[0]):(g.get=!0,g.getByIndices=!0,g.indicesToOffset=!0,`get_${e}(${V})`)},J=L=>s<2?z(L):(g.getByIndices=!0,g.indicesToOffset=!0,`get_${e}ByIndices(${L})`),Y=s<2?"":`
  fn set_${e}ByIndices(indices: ${h.indices}, value: ${p}) {
    ${j(`i2o_${e}(indices)`,"value")}
  }`,ee=s<2?"":(()=>{let L=o.map(Q=>`d${Q}: u32`).join(", "),V=o.map(Q=>`d${Q}`).join(", ");return`
  fn set_${e}(${L}, value: ${p}) {
    set_${e}ByIndices(${$(V)}, value);
  }`})();return{impl:()=>{let L=[],V=!1;return g.offsetToIndices&&(L.push(k),V=!0),g.indicesToOffset&&(L.push(T),V=!0),g.broadcastedIndicesToOffset&&(Object.values(H).forEach(Q=>L.push(Q)),V=!0),g.set&&(L.push(ee),V=!0),g.setByIndices&&(L.push(Y),V=!0),g.get&&(L.push(K),V=!0),g.getByIndices&&(L.push(U),V=!0),!a&&V&&L.unshift(`const ${x} = ${h.indices}(${r.join(",")});`,`const ${w} = ${h.indices}(${B.computeStrides(r).join(",")});`),L.join(`
`)},type:h,offsetToIndices:I,indicesToOffset:A,broadcastedIndicesToOffset:W,indices:$,indicesGet:M,indicesSet:P,set:(...L)=>{if(L.length!==s+1)throw new Error(`indices length must be ${s}`);let V=L[s];if(typeof V!="string")throw new Error("value must be string");let Q=L.slice(0,s).map(m).join(",");return s===0?j("0u",V):s===1?j(Q[0],V):(g.set=!0,g.setByIndices=!0,g.indicesToOffset=!0,`set_${e}(${Q}, ${V})`)},setByOffset:j,setByIndices:(L,V)=>s<2?j(L,V):(g.setByIndices=!0,g.indicesToOffset=!0,`set_${e}ByIndices(${L}, ${V});`),get:D,getByOffset:z,getByIndices:J,usage:n,name:e,strides:w,shape:x,rank:s}},N=(e,t,r,n=1)=>Zn(e,t,r,"input",n),te=(e,t,r,n=1)=>Zn(e,t,r,"output",n),xg=(e,t,r)=>Zn(e,t,r,"atomicOutput",1),Wu=(e,t,r,n=1)=>Zn(e,t,r,"internal",n),Mc=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Sn){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],n=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||n>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*n>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=i?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=i?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*n}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${n})
  fn main(${a}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",n=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${n}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:n}of this.uniforms)if(n&&n>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(n/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(n/4)}>`);else{let i=n==null||n===1?r:`vec${n}<${r}>`;e.push(`${t}:${i}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Sg=(e,t)=>new Mc(e,t)}),Rc,Zs,Dc,Nc,Pc,Lc,gt,Eg,Ig,Br=F(()=>{"use strict";ae(),oe(),Ge(),le(),Rc=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Zs=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Dc=(e,t)=>B.sortBasedOnPerm(e,Zs(e.length,t)),Nc=(e,t,r,n)=>{let i=`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let a=0;a<t;++a)i+=`a[${e[a]}]=i[${a}];`;return i+="return a;}"},Pc=(e,t)=>{let r=[],n=[];for(let i=0;i<e.length;++i)e[i]!==1&&r.push(e[i]),e[t[i]]!==1&&n.push(t[i]);return{newShape:r,newPerm:n}},Lc=(e,t)=>{let r=0;for(let n=0;n<e.length;++n)if(t[e[n]]!==1){if(e[n]<r)return!1;r=e[n]}return!0},gt=(e,t)=>{let r=e.dataType,n=e.dims.length,i=Zs(n,t),a=Dc(e.dims,i),s=e.dims,o=a,u=n<2||Lc(i,e.dims),d;if(u)return d=g=>{let b=N("input",r,s,4),x=te("output",r,o,4);return`
  ${g.registerUniform("output_size","u32").declareVariables(b,x)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let g=B.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64/4)},programUniforms:[{type:12,data:Math.ceil(g/4)}]}},getShaderSource:d};let{newShape:p,newPerm:f}=Pc(e.dims,i),h=B.areEqual(f,[2,3,1]),m=B.areEqual(f,[3,1,2]);if(p.length===2||h||m){s=h?[p[0],p[1]*p[2]]:m?[p[0]*p[1],p[2]]:p,o=[s[1],s[0]];let g=16;return d=b=>{let x=N("a",r,s.length),w=te("output",r,o.length);return`
  ${b.registerUniform("output_size","u32").declareVariables(x,w)}
  var<workgroup> tile : array<array<${w.type.value}, ${g+1}>, ${g}>;
  ${b.mainStart([g,g,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${g} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${g}u + local_id.x;
    let input_row = workgroup_id_x * ${g}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${x.getByIndices(`${x.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${g}u + local_id.x;
    let output_row = workgroup_id_y * ${g}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${w.setByIndices(`${w.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=B.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/g),y:Math.ceil(o[0]/g)},programUniforms:[{type:12,data:b},...ne(s,o)]}},getShaderSource:d}}return d=g=>{let b=N("a",r,s.length),x=te("output",r,o.length);return`
  ${g.registerUniform("output_size","u32").declareVariables(b,x)}

  ${Nc(i,n,b,x)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let g=B.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},...ne(s,o)]}},getShaderSource:d}},Eg=(e,t)=>{Rc(e.inputs,t.perm),e.compute(gt(e.inputs[0],t.perm))},Ig=e=>Se({perm:e.perm})}),Uc,qc,Wc,Fc,Gc,Hc,Vc,jc,Kc,Zc,At,kg,Tg,Cg,Ag,zg,Og,Bg,Mg,Rg,Dg,a$=F(()=>{"use strict";ae(),oe(),le(),Fu(),Br(),Uc={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},qc={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Wc={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Fc={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Gc=(e,t)=>{let r=[];for(let n=t-e;n<t;++n)r.push(n);return r},Hc=(e,t)=>{let r=[],n=e.length;for(let a=0;a<n;a++)t.indexOf(a)===-1&&r.push(e[a]);let i=t.map(a=>e[a]);return[r,i]},Vc=(e,t)=>{let r=e.length+t.length,n=[],i=0;for(let a=0;a<r;a++)t.indexOf(a)===-1?n.push(e[i++]):n.push(1);return n},jc=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Kc=(e,t)=>{let r=[];if(!jc(e,t)){for(let n=0;n<t;++n)e.indexOf(n)===-1&&r.push(n);e.forEach(n=>r.push(n))}return r},Zc=(e,t,r,n,i,a,s)=>{let o=r[0].dims,u=B.size(a),d=B.size(s),p=N("_A",r[0].dataType,o),f=te("output",i,a),h=64;u===1&&(h=256);let m=`
          var<workgroup> aBestValues : array<f32, ${h}>;
       `,g=b=>`
        ${b.registerUniform("reduceSize","u32").declareVariables(p,f)}
        ${m}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${b.mainStart(h)}

          let outputIndex = global_idx / ${h};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Wc[n]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${h}) {
           let candidate = f32(${p.getByOffset("offset + k")});
           bestValue = ${Uc[n]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${h}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${qc[n]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${f.setByOffset("outputIndex",`${n==="mean"?`${f.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${f.type.storage}(${Fc[n]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${h}`,inputDependencies:["type"]},getShaderSource:g,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:u},programUniforms:[{type:12,data:d}]})}},At=(e,t,r,n)=>{let i=e.inputs.length===1?r:Ho(e.inputs,r),a=i.axes;a.length===0&&!i.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((m,g)=>g));let s=B.normalizeAxes(a,e.inputs[0].dims.length),o=s,u=e.inputs[0],d=Kc(o,e.inputs[0].dims.length);d.length>0&&(u=e.compute(gt(e.inputs[0],d),{inputs:[0],outputs:[-1]})[0],o=Gc(o.length,u.dims.length));let[p,f]=Hc(u.dims,o),h=p;i.keepDims&&(h=Vc(p,s)),e.compute(Zc(t,i.cacheKey,[u],n,e.inputs[0].dataType,h,f),{inputs:[u]})},kg=(e,t)=>{At(e,"ReduceMeanShared",t,"mean")},Tg=(e,t)=>{At(e,"ReduceL1Shared",t,"l1")},Cg=(e,t)=>{At(e,"ReduceL2Shared",t,"l2")},Ag=(e,t)=>{At(e,"ReduceLogSumExpShared",t,"logSumExp")},zg=(e,t)=>{At(e,"ReduceMaxShared",t,"max")},Og=(e,t)=>{At(e,"ReduceMinShared",t,"min")},Bg=(e,t)=>{At(e,"ReduceProdShared",t,"prod")},Mg=(e,t)=>{At(e,"ReduceSumShared",t,"sum")},Rg=(e,t)=>{At(e,"ReduceSumSquareShared",t,"sumSquare")},Dg=(e,t)=>{At(e,"ReduceLogSumShared",t,"logSum")}}),zt,Qc,ka,Ho,Ot,Xc,Yc,Jc,ep,tp,rp,np,ip,ap,sp,Bt,Ng,Pg,Lg,Ug,qg,Wg,Fg,Gg,Hg,Vg,Fu=F(()=>{"use strict";ae(),oe(),Ge(),le(),a$(),zt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Qc=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],ka=(e,t,r,n,i,a,s=!1,o=!1)=>{let u=[],d=r[0].dims,p=d.length,f=B.normalizeAxes(i,p),h=!o&&f.length===0;d.forEach((b,x)=>{h||f.indexOf(x)>=0?s&&u.push(1):u.push(b)});let m=u.length,g=B.size(u);return{name:e,shaderCache:t,getShaderSource:b=>{let x=[],w=N("_A",r[0].dataType,p),_=te("output",a,m),k=n(w,_,f),I=k[2];for(let E=0,T=0;E<p;E++)h||f.indexOf(E)>=0?(s&&T++,I=`for(var j${E}: u32 = 0; j${E} < ${d[E]}; j${E}++) {
                  ${k[2].includes("last_index")?`let last_index = j${E};`:""}
                  ${w.indicesSet("input_indices",E,`j${E}`)}
                  ${I}
                }`):(x.push(`${w.indicesSet("input_indices",E,_.indicesGet("output_indices",T))};`),T++);return`

        ${b.registerUniform("output_size","u32").declareVariables(w,_)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${w.type.indices};
          let output_indices = ${_.offsetToIndices("global_idx")};

          ${x.join(`
`)}
          ${k[0]}       // init ops for reduce max/min
          ${k[1]}
          ${I}
          ${k[3]}
          ${k.length===4?_.setByOffset("global_idx","value"):k.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:a}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},...ne(d,u)]})}},Ho=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),Se({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Ot=(e,t,r,n)=>{let i=e.inputs,a=i.length===1?r:Ho(i,r);e.compute(ka(t,{hint:a.cacheKey,inputDependencies:["rank"]},[i[0]],a.noopWithEmptyAxes&&a.axes.length===0?Qc:n,a.axes,i[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},Xc=(e,t)=>{zt(e.inputs),Ot(e,"ReduceLogSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},Yc=(e,t)=>{zt(e.inputs),Ot(e,"ReduceL1",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Jc=(e,t)=>{zt(e.inputs),Ot(e,"ReduceL2",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},ep=(e,t)=>{zt(e.inputs),Ot(e,"ReduceLogSumExp",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},tp=(e,t)=>{zt(e.inputs),Ot(e,"ReduceMax",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(r.indicesSet("input_indices",s,0));return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},rp=(e,t)=>{zt(e.inputs),Ot(e,"ReduceMean",t,(r,n,i)=>{let a=1;for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&(a*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${n.type.value}(sum / ${a});`]})},np=(e,t)=>{zt(e.inputs),Ot(e,"ReduceMin",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(`input_indices[${s}] = 0;`);return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},ip=(e,t)=>{zt(e.inputs),Ot(e,"ReduceProd",t,(r,n)=>[`var value = ${n.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},ap=(e,t)=>{zt(e.inputs),Ot(e,"ReduceSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},sp=(e,t)=>{zt(e.inputs),Ot(e,"ReduceSumSquare",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Bt=(e,t,r)=>{if(t.length===0)return r;let n=1,i=1;for(let a=0;a<t.length;a++)t.indexOf(a)===-1?n*=e[a]:i*=e[a];return i<32&&n>1024},Ng=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?rp(e,t):kg(e,t)},Pg=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Yc(e,t):Tg(e,t)},Lg=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Jc(e,t):Cg(e,t)},Ug=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ep(e,t):Ag(e,t)},qg=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?tp(e,t):zg(e,t)},Wg=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?np(e,t):Og(e,t)},Fg=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ip(e,t):Bg(e,t)},Gg=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ap(e,t):Mg(e,t)},Hg=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?sp(e,t):Rg(e,t)},Vg=(e,t)=>{Bt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Xc(e,t):Dg(e,t)}}),Qs,jg,Kg,Vo,s$=F(()=>{"use strict";ae(),Ge(),Fu(),Qs=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},jg=(e,t)=>{Qs(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(ka("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Kg=(e,t)=>{Qs(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(ka("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Vo=e=>Se(e)}),op,ia,up,lp,dp,_i,cp,Zg,Gu=F(()=>{"use strict";ae(),oe(),qu(),le(),op=(e,t)=>{let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],d=r.dims[1],p=r.dims[2];if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(n.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(n.dims[0]!==p)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(i.dims[0]!==n.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let f=i.dims[0]/3,h=f,m=h;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let k of t.qkvHiddenSizes)if(k%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");f=t.qkvHiddenSizes[0],h=t.qkvHiddenSizes[1],m=t.qkvHiddenSizes[2]}let g=d;if(f!==h)throw new Error("qkv_hidden_sizes first element should be same as the second");if(i.dims[0]!==f+h+m)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(s){if(h!==m)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==h/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=s.dims[3])}let x=g+b,w=-1,_=0;if(a)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==d||o.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:d,pastSequenceLength:b,kvSequenceLength:g,totalSequenceLength:x,maxSequenceLength:w,inputHiddenSize:p,hiddenSize:f,vHiddenSize:m,headSize:Math.floor(f/t.numHeads),vHeadSize:Math.floor(m/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},ia=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,up=(e,t,r,n,i,a,s,o)=>{let u=We(s?1:a),d=64,p=a/u;p<d&&(d=32);let f=Math.ceil(a/u/d),h=[{type:12,data:t},{type:12,data:r},{type:12,data:n},{type:12,data:i},{type:12,data:p},{type:12,data:f}],m=Ze(e.dataType,u),g=Ke(1,u),b=["type"];s&&b.push("type"),o&&b.push("type");let x=w=>{let _=te("x",e.dataType,e.dims,u),k=[_],I=s?N("seq_lens",s.dataType,s.dims):void 0;I&&k.push(I);let E=o?N("total_sequence_length_input",o.dataType,o.dims):void 0;E&&k.push(E);let T=Ke(e.dataType),A=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${w.registerUniforms(A).declareVariables(...k)}
  ${w.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${ia(I,E,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${g}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${g}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${g}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${g}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${_.type.value}(${T}(1.0) / ${T}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${g}(x[offset + i]);
        x[offset + i] = ${_.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${_.type.value}(${T}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${m};${u}`,inputDependencies:b},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*r},programUniforms:h})}},lp=(e,t,r,n,i,a,s,o,u)=>{let d=s+a.kvSequenceLength,p=[a.batchSize,a.numHeads,a.sequenceLength,d],f=e>1&&n,h=a.kvNumHeads?a.kvNumHeads:a.numHeads,m=f?[a.batchSize,h,d,a.headSize]:void 0,g=a.nReps?a.nReps:1,b=a.scale===0?1/Math.sqrt(a.headSize):a.scale,x=We(a.headSize),w=a.headSize/x,_=12,k={x:Math.ceil(d/_),y:Math.ceil(a.sequenceLength/_),z:a.batchSize*a.numHeads},I=[{type:12,data:a.sequenceLength},{type:12,data:w},{type:12,data:d},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:b},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:g}],E=f&&n&&B.size(n.dims)>0,T=["type","type"];E&&T.push("type"),i&&T.push("type"),o&&T.push("type"),u&&T.push("type");let A=[{dims:p,dataType:t.dataType,gpuDataType:0}];f&&A.push({dims:m,dataType:t.dataType,gpuDataType:0});let $=M=>{let P=N("q",t.dataType,t.dims,x),H=N("key",r.dataType,r.dims,x),W=[P,H];if(E){let Y=N("past_key",n.dataType,n.dims,x);W.push(Y)}i&&W.push(N("attention_bias",i.dataType,i.dims));let j=o?N("seq_lens",o.dataType,o.dims):void 0;j&&W.push(j);let z=u?N("total_sequence_length_input",u.dataType,u.dims):void 0;z&&W.push(z);let U=te("output",t.dataType,p),K=[U];f&&K.push(te("present_key",t.dataType,m,x));let D=Ke(1,x),J=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${_}u;

  var<workgroup> tileQ: array<${P.type.storage}, ${_*_}>;
  var<workgroup> tileK: array<${P.type.storage}, ${_*_}>;
  ${M.registerUniforms(J).declareVariables(...W,...K)}
  ${M.mainStart([_,_,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${g===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${g===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${ia(j,z,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${E&&f?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${f?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${D}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${E&&f?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${f?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${D}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${U.type.value} (sum * uniforms.alpha) + ${i?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${i!==void 0};${n!==void 0};${e}`,inputDependencies:T},getRunData:()=>({outputs:A,dispatchGroup:k,programUniforms:I}),getShaderSource:$}},dp=(e,t,r,n,i,a,s=void 0,o=void 0)=>{let u=a+i.kvSequenceLength,d=i.nReps?i.nReps:1,p=i.vHiddenSize*d,f=e>1&&n,h=i.kvNumHeads?i.kvNumHeads:i.numHeads,m=f?[i.batchSize,h,u,i.headSize]:void 0,g=[i.batchSize,i.sequenceLength,p],b=12,x={x:Math.ceil(i.vHeadSize/b),y:Math.ceil(i.sequenceLength/b),z:i.batchSize*i.numHeads},w=[{type:12,data:i.sequenceLength},{type:12,data:u},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:p},{type:12,data:a},{type:12,data:i.kvSequenceLength},{type:12,data:d}],_=f&&n&&B.size(n.dims)>0,k=["type","type"];_&&k.push("type"),s&&k.push("type"),o&&k.push("type");let I=[{dims:g,dataType:t.dataType,gpuDataType:0}];f&&I.push({dims:m,dataType:t.dataType,gpuDataType:0});let E=T=>{let A=N("probs",t.dataType,t.dims),$=N("v",r.dataType,r.dims),M=[A,$];_&&M.push(N("past_value",n.dataType,n.dims));let P=s?N("seq_lens",s.dataType,s.dims):void 0;s&&M.push(P);let H=o?N("total_sequence_length_input",o.dataType,o.dims):void 0;o&&M.push(H);let W=[te("output",t.dataType,g)];f&&W.push(te("present_value",t.dataType,m));let j=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${A.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${A.type.value}, ${b*b}>;
  ${T.registerUniforms(j).declareVariables(...M,...W)}
  ${T.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${ia(P,H,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${_&&f?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${f?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${A.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${_&&f?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${f?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${n!==void 0};${e}`,inputDependencies:k},getRunData:()=>({outputs:I,dispatchGroup:x,programUniforms:w}),getShaderSource:E}},_i=(e,t,r,n,i,a,s,o,u,d,p=void 0,f=void 0)=>{let h=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),m=h>1?s:void 0,g=h>1?o:void 0,b=h>1?d.pastSequenceLength:0,x=b+d.kvSequenceLength,w=u&&B.size(u.dims)>0?u:void 0,_=[t,r];m&&B.size(m.dims)>0&&_.push(m),w&&_.push(w),p&&_.push(p),f&&_.push(f);let k=e.compute(lp(h,t,r,m,w,d,b,p,f),{inputs:_,outputs:h>1?[-1,1]:[-1]})[0];e.compute(up(k,d.batchSize,d.numHeads,b,d.sequenceLength,x,p,f),{inputs:p&&f?[k,p,f]:[k],outputs:[]});let I=[k,n];g&&B.size(g.dims)>0&&I.push(g),p&&I.push(p),f&&I.push(f),e.compute(dp(h,k,n,g,d,b,p,f),{inputs:I,outputs:h>1?[0,2]:[0]})},cp=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],n=t.sequenceLength,i=t.inputHiddenSize,a=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],d=[{type:12,data:n},{type:12,data:i},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],p=f=>{let h=te("output_q",u[0].dataType,r),m=te("output_k",u[0].dataType,r),g=te("output_v",u[0].dataType,r),b=N("input",u[0].dataType,u[0].dims),x=N("weight",u[1].dataType,u[1].dims),w=N("bias",u[2].dataType,u[2].dims),_=b.type.storage,k=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${_}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${_}, ${s*s}>;
  var<workgroup> tileWeightK: array<${_}, ${s*s}>;
  var<workgroup> tileWeightV: array<${_}, ${s*s}>;
  ${f.registerUniforms(k).declareVariables(b,x,w,h,m,g)}
  ${f.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${_}(0);
    var valueK = ${_}(0);
    var valueV = ${_}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:d}),getShaderSource:p},{inputs:u,outputs:[-1,-1,-1]})},Zg=(e,t)=>{let r=op(e.inputs,t),[n,i,a]=cp(e,r);return _i(e,n,i,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),pp,fp,hp,Qg,o$=F(()=>{"use strict";wt(),ae(),oe(),Ge(),le(),pp=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(n,i,a)=>{let s=i.length;if(s!==n.length)throw new Error(`${a}: num dimensions != ${s}`);i.forEach((o,u)=>{if(o!==n[u])throw new Error(`${a}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let n=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,n,"Invalid input scale"),r(e[2].dims,n,"Invalid input B"),r(e[3].dims,n,"Invalid input mean"),r(e[4].dims,n,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},fp=(e,t)=>{let{epsilon:r,spatial:n,format:i}=t,a=e[0].dims,s=n?We(a[a.length-1]):1,o=i==="NHWC"&&a.length>1?s:1,u=B.size(a)/s,d=n,p=d?a.length:a,f=N("x",e[0].dataType,e[0].dims,s),h=N("scale",e[1].dataType,e[1].dims,o),m=N("bias",e[2].dataType,e[2].dims,o),g=N("inputMean",e[3].dataType,e[3].dims,o),b=N("inputVar",e[4].dataType,e[4].dims,o),x=te("y",e[0].dataType,p,s),w=()=>{let k="";if(n)k=`let cOffset = ${a.length===1?"0u":i==="NHWC"?`outputIndices[${a.length-1}] / ${s}`:"outputIndices[1]"};`;else if(i==="NCHW")k=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{k=`var cIndices = ${h.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let I=1;I<h.rank;I++)k+=`cIndices[${I}] = outputIndices[${I}];`;k+=`let cOffset = ${h.indicesToOffset("cIndices")};`}return k},_=k=>`
  const epsilon = ${r};
  ${k.registerUniform("outputSize","u32").declareVariables(f,h,m,g,b,x)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${s}`)};
    ${w()}
    let scale = ${h.getByOffset("cOffset")};
    let bias = ${m.getByOffset("cOffset")};
    let inputMean = ${g.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${f.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${n}_${s}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:_,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d?[{type:12,data:u},...ne(a)]:[{type:12,data:u}]})}},hp=e=>Se(e),Qg=(e,t)=>{let{inputs:r,outputCount:n}=e,i=hp({...t,outputCount:n});if(Oe.webgpu.validateInputContent&&pp(r,i),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(fp(r,i))}}),mp,gp,Xg,u$=F(()=>{"use strict";oe(),le(),mp=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},gp=e=>{let t=e[0].dims,r=e[0].dims[2],n=B.size(t)/4,i=e[0].dataType,a=N("input",i,t,4),s=N("bias",i,[r],4),o=N("residual",i,t,4),u=te("output",i,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:d=>`
  const channels = ${r}u / 4;
  ${d.declareVariables(a,s,o,u)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let value = ${a.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},Xg=e=>{mp(e.inputs),e.compute(gp(e.inputs))}}),yp,$e,Yg,Jg,e0,t0,r0,n0,i0,a0,s0,vp,o0,u0,l0,d0,si,c0,ga,p0,f0,h0,m0,g0,y0,v0,_0,w0,b0,$0,x0,S0,E0,I0,k0,T0,Xs,C0,jo,Ko,A0,z0,O0,_p,wp,B0,Hu=F(()=>{"use strict";ae(),oe(),Ge(),le(),yp=(e,t,r,n,i,a,s)=>{let o=Math.ceil(t/4),u="";typeof i=="string"?u=`${i}(a)`:u=i("a");let d=N("inputData",r,[o],4),p=te("outputData",n,[o],4),f=[{name:"vec_size",type:"u32"}];return s&&f.push(...s),`
      ${e.registerUniforms(f).declareVariables(d,p)}

  ${a??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${p.setByOffset("global_idx",u)}
  }`},$e=(e,t,r,n,i,a=e.dataType,s,o)=>{let u=[{type:12,data:Math.ceil(B.size(e.dims)/4)}];return s&&u.push(...s),{name:t,shaderCache:{hint:i,inputDependencies:["type"]},getShaderSource:d=>yp(d,B.size(e.dims),e.dataType,a,r,n,o),getRunData:d=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(B.size(d[0].dims)/64/4)},programUniforms:u})}},Yg=e=>{e.compute($e(e.inputs[0],"Abs","abs"))},Jg=e=>{e.compute($e(e.inputs[0],"Acos","acos"))},e0=e=>{e.compute($e(e.inputs[0],"Acosh","acosh"))},t0=e=>{e.compute($e(e.inputs[0],"Asin","asin"))},r0=e=>{e.compute($e(e.inputs[0],"Asinh","asinh"))},n0=e=>{e.compute($e(e.inputs[0],"Atan","atan"))},i0=e=>{e.compute($e(e.inputs[0],"Atanh","atanh"))},a0=e=>Se(e),s0=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute($e(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},vp=e=>{let t,r,n=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=n?e[1].getFloat32Array()[0]:-34028234663852886e22,r=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=n?e[1].getUint16Array()[0]:64511,r=i?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Se({min:t,max:r})},o0=(e,t)=>{let r=t||vp(e.inputs),n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Clip",i=>`clamp(${i}, vec4<${n}>(uniforms.min), vec4<${n}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:n},{name:"max",type:n}]),{inputs:[0]})},u0=e=>{e.compute($e(e.inputs[0],"Ceil","ceil"))},l0=e=>{e.compute($e(e.inputs[0],"Cos","cos"))},d0=e=>{e.compute($e(e.inputs[0],"Cosh","cosh"))},si=e=>Se(e),c0=(e,t)=>{let r=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Elu",n=>`elu_vf32(${n})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},ga=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,p0=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,ga(t)))},f0=e=>{e.compute($e(e.inputs[0],"Exp","exp"))},h0=e=>{e.compute($e(e.inputs[0],"Floor","floor"))},m0=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,ga(t)))},g0=(e,t)=>{let r=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"LeakyRelu",n=>`select(leaky_relu_alpha_ * ${n}, ${n}, ${n} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},y0=e=>{e.compute($e(e.inputs[0],"Not",t=>`!${t}`))},v0=e=>{e.compute($e(e.inputs[0],"Neg",t=>`-${t}`))},_0=e=>{e.compute($e(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},w0=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},b0=e=>{e.compute($e(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},$0=e=>Se(e),x0=(e,t)=>{let r=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSigmoid",n=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${n} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},S0=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSwish",r=>`${r} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${r} + vec4<${t}>(0.5)))`))},E0=e=>{e.compute($e(e.inputs[0],"Sin","sin"))},I0=e=>{e.compute($e(e.inputs[0],"Sinh","sinh"))},k0=e=>{e.compute($e(e.inputs[0],"Sqrt","sqrt"))},T0=e=>{e.compute($e(e.inputs[0],"Tan","tan"))},Xs=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,C0=e=>{e.compute($e(e.inputs[0],"Tanh",Xs))},jo=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Xs("v")};
}
`,Ko=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,A0=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"FastGelu",Ko,jo(t),void 0,e.inputs[0].dataType))},z0=(e,t)=>{let r=Ke(e.inputs[0].dataType);return e.compute($e(e.inputs[0],"ThresholdedRelu",n=>`select(vec4<${r}>(0.0), ${n}, ${n} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},O0=e=>{e.compute($e(e.inputs[0],"Log","log"))},_p=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,wp=e=>`quick_gelu_impl(${e})`,B0=(e,t)=>{let r=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"QuickGelu",wp,_p(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),bp,$p,M0,l$=F(()=>{"use strict";oe(),le(),Hu(),bp=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},$p=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=N("input",e[0].dataType,e[0].dims,4),n=N("bias",e[0].dataType,[e[0].dims[2]],4),i=te("output",e[0].dataType,t,4),a=B.size(t)/4,s=Ze(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,n,i)}

  ${ga(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},M0=e=>{bp(e.inputs),e.compute($p(e.inputs))}}),xp,Sp,Mt,R0,D0,N0,P0,L0,U0,q0,W0,F0,G0,d$=F(()=>{"use strict";ae(),oe(),le(),xp=(e,t,r,n,i,a,s,o,u,d,p,f)=>{let h,m;typeof o=="string"?h=m=(_,k)=>`${o}((${_}),(${k}))`:typeof o=="function"?h=m=o:(h=o.scalar,m=o.vector);let g=te("outputData",p,n.length,4),b=N("aData",u,t.length,4),x=N("bData",d,r.length,4),w;if(i)if(a){let _=B.size(t)===1,k=B.size(r)===1,I=t.length>0&&t[t.length-1]%4===0,E=r.length>0&&r[r.length-1]%4===0;_||k?w=g.setByOffset("global_idx",m(_?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),k?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):w=`
            let outputIndices = ${g.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",g)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",g)};
            ${g.setByOffset("global_idx",m(s||I?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||E?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else w=g.setByOffset("global_idx",m(b.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!a)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let _=(k,I,E="")=>{let T=`aData[indexA${I}][componentA${I}]`,A=`bData[indexB${I}][componentB${I}]`;return`
            let outputIndices${I} = ${g.offsetToIndices(`global_idx * 4u + ${I}u`)};
            let offsetA${I} = ${b.broadcastedIndicesToOffset(`outputIndices${I}`,g)};
            let offsetB${I} = ${x.broadcastedIndicesToOffset(`outputIndices${I}`,g)};
            let indexA${I} = offsetA${I} / 4u;
            let indexB${I} = offsetB${I} / 4u;
            let componentA${I} = offsetA${I} % 4u;
            let componentB${I} = offsetB${I} % 4u;
            ${k}[${I}] = ${E}(${h(T,A)});
          `};p===9?w=`
            var data = vec4<u32>(0);
            ${_("data",0,"u32")}
            ${_("data",1,"u32")}
            ${_("data",2,"u32")}
            ${_("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:w=`
            ${_("outputData[global_idx]",0)}
            ${_("outputData[global_idx]",1)}
            ${_("outputData[global_idx]",2)}
            ${_("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(b,x,g)}

        ${f??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${w}
      }`},Sp=(e,t,r,n,i,a,s=r.dataType)=>{let o=r.dims.map(Number),u=n.dims.map(Number),d=!B.areEqual(o,u),p=o,f=B.size(o),h=!1,m=!1,g=[d];if(d){let b=xn.calcShape(o,u,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");p=b.slice(),f=B.size(p);let x=B.size(o)===1,w=B.size(u)===1,_=o.length>0&&o[o.length-1]%4===0,k=u.length>0&&u[u.length-1]%4===0;g.push(x),g.push(w),g.push(_),g.push(k);let I=1;for(let E=1;E<p.length;E++){let T=o[o.length-E],A=u[u.length-E];if(T===A)I*=T;else break}I%4===0?(m=!0,h=!0):(x||w||_||k)&&(h=!0)}else h=!0;return g.push(h),{name:e,shaderCache:{hint:t+g.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>xp(b,o,u,p,h,d,m,i,r.dataType,n.dataType,s,a),getRunData:()=>({outputs:[{dims:p,dataType:s}],dispatchGroup:{x:Math.ceil(f/64/4)},programUniforms:[{type:12,data:Math.ceil(B.size(p)/4)},...ne(o,u,p)]})}},Mt=(e,t,r,n,i,a)=>{e.compute(Sp(t,i??"",e.inputs[0],e.inputs[1],r,n,a))},R0=e=>{Mt(e,"Add",(t,r)=>`${t}+${r}`)},D0=e=>{Mt(e,"Div",(t,r)=>`${t}/${r}`)},N0=e=>{Mt(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},P0=e=>{Mt(e,"Mul",(t,r)=>`${t}*${r}`)},L0=e=>{let t=N("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Mt(e,"Pow",{scalar:(r,n)=>`pow_custom(${r},${n})`,vector:(r,n)=>`pow_vector_custom(${r},${n})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},U0=e=>{Mt(e,"Sub",(t,r)=>`${t}-${r}`)},q0=e=>{Mt(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},W0=e=>{Mt(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},F0=e=>{Mt(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},G0=e=>{Mt(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Ep,Ip,H0,V0,c$=F(()=>{"use strict";ae(),oe(),Ge(),le(),Ep=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,n=e[r],i=n.dataType,a=n.dims.length;e.forEach((s,o)=>{if(o!==r){if(s.dataType!==i)throw new Error("input tensors should be one type");if(s.dims.length!==a)throw new Error("input tensors should have the same shape");s.dims.forEach((u,d)=>{if(d!==t&&u!==n.dims[d])throw new Error("non concat dimensions must match")})}})},Ip=(e,t,r,n,i=0)=>{let a=e.reduce((w,_)=>w+B.size(_.dims),0),s=new Array(e.length),o=new Array(e.length),u=new Array(e.length),d=0,p=i,f=[],h=[],m=[{type:12,data:a}];for(let w=0;w<e.length;++w)s[w]=d,o[w]=p,d+=B.size(e[w].dims),p+=e[w].dims[t],h.push(e[w].dims.length),u[w]=N(`input${w}`,n,h[w]),f.push("rank"),m.push({type:12,data:s[w]}),m.push({type:12,data:o[w]});for(let w=0;w<e.length;++w)m.push(...ne(e[w].dims));m.push(...ne(r));let g=te("output",n,r.length),b=u.map((w,_)=>{let k=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${_}`};
        var outputIndices = ${w.offsetToIndices("inputOffset")};
        ${g.indicesGet("outputIndices",t)} += uniforms.outputAxisOffset${_};
        ${g.setByIndices("outputIndices",w.getByOffset("inputOffset"))}`;return e.length===1?k:_===0?`if (inputIndex == 0u) {${k}}`:_===e.length-1?`else {${k}}`:`else if (inputIndex == ${_}u) {${k}}`}).join(`
`),x=w=>`

  ${(()=>{w.registerUniform("outputSize","u32");for(let _=0;_<e.length;_++)w.registerUniform(`inputOffset${_}`,"u32"),w.registerUniform(`outputAxisOffset${_}`,"u32");return w.declareVariables(...u,g)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${u.slice(1).map((_,k)=>`if (global_idx < uniforms.inputOffset${k+1}) {
      return ${k}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    let inputIndex = calculateInputIndex(global_idx);
    ${b}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:r,dataType:n}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:m}),getShaderSource:x}},H0=(e,t)=>{let r=e.inputs,n=r[0].dims,i=B.normalizeAxis(t.axis,n.length);Ep(r,i);let a=n.slice();a[i]=r.reduce((d,p)=>d+(p.dims.length>i?p.dims[i]:0),0);let s=r.filter(d=>B.size(d.dims)>0);if(s.length===0){e.output(0,a);return}let o=e.deviceLimits.maxStorageBuffersPerShaderStage-1,u=0;for(let d=0;d<s.length;d+=o){let p=s.slice(d,d+o);e.compute(Ip(p,i,a,r[0].dataType,u),{inputs:p,outputs:[0]}),u+=p.reduce((f,h)=>f+h.dims[i],0)}},V0=e=>Se({axis:e.axis})}),Jr,en,tn,Vu,on=F(()=>{"use strict";ae(),oe(),Jr=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},en=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},tn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Vu=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,n]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:n}}else if(t==="Clip"){let[r,n]=e?.activation_params||[yg,vg];return{activation:t,clipMax:n,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Ye,j0,ju=F(()=>{"use strict";Ye=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},j0=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),K0,p$=F(()=>{"use strict";K0=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),ui,Ku,Zu=F(()=>{"use strict";ae(),oe(),le(),on(),ui=(e,t,r,n,i)=>{let a=n-r;return`
      ${Array.from({length:r}).map((s,o)=>`
      if (${re(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,re(i,o+a,n))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},Ku=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s[s.length-2],d=o[o.length-1],p=s[s.length-1],f=We(d),h=We(p),m=We(u),g=B.size(r)/f/m,b=e.length>2,x=n?n.slice(0,-2):r.slice(0,-2),w=[B.size(x),u,d],_=[{type:12,data:g},{type:12,data:u},{type:12,data:d},{type:12,data:p}];en(t,_),_.push(...ne(x,s,o)),b&&_.push(...ne(e[2].dims)),_.push(...ne(w));let k=I=>{let E=Wu("batch_dims",e[0].dataType,x.length),T=N("a",e[0].dataType,s.length,h),A=N("b",e[1].dataType,o.length,f),$=te("output",e[0].dataType,w.length,f),M=Ze($.type.tensor),P=Jr(t,$.type.value,M),H=[T,A],W="";if(b){let U=i?f:1;H.push(N("bias",e[2].dataType,e[2].dims.length,U)),W=`${i?`value += bias[col / ${U}];`:`value += ${$.type.value}(bias[row + i]);`}`}let j=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];tn(t,j);let z=()=>{let U=`var a_data: ${T.type.value};`;for(let K=0;K<h;K++)U+=`
              let b_data${K} = b[(b_offset + (k + ${K}) * uniforms.N + col) / ${f}];`;for(let K=0;K<m;K++){U+=`a_data = a[(a_offset + (row + ${K}) * uniforms.K + k) / ${h}];`;for(let D=0;D<h;D++)U+=`
            values[${K}] = fma(${A.type.value}(a_data${h===1?"":`[${D}]`}), b_data${D}, values[${K}]);
`}return U};return`
  ${I.registerUniforms(j).registerInternalVariables(E).declareVariables(...H,$)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${f})) * ${f};
    var index1 = global_idx / (uniforms.N / ${f});
    let stride1 = uniforms.M / ${m};
    let row = (index1 % stride1) * ${m};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${E.offsetToIndices("batch")};`}

    var a_indices: ${T.type.indices};
    ${ui("a_indices",T,T.rank-2,E.rank,"batch_indices")}
    ${T.indicesSet("a_indices",T.rank-2,0)}
    ${T.indicesSet("a_indices",T.rank-1,0)}
    let a_offset = ${T.indicesToOffset("a_indices")};

    var b_indices: ${A.type.indices};
    ${ui("b_indices",A,A.rank-2,E.rank,"batch_indices")}
    ${A.indicesSet("b_indices",A.rank-2,0)}
    ${A.indicesSet("b_indices",A.rank-1,0)}
    let b_offset = ${A.indicesToOffset("b_indices")};
    var values: array<${$.type.value}, ${m}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${h}) {
      ${z()}
    }
    for (var i = 0u; i < ${m}u; i++) {
      var value = values[i];
      ${W}
      ${P}
      let cur_indices = ${$.type.indices}(batch, row + i, col);
      let offset = ${$.indicesToOffset("cur_indices")};
      ${$.setByOffset(`offset / ${f}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${f};${h};${m};${i}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:_}),getShaderSource:k}}}),kp,Tp,Zo,Ys,Cp,Qo,Ap,Ta,Qu=F(()=>{"use strict";ae(),oe(),le(),on(),Zu(),ju(),kp=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Tp=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Zo=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32)=>{let u=t[1]*e[1],d=t[0]*e[0],p=i?u:a,f=i?a:u,h=p/t[0],m=a/t[1];if(!((i&&h===4&&e[1]===4||!i&&(h===3||h===4))&&p%t[0]===0&&a%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${i} is true, innerElementSize ${h} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${h} must be 3 or 4.
  tileAWidth ${p} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${h}<${r}>, ${p/h}>, ${f}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${d/e[0]}>, ${a}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${h};
const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${n?`let batchIndices = ${n.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${m};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${kp(i,n)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${m}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${n?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${h===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Tp(i,h)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Ys=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Cp=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Qo=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32,u=!1)=>{let d=e[1]*t[1],p=e[0]*t[0],f=i?d:a,h=i?a:d;if(!(h%t[1]===0&&f%t[0]===0&&a%t[1]===0))throw new Error(`tileAHight ${h} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let m=h/t[1],g=f/t[0],b=a/t[1],x=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${p};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${h}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          ${Ys(i,n)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${n?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${i?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${m};
let tileColA = i32(localId.x) * ${g};
let tileRowB = i32(localId.y) * ${b};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${m}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${g}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Ys(i,n)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${n?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Cp(i)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${f}>, ${h}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${p}>, ${a}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${n?`let batchIndices = ${n.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${x}
  }
`},Ap=(e,t,r,n,i=!1)=>{let[a,s,o,u]=n,d=Ze(n[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Ye(e,d)} {
      var value = ${Ye(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${ui("aIndices",s,s.rank-2,a.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Ye(e,d)} {
      var value = ${Ye(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${ui("bIndices",o,o.rank-2,a.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Ye(e,d)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?"bias[colIn]":`${Ye(e,d)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Ta=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s.slice(0,-2),d=o.slice(0,-2),p=n?n.slice(0,-2):r.slice(0,-2),f=B.size(p),h=s[s.length-2],m=s[s.length-1],g=o[o.length-1],b=m%4===0&&g%4===0,x=h<=8?[4,1,1]:[4,4,1],w=[8,8,1],_=[Math.ceil(g/w[0]/x[0]),Math.ceil(h/w[1]/x[1]),Math.ceil(f/w[2]/x[2])],k=b?4:1,I=[...u,h,m/k],E=I.length,T=[...d,m,g/k],A=T.length,$=[f,h,g/k],M=[{type:6,data:h},{type:6,data:g},{type:6,data:m}];en(t,M),M.push(...ne(p,I,T));let P=["rank","rank"],H=e.length>2;H&&(M.push(...ne(e[2].dims)),P.push("rank")),M.push(...ne($));let W=j=>{let z=p.length,U=Wu("batchDims",e[0].dataType,z,1),K=Ze(e[0].dataType),D=N("a",e[0].dataType,E,k),J=N("b",e[1].dataType,A,k),Y=te("result",e[0].dataType,$.length,k),ee=[D,J];if(H){let se=i?k:1;ee.push(N("bias",e[2].dataType,e[2].dims.length,se))}let L=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];tn(t,L);let V=Ze(Y.type.tensor),Q=Jr(t,Y.type.value,V),G=Ap(k,H,Q,[U,D,J,Y],i);return`
  ${j.registerUniforms(L).registerInternalVariables(U).declareVariables(...ee,Y)}
  ${G}
  ${b?Zo(x,w,K,U):Qo(x,w,K,U)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${b};${i}`,inputDependencies:P},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:_[0],y:_[1],z:_[2]},programUniforms:M}),getShaderSource:W}}}),zp,Z0,f$=F(()=>{"use strict";ae(),mr(),le(),on(),ju(),p$(),Qu(),zp=(e,t,r,n,i=!1,a,s=4,o=4,u=4,d="f32")=>{let p=M=>{switch(M){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${M} is not supported.`)}},f=M=>{switch(M){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${M} is not supported.`)}},h=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,m=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,g=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",b=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",x=e?"row":"col",w=e?"col":"row",_=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${x} / outWidth;
    let outCol = ${x} % outWidth;

    let WRow = ${w} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${w} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${w} % inChannels;
    var resData = ${Ye(s,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${g} && xCol >= 0 && xCol < ${b}) {
      ${h}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${p(s)}
    }
    return resData;`,k=e?t&&n?`
    let col = colIn * ${s};
    ${_}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${_}
    }
    return ${Ye(s,d)}(0.0);`:n&&r?`
    let col = colIn * ${s};
    ${_}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${_}
    }
    return ${Ye(s,d)}(0.0);`,I=e?n&&r?f(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${f(o)}
    }
    return ${Ye(o,d)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${f(o)}
    }
    return ${Ye(o,d)}(0.0);`,E=Ye(u,d),T=Ye(e?s:o,d),A=Ye(e?o:s,d),$=Jr(a,E,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${T} {
      ${e?k:I}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${A} {
      ${e?I:k}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${E}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${m}
      ${j0(i)}
      ${$}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Z0=(e,t,r,n,i,a,s,o,u)=>{let d=t.format==="NHWC",p=d?e[0].dims[3]:e[0].dims[1],f=r[0],h=d?r[2]:r[3],m=d?r[1]:r[2],g=d?r[3]:r[1],b=d&&(p%4===0||p%3===0)&&g%4===0,x=d?g:h*m,w=d?h*m:g,_=[8,8,1],k=n<=8?[4,1,1]:[4,4,1],I=[Math.ceil(x/_[0]/k[0]),Math.ceil(w/_[1]/k[1]),Math.ceil(f/_[2]/k[2])];we("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${I}`);let E=b?d&&p%4!==0?3:4:1,T=_[1]*k[1],A=_[0]*k[0],$=Math.max(_[0]*E,_[1]),M=n%T===0,P=i%A===0,H=a%$===0,W=b?[E,4,4]:[1,1,1],j=[{type:6,data:n},{type:6,data:i},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];en(t,j),j.push(...ne(e[0].dims,e[1].dims));let z=["rank","rank"];s&&(j.push(...ne(e[2].dims)),z.push("rank")),j.push(...ne(r));let U=K=>{let D=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];tn(t,D);let J=b?4:1,Y=Ze(e[0].dataType),ee=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${Y}>`:Y}) {
        result[flatIndex] = ${b?`vec4<${Y}>`:Y}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${Y}>`:Y}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,L=N("x",e[0].dataType,e[0].dims.length,E===3?1:E),V=N("w",e[1].dataType,e[1].dims.length,J),Q=[L,V],G=te("result",e[0].dataType,r.length,J);if(s){let se=N("bias",e[2].dataType,e[2].dims.length,J);Q.push(se),ee+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${Y}>`:Y} {
          return bias[coords.${d?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${K0("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${K.registerUniforms(D).declareVariables(...Q,G)}
        ${ee}
        ${zp(d,M,P,H,s,t,W[0],W[1],W[2],Y)}
        ${b?Zo(k,_,Y,void 0,!d,$):Qo(k,_,Y,void 0,!d,$,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${E};${b};${M};${P};${H};${T};${A};${$}`,inputDependencies:z},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:I[0],y:I[1],z:I[2]},programUniforms:j}),getShaderSource:U}}}),Op,Js,Qn,Bp,eo,Mp,Q0,X0,h$=F(()=>{"use strict";ae(),mr(),oe(),le(),on(),ju(),Op=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Js=e=>typeof e=="number"?[e,e,e]:e,Qn=(e,t)=>t<=1?e:e+(e-1)*(t-1),Bp=(e,t,r,n=1)=>{let i=Qn(t,n);return Math.floor((e[0]*(r-1)-r+i)/2)},eo=(e,t,r,n,i)=>{i==null&&(i=Bp(e,t[0],n[0]));let a=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*i>=t[s]&&(a[s]=Math.trunc((e[s]-t[s]+2*i)/n[s]+1));return a},Mp=(e,t,r,n,i,a,s,o,u,d)=>{let p,f,h,m;if(e==="VALID"&&(e=0),typeof e=="number"){p={top:e,bottom:e,left:e,right:e,front:e,back:e};let g=eo([t,r,n,1],[o,u,d],1,[i,a,s],e);f=g[0],h=g[1],m=g[2]}else if(Array.isArray(e)){if(!e.every((b,x,w)=>b===w[0]))throw Error(`Unsupported padding parameter: ${e}`);p={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let g=eo([t,r,n,1],[o,u,d],1,[i,a,s],e[0]);f=g[0],h=g[1],m=g[2]}else if(e==="SAME_UPPER"){f=Math.ceil(t/i),h=Math.ceil(r/a),m=Math.ceil(n/s);let g=(f-1)*i+o-t,b=(h-1)*a+u-r,x=(m-1)*s+d-n,w=Math.floor(g/2),_=g-w,k=Math.floor(b/2),I=b-k,E=Math.floor(x/2),T=x-E;p={top:k,bottom:I,left:E,right:T,front:w,back:_}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:p,outDepth:f,outHeight:h,outWidth:m}},Q0=(e,t,r,n,i,a=!1,s="channelsLast")=>{let o,u,d,p,f;if(s==="channelsLast")[o,u,d,p,f]=e;else if(s==="channelsFirst")[o,f,u,d,p]=e;else throw new Error(`Unknown dataFormat ${s}`);let[h,,m,g,b]=t,[x,w,_]=Js(r),[k,I,E]=Js(n),T=Qn(m,k),A=Qn(g,I),$=Qn(b,E),{padInfo:M,outDepth:P,outHeight:H,outWidth:W}=Mp(i,u,d,p,x,w,_,T,A,$),j=a?h*f:h,z=[0,0,0,0,0];return s==="channelsFirst"?z=[o,j,P,H,W]:s==="channelsLast"&&(z=[o,P,H,W,j]),{batchSize:o,dataFormat:s,inDepth:u,inHeight:d,inWidth:p,inChannels:f,outDepth:P,outHeight:H,outWidth:W,outChannels:j,padInfo:M,strideDepth:x,strideHeight:w,strideWidth:_,filterDepth:m,filterHeight:g,filterWidth:b,effectiveFilterDepth:T,effectiveFilterHeight:A,effectiveFilterWidth:$,dilationDepth:k,dilationHeight:I,dilationWidth:E,inShape:e,outShape:z,filterShape:t}},X0=(e,t,r,n,i,a)=>{let s=a==="channelsLast",o=s?e[0].dims[3]:e[0].dims[1],u=!1,d=[64,1,1],p={x:r.map((_,k)=>k)},f=[Math.ceil(Op(p.x.map(_=>r[_]))/d[0]),1,1];we("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${f}`);let h=u?s&&o%4!==0?3:4:1,m=B.size(r),g=[{type:12,data:m},{type:12,data:n},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];en(t,g),g.push(...ne(e[0].dims,e[1].dims));let b=["rank","rank"],x=e.length===3;x&&(g.push(...ne(e[2].dims)),b.push("rank")),g.push(...ne(r));let w=_=>{let k=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:n.length},{name:"pads",type:"u32",length:i.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];tn(t,k);let I=u?4:1,E=Ze(e[0].dataType),T=N("x",e[0].dataType,e[0].dims.length,h===3?1:h),A=N("W",e[1].dataType,e[1].dims.length,I),$=[T,A],M=te("result",e[0].dataType,r.length,I),P="";if(x){let j=N("bias",e[2].dataType,e[2].dims.length,I);$.push(j),P+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${E}>`:E} {
          return bias[${s?re("coords",4,5):re("coords",1,5)}${u?"/ 4":""}];
        }`}let H=Ye(h,E),W=Jr(t,H,E);return`
            ${P}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${E} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${T.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${E} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${A.getByIndices("aIndices")};
            }
          ${_.registerUniforms(k).declareVariables(...$,M)}
          ${_.mainStart()}
          ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${M.offsetToIndices("global_idx")};
              let batch = ${re("coords",0,T.rank)};
              let d2 = ${s?re("coords",T.rank-1,T.rank):re("coords",1,T.rank)};
              let xFRCCorner = vec3<u32>(${s?re("coords",1,T.rank):re("coords",2,T.rank)},
              ${s?re("coords",2,T.rank):re("coords",3,T.rank)},
              ${s?re("coords",3,T.rank):re("coords",4,T.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?re("uniforms.x_shape",1,T.rank):re("uniforms.x_shape",2,T.rank)};
              let xShapeZ = ${s?re("uniforms.x_shape",2,T.rank):re("uniforms.x_shape",3,T.rank)};
              let xShapeW = ${s?re("uniforms.x_shape",3,T.rank):re("uniforms.x_shape",4,T.rank)};
              let xShapeU = ${s?re("uniforms.x_shape",4,T.rank):re("uniforms.x_shape",1,T.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${E}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<${E}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${E}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${E}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<${E}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${E}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${E}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<${E}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${E}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${E}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${x?"value = value + getBiasByOutputCoords(coords)":""};
              ${W}
              result[global_idx] = ${E}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${h};${x}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:f[0],y:f[1],z:f[2]},programUniforms:g}),getShaderSource:w}}}),Y0,J0,m$=F(()=>{"use strict";ae(),oe(),le(),on(),Y0=(e,t,r,n)=>{let i=e.length>2,a=i?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,u=t.format==="NHWC",d=u?r[3]:r[1],p=d/t.group,f=u&&p>=4?We(d):1,h=B.size(r)/f,m=[{type:12,data:h},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:p}];en(t,m),m.push(...ne(s,[o[0],o[1],o[2],o[3]/f]));let g=i?["rank","rank","rank"]:["rank","rank"];m.push(...ne([r[0],r[1],r[2],r[3]/f]));let b=x=>{let w=te("output",e[0].dataType,r.length,f),_=Ze(w.type.tensor),k=Jr(t,w.type.value,_),I=N("x",e[0].dataType,s.length),E=N("w",e[1].dataType,o.length,f),T=[I,E];i&&T.push(N("b",e[2].dataType,e[2].dims,f));let A=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];tn(t,A);let $=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${I.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${E.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${I.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${E.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${x.registerUniforms(A).declareVariables(...T,w)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${w.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${f} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${w.type.value} = ${w.type.value}(0);
    ${$}
    ${a}
    ${k}
    ${w.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${f}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:m}),getShaderSource:b}},J0=(e,t,r,n)=>{let i=e.length>2,a=We(r[3]),s=We(r[2]),o=B.size(r)/a/s,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],d=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],p=[r[0],r[1],r[2],r[3]/a],f=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];en(t,f),f.push(...ne(u,d,p));let h=(s-1)*t.strides[1]+d[1],m=g=>{let b=te("output",e[0].dataType,p.length,a),x=Ze(b.type.tensor),w=Jr(t,b.type.value,x),_=N("x",e[0].dataType,u.length,a),k=N("w",e[1].dataType,d.length,a),I=[_,k];i&&I.push(N("b",e[2].dataType,e[2].dims,a));let E=i?"value += b[output_channel];":"",T=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return tn(t,T),`
  ${g.registerUniforms(T).declareVariables(...I,b)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${_.type.value}, ${h}>;
    var values: array<${b.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${h}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${_.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${_.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${k.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${E}
      ${w}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${a};${s};${h};${d[0]};${d[1]}`,inputDependencies:i?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:f}),getShaderSource:m}}}),Rp,aa,Dp,sa,Xo,to,Np,Pp,Yo,g$=F(()=>{"use strict";oe(),f$(),h$(),Qu(),m$(),on(),Zu(),Br(),Rp=(e,t,r,n,i,a)=>{let s=e[0],o=e.slice(a?1:2,a?3:4),u=o.length,d=t[0],p=t.slice(2).map((h,m)=>h+(h-1)*(r[m]-1)),f=o.map((h,m)=>h+n[m]+n[m+u]).map((h,m)=>Math.floor((h-p[m]+i[m])/i[m]));return f.splice(0,0,s),f.splice(a?3:1,0,d),f},aa=[2,3,1,0],Dp=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[1]*t.group;if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},sa=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let a=2;a<t[1].dims.length;++a)r[a-2]===0&&(r[a-2]=t[1].dims[a]);let n=e.pads.slice();Ia.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,n,e.format==="NHWC",e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:r,pads:n}),i},Xo=e=>{let t=Vu(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],i=e.dilations,a=e.group,s=e.kernel_shape,o=e.pads,u=e.strides,d=e.w_is_const();return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},to=(e,t,r,n)=>{let i=r.format==="NHWC",a=Rp(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,i);if(r.group!==1){let T=[t[0]];if(i){let A=e.kernelCustomData.wT??e.compute(gt(t[1],aa),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=A),T.push(A)}else T.push(t[1]);t.length===3&&T.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&i&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(J0(T,r,a,n),{inputs:T}):e.compute(Y0(T,r,a,n),{inputs:T});return}let s=t.length===3,o=t[0].dims[i?1:2],u=t[0].dims[i?2:3],d=t[0].dims[i?3:1],p=t[1].dims[2],f=t[1].dims[3],h=a[i?1:2],m=a[i?2:3],g=a[i?3:1],b=i&&p===o&&f===u&&r.pads[0]===0&&r.pads[1]===0;if(b||p===1&&f===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let T=a[0],A,$,M,P=[];if(i){let j=e.kernelCustomData.wT??e.compute(gt(t[1],aa),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=j),b){let z=o*u*d;A=t[0].reshape([1,T,z]),$=j.reshape([1,z,g]),M=[1,T,g]}else A=t[0].reshape([T,o*u,d]),$=j.reshape([1,d,g]),M=[T,h*m,g];P.push(A),P.push($)}else A=t[0].reshape([T,d,o*u]),$=t[1].reshape([1,g,d]),M=[T,g,h*m],P.push($),P.push(A);s&&P.push(t[2]);let H=M[2],W=P[0].dims[P[0].dims.length-1];H<8&&W<8?e.compute(Ku(P,r,a,M,i,n),{inputs:P}):e.compute(Ta(P,r,a,M,i,n),{inputs:P});return}let x=!0,w=e.kernelCustomData.wT??e.compute(gt(t[1],aa),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=w);let _=[t[0],w];s&&_.push(t[2]);let k=i?h*m:g,I=i?g:h*m,E=p*f*d;e.compute(Z0(_,r,a,k,I,E,s,x,n),{inputs:_})},Np=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=sa({...t,pads:i,strides:a,dilations:s,kernelShape:o},n);to(e,n,u,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},Pp=(e,t,r)=>{let n=r.format==="NHWC"?"channelsLast":"channelsFirst",i=sa(r,t),a=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=Q0(t[0].dims,t[1].dims,r.strides,r.dilations,a,!1,n);e.compute(X0(t,i,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],n))},Yo=(e,t)=>{if(Dp(e.inputs,t),e.inputs[0].dims.length===3)Np(e,t);else if(e.inputs[0].dims.length===5)Pp(e,e.inputs,t);else{let r=sa(t,e.inputs);to(e,e.inputs,r)}}}),ey,y$=F(()=>{"use strict";ae(),mr(),oe(),le(),ey=(e,t,r)=>{let n=e.length>2,i=t.outputShape,a=t.format==="NHWC",s=t.group,o=e[1].dims,u=o[2]/s,d=o[3],p=a?We(u):1,f=a&&d===1&&u>=4,h=f?Math.floor(u/4)*4:Math.floor(u/p)*p,m=u-h,g=a?We(d):1,b=a?d===1?p:g:1,x=B.size(i)/g,w=[Math.ceil(x/64),1,1];we("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${w}`);let _=["rank","rank"],k=[t.strides[0],t.strides[1]],I=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],E=[t.dilations[0],t.dilations[1]],T=[I[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),I[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],A=[T[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),T[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],$=[{type:12,data:x},{type:12,data:k},{type:12,data:I},{type:12,data:E},{type:12,data:T},{type:6,data:A},{type:12,data:h},{type:12,data:u},{type:12,data:d},...ne(e[0].dims,e[1].dims)];n&&($.push(...ne(e[2].dims)),_.push("rank")),$.push(...ne(i));let M=P=>{let H=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:k.length},{name:"filter_dims",type:"u32",length:I.length},{name:"dilations",type:"u32",length:I.length},{name:"effective_filter_dims",type:"u32",length:T.length},{name:"pads",type:"i32",length:A.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],W=Ze(e[0].dataType),j=a?1:2,z=a?2:3,U=a?3:1,K=N("W",e[1].dataType,e[1].dims.length,b),D=N("Dy",e[0].dataType,e[0].dims.length,p),J=[D,K];n&&J.push(N("bias",e[2].dataType,[i[U]].length,g));let Y=te("result",e[0].dataType,i.length,g),ee=()=>{let Q="";if(f)p===4?Q+=`
        let xValue = ${D.getByOffset("x_offset")};
        let wValue = ${K.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:p===2?Q+=`
          dotProd = dotProd + dot(vec4<${W}>(${D.getByOffset("x_offset")}, ${D.getByOffset("x_offset + 1u")}), vec4<${W}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:p===1&&(Q+=`
          dotProd = dotProd + dot(vec4<${W}>(${D.getByOffset("x_offset")}, ${D.getByOffset("x_offset + 1u")}, ${D.getByOffset("x_offset + 2u")}, ${D.getByOffset("x_offset + 3u")}), vec4<${W}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}, ${K.getByOffset("w_offset + 2u")}, ${K.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(Q+=`
                  let xValue = ${a?D.getByOffset(`${D.indicesToOffset(`${D.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p}`):D.get("batch","inputChannel","idyR","idyC")};
        `,p===1)Q+=`
          let w_offset = ${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${K.getByOffset(`w_offset / ${b}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let G=0;G<p;G++)Q+=`
            let wValue${G} = ${K.getByOffset(`${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${G}, wOutChannel)`)} / ${b}`)};
            dotProd = dotProd + xValue[${G}] * wValue${G};`;return Q},L=()=>{if(m===0)return"";if(!f)throw new Error(`packInputAs4 ${f} is not true.`);let Q="";if(p===1){Q+="dotProd = dotProd";for(let G=0;G<m;G++)Q+=`
            + ${D.getByOffset(`x_offset + ${G}`)} * ${K.getByOffset(`w_offset + ${G}`)}`;Q+=";"}else if(p===2){if(m!==2)throw new Error(`Invalid inputChannelsRemainder ${m}.`);Q+=`
          let xValue = ${D.getByOffset("x_offset")};
          let wValue = ${K.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return Q},V=`
            let outputIndices = ${Y.offsetToIndices(`global_idx * ${g}`)};
            let batch = ${Y.indicesGet("outputIndices",0)};
            let d1 = ${Y.indicesGet("outputIndices",U)};
            let r = ${Y.indicesGet("outputIndices",j)};
            let c = ${Y.indicesGet("outputIndices",z)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${Y.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${W}(dyRCorner) + ${W}(wR)) / ${W}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${W}(uniforms.Dy_shape[${j}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${W}(dyCCorner) + ${W}(wC)) / ${W}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${W}(uniforms.Dy_shape[${z}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${f?`
                var x_offset = ${D.indicesToOffset(`${D.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p};
                var w_offset = ${K.indicesToOffset(`${K.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${b};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${f?4:p}) {
                  ${ee()}
                  inputChannel = inputChannel + ${f?4:p};
                }
                ${L()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${n?` + bias[d1 / ${g}]`:""};
            ${Y.setByOffset("global_idx","value")};
          `;return`
    ${P.registerUniforms(H).declareVariables(...J,Y)}
      ${P.mainStart()}
      ${P.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${V}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${p}${b}${g}${f}${m}`,inputDependencies:_},getRunData:()=>({dispatchGroup:{x:w[0],y:w[1],z:w[2]},outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],programUniforms:$}),getShaderSource:M}}}),Lp,Up,qp,ro,ty,Wp,no,Fp,ry,v$=F(()=>{"use strict";y$(),on(),Br(),Lp=(e,t,r,n,i,a)=>(e-1)*t+r+(n-1)*i+1-a,Up=(e,t,r,n,i)=>{let a=Math.floor(e/2);t==="SAME_UPPER"?(r[n]=a,r[i]=e-a):t==="SAME_LOWER"&&(r[n]=e-a,r[i]=a)},qp=(e,t,r,n,i,a,s,o,u,d)=>{let p=e.length-2,f=d.length===0;u.length<p&&u.push(...Array(p-u.length).fill(0));let h=e[0],m=t[o?3:1]*i;for(let g=0,b=e.length-p-(o?1:0);g<p;++g,++b){let x=e[b],w=f?x*s[g]:d[g],_=Lp(x,s[g],a[g],t[b],r[g],w);Up(_,n,a,g,g+p),f&&d.push(s[g]*(x-1)+u[g]+(t[b]-1)*r[g]+1-a[g]-a[g+p])}d.splice(0,0,h),d.splice(o?3:1,0,m)},ro=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((f,h)=>f*h,1)===0){r.length=0;for(let f=2;f<t[1].dims.length;++f)r.push(t[1].dims[f])}let n=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(n?3:1,0,t[1].dims[1]);let i=e.pads.slice(),a=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((f,h)=>f+h,0)===0){let f=t[0].dims.length-2;u=new Array(f).fill(1)}let d=e.strides.slice();if(d.reduce((f,h)=>f+h,0)===0){let f=t[0].dims.length-2;d=new Array(f).fill(1)}qp(o,r,u,e.autoPad,e.group,i,d,n,s,a);let p=Object.assign({},e);return Object.assign(p,{kernelShape:r,pads:i,outputPadding:s,outputShape:a,dilations:u,strides:d}),p},ty=e=>{let t=Vu(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],i=e.dilations,a=e.group??1,s=e.kernelShape,o=e.pads,u=e.strides,d=e.wIsConst(),p=e.outputPadding,f=e.outputShape;return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,outputPadding:p,outputShape:f,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},Wp=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[0];if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let i=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==i))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.outputPadding.length!==a&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},no=(e,t,r,n)=>{let i=e.kernelCustomData.wT??e.compute(gt(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let a=[t[0],i];t.length===3&&a.push(t[2]),e.compute(ey(a,r,n),{inputs:a})},Fp=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),a=[1].concat(a),i=[1].concat(i);let u=t.outputPadding;u=[0].concat(u);let d=ro({...t,pads:o,strides:s,dilations:a,kernelShape:i,outputPadding:u},n);no(e,n,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},ry=(e,t)=>{if(Wp(e.inputs,t),e.inputs[0].dims.length===3)Fp(e,t);else{let r=ro(t,e.inputs);no(e,e.inputs,r)}}}),Gp,ny,iy,_$=F(()=>{"use strict";ae(),oe(),Ge(),le(),Gp=(e,t,r,n)=>{let i=B.size(t),a=t.length,s=N("input",e,a),o=te("output",e,a),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),d=B.normalizeAxis(u,a),p=f=>{let h=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,m=re("uniforms.input_shape","uniforms.axis",a),g=n.reverse?h+(n.exclusive?" + 1":""):"0",b=n.reverse?m:h+(n.exclusive?"":" + 1");return`
                ${f.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${f.mainStart()}
                  ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${g};
                  let last : i32 = ${b};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:n.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:d},...ne(t,t)]}),getShaderSource:p}},ny=(e,t)=>{let r=e.inputs[0].dims,n=e.inputs[0].dataType,i=e.inputs[1];e.compute(Gp(n,r,i,t),{inputs:[0]})},iy=e=>{let t=e.exclusive===1,r=e.reverse===1;return Se({exclusive:t,reverse:r})}}),Hp,Vp,jp,ay,sy,w$=F(()=>{"use strict";ae(),oe(),Ge(),le(),Hp=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Vp=(e,t,r,n)=>{let i=[];i.push(`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let a=0;a<t;++a)i.push(r.indicesSet("a",e[a],`i[${a}]`));return i.push("return a;}"),i.join(`
`)},jp=(e,t)=>{let r,n,i,a,s,o,u=t.format==="NHWC",d=t.blocksize,p=t.mode==="DCR";u?([r,n,i,a]=e.dims,s=p?[r,n,i,d,d,a/d**2]:[r,n,i,a/d**2,d,d],o=p?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,n,i,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=p?[r,d,d,a/d**2,n,i]:[r,a/d**2,d,d,n,i],o=p?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let f=e.reshape(s),h=f.dims.length,m=e.dataType,g=N("a",m,h),b=te("output",m,h),x=w=>`
  ${w.registerUniform("output_size","u32").declareVariables(g,b)}

  ${Vp(o,h,g,b)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",g.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:w=>{let _=u?[r,n*d,i*d,a/d**2]:[r,a/d**2,n*d,i*d],k=B.size(_),I=f.dims,E=B.sortBasedOnPerm(I,o);return{outputs:[{dims:_,dataType:w[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:[{type:12,data:k},...ne(I,E)]}},getShaderSource:x}},ay=(e,t)=>{Hp(e.inputs),e.compute(jp(e.inputs[0],t))},sy=e=>Se({blocksize:e.blocksize,mode:e.mode,format:e.format})}),nr,Xn,oa,io,xr,Kp,Zp,Qp,ao,so,oo,Xp,Yp,uo,Jp,oy,uy,b$=F(()=>{"use strict";ae(),oe(),Ge(),le(),nr=256,Xn=512,oa=2*Math.PI,io=e=>{let t=[],r=e;for(let n of[4,2,3,5])for(;r%n===0;)t.push(n),r/=n;return r===1?t:void 0},xr=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},Kp=(e,t,r,n,i)=>{let a=r/e,s=Xn-n,o=d=>`smem[${s}u + base + ${d*t}u]`,u=`  for (var t = local_idx; t < ${a}u; t += ${nr}u) {
`;u+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,u+=`    var leg: array<vec2<f32>, 5>;
`;for(let d=0;d<e;d++){let p=`${n}u + t + ${d*a}u`;if(d===0)u+=`    leg[0] = smem[${p}];
`;else{let f=i*oa*d/(e*t);u+=`    { let a = ${xr(f)} * angleUnit; leg[${d}] = cmul(smem[${p}], vec2<f32>(cos(a), sin(a))); }
`}}if(u+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)u+=`    ${o(0)} = leg[0] + leg[1];
    ${o(1)} = leg[0] - leg[1];
`;else if(e===4){let d=i<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";u+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,u+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,u+=`    let oddRot = ${d};
`,u+=`    ${o(0)} = evenSum + oddSum;
    ${o(1)} = evenDiff + oddRot;
`,u+=`    ${o(2)} = evenSum - oddSum;
    ${o(3)} = evenDiff - oddRot;
`}else for(let d=0;d<e;d++){let p=["leg[0]"];for(let f=1;f<e;f++){let h=i*oa*(f*d)/e,m=xr(Math.cos(h)),g=xr(Math.sin(h));p.push(`vec2<f32>(leg[${f}].x*${m} - leg[${f}].y*${g}, leg[${f}].x*${g} + leg[${f}].y*${m})`)}u+=`    ${o(d)} = ${p.join(" + ")};
`}return`${u}  }
  workgroupBarrier();
`},Zp=(e,t,r)=>{let n="",i=1,a=0;for(let s of e)n+=Kp(s,i,t,a,r),i*=s,a=Xn-a;return{code:n,resultOffset:a}},Qp=(e,t,r,n,i)=>{let a=e.dims,s=a.length,o=a[s-1],u=a[t],d=r&&n?(u-1)*2:u;i!==void 0&&(d=i);let p=r&&n?1:2,f=n&&!r?Math.floor(d/2)+1:d,h=a.slice();h[t]=f,h[s-1]=p;let m=1;for(let b=t+1;b<s-1;b++)m*=a[b];let g=B.size(a)/o/u;return{dataType:e.dataType,outputDims:h,length:d,signalLength:u,inner:m,batch:g,inputComponents:o,outputComponents:p,outputLength:f,inverse:r,onesided:n}},ao=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),so=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],oo=(e,t,r)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,r),Xp=e=>{let{dataType:t,length:r,inputComponents:n,outputComponents:i,inverse:a,onesided:s}=e,o=Ke(t),u=a?1:-1,d=a?1/r:1,p=io(r),f=h=>{let m=N("x",t,[1]),g=te("y",t,[1]),b=E=>{let T=`inBase + (${E}) * uniforms.inner * ${n}u`,A=`f32(${m.getByOffset(T)})`,$=n===2?`f32(${m.getByOffset(`${T} + 1u`)})`:"0.0";return`vec2<f32>(${A}, ${$})`},x;if(a&&s){let E=Math.floor(r/2)+1,T=r%2===0?`select(provided, provided - 1u, provided == ${E}u)`:"provided";x=`
    let provided = min(uniforms.signalLength, ${E}u);
    for (var i = local_idx; i < ${r}u; i += ${nr}u) {
      if (i < provided) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${T}; k += ${nr}u) {
      let h = smem[k];
      smem[${r}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else x=`
    let loadCount = min(uniforms.signalLength, ${r}u);
    for (var i = local_idx; i < ${r}u; i += ${nr}u) {
      if (i < loadCount) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:w,resultOffset:_}=Zp(p,r,u),k=d===1?`smem[${_}u + i]`:`smem[${_}u + i] * ${xr(d)}`,I=i===2?g.setByOffset("off + 1u",`${o}(v.y)`):"";return`
  ${oo(h,m,g)}
  var<workgroup> smem: array<vec2<f32>, ${2*Xn}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${h.mainStart(nr)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${n}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    ${x}
${w}    for (var i = local_idx; i < uniforms.outputLength; i += ${nr}u) {
      let v = ${k};
      let off = outBase + i * uniforms.inner * ${i}u;
      ${g.setByOffset("off",`${o}(v.x)`)}
      ${I}
    }
  }`};return{name:"DFT",shaderCache:{hint:ao(e,"fft"),inputDependencies:["type"]},getShaderSource:f,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:so(e),dispatchGroup:{x:e.batch}})}},Yp=e=>{let{dataType:t,length:r,inputComponents:n,outputComponents:i,inverse:a,onesided:s}=e,o=Ke(t),u=a?1:-1,d=a?1/r:1,p=f=>{let h=N("x",t,[1]),m=te("y",t,[1]),g=k=>{let I=`inBase + (${k}) * uniforms.inner * ${n}u`,E=`f32(${h.getByOffset(I)})`,T=n===2?`f32(${h.getByOffset(`${I} + 1u`)})`:"0.0";return`vec2<f32>(${E}, ${T})`},b=a&&s?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(r/2)+1}u);
    if (k < provided) { return ${g("k")}; }
    let m = ${r}u - k;
    if (m < provided) {
      let h = ${g("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${g("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,x=`
      let angle = ${xr(u*oa)} * f32(knMod) / ${xr(r)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${r}u) { knMod -= ${r}u; }`,w=i===2?m.setByOffset("off + 1u",`${o}(v.y)`):"",_=d===1?"acc":`acc * ${xr(d)}`;return`
  ${oo(f,h,m)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${b}
  ${f.mainStart(nr)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${n}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${nr}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${r}u; n++) {${x}
      }
      let v = ${_};
      let off = outBase + k * uniforms.inner * ${i}u;
      ${m.setByOffset("off",`${o}(v.x)`)}
      ${w}
    }
  }`};return{name:"DFT",shaderCache:{hint:ao(e,"direct"),inputDependencies:["type"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:so(e),dispatchGroup:{x:e.batch}})}},uo=e=>{if(!e||e.dataType===0)return;if(B.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},Jp=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let r=t[t.length-1];if(r!==1&&r!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},oy=(e,t)=>{Jp(e.inputs);let r=e.inputs[0],n=r.dims.length,i=t.inverse!==0,a=t.onesided!==0,s=uo(e.inputs[1]);if(s!==void 0&&s<=0)throw new Error("dft_length must be greater than zero.");let o=B.normalizeAxis(uo(e.inputs[2])??t.axis,n);if(o===n-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(i&&a&&r.dims[n-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let u=Qp(r,o,i,a,s);if(u.length<=0)throw new Error(`Invalid DFT length: ${u.length}`);let d=u.length<=Xn&&io(u.length)!==void 0?Xp(u):Yp(u);e.compute(d,{inputs:[0]})},uy=e=>Se({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),ua,Yn,lo,ef,tf,rf,nf,co,af,ly,dy,$$=F(()=>{"use strict";ae(),oe(),Ge(),le(),ua="[a-zA-Z]|\\.\\.\\.",Yn="("+ua+")+",lo="^"+Yn+"$",ef="("+Yn+",)*"+Yn,tf="^"+ef+"$",rf=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},nf=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,n]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(tf)))throw new Error("Invalid LHS term");if(r.split(",").forEach((i,a)=>{let s=e[a].dims.slice();if(!i.match(RegExp(lo)))throw new Error("Invalid LHS term");let o=this.processTerm(i,!0,s,a);this.lhs.push(o)}),n==="")n+=[...this.symbolToInfo.entries()].filter(([i,a])=>a.count===1||i==="...").map(([i])=>i).join("");else if(!n.match(RegExp(Yn)))throw new Error("Invalid RHS");n.match(RegExp(ua,"g"))?.forEach(i=>{if(i==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let a=this.symbolToInfo.get(i);if(a===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(a.dimValue)}}),this.rhs=this.processTerm(n,!1,this.outputDims)}addSymbol(e,t,r){let n=this.symbolToInfo.get(e);if(n!==void 0){if(n.dimValue!==t&&n.count!==1)throw new Error("Dimension mismatch");n.count++,n.inputIndices.push(r)}else n={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,n)}processTerm(e,t,r,n=-1){let i=r.length,a=!1,s=[],o=0;if(!e.match(RegExp(lo))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(ua,"g")),d=new rf(n);return u?.forEach((p,f)=>{if(p==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let h=i-u.length+1;if(h<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(o,o+h),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let m=0;m<s.length;m++){let g=String.fromCharCode(48+m);d.addSymbol(g,f+m),this.addSymbol(g,r[o++],n)}}else d.addSymbol(p,f+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(p,r[o++],n)}),d}},co=e=>e+"_max",af=(e,t,r,n)=>{let i=e.map(d=>d.length).map((d,p)=>N(`input${p}`,t,d)),a=B.size(n),s=te("output",t,n.length),o=[...r.symbolToInfo.keys()].filter(d=>!r.rhs.symbolToIndices.has(d)),u=d=>{let p=[],f="var prod = 1.0;",h="var sum = 0.0;",m="sum += prod;",g=[],b=[],x=[],w=[],_=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((I,E)=>{if(r.rhs.symbolToIndices.has(E)){let T=r.rhs.symbolToIndices.get(E)?.[0];T!==void 0&&r.lhs.forEach((A,$)=>{if(I.inputIndices.includes($)){let M=A.symbolToIndices.get(E);if(M===void 0)throw new Error("Invalid symbol error");M.forEach(P=>{p.push(`${i[$].indicesSet(`input${$}Indices`,P,s.indicesGet("outputIndices",T))}`)})}})}else r.lhs.forEach((T,A)=>{if(I.inputIndices.includes(A)){let $=T.symbolToIndices.get(E);if($===void 0)throw new Error("Invalid symbol error");$.forEach(M=>{g.push(`${i[A].indicesSet(`input${A}Indices`,M,`${E}`)}`)}),w.push(`prod *= ${i[A].getByIndices(`input${A}Indices`)};`)}}),b.push(`for(var ${E}: u32 = 0; ${E} < uniforms.${co(E)}; ${E}++) {`),x.push("}")});let k=_?[...p,`let sum = ${i.map((I,E)=>I.getByIndices(`input${E}Indices`)).join(" * ")};`]:[...p,h,...b,...g,f,...w,m,...x];return`
            ${d.registerUniforms(o.map(I=>({name:`${co(I)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...i,s)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${i.map((I,E)=>`var input${E}Indices: ${i[E].type.indices};`).join(`
`)}
            ${k.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let d=o.filter(f=>r.symbolToInfo.has(f)).map(f=>({type:12,data:r.symbolToInfo.get(f)?.dimValue||0}));d.push({type:12,data:a});let p=e.map((f,h)=>[...ne(f)]).reduce((f,h)=>f.concat(h),d);return p.push(...ne(n)),{outputs:[{dims:n,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:p}},getShaderSource:u}},ly=(e,t)=>{let r=new nf(e.inputs,t.equation),n=r.outputDims,i=e.inputs.map((a,s)=>a.dims);e.compute(af(i,e.inputs[0].dataType,r,n))},dy=e=>{let t=e.equation.replace(/\s+/g,"");return Se({equation:t})}}),sf,po,of,uf,cy,x$=F(()=>{"use strict";ae(),oe(),le(),sf=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=r.length<t.length?0:r.length-t.length,i=t.length<r.length?0:t.length-r.length;for(;n<r.length&&i<t.length;++n,++i)if(r[n]!==t[i]&&r[n]!==1&&t[i]!==1)throw new Error("Expand requires shape to be broadcastable to input")},po=(e,t)=>{let r=e.length-t.length,n=[];for(let i=0;i<r;++i)n.push(e[i]);for(let i=0;i<t.length;++i)n.push(t[i]===1?e[i+r]:t[i]);return n},of=(e,t)=>e.length>t.length?po(e,t):po(t,e),uf=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=of(t,r),i=e[0].dataType,a=i===9||B.size(t)===1,s=i===9||t.length>0&&t[t.length-1]%4===0?4:1,o=a||n.length>0&&n[n.length-1]%4===0?4:1,u=Math.ceil(B.size(n)/o),d=f=>{let h=N("input",i,t.length,s),m=te("output",i,n.length,o),g;if(i===9){let b=(x,w,_="")=>`
          let outputIndices${w} = ${m.offsetToIndices(`outputOffset + ${w}u`)};
          let offset${w} = ${h.broadcastedIndicesToOffset(`outputIndices${w}`,m)};
          let index${w} = offset${w} / 4u;
          let component${w} = offset${w} % 4u;
          ${x}[${w}] = ${_}(${h.getByOffset(`index${w}`)}[component${w}]);
        `;g=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${b("data",0,"u32")}
        ${b("data",1,"u32")}
        ${b("data",2,"u32")}
        ${b("data",3,"u32")}
        ${m.setByOffset("global_idx","data")}
      }`}else g=`
        let outputIndices = ${m.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${h.broadcastedIndicesToOffset("outputIndices",m)};
        let data = ${m.type.value}(${h.getByOffset(`inputOffset / ${s}`)});
        ${m.setByOffset("global_idx","data")}
      }`;return`
    ${f.registerUniform("vec_size","u32").declareVariables(h,m)}
    ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${g}`},p=[{type:12,data:u},...ne(t,n)];return{name:"Expand",shaderCache:{hint:`${n.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p})}},cy=e=>{sf(e.inputs),e.compute(uf(e.inputs),{inputs:[0]})}}),lf,py,S$=F(()=>{"use strict";ae(),oe(),le(),Hu(),lf=e=>{let t=e[0].dataType,r=B.size(e[0].dims),n=B.size(e[1].dims),i=n%4===0,a=s=>{let o=N("x",t,[1],4),u=N("bias",t,[1],4),d=te("y",t,[1],4),p=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],f=m=>`
      let bias${m}_offset: u32 = (global_idx * 4 + ${m}) % uniforms.bias_size;
      let bias${m} = ${u.getByOffset(`bias${m}_offset / 4`)}[bias${m}_offset % 4];`,h=i?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${f(0)}${f(1)}${f(2)}${f(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(p).declareVariables(o,u,d)}

    ${jo(Ke(t))}

    ${s.mainStart(Sn)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${h}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",Ko("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${i}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:n}],dispatchGroup:{x:Math.ceil(r/Sn/4)}})}},py=e=>{e.inputs.length<2||B.size(e.inputs[1].dims)===0?A0(e):e.compute(lf(e.inputs))}}),df,cf,fy,hy,E$=F(()=>{"use strict";ae(),oe(),Ge(),le(),df=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},cf=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=B.normalizeAxis(t.axis,i),s=r.slice(0);s.splice(a,1,...n);let o=r[a],u=e[0].dataType===9?4:1,d=Math.ceil(B.size(s)/u),p=[{type:12,data:d},{type:6,data:o},{type:12,data:a},...ne(e[0].dims,e[1].dims,s)],f=h=>{let m=N("data",e[0].dataType,e[0].dims.length,u),g=N("inputIndices",e[1].dataType,e[1].dims.length),b=te("output",e[0].dataType,s.length,u),x=_=>{let k=n.length,I=`var indicesIndices${_}  = ${g.type.indices}(0);`;for(let E=0;E<k;E++)I+=`${k>1?`indicesIndices${_}[${E}]`:`indicesIndices${_}`} = ${s.length>1?`outputIndices${_}[uniforms.axis + ${E}]`:`outputIndices${_}`};`;I+=`
          var idx${_} = ${g.getByIndices(`indicesIndices${_}`)};
          if (idx${_} < 0) {
            idx${_} = idx${_} + uniforms.axisDimLimit;
          }
          var dataIndices${_} : ${m.type.indices};
        `;for(let E=0,T=0;E<i;E++)E===a?(I+=`${i>1?`dataIndices${_}[${E}]`:`dataIndices${_}`} = u32(idx${_});`,T+=k):(I+=`${i>1?`dataIndices${_}[${E}]`:`dataIndices${_}`} = ${s.length>1?`outputIndices${_}[${T}]`:`outputIndices${_}`};`,T++);return I},w;if(e[0].dataType===9){let _=(k,I,E="")=>`
          let outputIndices${I} = ${b.offsetToIndices(`outputOffset + ${I}u`)};
          ${x(I)};
          let offset${I} = ${m.indicesToOffset(`dataIndices${I}`)};
          let index${I} = offset${I} / 4u;
          let component${I} = offset${I} % 4u;
          ${k}[${I}] = ${E}(${m.getByOffset(`index${I}`)}[component${I}]);
        `;w=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${_("value",0,"u32")}
        ${_("value",1,"u32")}
        ${_("value",2,"u32")}
        ${_("value",3,"u32")}
        ${b.setByOffset("global_idx","value")}
      `}else w=`
      let outputIndices = ${b.offsetToIndices("global_idx")};
      ${x("")};
      let value = ${m.getByIndices("dataIndices")};
      ${b.setByOffset("global_idx","value")};
      `;return`
      ${h.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(m,g,b)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${w}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:f}},fy=e=>Se({axis:e.axis}),hy=(e,t)=>{let r=e.inputs;df(r),e.compute(cf(e.inputs,t))}}),pf,my,gy,I$=F(()=>{"use strict";ae(),oe(),le(),pf=(e,t,r,n,i,a,s,o,u)=>{let d=[{type:12,data:a},{type:12,data:n},{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:o},{type:12,data:u}],p=[a];d.push(...ne(t.dims,p));let f=h=>{let m=N("indices_data",t.dataType,t.dims.length),g=te("input_slice_offsets_data",12,1,1),b=[m,g],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:i.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${h.registerUniforms(x).declareVariables(...b)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${i.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${i.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:d}),getShaderSource:f},{inputs:[t],outputs:[-1]})[0]},my=(e,t)=>{let r=e.inputs,n=r[0].dims,i=r[0].dataType,a=r[1].dims,s=a[a.length-1],o=B.sizeToDimension(a,a.length-1),u=B.sizeFromDimension(n,t.batchDims+s),d=B.sizeToDimension(n,t.batchDims),p=B.sizeFromDimension(n,t.batchDims),f=o/d,h=new Array(s),m=u;for(let I=0;I<s;++I)h[s-1-I]=m,m*=n[t.batchDims+s-1-I];let g=pf(e,r[1],h,t.batchDims,n,o,f,p,s),b=t.batchDims+s;if(b>n.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=a.slice(0,-1).concat(n.slice(b)),w=B.size(x),_=[{type:12,data:w},{type:12,data:u},...ne(r[0].dims,g.dims,x)],k=I=>{let E=N("data",r[0].dataType,r[0].dims.length),T=N("slice_offsets",12,g.dims.length),A=te("output",r[0].dataType,x.length);return`
          ${I.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(E,T,A)}
            ${I.mainStart()}
            ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:i}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:_}),getShaderSource:k},{inputs:[r[0],g]})},gy=e=>({batchDims:e.batch_dims,cacheKey:""})}),ff,hf,yy,vy,k$=F(()=>{"use strict";ae(),oe(),Ge(),le(),ff=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=B.normalizeAxis(t.quantizeAxis,e[0].dims.length),n=t.blockSize,i=e[0],a=e[2],s=e.length===4?e[3]:void 0;if(a.dims.length!==i.dims.length||!i.dims.map((o,u)=>u===r?Math.ceil(o/n)===a.dims[u]:o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==i.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==a.dims.length||!s.dims.map((o,u)=>o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},hf=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=B.normalizeAxis(t.gatherAxis,i),s=B.normalizeAxis(t.quantizeAxis,i),o=r.slice(0);o.splice(a,1,...n);let u=B.size(o),d=e[2].dataType,p=e[0].dataType===22,f=[{type:12,data:u},{type:12,data:s},{type:12,data:a},{type:12,data:t.blockSize},...ne(...e.map((m,g)=>m.dims),o)],h=m=>{let g=N("data",e[0].dataType,e[0].dims.length),b=N("inputIndices",e[1].dataType,e[1].dims.length),x=N("scales",e[2].dataType,e[2].dims.length),w=e.length>3?N("zeroPoint",e[3].dataType,e[3].dims.length):void 0,_=te("output",d,o.length),k=[g,b,x];w&&k.push(w);let I=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${m.registerUniforms(I).declareVariables(...k,_)}
        ${m.mainStart()}
        let output_indices = ${_.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${n.length>1?`
          for (var i: u32 = 0; i < ${n.length}; i++) {
            let index = ${_.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${b.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${_.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${g.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${_.indicesGet("output_indices","i")};
          ${g.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${b.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[a]};
        }
        ${g.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${_.indicesGet("output_indices",`i + ${n.length} - 1`)};
          ${g.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${g.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${g.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${x.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${x.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${x.getByIndices("scale_indices")};
        ${w?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${w.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${w.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ke(d)}(quantized_data - zero_point) * scale;
        ${_.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((m,g)=>g!==1).map(m=>m.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(m,g)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:d}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:f}),getShaderSource:h}},yy=(e,t)=>{let r=e.inputs;ff(r,t),e.compute(hf(e.inputs,t))},vy=e=>Se({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),mf,gf,_y,wy,T$=F(()=>{"use strict";ae(),oe(),Ge(),le(),mf=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},gf=(e,t)=>{let r=e[0].dims,n=e[0].dataType,i=r.length,a=e[1].dims,s=e[1].dataType,o=B.normalizeAxis(t.axis,i),u=r[o],d=a.slice(0),p=B.size(d),f=N("input",n,i),h=N("indicesInput",s,a.length),m=te("output",n,d.length),g=[{type:12,data:p},{type:6,data:u},{type:12,data:o}];return g.push(...ne(r,a,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:g}),getShaderSource:b=>`
      ${b.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(f,h,m)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${m.offsetToIndices("global_idx")};

      var idx = ${h.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${f.type.indices}(outputIndices);
      ${f.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${f.getByIndices("inputIndices")};

      ${m.setByOffset("global_idx","value")};
  }`}},_y=e=>Se({axis:e.axis}),wy=(e,t)=>{let r=e.inputs;mf(r),e.compute(gf(e.inputs,t))}}),yf,vf,by,$y,C$=F(()=>{"use strict";ae(),oe(),le(),yf=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},vf=(e,t)=>{let r=e[0].dims.slice(),n=e[1].dims.slice(),[i,a,s]=gg.getShapeOfGemmResult(r,t.transA,n,t.transB,e.length===3?e[2].dims:void 0),o=[i,a];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,d=Math.ceil(a/u),p=Math.ceil(i/u),f=!0,h=B.size(o),m=[{type:12,data:f?d:h},{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],g=["type","type"];e.length===3&&(m.push(...ne(e[2].dims)),g.push("rank")),m.push(...ne(o));let b=w=>{let _="";t.transA&&t.transB?_="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?_="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?_="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(_="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let k=t.alpha===1?"":"value *= uniforms.alpha;",I=N("a",e[0].dataType,e[0].dims),E=N("b",e[1].dataType,e[1].dims),T=I.type.value,A=null,$=[I,E];e.length===3&&(A=N("c",e[2].dataType,e[2].dims.length),$.push(A));let M=te("output",e[0].dataType,o.length);$.push(M);let P=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${w.registerUniforms(P).declareVariables(...$)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${T}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${_}
    }

    ${k}
    ${A!=null?`let cOffset = ${A.broadcastedIndicesToOffset("vec2(m, n)",M)}; value += ${T}(uniforms.beta) * ${A.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=w=>{let _=N("a",e[0].dataType,e[0].dims),k=N("b",e[1].dataType,e[1].dims),I=null,E=[_,k];e.length===3&&(I=N("c",e[2].dataType,e[2].dims.length),E.push(I));let T=te("output",e[0].dataType,o.length);E.push(T);let A=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],$="",M="";t.transA&&t.transB?(M=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,$="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(M=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,$="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(M=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,$="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(M=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,$="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let P=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${w.registerUniforms(A).declareVariables(...E)}
  var<workgroup> tile_a: array<array<${_.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${k.type.storage}, ${u}>, ${u}>;
  ${w.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${T.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${M}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${$}
      }
      workgroupBarrier();
    }

    ${P}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${I!=null?`let cOffset = ${I.broadcastedIndicesToOffset("vec2(m, n)",T)}; value += ${T.type.value}(uniforms.beta) * ${I.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return f?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:d*p},programUniforms:m}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:m}),getShaderSource:b}},by=e=>{let t=e.transA,r=e.transB,n=e.alpha,i=e.beta;return{transA:t,transB:r,alpha:n,beta:i,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},$y=(e,t)=>{yf(e.inputs),e.compute(vf(e.inputs,t))}}),jt,ir,Lr,Ur,_f,wf,bf,$f,xf,Sf,Ef,If,xy,Sy,A$=F(()=>{"use strict";ae(),oe(),Ge(),le(),[jt,ir,Lr,Ur]=[0,1,2,3],_f=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},wf=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,bf=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,$f=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,xf=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Sf=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${jt}] = batch;
     indices[${ir}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Lr}] = u32(r);
            indices[${Ur}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Lr}] = u32(clamp(r, 0, H - 1));
          indices[${Ur}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Lr}] = gs_reflect(r, border[1], border[3]);
          indices[${Ur}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Ef=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${jt}], indices[${ir}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${jt}], indices[${ir}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${jt}], indices[${ir}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${jt}], indices[${ir}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${jt}], indices[${ir}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${jt}], indices[${ir}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,If=(e,t)=>{let r=N("x",e[0].dataType,e[0].dims.length),n=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=N("grid",e[1].dataType,n.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[jt,ir,Lr,Ur]=[0,3,1,2]);let s=te("output",e[0].dataType,a.length),o=r.type.value,u=B.size(a),d=[{type:12,data:u},...ne(e[0].dims,n,a)],p=f=>`
  ${f.registerUniform("output_size","u32").declareVariables(r,i,s)}
  ${wf}
  ${bf(o)}
  ${$f(t)}
  ${xf(t)}
  ${Sf(r,o,t)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Lr}]);
      let W_in = i32(uniforms.x_shape[${Ur}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${jt}], indices[${Lr}], indices[${Ur}]);
      let nxy = ${i.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Ef(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:f=>{let h=B.size(a);return{outputs:[{dims:a,dataType:f[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:d}},getShaderSource:p}},xy=(e,t)=>{_f(e.inputs),e.compute(If(e.inputs,t))},Sy=e=>Se({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),nt,kf,Ey,fo,Tf,oi,Iy,ky=F(()=>{"use strict";ae(),oe(),Ge(),qu(),Gu(),le(),Br(),nt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,kf=(e,t)=>{let r=e[0],n=nt(e,1),i=nt(e,2),a=nt(e,3),s=nt(e,4),o=nt(e,5),u=nt(e,6),d=nt(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let p=r.dims[0],f=r.dims[1],h=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],m=f,g=0,b=0,x=Math.floor(h/t.numHeads);if(u&&d&&B.size(u.dims)&&B.size(d.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==p||u.dims[1]!==t.numHeads||u.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==p||d.dims[1]!==t.numHeads||d.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=u.dims[2],b=u.dims[2]}else if(u&&B.size(u.dims)||d&&B.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w;if(n&&B.size(n.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(n.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');w=2,m=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');w=5,m=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');w=0,m=n.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}if(a&&B.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(n&&n.dims.length===5&&n.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let _=g+m,k=0;if(s&&B.size(s.dims)>0){k=8;let A=s.dims;throw A.length===1?A[0]===p?k=1:A[0]===3*p+2&&(k=3):A.length===2&&A[0]===p&&A[1]===_&&(k=5),k===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let I=!1,E=h;if(i&&B.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(m!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');E=i.dims[2]}else{if(m!==i.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');E=i.dims[1]*i.dims[3],I=!0}}let T=!1;if(s&&B.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&B.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==p||o.dims[1]!==t.numHeads||o.dims[2]!==f||o.dims[3]!==_)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:p,sequenceLength:f,pastSequenceLength:g,kvSequenceLength:m,totalSequenceLength:_,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:h,vHiddenSize:E,headSize:x,vHeadSize:Math.floor(E/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:k,scale:t.scale,broadcastResPosBias:T,passPastInKv:I,qkvFormat:w}},Ey=e=>Se({...e}),fo=Se({perm:[0,2,1,3]}),Tf=(e,t,r,n,i,a,s)=>{let o=[n,i,a],u=B.size(o),d=[{type:12,data:u},{type:12,data:s},{type:12,data:a}],p=f=>{let h=te("qkv_with_bias",t.dataType,o),m=N("qkv",t.dataType,o),g=N("bias",r.dataType,o),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${f.registerUniforms(b).declareVariables(m,g,h)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:p},{inputs:[t,r],outputs:[-1]})[0]},oi=(e,t,r,n,i,a,s,o)=>{let u=a;if(s&&B.size(s.dims)>0){if(n===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=Tf(e,a,s,t,n,r*i,o),u=u.reshape([t,n,r,i]),r===1||n===1?u:e.compute(gt(u,fo.perm),{inputs:[u],outputs:[-1]})[0]}else return a.dims.length===3&&(u=a.reshape([t,n,r,i])),r===1||n===1?u:e.compute(gt(u,fo.perm),{inputs:[u],outputs:[-1]})[0]},Iy=(e,t)=>{let r=kf(e.inputs,t),n=e.inputs[0],i=nt(e.inputs,1),a=nt(e.inputs,2),s=nt(e.inputs,3),o=nt(e.inputs,4),u=nt(e.inputs,5),d=nt(e.inputs,6),p=nt(e.inputs,7);if(n.dims.length===5)throw new Error("Packed QKV is not implemented");if(i?.dims.length===5)throw new Error("Packed KV is not implemented");let f=i&&a&&i.dims.length===4&&a.dims.length===4,h=oi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,n,s,0);if(f)return _i(e,h,i,a,o,void 0,d,p,u,r);if(!i||!a)throw new Error("key and value must be provided");let m=oi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,i,s,r.hiddenSize),g=oi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,a,s,2*r.hiddenSize);_i(e,h,m,g,o,void 0,d,p,u,r)}}),Cf,Af,zf,Of,Jo,Ty,Cy,Ay=F(()=>{"use strict";ae(),oe(),Ge(),le(),Cf=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Af=(e,t)=>{let r=[],n=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),n=r.length),Se({numOutputs:n,axis:t.axis,splitSizes:r})},zf=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${re("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Of=e=>{let t=e.length,r=[];for(let n=0;n<t;++n){let i=e[n].setByIndices("indices","input[global_idx]");t===1?r.push(i):n===0?r.push(`if (output_number == ${n}u) { ${i} }`):n===t-1?r.push(`else { ${i} }`):r.push(`else if (output_number == ${n}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Jo=(e,t)=>{let r=e[0].dims,n=B.size(r),i=e[0].dataType,a=B.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),o=N("input",i,r.length),u=new Array(t.numOutputs),d=[],p=[],f=0,h=[{type:12,data:n}];for(let g=0;g<t.numOutputs;g++){f+=t.splitSizes[g],u[g]=f;let b=r.slice();b[a]=t.splitSizes[g],p.push(b),s[g]=te(`output${g}`,i,b.length),d.push({dims:p[g],dataType:e[0].dataType})}h.push({type:12,data:u},...ne(r,...p));let m=g=>`
  ${g.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...s)}
  ${zf(u.length)}
  ${Of(s)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${re("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",a,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:m,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(n/64)},programUniforms:h})}},Ty=(e,t)=>{Cf(e.inputs);let r=e.inputs.length===1?t:Af(e.inputs,t);e.compute(Jo(e.inputs,r),{inputs:[0]})},Cy=e=>{let t=e.axis,r=e.splitSizes,n=e.numOutputs<0?r.length:e.numOutputs;if(n!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return Se({axis:t,numOutputs:n,splitSizes:r})}}),Bf,Ca,zy,Oy=F(()=>{"use strict";ae(),oe(),Ge(),le(),Bf=(e,t)=>{let[r,n,i,a]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!B.areEqual(n.dims,[])&&!B.areEqual(n.dims,[1])&&n.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${n.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!B.areEqual(i.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],d=r.dims[r.dims.length-2],p=i.dims[0],f=B.sizeFromDimension(r.dims,1)/d,h=o===0?i.dims[1]*2:f/s;if(o>h)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(n.dims.length===2){if(u!==n.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${n.dims[0]}`);if(d!==n.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${n.dims[1]}`)}if(d>p)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(h/2!==i.dims[1]&&o/2!==i.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`)},Ca=(e,t)=>{let{interleaved:r,numHeads:n,rotaryEmbeddingDim:i,scale:a}=t,s=e[0].dims[0],o=B.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],d=o/u,p=e[2].dims[1],f=i===0?p*2:d/n,h=new Array(s,u,d/f,f-p),m=B.computeStrides(h),g=[{type:1,data:a},{type:12,data:h},{type:12,data:m},...e[0].dims.length===3?new Array({type:12,data:[o,d,f,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,f,u*f,1]}):[],...ne(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=x=>{let w=N("input",e[0].dataType,e[0].dims.length),_=N("position_ids",e[1].dataType,e[1].dims.length),k=N("cos_cache",e[2].dataType,e[2].dims.length),I=N("sin_cache",e[3].dataType,e[3].dims.length),E=te("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:h.length},{name:"global_strides",type:"u32",length:m.length},{name:"input_output_strides",type:"u32",length:m.length}]),`
        ${x.declareVariables(w,_,k,I,E)}

        ${x.mainStart(Sn)}
          let half_rotary_emb_dim = uniforms.${k.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${_.broadcastedIndicesToOffset("bsnh.xy",te("",_.type.tensor,2))};
            let position_id =
                u32(${_.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${w.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} -
                ${w.getByOffset("j")} * ${I.get("position_id","bsnh[3]")};
            ${E.setByOffset("i","re")}
            let im = ${w.getByOffset("i")} * ${I.get("position_id","bsnh[3]")} +
                ${w.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${E.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${E.setByOffset("k",w.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Se({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(B.size(h)/Sn)},programUniforms:g})}},zy=(e,t)=>{Bf(e.inputs,t),e.compute(Ca(e.inputs,t))}}),Mf,Rf,ho,Df,By,z$=F(()=>{"use strict";Ge(),ae(),Gu(),ky(),Ay(),Br(),Oy(),le(),Mf=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],d=r.dims[1],p=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],f=d,h=0,m=!n||n.dims.length===0,g=Math.floor(m?p/(t.numHeads+2*t.kvNumHeads):p/t.numHeads);m&&(p=g*t.numHeads);let b=a&&a.dims.length!==0,x=s&&s.dims.length!==0;if(b&&a.dims.length===4&&a.dims[0]===u&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===g)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&x){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=a.dims[2]}else if(b||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w=1;if(n&&n.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(r.dims[2]%n.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');f=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==g)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');f=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==g)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');f=n.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}let _=0,k=!1,I=t.kvNumHeads?g*t.kvNumHeads:p;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(f!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=i.dims[2]}else{if(f!==i.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');I=i.dims[1]*i.dims[3],k=!0}}let E=e.length>4?e[5]:void 0;if(E){if(E.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let T=E.dims.reduce((A,$)=>A*$,1);if(T!==u)throw new Error(`seqlens_k must have batch_size (${u}) elements, got ${T}.`);for(let A=0;A<E.dims.length;A++)if(E.dims[A]!==1&&E.dims[A]!==u)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${u}), got dims[${A}] = ${E.dims[A]}.`)}return{batchSize:u,sequenceLength:d,pastSequenceLength:h,kvSequenceLength:f,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:p,vHiddenSize:I,headSize:g,vHeadSize:Math.floor(I/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:k,qkvFormat:w}},Rf=Se({perm:[0,2,1,3]}),ho=(e,t,r)=>{let n=t,i=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(n=t.reshape([r.batchSize,r.kvSequenceLength,i,r.headSize]),n=e.compute(gt(n,Rf.perm),{inputs:[n],outputs:[-1]})[0]),n},Df=(e,t,r,n)=>{let i=7,a=["type","type"],s=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],d=p=>{let f=N("seq_lens",r.dataType,r.dims),h=N("total_seq_lens",n.dataType,n.dims),m=te("pos_ids",i,s),g=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${p.registerUniforms(g).declareVariables(f,h,m)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${h.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${f.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${m.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${m.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${m.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:d}},By=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let r=Mf(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let n=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,d=e.inputs.length>5?e.inputs[6]:void 0,p=r.kvNumHeads?r.kvNumHeads:r.numHeads,f=Se({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,p*r.headSize,p*r.headSize]}),[h,m,g]=!i&&!a?e.compute(Jo([n],f),{inputs:[n],outputs:[-1,-1,-1]}):[n,i,a],b,x;if(t.doRotary){let I=e.compute(Df(r.batchSize,r.sequenceLength,u,d),{inputs:[u,d],outputs:[-1]})[0],E=e.inputs[7],T=e.inputs[8],A=Se({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),$=[h,I,E,T],M=[-1];b=e.compute(Ca($,A),{inputs:$,outputs:M})[0],$.splice(0,1,m);let P=Se({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});x=e.compute(Ca($,P),{inputs:$,outputs:M})[0]}let w=oi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?b:h,void 0,0),_=ho(e,t.doRotary?x:m,r),k=ho(e,g,r);_i(e,w,_,k,void 0,void 0,s,o,void 0,r,u,d)}}),mo,Nf,Pf,My,O$=F(()=>{"use strict";ae(),oe(),Br(),le(),mo=(e,t,r,n,i,a,s,o)=>{let u=We(a),d=u===1?"f32":`vec${u}f`,p=u===1?"vec2f":`mat2x${u}f`,f=i*s,h=64;f===1&&(h=256);let m=[i,s,a/u],g=[i,s,2],b=["rank","type","type"],x=[];x.push(...ne(m,g));let w=_=>{let k=N("x",t.dataType,3,u),I=N("scale",r.dataType,r.dims),E=N("bias",n.dataType,n.dims),T=te("output",1,3,2),A=[k,I,E,T];return`
  var<workgroup> workgroup_shared : array<${p}, ${h}>;
  const workgroup_size = ${h}u;
  ${_.declareVariables(...A)}
  ${_.mainStart(h)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${k.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${p}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Ar("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${Ar("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${h}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:g,dataType:1}],dispatchGroup:{x:f},programUniforms:x}),getShaderSource:w},{inputs:[t,r,n],outputs:[-1]})[0]},Nf=(e,t,r)=>{let n=t[0].dims,i=n,a=2,s=n[0],o=n[1],u=B.sizeFromDimension(n,a),d=We(u),p=B.size(i)/d,f=mo(e,t[0],t[1],t[2],s,u,o,r.epsilon),h=[s,o,u/d],m=[s,o],g=["type","none"],b=x=>{let w=N("x",t[0].dataType,h.length,d),_=N("scale_shift",1,m.length,2),k=te("output",t[0].dataType,h.length,d),I=[w,_,k];return`
  ${x.registerUniform("output_size","u32").declareVariables(...I)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${k.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${_.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${w.getByOffset("global_idx")} * ${k.type.value}(scale_shift.x) + ${k.type.value}(scale_shift.y);
      ${k.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},...ne(h,m,h)]}),getShaderSource:b},{inputs:[t[0],f]})},Pf=(e,t,r)=>{let n=t[0].dims,i=n,a=n[0],s=n[n.length-1],o=B.sizeFromDimension(n,1)/s,u=We(s),d=B.size(i)/u,p=[{type:12,data:o},{type:12,data:Math.floor(s/u)}],f=["type","type"],h=!1,m=[0,n.length-1];for(let w=0;w<n.length-2;w++)h=h||n[w+1]!==1,m.push(w+1);h=h&&n[n.length-1]!==1;let g=h?e.compute(gt(e.inputs[0],m),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:n.length},(w,_)=>n[m[_]])),b=mo(e,g,t[1],t[2],a,o,s,r.epsilon),x=w=>{let _=Ze(t[0].dataType),k=u===1?"vec2f":`mat${u}x2f`,I=A=>{let $=A===0?"x":"y",M=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${_}(${M}(scale.${$}))`;case 2:return`vec2<${_}>(${M}(scale[0].${$}, scale[1].${$}))`;case 4:return`vec4<${_}>(${M}(scale[0].${$}, scale[1].${$}, scale[2].${$}, scale[3].${$}))`;default:throw new Error(`Not supported compoents ${u}`)}},E=N("input",t[0].dataType,t[0].dims,u),T=te("output",t[0].dataType,i,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${E.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${k}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${T.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${w.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${I(0)}, ${I(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:x},{inputs:[t[0],b]})},My=(e,t)=>{t.format==="NHWC"?Pf(e,e.inputs,t):Nf(e,e.inputs,t)}}),Lf,Uf,Ry,B$=F(()=>{"use strict";ae(),oe(),le(),Lf=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Uf=(e,t,r)=>{let n=t.simplified,i=e[0].dims,a=e[1],s=!n&&e[2],o=i,u=B.normalizeAxis(t.axis,i.length),d=B.sizeToDimension(i,u),p=B.sizeFromDimension(i,u),f=B.size(a.dims),h=s?B.size(s.dims):0;if(f!==p||s&&h!==p)throw new Error(`Size of X.shape()[axis:] == ${p}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${f} and bias size of ${h}`);let m=[];for(let E=0;E<i.length;++E)E<u?m.push(i[E]):m.push(1);let g=We(p),b=["type","type"],x=[{type:12,data:d},{type:1,data:p},{type:12,data:Math.floor(p/g)},{type:1,data:t.epsilon}];s&&b.push("type");let w=r>1,_=r>2,k=E=>{let T=Ze(e[0].dataType),A=[N("x",e[0].dataType,e[0].dims,g),N("scale",a.dataType,a.dims,g)];s&&A.push(N("bias",s.dataType,s.dims,g)),A.push(te("output",e[0].dataType,o,g)),w&&A.push(te("mean_data_output",1,m)),_&&A.push(te("inv_std_output",1,m));let $=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${E.registerUniforms($).declareVariables(...A)}
  ${E.mainStart()}
    ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Go("f32",g)};
    var mean_square_vector = ${Go("f32",g)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${gn(T,g,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Ar("mean_vector",g)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Ar("mean_square_vector",g)} / uniforms.norm_size ${n?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${gn(T,g,"x[j + offset]")};
      let f32scale = ${gn(T,g,"scale[j]")};
      output[j + offset] = ${A[0].type.value}((f32input ${n?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${gn(T,g,"bias[j]")}`:""}
      );
    }

    ${w?"mean_data_output[global_idx] = mean":""};
    ${_?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},I=[{dims:o,dataType:e[0].dataType}];return w&&I.push({dims:m,dataType:1}),_&&I.push({dims:m,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${g};${r};${n}`,inputDependencies:b},getRunData:()=>({outputs:I,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:x}),getShaderSource:k}},Ry=(e,t)=>{Lf(e.inputs),e.compute(Uf(e.inputs,t,e.outputCount))}}),qf,Dy,M$=F(()=>{"use strict";oe(),Zu(),Qu(),qf=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Dy=e=>{qf(e.inputs);let t=xn.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],n=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&n<8)e.compute(Ku(e.inputs,{activation:""},t));else{let i=t[t.length-2],a=B.size(e.inputs[0].dims.slice(0,-2)),s=B.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&i===1&&s===1){let o=e.inputs[0].reshape([1,a,n]),u=e.inputs[1].reshape([1,n,r]),d=[1,a,r],p=[o,u];e.compute(Ta(p,{activation:""},t,d),{inputs:p})}else e.compute(Ta(e.inputs,{activation:""},t))}}}),Wf,Ff,Gf,Ny,Py,R$=F(()=>{"use strict";ae(),oe(),Ge(),le(),Wf=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],n=r.dims.length;if(r.dims[n-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,s=e[1];if(!B.areEqual(s.dims,[t.n,i,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(B.size(o)!==t.n*i)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,d=t.n*(t.bits===8?i:Math.floor((i*t.bits+7)/8));if(B.size(u)!==d)throw new Error("zeroPoints input size error.")}},Ff=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=B.size(o),d=e[1].dims[2]/4,p=e[0].dataType,f=We(t.k),h=We(d),m=We(s),g=o.concat([i,s]),b=i>1&&s/m%2===0?2:1,x=B.size(g)/m/b,w=64,_=[],k=[u,i,a/f],I=B.convertShape(e[1].dims).slice();I.splice(-1,1,d/h),_.push(...ne(k)),_.push(...ne(I)),_.push(...ne(e[2].dims)),e.length===4&&_.push(...ne(B.convertShape(e[3].dims)));let E=[u,i,s/m];_.push(...ne(E));let T=A=>{let $=k.length,M=N("a",e[0].dataType,$,f),P=N("b",12,I.length,h),H=N("scales",e[2].dataType,e[2].dims.length),W=[M,P,H],j=e.length===4?N("zero_points",12,e[3].dims.length):void 0;j&&W.push(j);let z=E.length,U=te("output",e[0].dataType,z,m),K=Ze(e[0].dataType),D=(()=>{switch(f){case 1:return`array<${K}, 8>`;case 2:return`mat4x2<${K}>`;case 4:return`mat2x4<${K}>`;default:throw new Error(`${f}-component is not supported.`)}})(),J=Math.floor(32/t.bits),Y=Math.floor(J/8),ee=()=>{let Q="";for(let G=0;G<Y;G++){let se=G*t.bits*4,Te=se+t.bits;Q+=`
          // reuse a data (pass ${G})
            var input_offset${G>0?G:""} = ${G===0?M.indicesToOffset(`${M.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${G>0?G:""}: ${D};
            for (var j${G>0?G:""}: u32 = 0; j${G>0?G:""} < ${8/f}; j${G>0?G:""}++) {
              a_data${G>0?G:""}[j${G>0?G:""}] = ${M.getByOffset(`input_offset${G>0?G:""}`)};
              input_offset${G>0?G:""}++;
            }
          `;for(let ye=0;ye<m*b;ye++)Q+=`
            b_value = ${h===1?`b${ye}_data`:`b${ye}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${G*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${se}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${Te}u) & b_mask);`}
            b_quantized_values = ${D}(${Array.from({length:4},(ve,ge)=>`${K}(b_value_lower[${ge}]), ${K}(b_value_upper[${ge}])`).join(", ")});
            b_dequantized_values = ${f===1?`${D}(${Array.from({length:8},(ve,ge)=>`(b_quantized_values[${ge}] - ${j?`zero_point${ye}`:"zero_point"}) * scale${ye}`).join(", ")});`:`(b_quantized_values - ${D}(${Array(8).fill(`${j?`zero_point${ye}`:"zero_point"}`).join(",")})) * scale${ye};`};
            workgroup_shared[local_id.x * ${b} + ${Math.floor(ye/m)}]${m>1?`[${ye%m}]`:""} += ${Array.from({length:8/f},(ve,ge)=>`${f===1?`a_data${G>0?G:""}[${ge}] * b_dequantized_values[${ge}]`:`dot(a_data${G>0?G:""}[${ge}], b_dequantized_values[${ge}])`}`).join(" + ")};
          `}return Q},L=()=>{let Q=`
            var col_index = col * ${m};
            ${j?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${K}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let G=0;G<m*b;G++)Q+=`
            let scale${G} = ${H.getByOffset("col_index * nBlocksPerCol + block")};
            ${j?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${j.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${G} = ${K}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return Q},V=()=>{let Q=`col_index = col * ${m};`;for(let G=0;G<m*b;G++)Q+=`
            let b${G}_data = ${P.getByIndices(`${P.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return Q+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${D};
            var b_dequantized_values: ${D};`,Q};return`
        var<workgroup> workgroup_shared: array<${U.type.value}, ${b*w}>;
        ${A.declareVariables(...W,U)}
        ${A.mainStart([w,1,1])}
          let output_indices = ${U.offsetToIndices(`(global_idx / ${w}) * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${w}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/f};
            ${L()}
            for (var word: u32 = 0; word < ${d}; word += ${h}) {
              ${V()}
              for (var i: u32 = 0; i < ${h}; i++) {
                ${ee()}
                word_offset += ${J/f};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${b}) {
            var output_value: ${U.type.value} = ${U.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${w}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${b};
            }
            ${U.setByIndices(`${U.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${f};${h};${m};${b};${w}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:g,dataType:p}],dispatchGroup:{x},programUniforms:_}),getShaderSource:T}},Gf=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=B.size(o),d=e[1].dims[2]/4,p=e[0].dataType,f=We(t.k),h=We(d),m=o.concat([i,s]),g=128,b=s%8===0?8:s%4===0?4:1,x=g/b,w=Math.floor(32/t.bits),_=x*h*w,k=_/f,I=_/t.blockSize,E=B.size(m)/b,T=[],A=[u,i,a/f],$=B.convertShape(e[1].dims).slice();$.splice(-1,1,d/h),T.push(...ne(A)),T.push(...ne($)),T.push(...ne(e[2].dims)),e.length===4&&T.push(...ne(B.convertShape(e[3].dims)));let M=[u,i,s];T.push(...ne(M));let P=H=>{let W=A.length,j=N("a",e[0].dataType,W,f),z=N("b",12,$.length,h),U=N("scales",e[2].dataType,e[2].dims.length),K=[j,z,U],D=e.length===4?N("zero_points",12,e[3].dims.length):void 0;D&&K.push(D);let J=M.length,Y=te("output",e[0].dataType,J),ee=Ze(e[0].dataType),L=()=>{switch(f){case 1:return`
          let a_data0 = vec4<${ee}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${ee}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${ee}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${ee}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${f}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${j.type.value}, ${k}>;
        var<workgroup> inter_results: array<array<${Y.type.value}, ${x}>, ${b}>;
        ${H.declareVariables(...K,Y)}
        ${H.mainStart([x,b,1])}
          let output_indices = ${Y.offsetToIndices(`workgroup_index * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${I} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${k};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${k}; a_offset += ${g})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${j.getByIndices(`${j.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${j.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${I} + local_id.x;
            ${D?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${D.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${ee}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${ee}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${U.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${z.getByIndices(`${z.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/f};
            for (var i: u32 = 0; i < ${h}; i++) {
              let b_value = ${h===1?"b_data":"b_data[i]"};
              ${(()=>{let V=Math.floor(w/8),Q="";for(let G=0;G<V;G++){let se=G*t.bits*4,Te=se+t.bits;Q+=`
              ${L()}
              {${t.bits===2?`
                let half_word = b_value >> ${G*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${se}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${Te}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${ee}>(${Array.from({length:4},(ye,ve)=>`${ee}(b_value_lower[${ve}]), ${ee}(b_value_upper[${ve}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${ee}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(ye,ve)=>`${`dot(a_data${ve}, b_dequantized_values[${ve}])`}`).join(" + ")};
              }
              word_offset += ${8/f};`}return Q})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${b}) {
            var output_value: ${Y.type.value} = ${Y.type.value}(0);
            for (var b = 0u; b < ${x}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${Y.setByIndices(`${Y.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${f};${h};${x};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:m,dataType:p}],dispatchGroup:{x:E},programUniforms:T}),getShaderSource:P}},Ny=(e,t)=>{Wf(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Gf(e.inputs,t)):e.compute(Ff(e.inputs,t))},Py=e=>Se(e)}),Hf,Vf,jf,Kf,Zf,Qf,Xf,Yf,Ly,D$=F(()=>{"use strict";ae(),oe(),le(),Hf=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Vf=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
            k = i32(${e.indicesGet("indices",i)}) - ${re("uniforms.pads",i,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${re("uniforms.x_shape",i,t)})) {
              break;
            }
            offset += k * i32(${re("uniforms.x_strides",i,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${n}
            value = x[offset];
          }
      `},jf=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${re("uniforms.pads",i,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${re("uniforms.x_shape",i,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${re("uniforms.x_shape",i,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${re("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},Kf=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${re("uniforms.pads",i,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${re("uniforms.x_shape",i,t)})) {
                  k = i32(${re("uniforms.x_shape",i,t)}) - 1;
                }
                offset += k * i32(${re("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},Zf=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${re("uniforms.pads",i,r)};
                if (k < 0)  {
                  k += i32(${re("uniforms.x_shape",i,t)}]);
                }
                if (k >= i32(${re("uniforms.x_shape",i,t)})) {
                  k -= i32(${re("uniforms.x_shape",i,t)});
                }
                offset += k * i32(${re("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},Qf=(e,t,r)=>{switch(r.mode){case 0:return Vf(e,t,r.pads.length);case 1:return jf(e,t,r.pads.length);case 2:return Kf(e,t,r.pads.length);case 3:return Zf(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Xf=(e,t)=>{let r=B.padShape(e[0].dims.slice(),t.pads),n=e[0].dims,i=B.size(r),a=[{type:12,data:i},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&a.push({type:s?e[2].dataType:1,data:t.value}),a.push(...ne(e[0].dims,r));let o=["rank"],u=d=>{let p=te("output",e[0].dataType,r.length),f=N("x",e[0].dataType,n.length),h=f.type.value,m=Qf(p,n.length,t),g=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&g.push({name:"constant_value",type:s?h:"f32"}),`
            ${d.registerUniforms(g).declareVariables(f,p)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${p.offsetToIndices("global_idx")};

            var value = ${h}(0);
            ${m}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(B.size(r)/64)},programUniforms:a}),getShaderSource:u}},Yf=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),n=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,a=new Int32Array(2*i).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)a[Number(o[u])]=Number(r[u]),a[Number(o[u])+i]=Number(r[u+o.length])}else r.forEach((o,u)=>a[Number(u)]=Number(o));let s=[];return a.forEach(o=>s.push(o)),{mode:t.mode,value:n,pads:s}}else return t},Ly=(e,t)=>{Hf(e.inputs);let r=Yf(e.inputs,t);e.compute(Xf(e.inputs,r),{inputs:[0]})}}),Jn,go,yo,vo,_o,Jf,eh,wo,bo,Uy,qy,$o,Wy,Fy,xo,Gy,Hy,Vy,jy,N$=F(()=>{"use strict";wt(),ae(),oe(),le(),Jn=e=>{if(Oe.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},go=(e,t,r)=>{let n=t.format==="NHWC",i=e.dims.slice();n&&i.splice(1,0,i.pop());let a=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),u=a?t.dilations.slice():[],d=t.pads.slice();Ia.adjustPoolAttributes(r,i,s,o,u,d);let p=Ia.computePoolOutputShape(r,i,o,u,s,d,t.autoPad,t.ceilMode),f=Object.assign({},t);a?Object.assign(f,{kernelShape:s,strides:o,pads:d,dilations:u,cacheKey:t.cacheKey}):Object.assign(f,{kernelShape:s,strides:o,pads:d,cacheKey:t.cacheKey});let h=p.slice();return h.push(h.splice(1,1)[0]),[f,n?h:p]},yo=(e,t)=>{let r=t.format==="NHWC",n=B.size(e),i=B.size(t.kernelShape),a=[{type:12,data:n},{type:12,data:i}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],d=t.pads[t.pads.length/2-1],p=t.pads[t.pads.length-1],f=!!(d+p);a.push({type:12,data:o},{type:12,data:u},{type:12,data:d},{type:12,data:p}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let h=!1;if(t.kernelShape.length===2){let m=t.kernelShape[t.kernelShape.length-2],g=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];h=!!(b+x),a.push({type:12,data:m},{type:12,data:g},{type:12,data:b},{type:12,data:x}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,s,!0,f,h]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=B.computeStrides(t.kernelShape);a.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((d,p)=>d+p);return[a,s,!!u,!1,!1]}},vo=(e,t,r,n,i,a,s,o,u,d,p,f)=>{let h=i.format==="NHWC",m=t.type.value,g=te("output",t.type.tensor,n);if(i.kernelShape.length<=2){let b="",x="",w="",_=r-(h?2:1);if(p?b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${_}] < 0 || xIndices[${_}]
                      >= uniforms.x_shape[${_}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`:b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`,i.kernelShape.length===2){let k=r-(h?3:2);f?x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${k}] < 0 || xIndices[${k}] >= uniforms.x_shape[${k}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                `,w=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,g)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${g.offsetToIndices("global_idx")};
              var xIndices = ${g.offsetToIndices("global_idx")};

              var value = ${m}(${o});
              var pad = 0;
              ${x}
              ${b}
              ${w}
              ${s}

              output[global_idx] = value;
            }`}else{if(h)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=i.kernelShape.length,x=i.pads.length,w="";return d?w=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${a}
              }`:w=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${a}
            `,`
            ${e.registerUniforms(u).declareVariables(t,g)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${g.offsetToIndices("global_idx")};
              var xIndices = ${g.offsetToIndices("global_idx")};

              var offsets: array<u32, ${b}>;

              var value = ${m}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${b-1}u; j++) {
                  offsets[j] = offset / ${re("uniforms.kernelStrides","j",b)};
                  offset -= offsets[j] * ${re("uniforms.kernelStrides","j",b)};
                }
                offsets[${b-1}] = offset;

                isPad = false;
                for (var j = ${r-b}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${re("uniforms.strides",`j - ${r-b}u`,b)}
                    + offsets[j - ${r-b}u] - ${re("uniforms.pads","j - 2u",x)};
                  ${w}
              }
              ${s}

              output[global_idx] = value;
            }`}},_o=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Jf=e=>`${_o(e)};${e.countIncludePad}`,eh=e=>`${_o(e)};${e.storageOrder};${e.dilations}`,wo=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),bo=(e,t,r,n)=>{let[i,a]=go(t,n,r),s=N("x",t.dataType,t.dims.length),o=s.type.value,u="value += x_val;",d="";i.countIncludePad?d+=`value /= ${o}(uniforms.kernelSize);`:d+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[p,f,h,m,g]=yo(a,i);p.push(...ne(t.dims,a));let b=["rank"];return{name:e,shaderCache:{hint:`${n.cacheKey};${h};${m};${g}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(B.size(a)/64)},programUniforms:p}),getShaderSource:x=>vo(x,s,t.dims.length,a.length,i,u,d,0,f,h,m,g)}},Uy=e=>{let t=e.count_include_pad!==0,r=wo(e);if(r.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let n={countIncludePad:t,...r,cacheKey:""};return{...n,cacheKey:Jf(n)}},qy=(e,t)=>{Jn(e.inputs),e.compute(bo("AveragePool",e.inputs[0],!1,t))},$o={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Wy=e=>{let t=e.format;return{format:t,...$o,cacheKey:t}},Fy=(e,t)=>{Jn(e.inputs),e.compute(bo("GlobalAveragePool",e.inputs[0],!0,t))},xo=(e,t,r,n)=>{let[i,a]=go(t,n,r),s=`
      value = max(x_val, value);
    `,o="",u=N("x",t.dataType,t.dims.length),d=["rank"],[p,f,h,m,g]=yo(a,i);return p.push(...ne(t.dims,a)),{name:e,shaderCache:{hint:`${n.cacheKey};${h};${m};${g}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(B.size(a)/64)},programUniforms:p}),getShaderSource:b=>vo(b,u,t.dims.length,a.length,i,s,o,t.dataType===10?-65504:-1e5,f,h,m,g)}},Gy=(e,t)=>{Jn(e.inputs),e.compute(xo("MaxPool",e.inputs[0],!1,t))},Hy=e=>{let t=e.storage_order,r=e.dilations,n=wo(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let i={storageOrder:t,dilations:r,...n,cacheKey:""};return{...i,cacheKey:eh(i)}},Vy=e=>{let t=e.format;return{format:t,...$o,cacheKey:t}},jy=(e,t)=>{Jn(e.inputs),e.compute(xo("GlobalMaxPool",e.inputs[0],!0,t))}}),th,rh,Ky,Zy,P$=F(()=>{"use strict";ae(),oe(),Ge(),le(),th=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,n)=>r===e[2].dims[n]).reduce((r,n)=>r&&n,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((i,a)=>a===t.axis||i===e[0].dims[a]).reduce((i,a)=>i&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],n=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/n)||t.blockSize>Math.ceil(r/(n-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},rh=(e,t)=>{let r=B.normalizeAxis(t.axis,e[0].dims.length),n=e[0].dataType,i=n===3,a=e[0].dims,s=e[1].dataType,o=B.size(a),u=n===3||n===2,d=u?[Math.ceil(B.size(e[0].dims)/4)]:e[0].dims,p=e[1].dims,f=e.length>2?e[2]:void 0,h=f?u?[Math.ceil(B.size(f.dims)/4)]:f.dims:void 0,m=p.length===0||p.length===1&&p[0]===1,g=m===!1&&p.length===1,b=We(o),x=m&&(!u||b===4),w=x?b:1,_=x&&!u?b:1,k=N("input",u?12:n,d.length,_),I=N("scale",s,p.length),E=f?N("zero_point",u?12:n,h.length):void 0,T=te("output",s,a.length,w),A=[k,I];E&&A.push(E);let $=[d,p];f&&$.push(h);let M=[{type:12,data:o/w},{type:12,data:r},{type:12,data:t.blockSize},...ne(...$,a)],P=H=>{let W=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${H.registerUniforms(W).declareVariables(...A,T)}
      ${H.mainStart()}
          ${H.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${T.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${k.getByOffset("global_idx / 4")};
            let x_vec = ${i?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${w===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${k.getByOffset("global_idx")};`};

          // Set scale input
          ${m?`let scale_value= ${I.getByOffset("0")}`:g?`
            let scale_index = ${T.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${I.getByOffset("scale_index")};`:`
            var scale_indices: ${I.type.indices} = output_indices;
            let index = ${I.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${I.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${I.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${E?m?u?`
                let zero_point_input = ${E.getByOffset("0")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${E.getByOffset("0")}`:g?u?`
                let zero_point_index = ${T.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${E.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${T.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${E.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${I.indicesToOffset("scale_indices")};
                let zero_point_input = ${E.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${E.getByIndices("scale_indices")};`:`let zero_point_value = ${u?i?"i32":"u32":k.type.value}(0);`};
      // Compute and write output
      ${T.setByOffset("global_idx",`${T.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:E?["rank","rank","rank"]:["rank","rank"]},getShaderSource:P,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:Math.ceil(o/w/64),y:1,z:1},programUniforms:M})}},Ky=(e,t)=>{th(e.inputs,t),e.compute(rh(e.inputs,t))},Zy=e=>Se({axis:e.axis,blockSize:e.blockSize})}),nh,ih,Qy,L$=F(()=>{"use strict";wt(),ae(),le(),nh=(e,t,r)=>{let n=e===t,i=e<t&&r<0,a=e>t&&r>0;if(n||i||a)throw new Error("Range these inputs' contents are invalid.")},ih=(e,t,r,n)=>{let i=Math.abs(Math.ceil((t-e)/r)),a=[i],s=i,o=[{type:12,data:s},{type:n,data:e},{type:n,data:r},...ne(a)],u=d=>{let p=te("output",n,a.length),f=p.type.value,h=[{name:"outputSize",type:"u32"},{name:"start",type:f},{name:"delta",type:f}];return`
        ${d.registerUniforms(h).declareVariables(p)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${f}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${n}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},Qy=e=>{let t=0,r=0,n=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],n=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],n=e.inputs[2].getFloat32Array()[0]),Oe.webgpu.validateInputContent&&nh(t,r,n),e.compute(ih(t,r,n,e.inputs[0].dataType),{inputs:[]})}}),ah,sh,Xy,Yy,U$=F(()=>{"use strict";ae(),oe(),Ge(),le(),ah=(e,t,r,n)=>{if(e!=="none"&&n!=="i32"&&n!=="u32"&&n!=="f32")throw new Error(`Input ${n} is not supported with reduction ${e}.`);let i=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return n==="i32"||n==="u32"?`atomicAdd(&${t}, bitcast<${n}>(${r}));`:`
              ${i}bitcast<${n}>(oldValue) + (${r})${a}`;case"max":return n==="i32"||n==="u32"?`atomicMax(&${t}, bitcast<${n}>(${r}));`:`
                ${i}max(bitcast<f32>(oldValue), (${r}))${a}`;case"min":return n==="i32"||n==="u32"?`atomicMin(&${t}, bitcast<${n}>(${r}));`:`${i}min(bitcast<${n}>(oldValue), (${r}))${a}`;case"mul":return`${i}(bitcast<${n}>(oldValue) * (${r}))${a}`;default:throw new Error(`Reduction ${e} is not supported.`)}},sh=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r,a=1,s=Math.ceil(B.sizeToDimension(n,n.length-1)/a),o=n[n.length-1],u=B.sizeFromDimension(r,o),d=[{type:12,data:s},{type:12,data:o},{type:12,data:u},...ne(e[1].dims,e[2].dims,i)],p=f=>{let h=N("indices",e[1].dataType,e[1].dims.length),m=N("updates",e[2].dataType,e[2].dims.length,a),g=t.reduction!=="none"&&t.reduction!==""?xg("output",e[0].dataType,i.length):te("output",e[0].dataType,i.length,a);return`
      ${f.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(h,m,g)}
      ${f.mainStart()}
        ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${ah(t.reduction,"output[data_offset + i]","value",g.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:p}},Xy=e=>Se({reduction:e.reduction}),Yy=(e,t)=>{e.compute(sh(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),oh,uh,lh,So,dh,ch,ph,fh,hh,mh,gh,yh,Eo,vh,_h,wh,bh,$h,Jy,e1,q$=F(()=>{"use strict";ae(),oe(),Ge(),le(),oh=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},uh=(e,t,r)=>{t.every(i=>i>=0&&i<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let n=new Array(r).fill(1);return t.forEach((i,a)=>n[i]=e[a]),n},lh=(e,t,r,n,i,a)=>{let[s,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],d=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(p=>a.push(p));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(p=>n.push(p)),n.length!==0&&n.length!==d&&r>=18&&n.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");oh(n,t),t.axes.length>0&&uh(n,t.axes,d).forEach((p,f)=>n[f]=p)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(p=>i.push(Number(p))),i.length!==0&&i.length!==d&&r>=18&&i.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof n<"u"&&typeof i<"u"&&n.length>0&&i.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},So=(e,t,r,n)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${n}(big / (${r}));
  let fract = ${n}(big % (${r})) / ${n}(${r});
  return whole + fract;
`,dh=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${So("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${So("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",ch=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",ph=(e,t,r)=>{let n=new Array(r).fill(0).concat(new Array(r).fill(1)),i=e.length===0?n:e.slice();return t.length>0?(t.forEach((a,s)=>{n[a]=i[s],n[s+r]=i[t.length+s]}),n):i},fh=(e,t,r,n)=>{let i=[];if(r.length>0)if(n.length>0){if(e.forEach(a=>i.push(a)),Math.max(...n)>e.length)throw new Error("axes is out of bound");n.forEach((a,s)=>i[a]=r[s])}else r.forEach(a=>i.push(a));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");i=e.map((a,s)=>Math.round(a*t[s]))}return i},hh=(e,t,r)=>{let n=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(a=>t[a]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(a=>t[a]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return r.axes.length>0?(r.axes.forEach(a=>t[a]=n),r.axes.forEach(a=>i[a]=Math.round(e[a]*t[a]))):(t.fill(n,0,t.length),i.forEach((a,s)=>i[s]=Math.round(a*t[s]))),i},mh=(e,t,r,n,i)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${re("uniforms.scales","i",n)};
        var roi_low = ${re("uniforms.roi","i",i)};
        var roi_hi = ${re("uniforms.roi",`i + ${t.length}`,i)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${re("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${re("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,gh=(e,t,r,n,i,a,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${re("uniforms.scales","i",i)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${re("uniforms.roi","i",a)};
          var roi_hi = ${re("uniforms.roi",`i + ${r.length}`,a)};
          var input_shape_i = ${re("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${re("uniforms.output_shape","i",n.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,yh=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${re("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Eo=(e,t,r,n)=>e.rank>n?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",vh=(e,t,r,n,i)=>{let[a,s,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${Eo(e,u,a,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${s}];
      var col:${d} = originalIndices[${o}];
      ${n?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${i};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${a}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},_h=(e,t,r,n,i,a,s,o,u,d)=>{let p=r.length===2,f=!0,[h,m]=p?[0,1]:f?[2,3]:[1,2],g=e.type.value,b=x=>{let w=x===h?"row":"col";return`
      fn ${w}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${g} {
        var output_index = ${t.indicesGet("output_indices",x)};
        var originalIdx: ${g} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[x]},
        ${n[x]}, ${r[x]}, ${a[x]}, ${a[x]} + ${r.length});
        var fractOriginalIdx: ${g} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[x]} - 1))) {
          return ${u};
        }
        var data: array<${g}, 4> = array<${g}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${w}: ${g} = originalIdx + ${g}(i);
          if (${w} < 0 || ${w} >= ${r[x]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${w} = max(0, min(${w}, ${r[x]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",x,`u32(${w})`)};
          data[i + 1] = ${x===h?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${b(h)};
    ${b(m)};
  fn getCubicInterpolationCoefs(s: ${g}) -> array<${g}, 4> {
    var absS = abs(s);
    var coeffs: array<${g}, 4> = array<${g}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${g} = 1.0 - absS;
    var twoMinusAbsS: ${g} = 2.0 - absS;
    var onePlusAbsS: ${g} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${g}, 4>, coefs: array<${g}, 4>) -> ${g} {
    var coefsSum: ${g} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${g} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},wh=(e,t,r,n,i)=>{let[a,s,o,u,d]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${Eo(e,d,a,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${p} = originalIndices[${s}];
      var height:${p} = originalIndices[${o}];
      var width:${p} = originalIndices[${u}];
      ${n?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[u]} - 1)) {
      return ${i};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${a}])`:"0"};

      var x111: ${p} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${p} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${p} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${p} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${p} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${p} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${p} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${p} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${p} = abs(depth - ${p}(depth1));
      var dx2: ${p} = abs(${p}(depth2) - depth);
      var dy1: ${p} = abs(height - ${p}(height1));
      var dy2: ${p} = abs(${p}(height2) - height);
      var dz1: ${p} = abs(width - ${p}(width1));
      var dz2: ${p} = abs(${p}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},bh=(e,t,r,n,i,a)=>{let s=e.dims,o=ph(a,t.axes,s.length),u=fh(s,n,i,t.axes),d=n.slice();n.length===0&&(d=s.map((_,k)=>_===0?1:u[k]/_),t.keepAspectRatioPolicy!=="stretch"&&(u=hh(s,d,t)));let p=te("output",e.dataType,u.length),f=N("input",e.dataType,s.length),h=B.size(u),m=s.length===u.length&&s.every((_,k)=>_===u[k]),g=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,x=f.type.value,w=_=>`
      ${m?"":`
      ${dh(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${yh(f,s)};
              ${ch(t.nearestMode,r,x)};
              ${gh(f,p,s,u,d.length,o.length,g)};
              `;case"linear":return`
              ${mh(p,s,u,d.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${vh(f,p,s,g,b)}`;if(s.length===3||s.length===5)return`${wh(f,p,s,g,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${_h(f,p,s,u,d,o,t.cubicCoeffA,g,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${_.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",o.length).declareVariables(f,p)}
      ${_.mainStart()}
        ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${m?"output[global_idx] = input[global_idx];":`
        let output_indices = ${p.offsetToIndices("global_idx")};
        var input_indices: ${f.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${f.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${d.length>0?t.mode==="cubic"?d:d.length:""}|${i.length>0?i:""}|${o.length>0?o:""}|${m}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},{type:1,data:d},{type:1,data:o},...ne(s,u)]})}},$h=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},Jy=(e,t)=>{let r=[],n=[],i=[],a=$h(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");lh(e.inputs,t,a,r,n,i),e.compute(bh(e.inputs[0],t,a,r,n,i),{inputs:[0]})},e1=e=>{let t=e.antialias,r=e.axes,n=e.coordinateTransformMode,i=e.cubicCoeffA,a=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,d=e.nearestMode===""?"simple":e.nearestMode;return Se({antialias:t,axes:r,coordinateTransformMode:n,cubicCoeffA:i,excludeOutside:a,extrapolationValue:s,keepAspectRatioPolicy:o,mode:u,nearestMode:d})}}),xh,Sh,t1,W$=F(()=>{"use strict";ae(),oe(),le(),xh=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],n=e[2];if(t.dataType!==r.dataType||t.dataType!==n.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let i=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==i)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(n.dims.length!==1)throw new Error("Gamma must be 1D");if(n.dims[n.dims.length-1]!==i)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Bias must have the same hidden size as input")}},Sh=(e,t,r,n)=>{let i=t.simplified,a=e[0].dims,s=B.size(a),o=a,u=s,d=a.slice(-1)[0],p=n?a.slice(0,-1).concat(1):[],f=!i&&e.length>3,h=e.length>4,m=n&&r>1,g=n&&r>2,b=r>3,x=64,w=We(d),_=[{type:12,data:u},{type:12,data:w},{type:12,data:d},{type:1,data:t.epsilon}],k=E=>{let T=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],A=[N("x",e[0].dataType,e[0].dims,w),N("skip",e[1].dataType,e[1].dims,w),N("gamma",e[2].dataType,e[2].dims,w)];f&&A.push(N("beta",e[3].dataType,e[3].dims,w)),h&&A.push(N("bias",e[4].dataType,e[4].dims,w)),A.push(te("output",e[0].dataType,o,w)),m&&A.push(te("mean_output",1,p)),g&&A.push(te("inv_std_output",1,p)),b&&A.push(te("input_skip_bias_sum",e[0].dataType,o,w));let $=Ze(e[0].dataType),M=Ze(1,w);return`

      ${E.registerUniforms(T).declareVariables(...A)}
      var<workgroup> sum_shared : array<${M}, ${x}>;
      var<workgroup> sum_squared_shared : array<${M}, ${x}>;

      ${E.mainStart([x,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${x};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${x};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${x-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${h?"bias[offset1d + i]":$+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${gn($,w,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${x};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Ar("sum",w)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Ar("square_sum",w)} / f32(uniforms.hidden_size) ${i?"":"- mean * mean"} + uniforms.epsilon);
        ${m?"mean_output[global_idx] = mean;":""}
        ${g?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?"":`- ${$}(mean)`}) *
            ${$}(inv_std_dev) * gamma[offset1d + i]
            ${f?"+ beta[offset1d + i]":""};
        }
      }`},I=[{dims:o,dataType:e[0].dataType}];return r>1&&I.push({dims:p,dataType:1}),r>2&&I.push({dims:p,dataType:1}),r>3&&I.push({dims:a,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${w};${m};${g};${b}`,inputDependencies:e.map((E,T)=>"type")},getShaderSource:k,getRunData:()=>({outputs:I,dispatchGroup:{x:Math.ceil(u/d)},programUniforms:_})}},t1=(e,t)=>{xh(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Sh(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Eh,ei,Ih,Io,kh,Th,r1,n1,F$=F(()=>{"use strict";ae(),oe(),Ge(),le(),Eh=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,n)=>{if(e[n+1].dataType!==6&&e[n+1].dataType!==7)throw new Error(`Input ${n} must be an array of int32 or int64`)})},ei=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(n=>r.push(Number(n)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(n=>r.push(Number(n)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Ih=(e,t)=>{if(e.length>1){let r=ei(e,1),n=ei(e,2),i=ei(e,3);return i.length===0&&(i=[...Array(e[0].dims.length).keys()]),Se({starts:r,ends:n,axes:i})}else return t},Io=(e,t,r,n,i)=>{let a=e;return e<0&&(a+=r[n[t]]),i[t]<0?Math.max(0,Math.min(a,r[n[t]]-1)):Math.max(0,Math.min(a,r[n[t]]))},kh=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${re("uniforms.input_shape","i",r.length)};
            let steps_i = ${re("uniforms.steps","i",r.length)};
            let signs_i = ${re("uniforms.signs","i",r.length)};
            let starts_i = ${re("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Th=(e,t)=>{let r=e[0].dims,n=B.size(r),i=t.axes.length>0?B.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],a=ei(e,4);a.forEach(w=>w!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(i.length).fill(1));let s=t.starts.map((w,_)=>Io(w,_,r,i,a)),o=t.ends.map((w,_)=>Io(w,_,r,i,a));if(i.length!==s.length||i.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(i.length!==r.length)for(let w=0;w<r.length;++w)i.includes(w)||(s.splice(w,0,0),o.splice(w,0,r[w]),a.splice(w,0,1));let u=a.map(w=>Math.sign(w));a.forEach((w,_,k)=>{if(w<0){let I=(o[_]-s[_])/w,E=s[_],T=E+I*a[_];s[_]=T,o[_]=E,k[_]=-w}});let d=r.slice(0);i.forEach((w,_)=>{d[w]=Math.ceil((o[w]-s[w])/a[w])});let p={dims:d,dataType:e[0].dataType},f=te("output",e[0].dataType,d.length),h=N("input",e[0].dataType,e[0].dims.length),m=B.size(d),g=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:a.length}],b=[{type:12,data:m},{type:12,data:s},{type:6,data:u},{type:12,data:a},...ne(e[0].dims,d)],x=w=>`
      ${w.registerUniforms(g).declareVariables(h,f)}
        ${kh(h,f,r)}
        ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${f.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${f.setByOffset("global_idx",h.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${s.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[p],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:b})}},r1=(e,t)=>{Eh(e.inputs,t);let r=Ih(e.inputs,t);e.compute(Th(e.inputs,r),{inputs:[0]})},n1=e=>{let t=e.starts,r=e.ends,n=e.axes;return Se({starts:t,ends:r,axes:n})}}),Ch,Ah,i1,a1,G$=F(()=>{"use strict";ae(),oe(),Ge(),Br(),le(),Ch=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Ah=(e,t)=>{let r=e.inputs[0],n=r.dims,i=B.size(n),a=n.length,s=B.normalizeAxis(t.axis,a),o=s<n.length-1,u,d=[];o?(d=Array.from({length:a},(A,$)=>$),d[s]=a-1,d[a-1]=s,u=e.compute(gt(r,d),{inputs:[r],outputs:[-1]})[0]):u=r;let p=u.dims,f=p[a-1],h=i/f,m=We(f),g=f/m,b=64;h===1&&(b=256);let x=(A,$)=>$===4?`max(max(${A}.x, ${A}.y), max(${A}.z, ${A}.w))`:$===2?`max(${A}.x, ${A}.y)`:$===3?`max(max(${A}.x, ${A}.y), ${A}.z)`:A,w=N("x",u.dataType,u.dims,m),_=te("result",u.dataType,u.dims,m),k=w.type.value,I=Ze(u.dataType)==="f32"?`var threadMax = ${k}(-3.4028234663852886e+38f);`:`var threadMax = ${k}(-65504.0h);`,E=A=>`
      var<workgroup> rowMaxShared : ${k};
      var<workgroup> rowSumShared : ${k};
      var<workgroup> threadShared : array<${k}, ${b}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${k} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${k}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${A.registerUniform("packedCols","i32").declareVariables(w,_)}
      ${A.mainStart(b)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${b};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${I}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${k}(${x("threadShared[0]",m)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${k}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${k}(${Ar("threadShared[0]",m)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${k}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,T=e.compute({name:"Softmax",shaderCache:{hint:`${m};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:p,dataType:u.dataType}],dispatchGroup:{x:h},programUniforms:[{type:6,data:g}]}),getShaderSource:E},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(gt(T,d),{inputs:[T]})},i1=(e,t)=>{Ch(e.inputs),Ah(e,t)},a1=e=>Se({axis:e.axis})}),ko,zh,Oh,Bh,s1,H$=F(()=>{"use strict";ae(),oe(),le(),ko=e=>Array.from(e.getBigInt64Array(),Number),zh=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(ko(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Oh=(e,t)=>{let r=[];for(let n=0;n<e.length;++n)r.push(e[n]*t[n]);return r},Bh=(e,t)=>{let r=e[0].dims,n=t??ko(e[1]),i=Oh(r,n),a=B.size(i),s=e[0].dataType,o=N("input",s,r.length),u=te("output",s,i.length),d=p=>`
      const inputShape = ${o.indices(...r)};
      ${p.registerUniform("output_size","u32").declareVariables(o,u)}
      ${p.mainStart()}
      ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${n}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...ne(e[0].dims,i)]}),getShaderSource:d}},s1=e=>{zh(e.inputs),e.compute(Bh(e.inputs),{inputs:[0]})}}),Mh,Rh,o1,V$=F(()=>{"use strict";ae(),oe(),le(),Mh=(e,t,r,n,i)=>{let a=te("output_data",i,r.length,4),s=N("a_data",t[1].dataType,t[1].dims.length,4),o=N("b_data",t[2].dataType,t[2].dims.length,4),u=N("c_data",t[0].dataType,t[0].dims.length,4),d,p=(f,h,m)=>`select(${h}, ${f}, ${m})`;if(!n)d=a.setByOffset("global_idx",p(s.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let f=(h,m,g="")=>{let b=`a_data[index_a${m}][component_a${m}]`,x=`b_data[index_b${m}][component_b${m}]`,w=`bool(c_data[index_c${m}] & (0xffu << (component_c${m} * 8)))`;return`
            let output_indices${m} = ${a.offsetToIndices(`global_idx * 4u + ${m}u`)};
            let offset_a${m} = ${s.broadcastedIndicesToOffset(`output_indices${m}`,a)};
            let offset_b${m} = ${o.broadcastedIndicesToOffset(`output_indices${m}`,a)};
            let offset_c${m} = ${u.broadcastedIndicesToOffset(`output_indices${m}`,a)};
            let index_a${m} = offset_a${m} / 4u;
            let index_b${m} = offset_b${m} / 4u;
            let index_c${m} = offset_c${m} / 4u;
            let component_a${m} = offset_a${m} % 4u;
            let component_b${m} = offset_b${m} % 4u;
            let component_c${m} = offset_c${m} % 4u;
            ${h}[${m}] = ${g}(${p(b,x,w)});
          `};i===9?d=`
            var data = vec4<u32>(0);
            ${f("data",0,"u32")}
            ${f("data",1,"u32")}
            ${f("data",2,"u32")}
            ${f("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${f("output_data[global_idx]",0)}
            ${f("output_data[global_idx]",1)}
            ${f("output_data[global_idx]",2)}
            ${f("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,s,o,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},Rh=e=>{let t=e[1].dims,r=e[2].dims,n=e[0].dims,i=e[1].dataType,a=!(B.areEqual(t,r)&&B.areEqual(r,n)),s=t,o=B.size(t);if(a){let d=xn.calcShape(xn.calcShape(t,r,!1),n,!1);if(!d)throw new Error("Can't perform where op on the given tensors");s=d,o=B.size(s)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>Mh(d,e,s,a,i),getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...ne(n,t,r,s)]})}},o1=e=>{e.compute(Rh(e.inputs))}}),u1,j$=F(()=>{"use strict";s$(),Gu(),o$(),u$(),l$(),d$(),c$(),g$(),v$(),_$(),w$(),b$(),$$(),x$(),S$(),E$(),I$(),k$(),T$(),C$(),A$(),z$(),O$(),B$(),M$(),R$(),ky(),D$(),N$(),P$(),L$(),U$(),Fu(),q$(),Oy(),W$(),F$(),G$(),Ay(),H$(),Br(),Hu(),V$(),u1=new Map([["Abs",[Yg]],["Acos",[Jg]],["Acosh",[e0]],["Add",[R0]],["ArgMax",[Kg,Vo]],["ArgMin",[jg,Vo]],["Asin",[t0]],["Asinh",[r0]],["Atan",[n0]],["Atanh",[i0]],["Attention",[Zg]],["AveragePool",[qy,Uy]],["BatchNormalization",[Qg]],["BiasAdd",[Xg]],["BiasSplitGelu",[M0]],["Cast",[s0,a0]],["Ceil",[u0]],["Clip",[o0]],["Concat",[H0,V0]],["Conv",[Yo,Xo]],["ConvTranspose",[ry,ty]],["Cos",[l0]],["Cosh",[d0]],["CumSum",[ny,iy]],["DepthToSpace",[ay,sy]],["DequantizeLinear",[Ky,Zy]],["DFT",[oy,uy]],["Div",[D0]],["Einsum",[ly,dy]],["Elu",[c0,si]],["Equal",[N0]],["Erf",[p0]],["Exp",[f0]],["Expand",[cy]],["FastGelu",[py]],["Floor",[h0]],["FusedConv",[Yo,Xo]],["Gather",[hy,fy]],["GatherElements",[wy,_y]],["GatherBlockQuantized",[yy,vy]],["GatherND",[my,gy]],["Gelu",[m0]],["Gemm",[$y,by]],["GlobalAveragePool",[Fy,Wy]],["GlobalMaxPool",[jy,Vy]],["Greater",[q0]],["GreaterOrEqual",[F0]],["GridSample",[xy,Sy]],["GroupQueryAttention",[By]],["HardSigmoid",[x0,$0]],["HardSwish",[S0]],["InstanceNormalization",[My]],["LayerNormalization",[Ry]],["LeakyRelu",[g0,si]],["Less",[W0]],["LessOrEqual",[G0]],["Log",[O0]],["MatMul",[Dy]],["MatMulNBits",[Ny,Py]],["MaxPool",[Gy,Hy]],["Mul",[P0]],["MultiHeadAttention",[Iy,Ey]],["Neg",[v0]],["Not",[y0]],["Pad",[Ly]],["Pow",[L0]],["QuickGelu",[B0,si]],["Range",[Qy]],["Reciprocal",[_0]],["ReduceMin",[Wg]],["ReduceMean",[Ng]],["ReduceMax",[qg]],["ReduceSum",[Gg]],["ReduceProd",[Fg]],["ReduceL1",[Pg]],["ReduceL2",[Lg]],["ReduceLogSum",[Vg]],["ReduceLogSumExp",[Ug]],["ReduceSumSquare",[Hg]],["Relu",[w0]],["Resize",[Jy,e1]],["RotaryEmbedding",[zy]],["ScatterND",[Yy,Xy]],["Sigmoid",[b0]],["Sin",[E0]],["Sinh",[I0]],["Slice",[r1,n1]],["SkipLayerNormalization",[t1]],["Split",[Ty,Cy]],["Sqrt",[k0]],["Softmax",[i1,a1]],["Sub",[U0]],["Tan",[T0]],["Tanh",[C0]],["ThresholdedRelu",[z0,si]],["Tile",[s1]],["Transpose",[Eg,Ig]],["Where",[o1]]])}),l1,K$=F(()=>{"use strict";wt(),mr(),le(),l1=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,n,i){kt(e.programInfo.name);let a=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let d of t)o.push({binding:o.length,resource:{buffer:d.buffer}});for(let d of r)o.push({binding:o.length,resource:{buffer:d.buffer}});i&&o.push({binding:o.length,resource:i});let u=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:n};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}s.setPipeline(e.computePipeline),s.setBindGroup(0,u),s.dispatchWorkgroups(...n),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),mt(e.programInfo.name)}dispose(){}build(e,t){kt(e.name);let r=this.backend.device,n=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{r.features.has(d.feature)&&n.push(`enable ${d.extension};`)});let i=Sg(t,this.backend.device.limits),a=e.getShaderSource(i),s=`${n.join(`
`)}
${i.additionalImplementations}
${a}`,o=r.createShaderModule({code:s,label:e.name});we("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return mt(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,n=typeof e=="number"?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&r<=i&&n<=i)return[t,r,n];let a=t*r*n,s=Math.ceil(Math.sqrt(a));if(s>i){if(s=Math.ceil(Math.cbrt(a)),s>i)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),d1={};Bn(d1,{WebGpuBackend:()=>c1});var Dh,Nh,Ph,c1,Z$=F(()=>{"use strict";wt(),ae(),mr(),_g(),i$(),j$(),K$(),Dh=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let n=0;n<e.length;++n){let i=e[n].dataType;switch(t[n]){case"none":{r.push("");break}case"type":{r.push(`${i}`);break}case"rank":{let a=e[n].dims.length;r.push(`${i};${a}`);break}case"dims":{let a=e[n].dims.join(",");r.push(`${i};${a}`);break}default:throw new Error(`unsupported input dependency: ${t[n]}`)}}return r.join("|")},Nh=(e,t,r)=>{let n=e.name;return e.shaderCache?.hint&&(n+="["+e.shaderCache.hint+"]"),n+=":"+r+`:${Dh(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,n},Ph=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},c1=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],n={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},i=o=>t.features.has(o)&&r.push(o)&&!0;i("chromium-experimental-timestamp-query-inside-passes")||i("timestamp-query"),i("shader-f16"),i("subgroups"),this.device=await t.requestDevice(n);let a=t,s=t.info??(typeof a.requestAdapterInfo=="function"?await a.requestAdapterInfo():void 0);this.adapterInfo=new Ph(s),this.gpuDataManager=$g(this),this.programManager=new l1(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Lu(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;kt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let n=0;n<t.length/2;n++){let i=r[n],a=i.kernelId,s=this.kernels.get(a),o=s.kernelType,u=s.kernelName,d=i.programName,p=i.inputTensorViews,f=i.outputTensorViews,h=t[n*2],m=t[n*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=h);let g=Number(h-this.queryTimeBase),b=Number(m-this.queryTimeBase);if(!Number.isSafeInteger(g)||!Number.isSafeInteger(b))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:p.map(x=>({dims:x.dims,dataType:sr(x.dataType)})),outputsMetadata:f.map(x=>({dims:x.dims,dataType:sr(x.dataType)})),kernelId:a,kernelType:o,kernelName:u,programName:d,startTime:g,endTime:b});else{let x="";p.forEach((_,k)=>{x+=`input[${k}]: [${_.dims}] | ${sr(_.dataType)}, `});let w="";f.forEach((_,k)=>{w+=`output[${k}]: [${_.dims}] | ${sr(_.dataType)}, `}),console.log(`[profiling] kernel "${a}|${o}|${u}|${d}" ${x}${w}start time: ${g} ns, execution time: ${b-g} ns`)}$a("GPU",`${d}::${h}::${m}`)}e.unmap(),this.pendingQueries.delete(e)}),mt()}run(e,t,r,n,i,a){kt(e.name);let s=[];for(let _=0;_<t.length;++_){let k=t[_].data;if(k===0)continue;let I=this.gpuDataManager.get(k);if(!I)throw new Error(`no GPU data for input: ${k}`);s.push(I)}let{outputs:o,dispatchGroup:u,programUniforms:d}=e.getRunData(t),p=r.length===0?o.map((_,k)=>k):r;if(p.length!==o.length)throw new Error(`Output size ${p.length} must be equal to ${o.length}.`);let f=[],h=[];for(let _=0;_<o.length;++_){if(!Number.isInteger(p[_])||p[_]<-3||p[_]>=a)throw new Error(`Invalid output index: ${p[_]}`);if(p[_]===-3)continue;let k=p[_]===-1,I=p[_]===-2,E=k||I?i(o[_].dataType,o[_].dims):n(p[_],o[_].dataType,o[_].dims);if(f.push(E),E.data===0)continue;let T=this.gpuDataManager.get(E.data);if(!T)throw new Error(`no GPU data for output: ${E.data}`);if(k&&this.temporaryData.push(T),I){let A=this.kernelPersistentData.get(this.currentKernelId);A||(A=[],this.kernelPersistentData.set(this.currentKernelId,A)),A.push(T)}h.push(T)}if(s.length!==t.length||h.length!==f.length){if(h.length===0)return mt(e.name),f;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let m;if(d){let _=0,k=[];d.forEach(A=>{let $=typeof A.data=="number"?[A.data]:A.data;if($.length===0)return;let M=A.type===10?2:4,P,H;A.type===10?(H=$.length>4?16:$.length>2?8:$.length*M,P=$.length>4?16:M*$.length):(H=$.length<=2?$.length*M:16,P=16),_=Math.ceil(_/H)*H,k.push(_);let W=A.type===10?8:4;_+=$.length>4?Math.ceil($.length/W)*P:$.length*M});let I=16;_=Math.ceil(_/I)*I;let E=new ArrayBuffer(_);d.forEach((A,$)=>{let M=k[$],P=typeof A.data=="number"?[A.data]:A.data;if(A.type===6)new Int32Array(E,M,P.length).set(P);else if(A.type===12)new Uint32Array(E,M,P.length).set(P);else if(A.type===10)new Uint16Array(E,M,P.length).set(P);else if(A.type===1)new Float32Array(E,M,P.length).set(P);else throw new Error(`Unsupported uniform type: ${sr(A.type)}`)});let T=this.gpuDataManager.create(_,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(T.buffer,0,E,0,_),this.gpuDataManager.release(T.id),m={offset:0,size:_,buffer:T.buffer}}let g=this.programManager.normalizeDispatchGroupSize(u),b=g[1]===1&&g[2]===1,x=Nh(e,t,b),w=this.programManager.getArtifact(x);if(w||(w=this.programManager.build(e,g),this.programManager.setArtifact(x,w),we("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),d&&w.uniformVariablesInfo){if(d.length!==w.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${w.uniformVariablesInfo.length}, got ${d.length} in program "${w.programInfo.name}".`);for(let _=0;_<d.length;_++){let k=d[_],I=k.type,E=typeof k.data=="number"?1:k.data.length,[T,A]=w.uniformVariablesInfo[_];if(I!==T||E!==A)throw new Error(`Uniform variable ${_} mismatch: expect type ${T} with size ${A}, got type ${I} with size ${E} in program "${w.programInfo.name}".`)}}if(we("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${g[0]}x${g[1]}x${g[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let _={kernelId:this.currentKernelId,programName:w.programInfo.name,inputTensorViews:t,outputTensorViews:f};this.pendingKernels.push(_),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(_)}return this.programManager.run(w,s,h,g,m),mt(e.name),f}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,n){let i=u1.get(e);if(!i)throw new Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:n,kernelEntry:i[0],attributes:[i[1],r]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let n=this.kernels.get(e);if(!n)throw new Error(`kernel not created: ${e}`);let i=n.kernelType,a=n.kernelName,s=n.kernelEntry,o=n.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${i}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),we("info",()=>`[WebGPU] Start to run kernel "[${i}] ${a}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(d){return r.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${a}" failed. ${d}`)),1}finally{u&&r.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${i}] ${a}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,n){let i=this.sessionExternalDataMapping.get(e);i||(i=new Map,this.sessionExternalDataMapping.set(e,i));let a=i.get(t),s=this.gpuDataManager.registerExternalBuffer(r,n,a);return i.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let n=await Fo(this,e,t);return Uu(n.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){we("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){we("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){we("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let n=0;n<r;n++){let i=this.getComputePassEncoder(),a=e[n];this.writeTimestamp(this.pendingDispatchNumber*2),i.setPipeline(a.computePipeline),i.setBindGroup(0,a.bindGroup),i.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[n]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),p1={};Bn(p1,{init:()=>f1});var la,Lh,f1,Q$=F(()=>{"use strict";ae(),mr(),oe(),n$(),la=class h1{constructor(t,r,n,i){this.module=t,this.dataType=r,this.data=n,this.dims=i}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=B.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=B.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=B.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=B.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(B.size(t)!==B.size(this.dims))throw new Error("Invalid new shape");return new h1(this.module,this.dataType,this.data,t)}},Lh=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let n=e.PTR_SIZE,i=r/e.PTR_SIZE,a=n===4?"i32":"i64";this.opKernelContext=Number(e.getValue(n*i++,a));let s=Number(e.getValue(n*i++,a));this.outputCount=Number(e.getValue(n*i++,a)),this.customDataOffset=Number(e.getValue(n*i++,"*")),this.customDataSize=Number(e.getValue(n*i++,a));let o=[];for(let u=0;u<s;u++){let d=Number(e.getValue(n*i++,a)),p=Number(e.getValue(n*i++,"*")),f=Number(e.getValue(n*i++,a)),h=[];for(let m=0;m<f;m++)h.push(Number(e.getValue(n*i++,a)));o.push(new la(e,d,p,h))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,n=t?.outputs??[],i=(s,o,u)=>new la(this.module,o,this.output(s,u),u),a=(s,o)=>{let u=jr(s,o);if(!u)throw new Error(`Unsupported data type: ${s}`);let d=u>0?this.backend.gpuDataManager.create(u).id:0;return new la(this.module,s,d,o)};return this.backend.run(e,r,n,i,a,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let n=this.module.PTR_SIZE,i=n===4?"i32":"i64",a=this.module.stackAlloc((1+t.length)*n);this.module.setValue(a,t.length,i);for(let s=0;s<t.length;s++)this.module.setValue(a+n*(s+1),t[s],i);return this.module._JsepOutput(this.opKernelContext,e,a)}catch(n){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${n}`)}finally{this.module.stackRestore(r)}}},f1=async(e,t,r,n)=>{let i=t.jsepInit;if(!i)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let a=(Z$(),vi(d1)).WebGpuBackend,s=new a;await s.initialize(r,n),i("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,u,d,p=!1)=>{if(p)we("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(d)}`),s.memcpy(Number(o),Number(u));else{we("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(d)}`);let f=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));s.upload(Number(u),f)}},async(o,u,d)=>{we("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${d}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+d)>>>0))},(o,u,d)=>s.createKernel(o,Number(u),d,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>s.releaseKernel(o),(o,u,d,p)=>{we("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${u}`);let f=new Lh(t,s,Number(u));return s.computeKernel(Number(o),f,p)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let a=new bg(r);i("webnn",[a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,d,p)=>a.ensureTensor(s,o,u,d,p),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!r.trace])}}}),Uh,Xu,Yu,Sr,qh,To,Aa,Ju,el,ti,Wh,qr,m1,g1,Co,tl,rl,nl,y1=F(()=>{"use strict";wt(),e$(),t$(),ae(),sn(),Ru(),Pu(),Uh=(e,t)=>{Ae()._OrtInit(e,t)!==0&&xe("Can't initialize onnxruntime.")},Xu=async e=>{Uh(e.wasm.numThreads,Ea(e.logLevel))},Yu=async(e,t)=>{Ae().asyncInit?.();let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let n=e.webgpu.powerPreference;if(n!==void 0&&n!=="low-power"&&n!=="high-performance")throw new Error(`Invalid powerPreference setting: "${n}"`);let i=e.webgpu.forceFallbackAdapter;if(i!==void 0&&typeof i!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${i}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:n,forceFallbackAdapter:i}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let n=(Q$(),vi(p1)).init;t==="webgpu"&&await n("webgpu",Ae(),e,r),t==="webnn"&&await n("webnn",Ae(),e)}},Sr=new Map,qh=e=>{let t=Ae(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&xe("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},To=(e,t)=>{let r=Ae(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&xe("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let d=r.HEAPU32[i/4+1],p=[];for(let f=0;f<d;f++){let h=Number(r.getValue(i+8+f*a,"*"));p.push(h!==0?r.UTF8ToString(h):Number(r.getValue(i+8+(f+d)*a,"*")))}return[o,u,p]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},Aa=e=>{let t=Ae(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Ju=async(e,t)=>{let r,n,i=Ae();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=Aa(e);let a=0,s=0,o=0,u=[],d=[],p=[];try{if([s,u]=await mg(t),t?.externalData&&i.mountExternalData){let I=[];for(let E of t.externalData){let T=typeof E=="string"?E:E.path,A=typeof E=="string"?E:E.data;I.push(Ya(A).then($=>{i.mountExternalData(T,$)}))}await Promise.all(I)}for(let I of t?.executionProviders??[])if((typeof I=="string"?I:I.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof I!="string"){let E=I,T=E?.context,A=E?.gpuDevice,$=E?.deviceType,M=E?.powerPreference;T?i.currentContext=T:A?i.currentContext=await i.webnnCreateMLContext(A):i.currentContext=await i.webnnCreateMLContext({deviceType:$,powerPreference:M})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),i.webgpuOnCreateSession?.(a),a===0&&xe("Can't create a session."),i.jsepOnCreateSession?.(),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[f,h]=qh(a),m=!!t?.enableGraphCapture,g=[],b=[],x=[],w=[],_=[];for(let I=0;I<f;I++){let[E,T,A]=To(a,I);E===0&&xe("Can't get an input name."),d.push(E);let $=i.UTF8ToString(E);g.push($),x.push(T===0?{name:$,isTensor:!1}:{name:$,isTensor:!0,type:sr(T),shape:A})}for(let I=0;I<h;I++){let[E,T,A]=To(a,I+f);E===0&&xe("Can't get an output name."),p.push(E);let $=i.UTF8ToString(E);b.push($),w.push(T===0?{name:$,isTensor:!1}:{name:$,isTensor:!0,type:sr(T),shape:A});{if(m&&t?.preferredOutputLocation===void 0){_.push("gpu-buffer");continue}let M=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[$]??"cpu",P=i.webnnIsGraphOutput;if(M==="cpu"&&P&&P(a,$)){_.push("ml-tensor-cpu-output");continue}if(M!=="cpu"&&M!=="cpu-pinned"&&M!=="gpu-buffer"&&M!=="ml-tensor")throw new Error(`Not supported preferred output location: ${M}.`);if(m&&M!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${M}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);_.push(M)}}let k=null;return _.some(I=>I==="gpu-buffer"||I==="ml-tensor"||I==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&xe("Can't create IO binding."),k={handle:o,outputPreferredLocations:_,outputPreferredLocationsEncoded:_.map(I=>I==="ml-tensor-cpu-output"?"ml-tensor":I).map(I=>Wo(I))}),Sr.set(a,[a,d,p,k,m,!1]),[a,g,b,x,w]}catch(f){throw d.forEach(h=>i._OrtFree(h)),p.forEach(h=>i._OrtFree(h)),o!==0&&i._OrtReleaseBinding(o)!==0&&xe("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&xe("Can't release session."),f}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&xe("Can't release session options."),u.forEach(f=>i._free(f)),i.unmountExternalData?.()}},el=e=>{let t=Ae(),r=Sr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&xe("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&xe("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),i.forEach(u=>t._OrtFree(u)),a.forEach(u=>t._OrtFree(u)),t._OrtReleaseSession(n)!==0&&xe("Can't release session."),Sr.delete(e)},ti=new Map,Wh=1,qr=new Map,m1=e=>{let t=Ae(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let n=t._OrtCreateLoraAdapter(r,e.byteLength);n===0&&xe("Can't create a LoRA adapter.");let i=Wh++;return ti.set(i,n),i}finally{t._free(r)}},g1=e=>{let t=Ae(),r=ti.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(qr.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&xe("Can't release LoRA adapter."),ti.delete(e)},Co=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=Ae(),u=o.PTR_SIZE,d=e[0],p=e[1],f=e[3],h=f,m,g;if(d==="string"&&(f==="gpu-buffer"||f==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&f!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(f==="gpu-buffer"){let w=e[2].gpuBuffer;g=jr(Vr(d),p);{let _=o.jsepRegisterBuffer;if(!_)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');m=_(n,a,w,g)}}else if(f==="ml-tensor"){let w=e[2].mlTensor;g=jr(Vr(d),p);let _=o.webnnRegisterMLTensor;if(!_)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');m=_(n,w,Vr(d),p)}else{let w=e[2];if(Array.isArray(w)){g=u*w.length,m=o._malloc(g),r.push(m);for(let _=0;_<w.length;_++){if(typeof w[_]!="string")throw new TypeError(`tensor data at index ${_} is not a string`);o.setValue(m+_*u,Dt(w[_],r),"*")}}else{let _=o.webnnIsGraphInput,k=o.webnnIsGraphOutput;if(d!=="string"&&_&&k){let I=o.UTF8ToString(i);if(_(n,I)||k(n,I)){let E=Vr(d);g=jr(E,p),h="ml-tensor";let T=o.webnnCreateTemporaryTensor,A=o.webnnUploadTensor;if(!T||!A)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let $=await T(n,E,p);A($,new Uint8Array(w.buffer,w.byteOffset,w.byteLength)),m=$}else g=w.byteLength,m=o._malloc(g),r.push(m),o.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,g),m)}else g=w.byteLength,m=o._malloc(g),r.push(m),o.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,g),m)}}let b=o.stackSave(),x=o.stackAlloc(4*p.length);try{p.forEach((_,k)=>o.setValue(x+k*u,_,u===4?"i32":"i64"));let w=o._OrtCreateTensor(Vr(d),m,g,x,p.length,Wo(h));w===0&&xe(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(w)}finally{o.stackRestore(b)}},tl=async(e,t,r,n,i,a,s=[])=>{let o=Ae(),u=o.PTR_SIZE,d=Sr.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let p=d[0],f=d[1],h=d[2],m=d[3],g=d[4],b=d[5],x=[];if(s.length>0){if(m)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let z of s){let U=ti.get(z);if(U===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${z}`);x.push(U)}}let w=t.length,_=n.length,k=0,I=[],E=[],T=[],A=[],$=[],M=o.stackSave(),P=o.stackAlloc(w*u),H=o.stackAlloc(w*u),W=o.stackAlloc(_*u),j=o.stackAlloc(_*u);try{for(let D of s)qr.set(D,(qr.get(D)??0)+1);[k,I]=hg(a,x),Qr("wasm prepareInputOutputTensor");for(let D=0;D<w;D++)await Co(r[D],E,A,e,f[t[D]],t[D],g);for(let D=0;D<_;D++)await Co(i[D],T,A,e,h[n[D]],w+n[D],g);Xr("wasm prepareInputOutputTensor");for(let D=0;D<w;D++)o.setValue(P+D*u,E[D],"*"),o.setValue(H+D*u,f[t[D]],"*");for(let D=0;D<_;D++)o.setValue(W+D*u,T[D],"*"),o.setValue(j+D*u,h[n[D]],"*");if(m&&!b){let{handle:D,outputPreferredLocations:J,outputPreferredLocationsEncoded:Y}=m;if(f.length!==w)throw new Error(`input count from feeds (${w}) is expected to be always equal to model's input count (${f.length}).`);Qr("wasm bindInputsOutputs");for(let ee=0;ee<w;ee++){let L=t[ee];await o._OrtBindInput(D,f[L],E[ee])!==0&&xe(`Can't bind input[${ee}] for session=${e}.`)}for(let ee=0;ee<_;ee++){let L=n[ee];i[ee]?.[3]?($.push(T[ee]),o._OrtBindOutput(D,h[L],T[ee],0)!==0&&xe(`Can't bind pre-allocated output[${ee}] for session=${e}.`)):o._OrtBindOutput(D,h[L],0,Y[L])!==0&&xe(`Can't bind output[${ee}] to ${J[ee]} for session=${e}.`)}Xr("wasm bindInputsOutputs"),Sr.set(e,[p,f,h,m,g,!0])}o.jsepOnRunStart?.(p),o.webnnOnRunStart?.(p);let z;m?z=await o._OrtRunWithBinding(p,m.handle,_,W,k):z=await o._OrtRun(p,H,P,w,j,_,W,k),z!==0&&xe("failed to call OrtRun().");let U=[],K=[];Qr("wasm ProcessOutputTensor");for(let D=0;D<_;D++){let J=Number(o.getValue(W+D*u,"*"));if(J===T[D]||$.includes(T[D])){U.push(i[D]),J!==T[D]&&o._OrtReleaseTensor(J)!==0&&xe("Can't release tensor.");continue}let Y=o.stackSave(),ee=o.stackAlloc(4*u),L=!1,V,Q=0;try{o._OrtGetTensorData(J,ee,ee+u,ee+2*u,ee+3*u)!==0&&xe(`Can't access output tensor data on index ${D}.`);let G=u===4?"i32":"i64",se=Number(o.getValue(ee,G));Q=o.getValue(ee+u,"*");let Te=o.getValue(ee+u*2,"*"),ye=Number(o.getValue(ee+u*3,G)),ve=[];for(let Ie=0;Ie<ye;Ie++)ve.push(Number(o.getValue(Te+Ie*u,G)));o._OrtFree(Te)!==0&&xe("Can't free memory for tensor dims.");let ge=ve.reduce((Ie,ke)=>Ie*ke,1);V=sr(se);let Le=m?.outputPreferredLocations[n[D]];if(V==="string"){if(Le==="gpu-buffer"||Le==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ie=[];for(let ke=0;ke<ge;ke++){let Ce=o.getValue(Q+ke*u,"*"),me=o.getValue(Q+(ke+1)*u,"*"),tt=ke===ge-1?void 0:me-Ce;Ie.push(o.UTF8ToString(Ce,tt))}U.push([V,ve,Ie,"cpu"])}else if(Le==="gpu-buffer"&&ge>0){let Ie=o.jsepGetBuffer;if(!Ie)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ke=Ie(Q),Ce=jr(se,ge);if(Ce===void 0||!Du(V))throw new Error(`Unsupported data type: ${V}`);L=!0,U.push([V,ve,{gpuBuffer:ke,download:o.jsepCreateDownloader(ke,Ce,V),dispose:()=>{o._OrtReleaseTensor(J)!==0&&xe("Can't release tensor.")}},"gpu-buffer"])}else if(Le==="ml-tensor"&&ge>0){let Ie=o.webnnEnsureTensor,ke=o.webnnIsGraphInputOutputTypeSupported;if(!Ie||!ke)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(jr(se,ge)===void 0||!Nu(V))throw new Error(`Unsupported data type: ${V}`);if(!ke(e,V,!1))throw new Error(`preferredLocation "ml-tensor" for ${V} output is not supported by current WebNN Context.`);let Ce=await Ie(e,Q,se,ve,!1);L=!0,U.push([V,ve,{mlTensor:Ce,download:o.webnnCreateMLTensorDownloader(Q,V),dispose:()=>{o.webnnReleaseTensorId(Q),o._OrtReleaseTensor(J)}},"ml-tensor"])}else if(Le==="ml-tensor-cpu-output"&&ge>0){let Ie=o.webnnCreateMLTensorDownloader(Q,V)(),ke=U.length;L=!0,K.push((async()=>{let Ce=[ke,await Ie];return o.webnnReleaseTensorId(Q),o._OrtReleaseTensor(J),Ce})()),U.push([V,ve,[],"cpu"])}else{let Ie=Xa(V),ke=new Ie(ge);new Uint8Array(ke.buffer,ke.byteOffset,ke.byteLength).set(o.HEAPU8.subarray(Q,Q+ke.byteLength)),U.push([V,ve,ke,"cpu"])}}finally{o.stackRestore(Y),V==="string"&&Q&&o._free(Q),L||o._OrtReleaseTensor(J)}}m&&!g&&(o._OrtClearBoundOutputs(m.handle)!==0&&xe("Can't clear bound outputs."),Sr.set(e,[p,f,h,m,g,!1]));for(let[D,J]of await Promise.all(K))U[D][2]=J;return Xr("wasm ProcessOutputTensor"),U}finally{o.webnnOnRunEnd?.(p),o.stackRestore(M),E.forEach(z=>o._OrtReleaseTensor(z)),T.forEach(z=>o._OrtReleaseTensor(z)),A.forEach(z=>o._free(z)),k!==0&&o._OrtReleaseRunOptions(k),I.forEach(z=>o._free(z));for(let z of s){let U=qr.get(z)-1;U===0?qr.delete(z):qr.set(z,U)}}},rl=e=>{let t=Ae(),r=Sr.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&xe("Can't get an profile file name."),t._OrtFree(i)},nl=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),Kt,xt,hn,ri,ni,da,Ao,ca,Wr,Fr,Fh,v1,_1,w1,b1,$1,x1,S1,E1,I1,il=F(()=>{"use strict";wt(),y1(),sn(),Bu(),Pu(),Kt=()=>!!Oe.wasm.proxy&&typeof document<"u",hn=!1,ri=!1,ni=!1,ca=new Map,Wr=(e,t)=>{let r=ca.get(e);r?r.push(t):ca.set(e,[t])},Fr=()=>{if(hn||!ri||ni||!xt)throw new Error("worker not ready")},Fh=e=>{switch(e.data.type){case"init-wasm":hn=!1,e.data.err?(ni=!0,Ao[1](e.data.err)):(ri=!0,Ao[0]()),da&&(URL.revokeObjectURL(da),da=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=ca.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},v1=async()=>{if(!ri){if(hn)throw new Error("multiple calls to 'initWasm()' detected.");if(ni)throw new Error("previous call to 'initWasm()' failed.");if(hn=!0,Kt())return new Promise((e,t)=>{xt?.terminate(),pg().then(([r,n])=>{try{xt=n,xt.onerror=a=>t(a),xt.onmessage=Fh,Ao=[e,t];let i={type:"init-wasm",in:Oe};!i.in.wasm.wasmPaths&&(r||qo)&&(i.in.wasm.wasmPaths={wasm:new URL(""+new URL("ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href,import.meta.url).href}),xt.postMessage(i),da=r}catch(i){t(i)}},t)});try{await Mu(Oe.wasm),await Xu(Oe),ri=!0}catch(e){throw ni=!0,e}finally{hn=!1}}},_1=async e=>{if(Kt())return Fr(),new Promise((t,r)=>{Wr("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:Oe}};xt.postMessage(n)});await Yu(Oe,e)},w1=async e=>Kt()?(Fr(),new Promise((t,r)=>{Wr("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};xt.postMessage(n,[e.buffer])})):Aa(e),b1=async(e,t)=>{if(Kt()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Fr(),new Promise((r,n)=>{Wr("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),xt.postMessage(i,a)})}else return Ju(e,t)},$1=async e=>{if(Kt())return Fr(),new Promise((t,r)=>{Wr("release",[t,r]);let n={type:"release",in:e};xt.postMessage(n)});el(e)},x1=async e=>{if(Kt())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await Ya(e):e;return m1(t)},S1=async e=>{if(Kt())throw new Error("LoRA adapter is not supported for proxy.");g1(e)},E1=async(e,t,r,n,i,a,s)=>{if(Kt()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return Fr(),new Promise((o,u)=>{Wr("run",[o,u]);let d=r,p={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:n,options:a}};xt.postMessage(p,nl(d))})}else return tl(e,t,r,n,i,a,s)},I1=async e=>{if(Kt())return Fr(),new Promise((t,r)=>{Wr("end-profiling",[t,r]);let n={type:"end-profiling",in:e};xt.postMessage(n)});rl(e)}}),al,k1=F(()=>{"use strict";wt(),il(),al=class{async loadAdapter(e){kt(),this.adapterId=await x1(e),mt()}async dispose(){return S1(this.adapterId)}}}),zo,Gh,T1,X$=F(()=>{"use strict";wt(),k1(),il(),ae(),Ou(),Pu(),zo=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Gh=e=>{switch(e[3]){case"cpu":return new rt(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Du(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return rt.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!Nu(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return rt.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},T1=class{async fetchModelAndCopyToWasmMemory(e){return w1(await Ya(e))}async loadModel(e,t){kt();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await b1(r,t),mt()}async dispose(){return $1(this.sessionId)}async run(e,t,r,n=[]){kt();let i=n.map(m=>{if(!(m instanceof al))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return m.adapterId}),a=[],s=[];Object.entries(e).forEach(m=>{let g=m[0],b=m[1],x=this.inputNames.indexOf(g);if(x===-1)throw new Error(`invalid input '${g}'`);a.push(b),s.push(x)});let o=[],u=[];Object.entries(t).forEach(m=>{let g=m[0],b=m[1],x=this.outputNames.indexOf(g);if(x===-1)throw new Error(`invalid output '${g}'`);o.push(b),u.push(x)});let d=a.map((m,g)=>zo(m,()=>`input "${this.inputNames[s[g]]}"`)),p=o.map((m,g)=>m?zo(m,()=>`output "${this.outputNames[u[g]]}"`):null),f=await E1(this.sessionId,s,d,u,p,r,i),h={};for(let m=0;m<f.length;m++)h[this.outputNames[u[m]]]=o[m]??Gh(f[m]);return mt(),h}startProfiling(){}endProfiling(){I1(this.sessionId)}}}),C1,Y$=F(()=>{"use strict";C1=e=>{if(e?.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),A1={};Bn(A1,{OnnxruntimeWebAssemblyBackend:()=>tu,initializeFlags:()=>eu,wasmBackend:()=>z1});var eu,tu,z1,J$=F(()=>{"use strict";wt(),k1(),il(),X$(),Y$(),eu=()=>{(typeof Oe.wasm.initTimeout!="number"||Oe.wasm.initTimeout<0)&&(Oe.wasm.initTimeout=0);let e=Oe.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Oe.wasm.simd=!1),typeof Oe.wasm.proxy!="boolean"&&(Oe.wasm.proxy=!1),typeof Oe.wasm.trace!="boolean"&&(Oe.wasm.trace=!1),typeof Oe.wasm.numThreads!="number"||!Number.isInteger(Oe.wasm.numThreads)||Oe.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Oe.wasm.numThreads=1;else{let t=typeof navigator>"u"?Rb("node:os").cpus().length:navigator.hardwareConcurrency;Oe.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},tu=class{async init(e){eu(),await v1(),await _1(e)}async createInferenceSessionHandler(e,t){C1(t);let r=new T1;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new al;return await t.loadAdapter(e),t}},z1=new tu});wt();wt();wt();var e2="1.31.1";{let e=(J$(),vi(A1)).wasmBackend;mn("webgpu",e,5),mn("webnn",e,5),mn("cpu",e,10),mn("wasm",e,10)}Object.defineProperty(Oe.versions,"web",{value:e2,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const it=1024,ar=256,Hh="equicut-mobilesam-v1",Vh={encoder:["./models/mobile_sam.encoder.onnx","https://huggingface.co/aletrn/sam-quantized/resolve/main/machine_learning_models/mobile_sam.encoder.onnx"],decoder:["./models/mobile_sam.decoder.onnx","https://huggingface.co/aletrn/sam-quantized/resolve/main/machine_learning_models/mobile_sam.decoder.onnx"]},t2="https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";Oe.wasm.numThreads=1;async function r2(){try{const e=new URL("./ort/ort-wasm-simd-threaded.jsep.mjs",window.location.href),t=await fetch(e,{method:"HEAD"}),r=t.headers.get("content-type")||"";if(t.ok&&!r.includes("text/html"))return new URL("./ort/",window.location.href).href}catch{}return t2}async function jh(e,t){const r=typeof caches<"u";for(const n of e)try{if(r){const d=await(await caches.open(Hh)).match(n);if(d&&d.ok){const p=await d.arrayBuffer();if(p.byteLength>1e5)return p}}const i=await fetch(n);if(!i.ok||(i.headers.get("content-type")||"").includes("text/html"))continue;const s=Number(i.headers.get("content-length")||0);let o;if(i.body&&t&&s>0){const u=i.body.getReader(),d=[];let p=0;for(;;){const{done:m,value:g}=await u.read();if(m)break;g&&(d.push(g),p+=g.byteLength,t(p,s))}const f=new Uint8Array(p);let h=0;for(const m of d)f.set(m,h),h+=m.byteLength;o=f.buffer}else o=await i.arrayBuffer();if(o.byteLength<1e5)continue;if(r)try{await(await caches.open(Hh)).put(n,new Response(o.slice(0),{headers:{"Content-Type":"application/octet-stream"}}))}catch{}return o}catch{}throw new Error("Could not load MobileSAM ONNX model from local or CDN sources.")}class n2{encoderSession=null;decoderSession=null;cachedEmbeddings=null;loadingPromise=null;get isReady(){return this.encoderSession!==null&&this.decoderSession!==null}get hasEmbeddings(){return this.cachedEmbeddings!==null}clearEmbeddings(){this.cachedEmbeddings=null}async ensureLoaded(t){if(!this.isReady)return this.loadingPromise?this.loadingPromise:(this.loadingPromise=(async()=>{try{t?.(2),Oe.wasm.wasmPaths=await r2();const r=await jh(Vh.encoder,(a,s)=>{t?.(Math.min(62,Math.round(a/s*62)))});t?.(65);const n=await jh(Vh.decoder,(a,s)=>{t?.(65+Math.min(30,Math.round(a/s*30)))});t?.(96);const i={executionProviders:["wasm"],graphOptimizationLevel:"all"};this.encoderSession=await xa.create(new Uint8Array(r),i),this.decoderSession=await xa.create(new Uint8Array(n),i),t?.(100)}catch(r){throw this.loadingPromise=null,r}})(),this.loadingPromise)}async encodeImage(t){this.encoderSession||await this.ensureLoaded();const r=document.createElement("canvas");r.width=it,r.height=it;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(t,0,0,it,it);const{data:i}=n.getImageData(0,0,it,it),a=it*it,s=new Float32Array(3*a),o=123.675,u=116.28,d=103.53,p=1/58.395,f=1/57.12,h=1/57.375;for(let w=0;w<a;w++){const _=w*4;s[w]=(i[_]-o)*p,s[a+w]=(i[_+1]-u)*f,s[2*a+w]=(i[_+2]-d)*h}const g={[this.encoderSession.inputNames[0]||"images"]:new rt("float32",s,[1,3,it,it])},b=await this.encoderSession.run(g),x=this.encoderSession.outputNames[0]||"embeddings";this.cachedEmbeddings=b[x]}async decodeMask(t,r){if(!this.decoderSession||!this.cachedEmbeddings)throw new Error("MobileSAM encoder must run before decoding.");if(t.length===0)return new Int8Array(r*r);const n=it/r,i=t.length+1,a=new Float32Array(i*2),s=new Float32Array(i);for(let m=0;m<t.length;m++)a[m*2]=Math.max(0,Math.min(it,t[m].x*n)),a[m*2+1]=Math.max(0,Math.min(it,t[m].y*n)),s[m]=t[m].isPositive?1:0;a[t.length*2]=0,a[t.length*2+1]=0,s[t.length]=-1;const o={image_embeddings:this.cachedEmbeddings,point_coords:new rt("float32",a,[1,i,2]),point_labels:new rt("float32",s,[1,i]),mask_input:new rt("float32",new Float32Array(ar*ar),[1,1,ar,ar]),has_mask_input:new rt("float32",new Float32Array([0]),[1]),orig_im_size:new rt("float32",new Float32Array([it,it]),[2])},u=await this.decoderSession.run(o),p=(u.low_res_masks||u[this.decoderSession.outputNames[2]]).data,f=new Int8Array(r*r),h=(ar-1)/(r-1);for(let m=0;m<r;m++){const g=m*h,b=Math.floor(g),x=Math.min(ar-1,b+1),w=g-b,_=b*ar,k=x*ar;for(let I=0;I<r;I++){const E=I*h,T=Math.floor(E),A=Math.min(ar-1,T+1),$=E-T,M=p[_+T],P=p[_+A],H=p[k+T],W=p[k+A],j=(M*(1-$)+P*$)*(1-w)+(H*(1-$)+W*$)*w;f[m*r+I]=j>0?1:0}}return f}}function i2(e,t){if(e.length===0)return[];if(e.length===1)return[{x:e[0].x,y:e[0].y,isPositive:t}];const r=t?5:3;if(e.length<=r)return e.map(i=>({x:i.x,y:i.y,isPositive:t}));const n=[];for(let i=0;i<r;i++){const a=Math.round(i*(e.length-1)/(r-1));n.push({x:e[a].x,y:e[a].y,isPositive:t})}return n}const O1={es:{subtitle:"Divide cualquier forma en partes de igual área · 100% offline",camera:"Cámara",upload:"Subir foto",paste:"Pegar (Ctrl+V)",clear:"Limpiar",undo:"Deshacer",closePhoto:"Quitar foto",toolHighlight:"IA Resaltar (+)",toolExclude:"IA Excluir (−)",toolContrast:"Toque rápido",toolPolygon:"Polígono",toolDraw:"Dibujar",presetIrregular:"Irregular",presetLShape:"Forma L",presetCircle:"Círculo",dropHere:"Suelta tu imagen aquí",cutModeTitle:"Modo de corte",resetCenter:"Centrar origen",modeRadial:"Radial",modeParallel:"Paralelo",modeGrid:"Rejilla BSP",portions:"Porciones",angle:"Ángulo",scaleTitle:"Escala real (opcional)",scaleTag:"Catastro · Cocina",scaleDesc:"Indica el área o peso total del objeto para ver la medida exacta de cada porción.",scalePlaceholder:"Ej. 1200",displayTitle:"Visualización",showFill:"Relleno de color",showLabels:"Etiquetas (%)",showLines:"Líneas de corte",opacity:"Opacidad del relleno",exportTitle:"Exportar resultado",exportPng:"Descargar PNG HD (1080px)",exportSvg:"Descargar SVG (Vector / CAD)",privacyNote:"🔒 100% local en tu navegador. Ninguna imagen sale de tu dispositivo.",webcamTitle:"Capturar desde cámara",flipCamera:"Cambiar cámara",capturePhoto:"Capturar foto",webcamNoAccess:"No se pudo acceder a la cámara. Comprueba los permisos del navegador.",hintFreehand:"Dibuja cualquier forma cerrada o arrastra el punto central (en Radial)",hintPolygon:"Haz clic para añadir esquinas (mín. 3) o arrastra cualquier vértice",hintSamPos:"Traza o haz clic sobre el objeto que quieres detectar con IA",hintSamNeg:"Traza o haz clic sobre las zonas que quieres excluir del recorte",hintContrast:"Haz clic dentro de un objeto con buen contraste para detección instantánea",polyCount:e=>`Esquinas: ${e} (mín. 3 · clic para añadir, arrastra para mover)`,summaryParts:(e,t,r)=>`${e} porciones · ${t}% c/u (±${r}%)`,summaryPerPart:(e,t)=>`${e} ${t} / porción`,summaryEmpty:"Dibuja una forma o sube/pega una imagen",aiLoading:e=>e>0?`Cargando IA local... ${e}%`:"Iniciando MobileSAM local...",aiEncoding:"Analizando imagen con IA local...",aiDecoding:"Refinando contorno...",aiReady:"IA lista · Traza o haz clic sobre el objeto",aiError:"No se pudo cargar MobileSAM. Usa Toque rápido o Polígono.",toastPasted:"Imagen pegada desde el portapapeles",toastNoClipboard:"Pulsa Ctrl+V (o Cmd+V) tras copiar una imagen o captura de pantalla",toastPngExported:"PNG HD (1080×1080) descargado",toastSvgExported:"Archivo SVG vectorial descargado",toastNothingToExport:"Dibuja o detecta primero una forma para exportar",adLabel:"Publicidad · AdSense listo",adPromoTitle:"¿Prefieres usarlo con cámara y Modo Calco AR?",adPromoSub:"Descarga EquiCut gratis en Android para calcar los cortes directamente sobre la mesa.",adPromoCta:"Abrir en Google Play",adStickyText:"EquiCut para Android · Calco AR en vivo sobre objetos reales",adStickyCta:"Descargar App",seoTitle:"Cómo dividir cualquier forma irregular en partes de igual área",seoIntro:"EquiCut calcula cortes exactos de igual superficie sobre cualquier figura regular o irregular: desde parcelas catastrales y planos hasta tartas, pizzas o patrones de costura y carpintería. Todo el procesamiento (incluida la segmentación con inteligencia artificial MobileSAM) se ejecuta 100% en tu navegador sin subir tus fotos a ningún servidor.",seoStep1Title:"1. Sube, pega o dibuja",seoStep1Desc:"Arrastra una foto, pega una captura con Ctrl+V, usa la webcam o traza un polígono directamente sobre el lienzo.",seoStep2Title:"2. Detecta con IA o vértices",seoStep2Desc:"Usa IA Resaltar (+) y Excluir (−) para aislar el objeto en un toque, Toque rápido por contraste o vértices arrastrables.",seoStep3Title:"3. Elige cortes y exporta",seoStep3Desc:"Selecciona corte Radial, Paralelo o Rejilla BSP (2 a 20 porciones), calibra en m² o gramos y descarga en PNG HD o SVG vectorial.",faqTitle:"Preguntas frecuentes",faq1Q:"¿Es fiable para dividir terrenos, parcelas o recetas?",faq1A:"Sí. El motor geométrico calcula el reparto por integración de píxeles con un error típico inferior al 0,5% y permite calibrar el área o peso real total.",faq2Q:"¿Mis fotos o planos se envían a Internet?",faq2A:"No. Tanto el motor matemático como la IA MobileSAM se ejecutan localmente en tu navegador mediante WebAssembly. Tus imágenes nunca salen de tu equipo.",faq3Q:"¿Puedo usar los archivos SVG en AutoCAD, Illustrator o corte láser?",faq3A:"Sí. El SVG exportado incluye las líneas de corte vectoriales exactas y las etiquetas de porcentaje y medida calibrada.",footerPrivacy:"Política de Privacidad",footerAndroid:"App Android (Google Play)"},en:{subtitle:"Divide any shape into equal-area portions · 100% offline",camera:"Camera",upload:"Upload",paste:"Paste (Ctrl+V)",clear:"Clear",undo:"Undo",closePhoto:"Remove photo",toolHighlight:"AI Highlight (+)",toolExclude:"AI Exclude (−)",toolContrast:"Fast Tap",toolPolygon:"Polygon",toolDraw:"Draw",presetIrregular:"Irregular",presetLShape:"L-Shape",presetCircle:"Circle",dropHere:"Drop your image here",cutModeTitle:"Cut mode",resetCenter:"Reset center",modeRadial:"Radial",modeParallel:"Parallel",modeGrid:"BSP Grid",portions:"Portions",angle:"Angle",scaleTitle:"Real-world scale (optional)",scaleTag:"Land · Kitchen",scaleDesc:"Enter the total area or weight to display the exact real value per portion.",scalePlaceholder:"e.g. 1200",displayTitle:"Display",showFill:"Color fill",showLabels:"Labels (%)",showLines:"Cut lines",opacity:"Fill opacity",exportTitle:"Export result",exportPng:"Download HD PNG (1080px)",exportSvg:"Download SVG (Vector / CAD)",privacyNote:"🔒 100% local in your browser. Images never leave your device.",webcamTitle:"Capture from camera",flipCamera:"Switch camera",capturePhoto:"Capture photo",webcamNoAccess:"Could not access the camera. Please check browser permissions.",hintFreehand:"Draw any closed shape or drag the center dot (in Radial mode)",hintPolygon:"Click to add corners (min. 3) or drag any vertex to adjust",hintSamPos:"Brush or click inside the object to detect it with local AI",hintSamNeg:"Brush or click areas you want to exclude from the selection",hintContrast:"Click inside a high-contrast object for instant detection",polyCount:e=>`Vertices: ${e} (min. 3 · click to add, drag to move)`,summaryParts:(e,t,r)=>`${e} portions · ${t}% each (±${r}%)`,summaryPerPart:(e,t)=>`${e} ${t} / portion`,summaryEmpty:"Draw a shape or upload/paste an image",aiLoading:e=>e>0?`Loading local AI... ${e}%`:"Initializing local MobileSAM...",aiEncoding:"Analyzing image with local AI...",aiDecoding:"Refining shape...",aiReady:"AI ready · Brush or click on the object",aiError:"Could not load MobileSAM. Use Fast Tap or Polygon instead.",toastPasted:"Image pasted from clipboard",toastNoClipboard:"Press Ctrl+V (or Cmd+V) after copying an image or screenshot",toastPngExported:"HD PNG (1080×1080) downloaded",toastSvgExported:"Vector SVG downloaded",toastNothingToExport:"Draw or detect a shape first before exporting",adLabel:"Advertisement · AdSense ready",adPromoTitle:"Want live camera AR Tracing on real objects?",adPromoSub:"Get EquiCut free on Android to overlay equal-area cut guides live over your table.",adPromoCta:"Get on Google Play",adStickyText:"EquiCut for Android · Live AR tracing over real objects",adStickyCta:"Get the App",seoTitle:"How to divide any irregular shape into equal-area portions",seoIntro:"EquiCut computes exact equal-area cuts for any regular or irregular 2D shape: land parcels, floor plans, cakes, pizzas, woodworking, and fabric patterns. All geometry and MobileSAM AI segmentation run 100% locally in your browser so your images never leave your device.",seoStep1Title:"1. Upload, paste or draw",seoStep1Desc:"Drop a photo, paste a screenshot with Ctrl+V, snap from your webcam, or draw a polygon directly on the canvas.",seoStep2Title:"2. Segment with AI or vertices",seoStep2Desc:"Use AI Highlight (+) and Exclude (−) to isolate objects in one click, Fast Tap for high-contrast shapes, or draggable polygon corners.",seoStep3Title:"3. Divide & export",seoStep3Desc:"Choose Radial, Parallel, or BSP Grid cuts (2–20 portions), calibrate real-world units (m², ft², g), and export HD PNG or vector SVG.",faqTitle:"Frequently asked questions",faq1Q:"How accurate are the equal-area divisions?",faq1A:"The geometry solver integrates exact mask area with typically less than 0.5% deviation and supports real-world calibration in area or weight units.",faq2Q:"Are my photos or plans uploaded to a server?",faq2A:"Never. Both the math engine and MobileSAM AI run offline inside your browser via WebAssembly.",faq3Q:"Can I open exported SVG files in CAD, Illustrator, or laser cutters?",faq3A:"Yes. The exported SVG contains crisp vector cut segments and optional percentage / calibrated unit labels.",footerPrivacy:"Privacy Policy",footerAndroid:"Android App (Google Play)"}};function a2(){const e=localStorage.getItem("equicut_lang");return e==="es"||e==="en"?e:navigator.language.toLowerCase().startsWith("es")?"es":"en"}function He(e){return O1[e]}function s2(e){const t=O1[e];document.documentElement.lang=e;const r=document.getElementById("subtitle-text");r&&(r.textContent=t.subtitle);const n=document.getElementById("input-scale-total");n&&(n.placeholder=t.scalePlaceholder),document.querySelectorAll("[data-i18n]").forEach(i=>{const a=i.dataset.i18n,s=t[a];typeof s=="string"&&(i.textContent=s)})}function o2(){document.getElementById("ad-slot-sidebar"),document.getElementById("ad-slot-bottom")}const za=[[38,166,154],[239,108,69],[66,133,244],[212,167,44],[156,77,179],[76,175,80],[236,64,122],[0,172,193],[255,167,38],[126,87,194],[102,187,106],[41,182,246]];function sl(e){return e>=100?e.toFixed(0):e>=10?e.toFixed(1):e.toFixed(2)}function ol(e,t){const{width:r,height:n,regionMap:i}=e,a=document.createElement("canvas");a.width=r,a.height=n;const s=a.getContext("2d"),o=s.createImageData(r,n),u=o.data,d=Math.round(Math.max(0,Math.min(1,t))*255);for(let p=0;p<i.length;p++){const f=i[p];if(f<0)continue;const[h,m,g]=za[f%za.length],b=p*4;u[b]=h,u[b+1]=m,u[b+2]=g,u[b+3]=d}return s.putImageData(o,0,0),a}function B1(e,t,r,n){const{photoCanvas:i,cutResult:a,maskSize:s,showFill:o,showLabels:u,showLines:d,opacity:p,scaleTotal:f,scaleUnit:h,watermark:m}=r;if(e.clearRect(0,0,t,t),i)e.drawImage(i,0,0,t,t);else{e.fillStyle="#0e1718",e.fillRect(0,0,t,t);const b=t/14;e.strokeStyle="rgba(128, 213, 212, 0.07)",e.lineWidth=Math.max(1,t/700),e.beginPath();for(let x=1;x<14;x++){const w=x*b;e.moveTo(w,0),e.lineTo(w,t),e.moveTo(0,w),e.lineTo(t,w)}e.stroke()}if(!a||a.totalAreaPixels<=0)return;const g=t/s;if(o){const b=n??ol(a,p);e.save(),e.imageSmoothingEnabled=!0,e.drawImage(b,0,0,t,t),e.restore()}if(d){const b=a.segmentsFlat;e.save(),e.lineCap="round";for(let x=0;x<2;x++){e.strokeStyle=x===0?"rgba(0, 0, 0, 0.65)":"#FFFFFF",e.lineWidth=x===0?Math.max(3.6,t*.006):Math.max(1.8,t*.0032),e.beginPath();for(let w=0;w<b.length;w+=4)e.moveTo(b[w]*g,b[w+1]*g),e.lineTo(b[w+2]*g,b[w+3]*g);e.stroke()}e.restore()}if(a.hasCenter){const b=a.centerX*g,x=a.centerY*g,w=Math.max(5.5,t*.011);e.save(),e.beginPath(),e.arc(b,x,w,0,Math.PI*2),e.fillStyle="#FF7043",e.fill(),e.lineWidth=Math.max(2,t*.004),e.strokeStyle="#FFFFFF",e.stroke(),e.restore()}if(u){const b=a.portionPercentages,x=a.labelPositionsFlat,w=Math.max(11,Math.round(t*(b.length>12?.019:.024)));e.save(),e.font=`700 ${w}px Inter, system-ui, sans-serif`,e.textAlign="center",e.textBaseline="middle";const _=f!==null&&f>0,k=Math.max(9.5,Math.round(w*.8));for(let I=0;I<b.length;I++){const E=x[I*2]*g,T=x[I*2+1]*g;if(E<=0&&T<=0)continue;const A=`${b[I].toFixed(1)}%`,$=_?`${sl(f*b[I]/100)} ${h}`:null;e.font=`700 ${w}px Inter, system-ui, sans-serif`;const M=e.measureText(A).width;let P=0;$&&(e.font=`600 ${k}px Inter, system-ui, sans-serif`,P=e.measureText($).width);const H=w*.55,W=w*.32,j=Math.max(M,P)+H*2,z=$?w+k+W*2.4:w+W*2,U=E-j/2,K=T-z/2,D=Math.min(z/2,w*.65);e.fillStyle="rgba(10, 18, 19, 0.78)",e.beginPath(),e.roundRect(U,K,j,z,D),e.fill(),e.strokeStyle="rgba(255, 255, 255, 0.22)",e.lineWidth=Math.max(1,t/700),e.stroke(),e.fillStyle="#FFFFFF",e.font=`700 ${w}px Inter, system-ui, sans-serif`,$?(e.fillText(A,E,T-k*.52),e.fillStyle="#80D5D4",e.font=`600 ${k}px Inter, system-ui, sans-serif`,e.fillText($,E,T+w*.54)):e.fillText(A,E,T+.5)}e.restore()}if(m){const b=Math.round(t*.022),x=Math.round(t*.022);e.save(),e.font=`700 ${x}px Inter, system-ui, sans-serif`,e.textAlign="right",e.textBaseline="bottom",e.fillStyle="rgba(255, 255, 255, 0.72)",e.shadowColor="rgba(0,0,0,0.75)",e.shadowBlur=4,e.fillText("EquiCut",t-b,t-b),e.restore()}}function u2(e){const r=document.createElement("canvas");r.width=1080,r.height=1080;const n=r.getContext("2d");B1(n,1080,{...e,watermark:!0});const i=e.cutResult?.portionPercentages.length??0,a=document.createElement("a");a.download=`equicut-${i}parts.png`,a.href=r.toDataURL("image/png"),a.click()}function l2(e){const{cutResult:t,maskSize:r,showLines:n,showLabels:i,showFill:a,opacity:s,scaleTotal:o,scaleUnit:u}=e;if(!t||t.totalAreaPixels<=0)return;const{width:d,height:p,regionMap:f,segmentsFlat:h,portionPercentages:m,labelPositionsFlat:g}=t,b=1e3/r,x=[];if(x.push('<?xml version="1.0" encoding="UTF-8"?>'),x.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">'),x.push('  <rect width="1000" height="1000" fill="#0e1718" />'),a){const I=new Map;for(let E=0;E<p;E++){const T=E*d;let A=0;for(;A<d;){const $=f[T+A];if($<0){A++;continue}const M=A;for(;A<d&&f[T+A]===$;)A++;const P=(M*b).toFixed(1),H=(E*b).toFixed(1),W=((A-M)*b).toFixed(1),j=(b+.35).toFixed(1);let z=I.get($);z||(z=[],I.set($,z)),z.push(`M${P} ${H}h${W}v${j}h-${W}z`)}}x.push(`  <g id="regions" fill-opacity="${s.toFixed(2)}">`),I.forEach((E,T)=>{const[A,$,M]=za[T%za.length];x.push(`    <path id="portion-${T+1}" fill="rgb(${A},${$},${M})" d="${E.join("")}" />`)}),x.push("  </g>")}if(n){x.push('  <g id="cut-lines" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" fill="none">');for(let I=0;I<h.length;I+=4){const E=(h[I]*b).toFixed(2),T=(h[I+1]*b).toFixed(2),A=(h[I+2]*b).toFixed(2),$=(h[I+3]*b).toFixed(2);x.push(`    <line x1="${E}" y1="${T}" x2="${A}" y2="${$}" />`)}x.push("  </g>")}if(i){const I=o!==null&&o>0;x.push('  <g id="labels" font-family="Inter, system-ui, sans-serif" text-anchor="middle" dominant-baseline="central">');for(let E=0;E<m.length;E++){const T=(g[E*2]*b).toFixed(1),A=g[E*2+1]*b,$=`${m[E].toFixed(1)}%`;if(I){const M=`${sl(o*m[E]/100)} ${u}`;x.push(`    <text x="${T}" y="${(A-10).toFixed(1)}" font-size="22" font-weight="700" fill="#ffffff">${$}</text>`),x.push(`    <text x="${T}" y="${(A+14).toFixed(1)}" font-size="17" font-weight="600" fill="#80d5d4">${M}</text>`)}else x.push(`    <text x="${T}" y="${A.toFixed(1)}" font-size="22" font-weight="700" fill="#ffffff">${$}</text>`)}x.push("  </g>")}x.push("</svg>");const w=new Blob([x.join(`
`)],{type:"image/svg+xml;charset=utf-8"}),_=URL.createObjectURL(w),k=document.createElement("a");k.download=`equicut-${m.length}parts.svg`,k.href=_,k.click(),setTimeout(()=>URL.revokeObjectURL(_),1e3)}const _e=320,Er=1024,Yr=zb.getInstance(),ur=new n2;let Ne=a2(),li="RADIAL",bn=5,ru=0,st=null,rn=null,Oa=null,Be="freehand",yt=null,Ve=null,wi=null,De=[],zr=[],ot=[],M1=!0,R1=!0,D1=!0,Ba=.58,di=null,ul="m²",qe=1,pr=0,fr=0,Ma=!1,Ra=!1,Da=!1,nn=-1,nu={x:0,y:0},iu={x:0,y:0},au=!1,ya=!0,Oo=null,va=null,su="environment";const Mr=document.getElementById("canvas-stage"),ht=document.getElementById("main-canvas"),ue=ht.getContext("2d"),ll=document.getElementById("drop-overlay"),Kh=document.getElementById("ai-status-pill"),d2=document.getElementById("ai-status-text"),c2=document.getElementById("canvas-hint"),p2=document.getElementById("photo-tools"),f2=document.getElementById("blank-tools"),h2=document.getElementById("polygon-bar"),m2=document.getElementById("polygon-status"),Zh=document.getElementById("summary-main"),pa=document.getElementById("summary-scale"),ou=document.getElementById("slider-portions"),g2=document.getElementById("val-portions"),Qh=document.getElementById("slider-angle"),y2=document.getElementById("val-angle"),N1=document.getElementById("btn-reset-center"),Xh=document.getElementById("input-scale-total"),Yh=document.getElementById("select-scale-unit"),Jh=document.getElementById("chk-fill"),em=document.getElementById("chk-labels"),tm=document.getElementById("chk-lines"),rm=document.getElementById("slider-opacity"),v2=document.getElementById("val-opacity"),P1=document.getElementById("btn-lang"),_a=document.getElementById("file-input"),dl=document.getElementById("btn-zoom-reset"),cl=document.getElementById("webcam-modal"),yn=document.getElementById("webcam-video"),Bo=document.getElementById("webcam-error"),L1=document.getElementById("btn-webcam-flip"),Mo=document.getElementById("toast");function Qt(e){Mo.textContent=e,Mo.classList.remove("hidden"),Oo!==null&&window.clearTimeout(Oo),Oo=window.setTimeout(()=>{Mo.classList.add("hidden")},2600)}function Nt(e){e?(d2.textContent=e,Kh.classList.remove("hidden")):Kh.classList.add("hidden")}function vt(){if(!yt){Ve=null,wi=null,En(),je();return}Ve=Yr.divideMask(_e,_e,yt,bn,li,ru,st?st.x:0,st?st.y:0,st!==null&&li==="RADIAL"),wi=Ve.totalAreaPixels>0?ol(Ve,Ba):null,N1.classList.toggle("hidden",!(st&&li==="RADIAL")),En(),je()}function pl(e){if(q1(!1),De=[],st=null,e==="circle")yt=Yr.maskFromCircle(_e,_e,_e*.5,_e*.5,_e*.37);else if(e==="lshape"){const t=_e,r=new Float32Array([t*.2,t*.16,t*.52,t*.16,t*.52,t*.52,t*.84,t*.52,t*.84,t*.84,t*.2,t*.84]);yt=Yr.maskFromPolygon(_e,_e,r)}else{const r=new Float32Array(72),n=_e*.5,i=_e*.5,a=_e*.33;for(let s=0;s<36;s++){const o=s/36*Math.PI*2,u=a*(1+.2*Math.sin(3*o+.4)+.13*Math.cos(2*o-.8));r[s*2]=n+Math.cos(o)*u,r[s*2+1]=i+Math.sin(o)*u}yt=Yr.maskFromPolygon(_e,_e,r)}vt()}function Ti(){if(De.length<3){yt=null,vt();return}const e=new Float32Array(De.length*2);for(let t=0;t<De.length;t++)e[t*2]=De[t].x,e[t*2+1]=De[t].y;yt=Yr.maskFromPolygon(_e,_e,e),vt()}async function U1(e,t,r){const n=document.createElement("canvas");n.width=Er,n.height=Er;const i=n.getContext("2d");i.fillStyle="#0d1617",i.fillRect(0,0,Er,Er);const a=Math.min(Er/t,Er/r),s=t*a,o=r*a,u=(Er-s)/2,d=(Er-o)/2;i.drawImage(e,u,d,s,o),rn=n;const p=document.createElement("canvas");p.width=_e,p.height=_e;const f=p.getContext("2d",{willReadFrequently:!0});f.drawImage(n,0,0,_e,_e);const h=f.getImageData(0,0,_e,_e).data,m=new Int32Array(_e*_e);for(let g=0;g<m.length;g++){const b=g*4;m[g]=(h[b+3]&255)<<24|(h[b]&255)<<16|(h[b+1]&255)<<8|h[b+2]&255}if(Oa=m,zr=[],De=[],yt=null,Ve=null,wi=null,st=null,ur.clearEmbeddings(),V1(),Na(ya?"sam_pos":"contrast"),j1(),En(),je(),ya){au=!0;const g=He(Ne);try{ur.isReady||(Nt(g.aiLoading(0)),await ur.ensureLoaded(b=>Nt(He(Ne).aiLoading(b)))),Nt(He(Ne).aiEncoding),await new Promise(b=>requestAnimationFrame(b)),await ur.encodeImage(n),Nt(null),Qt(He(Ne).aiReady)}catch(b){console.error("MobileSAM load/encode failed:",b),ya=!1,Nt(null),Qt(He(Ne).aiError),Na("contrast")}finally{au=!1}}}async function Ja(e){const t=await createImageBitmap(e);await U1(t,t.width,t.height),t.close()}function q1(e=!0){rn=null,Oa=null,zr=[],ur.clearEmbeddings(),Nt(null),(Be==="sam_pos"||Be==="sam_neg"||Be==="contrast")&&(Be="freehand"),j1(),e&&pl("blob")}async function W1(){if(!rn||!ya)return;const e=zr.flat();if(e.length===0){yt=null,vt();return}try{ur.hasEmbeddings||(Nt(He(Ne).aiEncoding),await ur.ensureLoaded(t=>Nt(He(Ne).aiLoading(t))),await ur.encodeImage(rn)),Nt(He(Ne).aiDecoding),await new Promise(t=>requestAnimationFrame(t)),yt=await ur.decodeMask(e,_e),st=null,Nt(null),vt()}catch(t){console.error("SAM decode error:",t),Nt(null),Qt(He(Ne).aiError)}}function F1(){const e=Mr.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2),r=Math.max(300,Math.round(e.width*t));(ht.width!==r||ht.height!==r)&&(ht.width=r,ht.height=r,je())}function fl(){return{photoCanvas:rn,cutResult:Ve,maskSize:_e,showFill:M1,showLabels:R1,showLines:D1,opacity:Ba,scaleTotal:di,scaleUnit:ul}}function je(){const e=ht.width;if(e<=0)return;ue.save(),ue.clearRect(0,0,e,e),ue.fillStyle="#0d1617",ue.fillRect(0,0,e,e),ue.translate(pr*e,fr*e),ue.scale(qe,qe),B1(ue,e,fl(),wi);const t=e/_e;if(rn&&(Be==="sam_pos"||Be==="sam_neg")){const r=zr.flat();for(const n of r)ue.beginPath(),ue.arc(n.x*t,n.y*t,Math.max(4.5,e*.008)/qe,0,Math.PI*2),ue.fillStyle=n.isPositive?"#80D5D4":"#FF7043",ue.fill(),ue.lineWidth=Math.max(1.5,e*.003)/qe,ue.strokeStyle="#0B1414",ue.stroke()}if(ot.length>1){ue.save(),ue.beginPath(),ue.moveTo(ot[0].x*t,ot[0].y*t);for(let r=1;r<ot.length;r++)ue.lineTo(ot[r].x*t,ot[r].y*t);Be==="freehand"?(ue.strokeStyle="#80D5D4",ue.fillStyle="rgba(128, 213, 212, 0.16)",ue.lineWidth=Math.max(2.5,e*.005)/qe,ue.closePath(),ue.fill(),ue.stroke()):(Be==="sam_pos"||Be==="sam_neg")&&(ue.strokeStyle=Be==="sam_pos"?"rgba(128, 213, 212, 0.85)":"rgba(255, 112, 67, 0.85)",ue.lineWidth=Math.max(10,e*.018)/qe,ue.lineCap="round",ue.lineJoin="round",ue.stroke()),ue.restore()}if(Be==="polygon"&&De.length>0){ue.save(),ue.beginPath(),ue.moveTo(De[0].x*t,De[0].y*t);for(let n=1;n<De.length;n++)ue.lineTo(De[n].x*t,De[n].y*t);De.length>=3&&ue.closePath(),ue.strokeStyle="#80D5D4",ue.lineWidth=Math.max(2,e*.0038)/qe,ue.stroke();const r=Math.max(6,e*.011)/qe;for(let n=0;n<De.length;n++){const i=De[n];ue.beginPath(),ue.arc(i.x*t,i.y*t,r,0,Math.PI*2),ue.fillStyle=n===nn?"#FF7043":"#FFFFFF",ue.fill(),ue.lineWidth=Math.max(2,e*.004)/qe,ue.strokeStyle="#0E4A4B",ue.stroke()}ue.restore()}ue.restore()}function G1(e,t){const r=Mr.getBoundingClientRect(),n=(e-r.left)/r.width,i=(t-r.top)/r.height,a=(n-pr)/qe,s=(i-fr)/qe;return{x:Math.max(0,Math.min(_e-1,a*_e)),y:Math.max(0,Math.min(_e-1,s*_e))}}function H1(){const e=1-qe;pr=Math.max(e,Math.min(0,pr)),fr=Math.max(e,Math.min(0,fr))}function hl(e,t=.5,r=.5){const n=Math.max(1,Math.min(4,e)),i=(t-pr)/qe,a=(r-fr)/qe;qe=n,pr=t-i*qe,fr=r-a*qe,H1(),dl.textContent=`${Math.round(qe*100)}%`,je()}function V1(){qe=1,pr=0,fr=0,dl.textContent="100%",je()}function Na(e){Be=e,document.querySelectorAll("[data-tool]").forEach(t=>{t.classList.toggle("active",t.dataset.tool===e)}),h2.classList.toggle("hidden",e!=="polygon"),un(),K1(),je()}function j1(){const e=rn!==null;p2.classList.toggle("hidden",!e),f2.classList.toggle("hidden",e),Na(Be)}function un(){m2.textContent=He(Ne).polyCount(De.length)}function K1(){const e=He(Ne);let t=e.hintFreehand;Be==="polygon"?t=e.hintPolygon:Be==="sam_pos"?t=e.hintSamPos:Be==="sam_neg"?t=e.hintSamNeg:Be==="contrast"&&(t=e.hintContrast),c2.textContent=t}function En(){const e=He(Ne);if(!Ve||Ve.totalAreaPixels<=0){Zh.textContent=e.summaryEmpty,pa.classList.add("hidden");return}const t=Ve.portionPercentages.length,r=(100/Math.max(1,t)).toFixed(1),n=Ve.maxErrorPercent.toFixed(1);if(Zh.textContent=e.summaryParts(t,r,n),di!==null&&di>0){const i=di/Math.max(1,t);pa.textContent=e.summaryPerPart(sl(i),ul),pa.classList.remove("hidden")}else pa.classList.add("hidden")}function Z1(e){Ne=e,localStorage.setItem("equicut_lang",Ne),P1.textContent=Ne.toUpperCase(),s2(Ne),un(),K1(),En()}ht.addEventListener("pointerdown",e=>{if(ht.setPointerCapture(e.pointerId),Ma=!0,e.button===1||e.button===2||e.shiftKey&&qe>1){Ra=!0,nu={x:e.clientX,y:e.clientY},iu={x:pr,y:fr};return}const t=G1(e.clientX,e.clientY),r=14/qe;if(li==="RADIAL"&&Ve?.hasCenter&&Math.hypot(t.x-Ve.centerX,t.y-Ve.centerY)<=r){Da=!0;return}if(Be==="polygon"){let n=-1;for(let i=0;i<De.length;i++)if(Math.hypot(t.x-De[i].x,t.y-De[i].y)<=r){n=i;break}n>=0?nn=n:(De.push(t),nn=De.length-1,un(),Ti());return}if(Be==="contrast"&&Oa){const n=Math.round(t.x),i=Math.round(t.y);yt=Yr.segmentContrastTap(_e,_e,Oa,n,i,22),st=null,vt();return}(Be==="freehand"||Be==="sam_pos"||Be==="sam_neg")&&(ot=[t],je())});ht.addEventListener("pointermove",e=>{if(!Ma)return;if(Ra){const r=Mr.getBoundingClientRect();pr=iu.x+(e.clientX-nu.x)/r.width,fr=iu.y+(e.clientY-nu.y)/r.height,H1(),je();return}const t=G1(e.clientX,e.clientY);if(Da){st=t,vt();return}if(nn>=0&&Be==="polygon"){De[nn]=t,Ti();return}if(ot.length>0){const r=ot[ot.length-1];Math.hypot(t.x-r.x,t.y-r.y)>=3&&(ot.push(t),je())}});async function Q1(){if(Ma){if(Ma=!1,Ra){Ra=!1;return}if(Da){Da=!1;return}if(nn>=0){nn=-1,je();return}if(ot.length>0){const e=ot;if(ot=[],Be==="freehand"&&e.length>=4){const t=new Float32Array(e.length*2);for(let r=0;r<e.length;r++)t[r*2]=e[r].x,t[r*2+1]=e[r].y;yt=Yr.maskFromPolygon(_e,_e,t),st=null,vt()}else if(Be==="sam_pos"||Be==="sam_neg"){if(au){je();return}const t=i2(e,Be==="sam_pos");t.length>0&&(zr.push(t),je(),await W1())}else je()}}}ht.addEventListener("pointerup",()=>void Q1());ht.addEventListener("pointercancel",()=>void Q1());ht.addEventListener("contextmenu",e=>e.preventDefault());ht.addEventListener("wheel",e=>{e.preventDefault();const t=Mr.getBoundingClientRect(),r=(e.clientX-t.left)/t.width,n=(e.clientY-t.top)/t.height,i=e.deltaY<0?1.18:1/1.18;hl(qe*i,r,n)},{passive:!1});let ci=0;window.addEventListener("dragenter",e=>{e.preventDefault(),ci++,Mr.classList.add("drag-over"),ll.classList.remove("hidden")});window.addEventListener("dragover",e=>e.preventDefault());window.addEventListener("dragleave",()=>{ci=Math.max(0,ci-1),ci===0&&(Mr.classList.remove("drag-over"),ll.classList.add("hidden"))});window.addEventListener("drop",e=>{e.preventDefault(),ci=0,Mr.classList.remove("drag-over"),ll.classList.add("hidden");const t=e.dataTransfer?.files?.[0];t&&t.type.startsWith("image/")&&Ja(t)});window.addEventListener("paste",e=>{const t=e.clipboardData?.items;if(t){for(let r=0;r<t.length;r++)if(t[r].type.startsWith("image/")){const n=t[r].getAsFile();if(n){e.preventDefault(),Ja(n).then(()=>Qt(He(Ne).toastPasted));return}}}});async function X1(){ml(),Bo.classList.add("hidden");try{const e=await navigator.mediaDevices.getUserMedia({video:{facingMode:su,width:{ideal:1080},height:{ideal:1080}},audio:!1});va=e,yn.srcObject=e;const r=(await navigator.mediaDevices.enumerateDevices()).filter(n=>n.kind==="videoinput");L1.classList.toggle("hidden",r.length<2)}catch{Bo.textContent=He(Ne).webcamNoAccess,Bo.classList.remove("hidden")}}function ml(){va&&(va.getTracks().forEach(e=>e.stop()),va=null),yn.srcObject=null}document.getElementById("btn-upload").addEventListener("click",()=>_a.click());_a.addEventListener("change",()=>{const e=_a.files?.[0];e&&Ja(e),_a.value=""});document.getElementById("btn-paste-hint").addEventListener("click",async()=>{if(navigator.clipboard&&"read"in navigator.clipboard)try{const e=await navigator.clipboard.read();for(const t of e){const r=t.types.find(n=>n.startsWith("image/"));if(r){const n=await t.getType(r);await Ja(n),Qt(He(Ne).toastPasted);return}}}catch{}Qt(He(Ne).toastNoClipboard)});document.getElementById("btn-webcam").addEventListener("click",()=>{cl.classList.remove("hidden"),X1()});document.getElementById("btn-webcam-close").addEventListener("click",()=>{ml(),cl.classList.add("hidden")});L1.addEventListener("click",()=>{su=su==="environment"?"user":"environment",X1()});document.getElementById("btn-webcam-capture").addEventListener("click",async()=>{if(!yn.videoWidth)return;const e=yn.videoWidth,t=yn.videoHeight,r=Math.min(e,t),n=(e-r)/2,i=(t-r)/2,a=document.createElement("canvas");a.width=r,a.height=r,a.getContext("2d").drawImage(yn,n,i,r,r,0,0,r,r),ml(),cl.classList.add("hidden"),await U1(a,r,r)});document.getElementById("btn-clear").addEventListener("click",()=>{De=[],zr=[],yt=null,st=null,un(),vt()});document.getElementById("btn-exit-photo").addEventListener("click",()=>q1(!0));document.getElementById("btn-undo-prompt").addEventListener("click",()=>{Be==="polygon"?(De.pop(),un(),Ti()):zr.length>0&&(zr.pop(),W1())});document.getElementById("btn-poly-undo").addEventListener("click",()=>{De.pop(),un(),Ti()});document.getElementById("btn-poly-clear").addEventListener("click",()=>{De=[],un(),Ti()});document.querySelectorAll("[data-tool]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.tool;Na(t)})});document.querySelectorAll("[data-preset]").forEach(e=>{e.addEventListener("click",()=>{pl(e.dataset.preset)})});document.querySelectorAll("#mode-segmented .seg-btn").forEach(e=>{e.addEventListener("click",()=>{li=e.dataset.mode,document.querySelectorAll("#mode-segmented .seg-btn").forEach(t=>t.classList.toggle("active",t===e)),vt()})});N1.addEventListener("click",()=>{st=null,vt()});function gl(e){bn=Math.max(2,Math.min(20,Math.round(e))),ou.value=String(bn),g2.textContent=String(bn),vt()}ou.addEventListener("input",()=>gl(Number(ou.value)));document.getElementById("btn-portions-minus").addEventListener("click",()=>gl(bn-1));document.getElementById("btn-portions-plus").addEventListener("click",()=>gl(bn+1));Qh.addEventListener("input",()=>{ru=Number(Qh.value),y2.textContent=`${ru}°`,vt()});Xh.addEventListener("input",()=>{const e=parseFloat(Xh.value);di=Number.isFinite(e)&&e>0?e:null,En(),je()});Yh.addEventListener("change",()=>{ul=Yh.value,En(),je()});Jh.addEventListener("change",()=>{M1=Jh.checked,je()});em.addEventListener("change",()=>{R1=em.checked,je()});tm.addEventListener("change",()=>{D1=tm.checked,je()});rm.addEventListener("input",()=>{const e=Number(rm.value);Ba=e/100,v2.textContent=`${e}%`,Ve&&Ve.totalAreaPixels>0&&(wi=ol(Ve,Ba)),je()});document.getElementById("btn-zoom-in").addEventListener("click",()=>hl(qe*1.25));document.getElementById("btn-zoom-out").addEventListener("click",()=>hl(qe/1.25));dl.addEventListener("click",V1);function Y1(){if(!Ve||Ve.totalAreaPixels<=0){Qt(He(Ne).toastNothingToExport);return}u2(fl()),Qt(He(Ne).toastPngExported)}function J1(){if(!Ve||Ve.totalAreaPixels<=0){Qt(He(Ne).toastNothingToExport);return}l2(fl()),Qt(He(Ne).toastSvgExported)}document.getElementById("btn-export-png").addEventListener("click",Y1);document.getElementById("btn-quick-png").addEventListener("click",Y1);document.getElementById("btn-export-svg").addEventListener("click",J1);document.getElementById("btn-quick-svg").addEventListener("click",J1);P1.addEventListener("click",()=>Z1(Ne==="es"?"en":"es"));new ResizeObserver(()=>F1()).observe(Mr);Z1(Ne);o2();F1();pl("blob");
