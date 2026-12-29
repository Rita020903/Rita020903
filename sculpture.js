// Six miniature sets built from the public exercises. Coordinates are in stage units.
// One batched mesh, one local type atlas and one light-space map per active scene.
'use strict';
const createSculpture = (() => {
  const {cos,sin,abs,PI,min,max,hypot}=Math, TAU=2*PI;
  const clamp=(a,l,h)=>min(h,max(l,a)), zero=[0,0,0];
  const sum=(a,b)=>a.map((v,i)=>v+b[i]);
  const sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const mul=(a,k)=>a.map(v=>v*k);
  const unit=a=>mul(a,1/(hypot(...a)||1));
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const transform=(m,[x,y,z])=>[m[0]*x+m[3]*y+m[6]*z,m[1]*x+m[4]*y+m[7]*z,m[2]*x+m[5]*y+m[8]*z];
  const basis=([x=0,y=0,z=0]=zero)=>{
    const a=cos(x),b=sin(x),c=cos(y),d=sin(y),e=cos(z),f=sin(z);
    return [c*e,c*f,-d,b*d*e-a*f,b*d*f+a*e,b*c,a*d*e+b*f,a*d*f-b*e,a*c];
  };
  const color=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
  const white='#f8fbff', pearl='#d3e5ff', navy='#122957', blue='#2459ed', mint='#01b4ac', warm='#ff8050';
  function build(index,step) {
    const mesh=[],ids=[],atlas=document.createElement('canvas');
    atlas.width=atlas.height=1024;
    const ink=atlas.getContext('2d');
    ink.fillStyle='white';ink.textAlign='center';ink.textBaseline='middle';
    let origin=zero,axes=basis(),motion=0,cols=0;
    const pitch=PI/2, stride=12;
    function group(p,r,run){
      const saved=axes,prev=origin,m=basis(r);
      origin=sum(origin,transform(axes,p));
      axes=[0,3,6].flatMap(i=>transform(saved,m.slice(i,i+3)));
      run();axes=saved;origin=prev;
    }
    function moving(mode,run){const old=motion;motion=mode;run();motion=old}
    function vertex(p,n,c,u=-1,v=0){
      const i=mesh.length/stride;
      mesh.push(...sum(origin,transform(axes,p)),...transform(axes,n),...c,u,v,motion);
      return i;
    }
    function grid(w,h,fn){
      for(let i=0;i<=w;i++)for(let j=0;j<=h;j++){
        const k=fn(i,j);
        if(i*j)ids.push(k-h-2,k-1,k,k-h-2,k,k-h-1);
      }
    }
    // Each planar patch wraps around a smaller rectangular core to form the bevel.
    function box(x,y,z,w,h,d,r,hex,rot){
      const half=[w/2,h/2,d/2],c=color(hex);
      r=clamp(r,.0001,min(...half)*.999);
      const core=half.map(l=>l-r),n=r<.035?1:r<.12?2:4;
      const coord=half.map((len,i)=>{
        const arr=Array.from({length:n+1},(_,j)=>core[i]+r*j/n);
        return arr.slice().reverse().map(a=>-a).concat(arr);
      });
      group([x,y,z],rot,()=>{
        for(let a=0;a<3;a++)for(const side of [-1,1]){
          const b=(a+1)%3,e=(a+2)%3;
          grid(2*n+1,2*n+1,(i,j)=>{
            const p=[];p[a]=side*half[a];p[b]=coord[b][i];p[e]=coord[e][j];
            const foot=p.map((k,l)=>clamp(k,-core[l],core[l]));
            const normal=unit(sub(p,foot));
            return vertex(sum(foot,mul(normal,r)),normal,c);
          });
        }
      });
    }
    function ball(x,y,z,w,h,d,hex,rot){
      const c=color(hex),n=max(w,h,d)>.18?16:9;
      group([x,y,z],rot,()=>grid(n*2,n,(i,j)=>{
        const a=i*PI/n,b=j*PI/n-pitch,u=cos(b)*sin(a),v=sin(b),q=cos(b)*cos(a);
        return vertex([w*u,h*v,d*q],unit([u/w,v/h,q/d]),c);
      }));
    }
    function rod(a,b,r,hex,end=r){
      const delta=sub(b,a),axis=unit(delta),c=color(hex),n=max(r,end)>.19?48:18;
      const left=unit(cross(axis,abs(axis[0])>.9?[0,1,0]:[1,0,0])),up=cross(axis,left);
      grid(n,5,(i,j)=>{
        const f=TAU*i/n,q=sum(mul(left,cos(f)),mul(up,sin(f)));
        const norm=j<2?mul(axis,-1):j>3?axis:unit(sum(mul(q,hypot(...delta)),mul(axis,r-end)));
        return vertex(sum(j>2?b:a,mul(q,[0,r,r,end,end,0][j])),norm,c);
      });
    }
    function ring(x,y,z,r,tube,hex,rot,start=0,end=TAU){
      const c=color(hex),n=max(12,Math.ceil(abs(end-start)*10));
      group([x,y,z],rot,()=>grid(n,14,(i,j)=>{
        const u=start+(end-start)*i/n,v=TAU*j/14;
        const radial=[cos(u),sin(u),0],normal=[cos(u)*cos(v),sin(u)*cos(v),sin(v)];
        return vertex(sum(mul(radial,r),mul(normal,tube)),normal,c);
      }));
    }
    function label(x,y,z,w,h,str,hex,rot,weight=700){
      const c=color(hex),col=cols%2*512,row=Math.floor(cols++/2)*80;
      ink.font=weight+' 60px -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif';
      const sw=min(500,ink.measureText(str).width+8);
      ink.fillText(str,col+256,row+42,sw-6);
      const len=min(w,sw*h/65);
      group([x,y,z],rot,()=>grid(1,1,(i,j)=>vertex([(i-.5)*len,(.5-j)*h,0],[0,0,1],c,
        (col+256+sw*(i-.5))/1024,(row+2+j*76)/1024)));
    }
    function shade(x,y,z,w,d,alpha=.35){
      grid(1,1,(i,j)=>vertex([x+(i-.5)*w,y,z+(j-.5)*d],[0,1,0],[alpha,0,0],i-3,j));
    }
    function deck(){
      const trim=[blue,'#008f99','#644af0','#4771e6','#009aaa','#6450df'][index];
      box(0,-.39,0,6.89,.26,4.06,.127,trim);
      box(0,-.247,0,7.08,.17,4.25,.08,'#91bcff');
      box(0,-.137,0,7.2,.274,4.4,.136,white);
      for(let k=0;k<6;k++)box(-.5+k*.2,-.123,2.2,.135,.05,.012,.005,k===index?trim:'#adc6eb');
    }
    function gallery(reviewed){
      // EN-01, artwork 1. The English direction already agrees with the original.
      for(let i=-3;i<=3;i++)box(i,.006,0,.014,.01,4.09,.004,'#d4e3fb');
      for(let z=-1;z<=1;z++)box(0,.006,z,6.96,.01,.014,.004,'#d4e3fb');
      shade(.12,.018,.98,6.5,2.4,.17);
      // The gallery, a framed work, and two glazed doors with steel handles.
      box(-.64,1.82,-1.74,5.55,3.64,.53,.13,white);
      box(-2.32,1.95,-1.4,1.56,1.96,.17,.044,pearl);
      box(-2.35,1.97,-1.28,1.45,1.86,.12,.043,white);
      box(-2.35,1.97,-1.2,1.23,1.64,.04,.018,'#caeaff');
      ball(-2.14,2.32,-1.159,.258,.258,.025,'#ff965c');
      for(let i=0;i<3;i++){
        const x=-2.75+i*.4,h=[.68,.39,.2][i];
        box(x,1.17+h/2,-1.152,.4,h,.04,.019,[blue,mint,'#4967ce'][i]);
        rod([x,1.17+h,-1.17],[x,1.17+h,-1.125],.2,[blue,mint,'#4967ce'][i]);
      }
      box(.56,1.78,-1.39,3.5,3.56,.44,.1,navy);
      for(let side of [-1,1]){
        const x=.56+side*.79;
        box(x,1.67,-1.13,1.51,3.2,.17,.05,'#69c7f6');
        for(let dx of [-.33,-.17,.45])box(x+dx,1.74,-1.032,dx===-.33?.18:.048,1.99,.018,.006,'#b9edff',[0,0,-.26]);
        box(x,1.49,-1.01,1.53,.14,.045,.02,white);
        const handle=.56+side*.205;
        for(let y of [.98,1.9])rod([handle,y,-1.06],[handle,y,-.83],.054,navy);
        rod([handle,.88,-.82],[handle,2,-.82],.064,white);
      }
      box(.55,.05,-.93,3.45,.1,.76,.049,'#a8bddd');
      // Direction sign, offset from the doors. Both lines stay fixed during review.
      group([-.5,3.59,.03],[0,.09,0],()=>{
        for(let x of [-1.64,1.64])rod([x,-.23,-1.62],[x,.35,-.04],.063,navy);
        box(0,0,0,5.05,1.44,.34,.15,'#1035b7');
        box(0,0,.127,5.02,1.41,.18,.088,blue);
        box(-.88,0,.227,.027,1.03,.014,.006,'#90d2ff');
        box(-1.66,0,.255,1.08,.165,.065,.025,white);
        for(let sign of [-1,1])box(-1.96,sign*.173,.255,.62,.165,.065,.025,white,[0,0,sign*.76]);
        label(.81,.293,.24,2.44,.6,'向左转',white);
        label(.8,-.305,.24,2.68,.575,'Turn left',white);
      });
      // A row of floor chevrons points to the route the reviewer checks.
      for(let i=0;i<4;i++)moving(3+i,()=>{
        const x=-2.56+i*.77;
        for(let a of [-1,1])box(x,.055,1.22+.22*a,.62,.07,.18,.032,reviewed?'#00a889':blue,[0,-a*.88,0]);
      });
      shade(-2.73,.02,-.49,1.55,1.48);
      rod([-2.73,.02,-.49],[-2.73,.72,-.49],.31,'#79b6fb',.43);
      ring(-2.73,.73,-.49,.412,.05,pearl,[pitch,0,0]);
      for(let i=0;i<9;i++){
        const a=i*2.4;
        ball(-2.73+.23*sin(a),1.04+i*.034,-.5+.21*cos(a),.155,.39+i*.018,.145,
          ['#009ca0','#13c6ac','#63e0bb'][i%3],[.64*cos(a),0,-.75*sin(a)]);
      }
      // Review station. Changing the appeal status never edits the sign.
      shade(2.28,.02,.72,2.6,2.6);
      group([2.26,0,.73],[0,.12,0],()=>{
        box(0,.13,0,1.55,.26,1.18,.105,navy);
        box(0,.66,0,.44,1.21,.36,.12,pearl);
        group([0,1.67,0],[-.24,0,0],()=>{
          box(0,0,0,2,1.94,.32,.155,navy);
          box(0,0,.15,1.88,1.82,.15,.074,white);
          const c=reviewed?'#009b83':'#ee6034';
          label(0,.555,.24,1.63,.365,reviewed?t('Upheld','申诉通过'):t('Model B','模型 B'),navy);
          rod([0,-.195,.22],[0,-.195,.292],.48,c);
          const strokes=reviewed?[[-.14,-.275,.308,-.77],[.095,-.19,.58,.87]]:[[0,-.18,.66,.79],[0,-.18,.66,-.79]];
          for(let [x,y,l,r] of strokes)box(x,y,.307,l,.117,.061,.03,white,[0,0,r]);
        });
      });
    }
    function workshop(s){
      // DF-0001, frame 2. Only the caption changes. The star stays on the left.
      const ok=s>0,verified=s>1,accepted=s>2;
      shade(-.63,.012,.615,5.66,3.11,.46);
      group([-.59,0,.41],[0,.09,0],()=>{
        box(0,.19,0,4.48,.34,2.51,.15,'#2587bb');
        box(0,.37,0,4.36,.17,2.39,.084,'#68cbc9');
        for(let side of [-1,1]){
          box(2.15*side,.585,0,.177,.94,2.46,.081,mint);
          box(0,.59,1.16*side,4.45,.94,.184,.086,'#15b6b1');
          label(side*1.07,.628,1.27,1.42,.48,side>0?'R':'L',white);
          box(0,1.065,1.16*side,4.34,.047,.17,.02,'#75ede6');
        }
        box(0,.749,0,.16,.634,2.29,.075,white);
        group([0,2.37,-1.44],[-.14,0,0],()=>{
          box(0,0,0,4.5,2.46,.278,.13,'#007d8e');
          box(0,0,.125,4.29,2.26,.196,.097,'#efffff');
          for(let i=-1;i<=1;i++){
            const x=i*1.17;
            box(x,.31,.24,1.063,.765,.064,.032,i===0&&!verified?'#ffdbca':'#abeede');
            label(x,.31,.29,.84,.47,i===0&&!verified?(ok?'…':'×'):'✓',i===0&&!verified?'#cb4a28':'#037c6b');
          }
          label(0,-.508,.258,3.72,.57,accepted?t('Accepted  +1','验收通过 +1'):(ok?'left':'right')+'   /   '+['2/3','2/2','3/3'][s],ok?'#02656e':'#c44426');
        });
        shade(-1.08,.466,0,2.07,1.7,.44);
        moving(1,()=>group([-1.08,1.41,.1],[-.32,.04,.15],()=>{
          const points=Array.from({length:10},(_,i)=>{
            const r=i%2?.45:.914,angle=TAU*i/10;
            return [r*sin(angle),r*cos(angle),0];
          });
          for(let i=0;i<10;i++)for(let sign of [-1,1]){
            const p=points[i],q=points[(i+1)%10],f=[0,0,sign*.4];
            const n=unit(mul(cross(sub(p,f),sub(q,f)),-sign));
            const c=color(i%2?'#ffae22':'#ffda44');
            ids.push(...[p,q,f].map(a=>vertex(a,n,c)));
          }
        }));
      });
      // Physical capture camera on a tripod.
      shade(2.36,.01,-.15,2.28,2.33);
      for(let i=0;i<3;i++){
        const a=TAU*i/3;
        const p=[2.36+.859*sin(a),.099,-.15+.917*cos(a)];
        rod([2.36,2.24,-.15],p,.082,navy,.048);
        ball(...p,.134,.092,.134,navy);
      }
      rod([2.36,1.77,-.15],[2.36,2.55,-.15],.18,blue);
      group([2.32,2.93,-.15],[0,-.46,0],()=>{
        box(0,0,0,1.79,1.24,.98,.16,navy);
        box(.024,.643,0,.744,.315,.66,.103,'#244575');
        box(.625,.654,.06,.28,.178,.293,.066,warm);
        for(let [k,r,c] of [[.5,.543,blue],[.83,.48,navy],[.91,.398,pearl],[.945,.347,navy],[.959,.264,'#2255be']]){
          rod([-.04,.018,k-.142],[-.04,.018,k],r,c);
        }
        ball(.044,.115,.962,.082,.082,.041,'#a3e5ff');
        ball(-.685,.375,.485,.086,.086,.064,'#ff5f36');
      });
    }
    function ledger(expanded){
      // A real waterfall. The middle bar starts at the prior total, with a common baseline.
      const amounts=[15000,-6700,8300],unitY=3.01/amounts[0];
      const names=[t('Seabreeze','海风字幕'),t('Others','其他项目'),t('October','10 月合计')];
      const colors=['#6047ec','#00a99b','#225bee'];
      for(let i=0;i<3;i++){
        const x=(i-1)*2.28;
        box(x,.024,0,2.02,.05,2.25,.022,'#dbe6ff');
        shade(x,.054,0,2.38,2.62,.3);
        if(i===1&&!expanded){
          for(let k=0;k<4;k++)box(x,.08,-.86+k*.51,1.61,.027,.073,.013,'#86a3cf');
          label(x,.13,.06,1,.976,'?',navy,[-pitch,0,0]);
          continue;
        }
        const h=abs(amounts[i])*unitY,low=.08+(i===1?amounts[2]*unitY:0);
        const y=low+h;
        box(x,low+h*.5,0,1.717,h,1.6,.104,colors[i]);
        box(x,y-.117,0,1.754,.145,1.643,.07,['#9179ff','#63e6d6','#61beff'][i]);
        for(let k=0;k<6;k++)box(x-.581+.232*k,low+.172,.81,.096,.078,.028,.012,'#cbebff');
        label(x,y-.61,.827,1.55,.428,names[i],white);
        group([x,y+.505,.09],[0,.22,0],()=>{
          box(0,0,0,2.154,.716,.145,.07,white);
          label(0,.013,.093,1.976,.48,['+$15,000','−$6,700','+$8,300'][i],i===1?'#00786c':navy);
        });
      }
      if(expanded)for(let k=0;k<2;k++)for(let i=0;i<3;i++){
        const x=(k?1:-1)*1.14+i*.184-.184;
        box(x,.079+amounts[k*2]*unitY,.72,.113,.05,.058,.019,'#546b9f');
      }
      for(let i=-3;i<=3;i++)box(i,.021,1.627,.82,.026,.056,.012,'#9cb4ed');
    }
    // Paper Radar. Follow a pair of numbers back to the column heading.
    function radar(s) {
      const blue='#214de1',ink='#112761',sky='#9fbeeb',white='#ffffff',gold='#ffb72d';
      shade(-1.16,.01,-.6,5,2.7);
      group([-1.16,2.04,-.79],[-.13,.16,-.035],()=>{
        box(0,0,0,4,4.12,.25,.12,blue);
        box(0,0,.18,3.66,3.8,.12,.06,'#c6d9fa');
        box(0,0,.26,3.58,3.72,.06,.03,white);
        box(0,1.85,.35,1.26,.42,.2,.09,ink);
        box(0,1.78,.46,.88,.08,.04,.02,sky);
        label(0,1.16,.32,3.1,.7,'CheckList',ink);
        box(0,.71,.31,3.04,.04,.02,.01,sky);
        label(-.87,.37,.32,1.29,.36,t('Table 4','表 4'),blue);
        box(.75,.37,.32,1.43,.41,.04,.02,s?'#ffdf78':'#e6effe');
        label(.75,.37,.36,1.28,.32,s?t('Tests','测试项'):'?',ink);
        for(let i=0;i<2;i++){
          const y=-.18-i*.58;
          label(-.91,y,.32,1.39,.32,i?t('Unaided','无辅助'):t('Assisted','有辅助'),ink);
          box(.75,y,.32,1.46,.52,.04,.02,s?'#ffefb6':'#e5eeff');
          label(.75,y,.36,1.33,.54,i?'5.8':'13.5',blue);
        }
        for(let j=0;j<3;j++)box(-.27*j,-1.21-j*.19,.31,3-j*.54,.075,.025,.01,sky);
      });
      shade(1.97,.01,.31,3.74,3.18);
      for(let j=0;j<2;j++)group([1.97,.16+.32*j,.27],[0,j ? .18 : -.1,0],()=>{
        for(let h of [-.13,.13])box(0,h,0,2.55,.06,1.75,.03,j?'#4e90fb':ink);
        box(0,0,0,2.46,.21,1.7,.05,white);
        box(-1.22,0,0,.13,.31,1.75,.06,j?'#4e90fb':ink);
      });
      moving(2,()=>group([1.9,2.63,.75],[-.19,.26,0],()=>{
        rod([.58,-.8,0],[.95,-1.29,0],.12,gold);
        rod([.85,-1.16,0],[1.31,-1.79,0],.22,ink);
        ball(1.31,-1.79,0,.22,.22,.22,ink);
        ring(0,0,0,1.09,.135,blue);
        ring(0,0,.055,.97,.06,gold);
        rod([0,0,-.04],[0,0,.04],.94,'#def6ff');
        ring(0,0,.058,.8,.045,white,[0,0,0],1.72,2.49);
        label(0,0,.085,1.53,s ? .5 : 1.23,s?t('Tests','测试项'):'?',ink);
      }));
    }

    // Listening Lab. Match the speaker turns to the active textbook edition.
    function listening(s) {
      const blue='#1a51e9',ink='#0d2352',white='#ffffff',gold='#ffbe35',teal='#007d86';
      shade(-1.2,.012,-.7,4.8,3.4);
      for(let j=0;j<2;j++){
        const meadow=!!s!==!!j,cover=meadow?teal:blue;
        group([j?-.26:-1.37,j?2.1:1.9,j?-1.45:-.37],[-.085,j?-.02:.12,0],()=>{
          box(0,0,0,2.78,3.68,.42,.05,'#fffbed');
          for(let z of [-.25,.25])box(0,0,z,2.92,3.8,.1,.05,cover);
          box(-1.37,0,0,.31,3.8,.61,.15,cover);
          for(let y of [1.51,1.33,-1.5])box(-1.37,y,0,.32,.07,.62,.035,gold);
          if(j)return;
          label(.08,1.21,.325,2.25,.57,meadow?'Meadow 7':'Harbor 7',white);
          label(.08,.6,.325,2.27,.36,'At the library',white);
          if(meadow){
            ball(.11,-.4,.39,.56,.42,.11,white);
            ball(.46,-.11,.38,.28,.28,.09,white);
            ball(.52,-.08,.48,.05,.05,.04,ink);
            rod([.71,-.15,.38],[1,-.15,.38],.11,gold,.01);
            ball(-.14,-.34,.5,.37,.19,.08,gold,[0,0,-.36]);
          }else{
            ring(.1,-.37,.37,.54,.065,gold);
            rod([.1,-.37,.38],[.32,-.59,.38],.046,white);
            rod([.1,-.37,.38],[.1,-.76,.38],.046,white);
            ball(.1,-.37,.4,.079,.079,.07,white);
          }
        });
      }
      shade(1.75,.01,.39,3.45,2.6);
      group([1.65,1.96,.05],[0,.28,-.08],()=>{
        ring(0,0,0,1.32,.16,blue,[0,0,0],-.16,PI+.16);
        ring(0,0,0,1.14,.1,ink,[0,0,0],.41,PI-.41);
        for(let side of [-1,1]){
          const x=side*1.3;
          rod([x,0,0],[x,-.78,0],.11,'#9fc7ff');
          ball(x,-1,0,.3,.75,.57,blue);
          ball(side*.97,-1,0,.28,.74,.58,ink);
          ball(side*1.53,-1,0,.115,.48,.37,white);
        }
      });
      shade(-.34,.014,1.47,5.66,1.26);
      group([-.34,.53,1.4],[-.23,.04,0],()=>{
        box(0,0,0,5.04,1.06,.54,.19,ink);
        label(-1.48,0,.295,1.75,.39,s?'Jo + Pat':'Mia + Leo',white);
        const bars=s?[2,4,7,3,2,4,3,5,6,4,3,1]:[3,5,2,4,7,4,6,3,4,2,3,1];
        bars.forEach((v,i)=>moving(7,()=>box(-.24+i*.215,0,.3,.115,v*.095,.07,.03,i<6?'#8ae5ff':gold)));
      });
    }

    // Talent Match. Compare a single job requirement across three résumés.
    function talent(s) {
      const blue='#214def',ink='#122650',white='#ffffff',sky='#c0d7fb',green='#007c6a';
      for(let i=0;i<3;i++){
        const mid=i===1,x=(i-1)*2.19,accent=s?(mid?green:'#a45314'):blue;
        const word=[t('Handled','负责周报'),t('Independently','独立维护'),t('Helped','协助同事')][i];
        shade(x,.01,-.53,2.7,2.8);
        group([x,1.88+(mid&&s ? .47 : 0),mid?-.83:-.4],[-.13,.1-(i-1)*.14,0],()=>{
          box(0,0,0,2.09,3.72,.22,.105,accent);
          box(0,-.2,.14,1.97,3.18,.12,.055,white);
          label(0,1.62,.135,1.4,.41,'C0'+(i+1),white);
          rod([0,.72,.2],[0,.72,.26],.55,'#e6f0ff');
          ball(0,.85,.28,.21,.21,.12,blue);
          ball(0,.46,.28,.36,.17,.11,blue);
          for(let j=0;j<3;j++)box(j===2?-.17:0,-.05-j*.18,.22,j===2?1.18:1.52,.09,.04,.02,sky);
          box(0,-.93,.24,1.85,.62,.07,.035,s?(mid?'#97efd7':'#ffe7c7'):'#e4efff');
          if(s)label(0,-.93,.3,1.73,.37,word,ink);
          else box(0,-.93,.295,1.36,.14,.06,.03,blue);
          box(-.18,-1.48,.22,1.17,.095,.04,.02,sky);
        });
      }
      shade(0,.015,1.31,5.68,1.36);
      group([0,.54,1.27],[-.24,.04,0],()=>{
        box(0,0,0,5.16,1.06,.56,.15,ink);
        box(-1.83,0,.29,1.15,.67,.08,.04,blue);
        label(-1.83,0,.35,.96,.43,'J01',white);
        label(.58,0,.3,3.27,.42,t('Weekly SQL report','SQL 周报'),white);
      });
    }
    deck();
    [gallery,workshop,ledger,radar,listening,talent][index](step);
    if(cols>24||mesh.length/stride>=65536)throw Error('Set exceeds atlas or index limit');
    return {data:new Float32Array(mesh),ids:new Uint16Array(ids),atlas};
  }

  // In the shadow pass each fragment stores its depth as a pair of color channels.
  const vertex=`
    attribute vec3 p,n,tint;
    attribute vec2 uv;
    attribute float part;
    uniform mat3 view;
    uniform vec4 frame;
    uniform float time;
    uniform bool depthPass;
    varying vec3 base,normal,lightP;
    varying vec2 tex;
    void main(){
      vec3 v=p;
      if(part==1.) v.y+=.13*sin(time*2.1);
      if(part==2.) v.x+=.085*sin(time*2.);
      if(part==7.) v.y*=1.+.035*sin(time*5.+v.x*7.);
      base=tint;
      if(part>=3.&&part<7.) base+=vec3(.16,.25,.18)*pow(max(0.,cos(time*3.+part*1.47)),3.);
      vec3 L=normalize(vec3(-.52,1.,.48));
      vec3 A=normalize(cross(vec3(0.,0.,1.),L));
      vec3 B=cross(L,A);
      vec3 q=v-vec3(0.,1.6,0.);
      lightP=vec3(dot(A,q),dot(B,q),-dot(L,q))*.092+.5;
      normal=n; tex=uv;
      vec3 pos=view*q;
      float w=1.-pos.z*.025;
      gl_Position=depthPass?vec4(lightP*2.-1.,1.):vec4(pos.xy*frame.xy+frame.zw*w,-pos.z*.12,w);
    }`;
  const fragment=`
    precision highp float;
    varying vec3 base,normal,lightP;
    varying vec2 tex;
    uniform mat3 view;
    uniform bool depthPass;
    uniform sampler2D typeMap,lightMap;
    float sampleLight(vec2 off,float bias){
      vec4 c=texture2D(lightMap,lightP.xy+off);
      float z=c.r+c.g/255.;
      return smoothstep(bias,bias+.006,lightP.z-z);
    }
    void main(){
      if(depthPass){
        if(tex.x< -1.5||tex.x>=0.)discard;
        float d=gl_FragCoord.z*255.;
        gl_FragColor=vec4(floor(d)/255.,fract(d),0.,1.);
        return;
      }
      if(tex.x< -1.5){
        float m=length(vec2(tex.x+2.5,tex.y-.5))*2.;
        float a=base.r*pow(max(0.,1.-m*m),2.);
        if(a<.01)discard;
        gl_FragColor=vec4(.048,.134,.36,a);return;
      }
      if(tex.x>=0.) {
        float a=texture2D(typeMap,tex).a;
        if(a<.06)discard;
        gl_FragColor=vec4(base,a);return;
      }
      vec3 N=normalize(normal);
      vec3 L=normalize(vec3(-.52,1.,.48));
      float lambert=dot(N,L);
      float bias=.0012+.0023*(1.-lambert);
      float occ=0.;
      if(lambert>0.){
        for(int i=0;i<16;i++){
          float k=float(i);
          vec2 dir=vec2(cos(k*2.39996),sin(k*2.39996));
          occ+=sampleLight(dir*.0022*sqrt(k),bias);
        }
        occ*=.0625;
      }
      vec3 eye=view*N;
      vec3 R=reflect(vec3(0.,0.,-1.),eye);
      float edge=pow(1.-max(0.,eye.z),3.);
      float soft=.80+.145*N.y+.055*N.z;
      float lit=max(0.,lambert)*(1.-occ);
      vec3 albedo=base*(vec3(.91,.955,1.)*soft+vec3(.26,.216,.19)*lit);
      albedo+=vec3(.064,.10,.19)*max(0.,-N.y);
      albedo*=1.-occ*vec3(.23,.192,.1)*max(0.,lambert);
      float gloss=pow(max(0.,dot(R,normalize(view*L))),29.)*(1.-occ);
      float rim=pow(max(0.,dot(R,normalize(vec3(.7,.29,-.65)))),9.);
      float strip=pow(max(0.,1.-abs(R.y-.69-.15*R.x)),15.)*.095;
      vec3 paint=albedo+vec3(1.,.97,.9)*(.33*gloss+strip)+vec3(.47,.74,1.)*(.36*rim+.23*edge);
      gl_FragColor=vec4(paint,1.);
    }`;
  function engine(gl){
    const program=gl.createProgram();
    for(const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,code);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const verts=gl.createBuffer(),indices=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,verts);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
    let offset=0;
    for(const [key,size] of [['p',3],['n',3],['tint',3],['uv',2],['part',1]]){
      const i=gl.getAttribLocation(program,key);
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,gl.FLOAT,false,48,offset);offset+=size*4;
    }
    const u=k=>gl.getUniformLocation(program,k),view=u('view'),frame=u('frame'),time=u('time'),depth=u('depthPass');
    function texture(name,index,filter){
      const tex=gl.createTexture();
      gl.activeTexture(gl.TEXTURE0+index);gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.uniform1i(u(name),index);
      return tex;
    }
    const atlas=texture('typeMap',0,gl.LINEAR_MIPMAP_LINEAR),shadow=texture('lightMap',1,gl.LINEAR);
    const size=1024,F=gl.FRAMEBUFFER,T=gl.TEXTURE_2D,R=gl.RENDERBUFFER;
    const target=gl.createFramebuffer(),z=gl.createRenderbuffer();
    gl.bindFramebuffer(F,target);
    gl.texImage2D(T,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    gl.framebufferTexture2D(F,gl.COLOR_ATTACHMENT0,T,shadow,0);
    gl.bindRenderbuffer(R,z);gl.renderbufferStorage(R,gl.DEPTH_COMPONENT16,size,size);
    gl.framebufferRenderbuffer(F,gl.DEPTH_ATTACHMENT,R,z);
    if(gl.checkFramebufferStatus(F)!==gl.FRAMEBUFFER_COMPLETE)throw Error('No shadow target');
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    let count=0;
    function paint(w,h){
      gl.viewport(0,0,w,h);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
    }
    return {
      load({data,ids,atlas}){
        count=ids.length;
        gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ids,gl.STATIC_DRAW);
        gl.activeTexture(gl.TEXTURE0);
        gl.texImage2D(T,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
        gl.generateMipmap(T);
        gl.activeTexture(gl.TEXTURE1);gl.bindTexture(T,null);
        gl.bindFramebuffer(F,target);gl.disable(gl.BLEND);
        gl.clearColor(1,1,1,1);gl.uniform1i(depth,1);gl.uniform1f(time,0);
        paint(size,size);
        gl.bindFramebuffer(F,null);gl.bindTexture(T,shadow);gl.enable(gl.BLEND);
        gl.clearColor(0,0,0,0);gl.uniform1i(depth,0);
      },
      draw(m,f,a){
        gl.uniformMatrix3fv(view,false,m);gl.uniform4fv(frame,f);gl.uniform1f(time,a);
        paint(gl.drawingBufferWidth,gl.drawingBufferHeight);
      },
      dispose(){
        gl.deleteProgram(program);gl.deleteTexture(atlas);gl.deleteTexture(shadow);
        gl.deleteBuffer(verts);gl.deleteBuffer(indices);gl.deleteFramebuffer(target);gl.deleteRenderbuffer(z);
      }
    };
  }
  // Software fallback. Reuse the scene mesh, projection and text atlas.
  function software(ctx){
    let v,faces,p,font,image,depth;
    return {
      load({data,ids,atlas}){
        v=data;faces=ids;p=new Float32Array(v.length);
        font=atlas.getContext('2d').getImageData(0,0,1024,1024).data;
      },
      draw(m,f,a){
        const {width:w,height:h}=ctx.canvas;
        if(!image||image.width!==w||image.height!==h){
          image=ctx.createImageData(w,h);depth=new Float32Array(w*h);
        }
        const out=image.data;
        out.fill(0);depth.fill(-Infinity);
        for(let i=0;i<v.length;i+=12){
          let x=v[i],y=v[i+1],z=v[i+2],part=v[i+11];
          if(part===1)y+=.13*sin(a*2.1);
          if(part===2)x+=.085*sin(a*2);
          if(part===7)y*=1+.035*sin(a*5+x*7);
          y-=1.6;
          const d=m[2]*x+m[5]*y+m[8]*z,k=1/(1-.025*d);
          p[i]=(1+f[2]+(m[0]*x+m[3]*y+m[6]*z)*k*f[0])*w*.5;
          p[i+1]=(1-f[3]-(m[1]*x+m[4]*y+m[7]*z)*k*f[1])*h*.5;
          p[i+2]=d*k;
          const X=v[i+3],Y=v[i+4],Z=v[i+5];
          p[i+3]=.75+.16*Y+.045*Z+.225*max(0,-.52*X+Y+.48*Z);
          p[i+4]=part>=3&&part<7?.22*max(0,cos(a*3+part*1.47))**3:0;
          p[i+5]=v[i+9]*k;p[i+6]=v[i+10]*k;
        }
        for(let t=0;t<faces.length;t+=3){
          const i=12*faces[t],j=12*faces[t+1],l=12*faces[t+2];
          const X=p[i],Y=p[i+1],dx=p[j]-X,dy=p[j+1]-Y,ex=p[l]-X,ey=p[l+1]-Y;
          const det=dx*ey-dy*ex;
          if(abs(det)<.00001)continue;
          const x0=max(0,Math.ceil(min(X,p[j],p[l])-.5)),x1=min(w,max(X,p[j],p[l])-.5);
          const y0=max(0,Math.ceil(min(Y,p[j+1],p[l+1])-.5)),y1=min(h,max(Y,p[j+1],p[l+1])-.5);
          const mode=v[i+9];
          for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
            const A=x+.5-X,B=y+.5-Y;
            const b=(A*ey-B*ex)/det,c=(B*dx-A*dy)/det,r=1-b-c;
            if(r<0||b<0||c<0)continue;
            const z=p[i+2]*r+p[j+2]*b+p[l+2]*c,idx=y*w+x;
            if(z<depth[idx])continue;
            const o=idx*4;
            let light=p[i+3]*r+p[j+3]*b+p[l+3]*c,alpha=1;
            if(mode!==-1){
              const k=1/(1+z*.025),u=k*(p[i+5]*r+p[j+5]*b+p[l+5]*c),q=k*(p[i+6]*r+p[j+6]*b+p[l+6]*c);
              if(mode<0){
                const s=v[i+6]*max(0,1-4*((u+2.5)**2+(q-.5)**2))**2;
                for(let ch=0;ch<3;ch++)out[o+ch]*=1-s;
                continue;
              }
              const n=((q*1024|0)*1024+(u*1024|0))*4+3;
              alpha=(font[n]+font[n-4]+font[n+4]+font[n-4096]+font[n+4096])/1275;
              if(!alpha)continue;
              light=1;
            }
            depth[idx]=z;
            for(let ch=0;ch<3;ch++)out[o+ch]=(v[i+6+ch]*light+p[i+4])*255*alpha+out[o+ch]*(1-alpha);
            out[o+3]=255;
          }
        }
        ctx.putImageData(image,0,0);
      },
      dispose(){}
    };
  }
  function mount(canvas,index,paused,step=0){
    let renderer,soft=false,gl;
    try{
      gl=canvas.getContext('webgl',{antialias:true,alpha:true,powerPreference:'low-power'});
      if(gl)renderer=engine(gl);
    }catch{
      const fresh=canvas.cloneNode(false);
      canvas.replaceWith(fresh);canvas=fresh;
    }
    if(!renderer){renderer=software(canvas.getContext('2d'));soft=true}
    canvas.dataset.renderer=soft?'canvas3d':'webgl';
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const actions=new AbortController(),opts={signal:actions.signal};
    let scene,active=true,off=false,phase=0,last=0,req=0,dirty=true;
    let dx=0,dy=0,drag=null,px=0,py=0,goalX=0,goalY=0,transition=0;
    const baseYaw=[-.34,-.31,-.205,-.295,-.33,-.24],basePitch=[.324,.425,.305,.31,.29,.305];
    function angle(x,y){
      return [cos(x),sin(x)*sin(y),-sin(x)*cos(y),0,cos(y),sin(y),sin(x),-cos(x)*sin(y),cos(x)*cos(y)];
    }
    function fit(m){
      const d=scene.data,aspect=canvas.width/canvas.height;
      let l=10,b=10,r=-10,h=-10;
      for(let i=0;i<d.length;i+=12){
        if(d[i+9]<-1.5)continue;
        const x=d[i],y=d[i+1]-1.6,z=d[i+2],k=1/(1-.025*(x*m[2]+y*m[5]+z*m[8]));
        const a=(x*m[0]+z*m[6])*k,v=(x*m[1]+y*m[4]+z*m[7])*k;
        l=min(l,a);r=max(r,a);b=min(b,v);h=max(h,v);
      }
      const scale=min(1.89*aspect/(r-l),1.9/(h-b),.34);
      return [scale/aspect,scale,-(l+r)*.5*scale/aspect,-(h+b)*.5*scale];
    }
    let frame;
    function draw(){
      const yaw=baseYaw[index]+dx, pitch=clamp(basePitch[index]+dy,.07,1.015);
      if(!frame)frame=fit(angle(yaw,pitch));
      const m=angle(yaw+px+.057*sin(phase*.72)+transition*.2,pitch+py+.018*sin(phase*.89));
      renderer.draw(m,frame,phase);
    }
    function tick(now){
      req=0;if(!active||off||document.hidden)return;
      if(!dirty&&now-last<(soft?95:31)){schedule();return}
      const dt=last?min(80,now-last):0;last=now;dirty=false;
      if(!paused&&!drag)phase+=dt*.001;
      const ease=media.matches?1:.22;
      px+=(goalX-px)*ease;py+=(goalY-py)*ease;
      transition*=1-ease;
      draw();
      if((!paused&&!drag)||abs(px-goalX)+abs(py-goalY)+transition>.001)schedule();
    }
    function schedule(){if(!req&&!off)req=requestAnimationFrame(tick)}
    function refresh(){dirty=true;frame=null;schedule()}
    function resize(){
      const r=min(soft?1:2.4,devicePixelRatio||1);
      const w=max(1,Math.round(canvas.clientWidth*r)),h=max(1,Math.round(canvas.clientHeight*r));
      if(w===canvas.width&&h===canvas.height)return;
      canvas.width=w;canvas.height=h;refresh();
    }
    function reset(){dx=dy=px=py=goalX=goalY=phase=transition=0;refresh()}
    function switchTo(k,s=0){
      const same=index===k&&scene;
      index=k;step=s;
      scene=build(index,step);
      renderer.load(scene);
      canvas.dataset.project=work[index].id;
      canvas.dataset.stage=step;
      if(!same)reset();
      transition=(media.matches||paused)?0:(same ? .34 : 1);
      frame=null;
      if(active)draw();
      refresh();
    }
    function rotate(x,y){dx=clamp(dx+x,-1.03,1.38);dy=clamp(dy+y,-.24,.59);refresh()}
    const size=new ResizeObserver(resize);size.observe(canvas);
    const visible=new IntersectionObserver(list=>{active=list[0].isIntersecting;if(active)refresh()});
    visible.observe(canvas);
    document.addEventListener('visibilitychange',refresh,opts);
    canvas.addEventListener('pointerdown',e=>{
      if(e.button!==0||drag)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY};
      canvas.setPointerCapture(drag.id);canvas.classList.add('held');
    },opts);
    canvas.addEventListener('pointermove',e=>{
      if(drag&&drag.id===e.pointerId){
        rotate((e.clientX-drag.x)*.008,(e.clientY-drag.y)*.006);
        drag.x=e.clientX;drag.y=e.clientY;
      }else if(!paused&&!media.matches&&e.pointerType==='mouse'){
        goalX=(e.offsetX/canvas.clientWidth-.5)*.23;goalY=(e.offsetY/canvas.clientHeight-.5)*.09;schedule();
      }
    },opts);
    canvas.addEventListener('pointerleave',()=>{goalX=goalY=0;schedule()},opts);
    canvas.addEventListener('lostpointercapture',()=>{drag=null;canvas.classList.remove('held');refresh()},opts);
    canvas.addEventListener('keydown',e=>{
      if(!['Home','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();
      if(e.key==='Home')return reset();
      rotate(e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0,e.key==='ArrowUp'?.09:e.key==='ArrowDown'?-.09:0);
    },opts);
    canvas.addEventListener('webglcontextrestored',()=>{renderer=engine(gl);renderer.load(scene);refresh()},opts);
    resize();switchTo(index,step);
    return {
      switchTo,reset,
      pause(value){paused=value;goalX=goalY=px=py=transition=0;refresh()},
      dispose(){off=true;cancelAnimationFrame(req);size.disconnect();visible.disconnect();actions.abort();renderer.dispose()}
    };
  }
  return mount;
})();
