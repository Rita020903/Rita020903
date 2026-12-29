// Six industry scenes built from the public exercises. Coordinates are in stage units.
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
      const type=index===3?'Georgia,"Songti SC",serif':index===2?'"SFMono-Regular",Consolas,"Courier New",monospace':'-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif';
      ink.font=weight+' 60px '+type;
      const sw=min(500,ink.measureText(str).width+8);
      ink.fillText(str,col+256,row+42,sw-6);
      const len=min(w,sw*h/65);
      group([x,y,z],rot,()=>grid(1,1,(i,j)=>vertex([(i-.5)*len,(.5-j)*h,0],[0,0,1],c,
        (col+256+sw*(i-.5))/1024,(row+2+j*76)/1024)));
    }
    function shade(x,y,z,w,d,alpha=.35){
      grid(1,1,(i,j)=>vertex([x+(i-.5)*w,y,z+(j-.5)*d],[0,1,0],[alpha,0,0],i-3,j));
    }
    // Sample curves in three dimensions. A transported frame keeps the tubes smooth.
    function cable(path, radius, tint, sides=6){
      let axis=zero;
      grid(path.length-1,sides,(i,j)=>{
        const p=path[i],d=unit(sub(path[min(i+1,path.length-1)],path[max(0,i-1)]));
        if(j===0)axis=unit(cross(d,i?cross(axis,d):abs(d[2])>.92?[1,0,0]:[0,0,1]));
        const a=j*TAU/sides,n=sum(mul(axis,cos(a)),mul(cross(d,axis),sin(a)));
        return vertex(sum(p,mul(n,radius)),n,color(typeof tint==='string'?tint:tint(i)));
      });
    }
    const sample=(n,fn)=>Array.from({length:n+1},(_,k)=>fn(k/n));
    function triangle(a,b,d,hex) {
      const normal=unit(cross(sub(b,a),sub(d,a))),c=color(hex);
      ids.push(vertex(a,normal,c),vertex(b,normal,c),vertex(d,normal,c));
    }
    function disc(p,normal,r,hex,sides=8){
      const e=unit(cross(normal,abs(normal[0])>.9?[0,0,1]:[1,0,0])),f=cross(normal,e);
      const start=mesh.length/stride,c=color(hex);
      for(let i=0;i<sides;i++){
        const a=TAU*i/sides;
        const k=vertex(sum(p,sum(mul(e,r*cos(a)),mul(f,r*sin(a)))),normal,c);
        if(i>=2)ids.push(start,k-1,k);
      }
    }
    function globalQA(after){
      const ice='#51fffa',red='#ff3967',ink='#091325',sea='#06406c';
      const toRad=PI/180,R=2.36;
      // A simplified coast silhouette, sampled in equal-distance rows on a globe.
      const regions=[
        [[-17,14],[-16,27],[-5,36],[13,37],[22,32],[31,31],[35,21],[43,12],[51,12],[48,5],[42,-2],[39,-9],[42,-15],[33,-26],[29,-33],[19,-35],[14,-23],[10,-18],[13,-8],[9,2],[3,6],[-6,4],[-10,6]],
        [[-10,36],[-9,44],[-1,44],[-5,48],[8,54],[19,54],[24,59],[36,66],[44,67],[40,71],[61,69],[69,72],[77,69],[91,77],[116,73],[133,70],[142,73],[165,68],[179,70],[169,61],[155,59],[157,52],[161,49],[158,46],[148,54],[137,54],[141,46],[134,43],[128,39],[128,34],[122,39],[117,37],[122,30],[117,23],[108,20],[109,12],[106,8],[101,12],[103,2],[99,7],[96,19],[89,22],[81,13],[78,7],[74,10],[69,23],[62,25],[51,28],[56,24],[59,22],[56,16],[46,12],[39,20],[34,32],[24,36],[28,42],[35,42],[41,46],[39,47],[29,45],[22,41],[23,37],[20,39],[13,45],[17,39],[14,39],[10,44],[4,43],[-1,37]],
        [[7,57],[9,63],[24,71],[31,70],[29,61],[24,59],[20,65],[16,58],[12,56]],
        [[-8,50],[1,51],[-2,58],[-6,59],[-5,54]], [[-11,51],[-7,52],[-6,55],[-10,55]],
        [[-75,61],[-55,81],[-24,83],[-12,76],[-21,70],[-46,60]], [[-24,63],[-15,64],[-12,66],[-22,67]],
        [[48,-13],[51,-15],[46,-26],[43,-24]], [[129,31],[139,37],[142,42],[142,38],[133,33]],
        [[95,6],[108,-6],[120,-9],[109,-8],[102,-6]], [[108,2],[117,7],[120,2],[116,-4],[111,-3]],
        [[112,-23],[123,-14],[134,-12],[138,-16],[145,-11],[153,-26],[146,-38],[137,-34],[130,-31],[115,-35]],
        [[-82,9],[-73,12],[-60,9],[-50,0],[-35,-7],[-43,-22],[-56,-33],[-66,-54],[-75,-43],[-70,-23],[-81,-5]],
        [[-166,70],[-127,69],[-101,72],[-78,69],[-58,55],[-62,49],[-74,43],[-81,30],[-81,25],[-88,31],[-98,26],[-91,17],[-82,9],[-88,12],[-105,20],[-116,32],[-126,49],[-137,57],[-159,56]]
      ];
      function land(x,y){
        return regions.some(path=>{
          let inside=false;
          for(let k=0,j=path.length-1;k<path.length;j=k++){
            const [a,b]=path[k],[c,d]=path[j];
            if((b>y)!==(d>y)&&x<a+(c-a)*(y-b)/(d-b))inside=!inside;
          }
          return inside;
        });
      }
      function sphere(lon,lat){
        const a=(lon-21)*toRad,b=lat*toRad;
        return [sin(a)*cos(b),sin(b),cos(a)*cos(b)];
      }
      function glow(x,y,z,r,hex){
        const c=color(hex);
        grid(10,16,(i,j)=>{
          const b=(i/10-.5)*PI,a=TAU*j/16,n=[cos(a)*cos(b),sin(b),sin(a)*cos(b)];
          return vertex(sum([x,y,z],mul(n,r)),n,c);
        });
      }
      group([0,1.6,0],zero,()=>{
        moving(8,()=>{
          grid(80,48,(i,j)=>{
            const n=sphere(i*4.5,j*3.75-90);
            return vertex(mul(n,R),n,color(sea));
          });
        });
        moving(9,()=>{
          for(let lat=-54;lat<82;lat+=2.05){
            let i=0;
            for(let lon=-179;lon<=180;lon+=2.05/cos(lat*toRad)){
              if(land(lon,lat)){
                const n=sphere(lon,lat);
                const lum=sin(++i*8+lat*2);
                disc(mul(n,R+.013),n,.032+lum*.003,lum>.2?'#7bfff3':lum>-.5?'#1cd9df':'#2cb8d4',6);
              }
            }
          }
        });
        moving(10,()=>{
          for(let lat=-60;lat<=60;lat+=30)
            cable(sample(96,k=>mul(sphere(k*360,lat),R+.004)),.005,'#3480a0',3);
          for(let lng=0;lng<180;lng+=30)
            cable(sample(96,k=>mul(sphere(lng,k*360),R+.004)),.005,'#3480a0',3);
        });
        // Six caption channels in the fictional weekly review.
        for(let k=0;k<2;k++)group(zero,[k?-.32:.43,0,k?-.28:.42],()=>{
          const route=sample(125,u=>[3.46*cos(u*TAU),0,2.82*sin(u*TAU)]);
          moving(11,()=>cable(route,k?.008:.011,i=>i%10===0?'#e3ffff':k?'#ec345e':'#23d3e4',4));
          moving(11,()=>glow(...route[k?19:45],.065,k?red:ice));
        });
        moving(9,()=>{
          for(const [lon,lat,c] of [[-4,40,after?ice:red],[2,48,ice],[18,-24,ice],[75,22,ice],[21,52,ice]]){
            const n=sphere(lon,lat);
            disc(mul(n,R+.021),n,.101,ink,16);
            disc(mul(n,R+.03),n,.067,c,16);
          }
        });
      });
      // Floating subtitle slates frame the actual coverage failure.
      const chips=[
        [-2.60,3.51,2.66,1.89,'Hello',-.11], [2.39,3.20,2.70,2.36,'こんにちは',.08],
        [-2.77,2.15,2.955,2.01,'Salut',-.04],[2.99,1.884,2.932,1.88,'Hallo',-.085],
        [2.39,.489,2.68,1.51,'Olá',.09]
      ];
      for(const [x,y,z,w,text,tilt] of chips)group([x,y,z],[-.1,x<0?.32:-.13,tilt],()=>{
        box(0,0,0,w,.678,.129,.064,'#17354c');
        box(0,0,.05,w-.038,.64,.09,.042,ink);
        label(.105,0,.115,w-.46,.436,text,'#eaffff');
        moving(11,()=>glow(-w/2+.213,0,.105,.061,ice));
      });
      group([-1.002,.566,3.075],[-.073,.19,-.09],()=>{
        const main=after?ice:red;
        box(0,0,-.036,3.536,1.146,.16,.074,ink);
        moving(11,()=>box(-.065,.04,.037,3.51,1.112,.173,.08,main));
        label(-1.27,.06,.152,.728,.52,'ES',ink);
        box(-.75,.056,.146,.026,.715,.024,.011,ink);
        label(.36,.06,.158,1.77,.711,after?'8 / 8':'0 / 8',ink);
      });
    }
    function workshop(s){
      // DF-0001, a simulated pick-and-place capture. A caption edit does not move the object.
      const metal='#a8b5c1',steel='#667582',iron='#2c333d',rubber='#161c22',light='#eef3f5';
      const enamel='#ff690e',edge='#ff912c',signal=['#ff755c','#ffd362','#63eabc','#63eabc'][s];
      const base=2.27,elbow=.83,wrist=-2.29;
      const axle=(x,y,z,levels)=>{for(const [a,b,r,tone,end] of levels)rod([x,y,z+a],[x,y,z+b],r,tone,end)};
      function stripe(x,y,z,n,spacing){
        for(let i=0;i<n;i++)box(x+spacing*i,y,z,spacing*.54,spacing*1.58,.021,.007,iron,[0,0,-.39]);
      }
      // Flexible hoses, following a cubic through the arm's cable clamps.
      function tube(a,b,c,d,r,tone){
        const pt=u=>a.map((v,i)=>v*(1-u)**3+3*b[i]*u*(1-u)**2+3*c[i]*u*u*(1-u)+d[i]*u**3);
        const paint=color(tone);
        grid(34,9,(i,j)=>{
          const u=i/34,p=pt(u),q=unit(sub(pt(u+.002),pt(u-.002)));
          const v=unit(cross([0,0,1],q)),ang=j*TAU/9;
          const normal=sum(mul(v,sin(ang)),mul(cross(q,v),cos(ang)));
          return vertex(sum(p,mul(normal,r)),normal,paint);
        });
      }
      // Low T-slot rails and a two-pocket parts tray. The forward lip is cut down for visibility.
      for(const z of [-.55,1.65]){
        box(-1.31,-.576,z,4.56,.215,.223,.036,steel);
        box(-1.31,-.566,z+.113,4.49,.067,.028,.012,rubber);
        for(const x of [-3.21,.53])box(x,-.693,z,.41,.13,.31,.043,iron);
      }
      group([-1.24,0,.55],zero,()=>{
        box(0,-.382,0,4.24,.215,2.47,.088,iron);
        for(const side of [-1,1]){
          box(1.014*side,-.203,0,1.886,.171,2.29,.049,steel);
          box(2.037*side,.035,0,.151,.771,2.42,.05,metal);
          box(2.037*side,.414,0,.164,.079,2.39,.034,light);
          const x=1.003*side;
          for(let n=-2;n<=2;n++)box(x+n*.32,-.103,0,.085,.033,2.03,.015,metal);
        }
        box(0,.089,-1.142,4.11,.776,.175,.049,metal);
        box(0,.092,0,.163,.798,2.3,.044,light);
        box(0,-.029,1.177,4.11,.592,.18,.046,metal);
        box(0,.251,1.186,4.095,.054,.184,.019,light);
        for(const side of [-1,1]){
          const x=1.024*side;
          box(x,-.031,1.28,.77,.446,.063,.028,side<0?iron:steel);
          label(x,-.031,1.329,.59,.461,side<0?'L':'R',light);
          for(let a of [-1,1])axle(x+a*.721,0,1.26,[[0,.035,.056,steel]]);
        }
      });
      shade(-1.25,-.781,.393,5.16,4.61,.25);
      shade(base,-.781,0,3.86,3.616,.28);
      // Paper folds are individually shaded facets, with alternating ridges and valleys.
      shade(wrist,-.074,.54,2.03,1.78,.52);
      group([wrist,.737,.622],[-.29,.19,.115],()=>{
        const corners=Array.from({length:10},(_,k)=>{
          const r=k%2?.438:.843,a=k*TAU/10;
          return [r*sin(a),r*cos(a),k%2?-.061:.039];
        });
        for(let k=0;k<10;k++)for(const side of [-1,1]){
          const face=[corners[k],corners[(k+1)%10],[0,0,side*.376]];
          const n=mul(unit(cross(sub(face[0],face[2]),sub(face[1],face[2]))),-side);
          const c=color(k%2?'#ffc119':'#ffed4c');
          ids.push(...face.map(p=>vertex(p,n,c)));
        }
      });
      // Slew drive and pedestal. The display belongs to the cell, not the data itself.
      for(const [low,high,r,tone,end] of [
        [-.724,-.55,1.147,rubber],[-.55,-.422,1.174,steel],[-.422,-.077,1.05,iron,.965],
        [-.077,.002,.975,metal],[.002,.105,.902,rubber],[.105,.304,.964,enamel,.90],
        [.304,.367,.90,edge,.86],[.367,.55,.805,enamel,.743]
      ])rod([base,low,0],[base,high,0],r,tone,end);
      for(let k=0;k<10;k++){
        const x=base+1.086*sin(k*TAU/10),z=1.086*cos(k*TAU/10);
        rod([x,-.42,z],[x,-.352,z],.054,rubber);
      }
      box(base,.77,0,1.345,.836,1.046,.162,enamel);
      group([base,.003,1.092],[-.22,.235,0],()=>{
        box(0,-.128,0,2.538,.92,.247,.104,rubber);
        box(0,-.128,.12,2.4,.808,.055,.026,iron);
        const state=['right','left','left',t('Accepted','已验收')][s];
        label(-.47,-.099,.17,1.224,.51,state,signal);
        label(.731,-.099,.17,.767,.49,['2/3','2/2','3/3','+1'][s],light);
        for(let i=0;i<3;i++)box(-.64+i*.629,-.397,.157,.518,.043,.016,.005,i===1?signal:'#63eabc');
      });
      // Pinned cast links. The two actuators terminate at the same axis as the bearing caps.
      const A=[base,1.09],B=[elbow,3.568],C=[wrist,2.894];
      function link([x,y],[a,b],z,upper){
        const len=hypot(a-x,b-y),w=upper?.975:.692;
        group([(x+a)/2,(y+b)/2,z],[0,0,Math.atan2(b-y,a-x)],()=>{
          box(0,0,0,len,w,upper?.76:.583,.157,enamel);
          box(0,.005,upper?.343:.262,len-.32,w*.75,.168,.081,edge);
          box(0,.023,upper?.421:.34,len-.576,w*.573,.057,.026,enamel);
          if(upper){
            for(let k=0;k<4;k++)box(-.689+.142*k,.056,.458,.066,.28,.036,.014,iron,[0,0,.175]);
            box(.429,.03,.46,.61,.253,.04,.019,iron);
            label(.43,.032,.496,.518,.208,'A1',light);
            rod([-.996,-.54,-.16],[.168,-.54,-.16],.134,iron);
            rod([.122,-.54,-.16],[1.089,-.54,-.16],.075,metal);
            for(let i of [-1.04,1.04])box(i,-.476,-.16,.211,.44,.358,.055,steel);
          }else{
            box(.12,0,.371,1.56,.26,.032,.014,light);
            stripe(-.523,0,.394,9,.159);
            for(let i of [-1,1])box(.85*i,-.443,-.12,.146,.363,.398,.044,iron);
          }
        });
      }
      link(A,B,-.09,true);
      link(B,C,.21,false);
      // Motor cases, stepped hubs, lock washers and radial fasteners.
      function rotary([x,y],r,z){
        axle(x,y,z,[[-.96,-.69,r*.691,iron],[-.69,-.61,r*.76,steel],[-.61,.48,r,enamel],[.48,.555,r,edge,r*.94],
          [.555,.629,r*.802,iron],[.629,.657,r*.638,steel],[.657,.694,r*.57,metal],[.694,.72,r*.477,rubber]]);
        axle(x,y,z,[[.72,.732,r*.238,iron]]);
        box(x,y+r*.365,z+.737,.083,.138,.025,.011,edge);
        for(let i=0;i<6;i++){
          const a=TAU*i/6;
          axle(x+r*.702*sin(a),y+r*.702*cos(a),z,[[.626,.65,r*.043,light]]);
        }
      }
      rotary(A,.674,0);rotary(B,.581,.108);rotary(C,.432,.179);
      tube([2.87,1.21,-.352],[3.63,2.38,-.557],[1.971,3.973,-.434],[1.12,3.789,-.33],.102,rubber);
      tube([1.503,3.604,-.301],[.58,5.192,-.15],[-.477,3.872,.075],[-1.39,3.479,.084],.088,iron);
      tube([1.463,3.583,-.149],[.531,4.956,.033],[-.526,3.771,.116],[-1.39,3.466,.156],.047,steel);
      box(.074,4.005,.085,.177,.265,.425,.064,rubber,[0,0,.248]);
      tube([-1.326,3.494,.091],[-2.548,3.456,.095],[-2.87,3.198,.087],[-2.541,2.196,.099],.062,rubber);
      // Wrist depth camera and a parallel-jaw gripper on sliding carriages.
      group([wrist,0,.52],zero,()=>{
        rod([0,2.211,0],[0,2.744,0],.248,steel);
        rod([0,2.265,0],[0,2.475,0],.314,rubber);
        box(0,2.308,.215,1.175,.408,.484,.087,iron);
        box(0,2.308,.457,1.104,.339,.1,.049,rubber);
        for(const side of [-1,1]){
          axle(side*.394,2.307,.501,[[0,.034,.126,metal],[.034,.047,.095,'#16589b'],[.047,.054,.055,'#79edff']]);
        }
        box(0,2.309,.519,.253,.079,.02,.006,'#7bfff2');
        box(0,2.01,0,1.635,.267,.53,.051,metal);
        box(0,2.02,.266,1.437,.104,.039,.014,iron);
        for(let side of [-1,1])moving(side<0?31:32,()=>{
          const x=side*.624;
          box(x,1.892,0,.337,.298,.55,.047,iron);
          box(x,1.603,0,.152,.559,.369,.034,steel);
          box(x-side*.038,1.359,0,.233,.248,.325,.037,iron);
          box(x-side*.133,1.359,0,.027,.225,.272,.012,edge);
          axle(x,1.89,.274,[[0,.025,.074,metal]]);
        });
      });
    }
    function ledger(reveal){
      // The October demo has eight USD ledger lines in six languages.
      // A receipt bridges the largest project variance to the whole month.
      const key='#063736',dark='#031f27',ink='#11282a',teal='#0c8476',lime='#c5fa5f',jade='#22cfa9',slate='#55887c',paper='#faffed';
      group([-2.12,1.52,-.4],[-.28,.13,.155],()=>{
        box(0,0,-.19,3.74,5.06,.794,.32,dark);
        box(0,.02,.132,3.713,4.99,.35,.159,teal);
        box(0,.035,.246,3.694,4.94,.276,.133,key);
        box(0,1.436,.404,3.28,1.56,.15,.074,dark);
        box(0,1.469,.49,3.146,1.385,.058,.028,'#b2f1a1');
        label(-.49,1.855,.539,1.84,.259,t('OCT   /   USD','10 月   /   美元'),ink);
        label(.08,1.278,.54,2.682,.79,'+8,300',ink);
        for(let i=0;i<4;i++)box(.818+.146*i,1.883,.533,.074,.128,.024,.008,ink);
        for(let j=0;j<3;j++)for(let i=0;i<4;i++){
          const x=-1.226+i*.817,y=.148-j*.765,digit=i===3?['÷','×','−'][j]:String(7+i-3*j);
          box(x,y,.419,.748,.71,.095,.046,dark);
          box(x,y,.556,.702,.644,.287,.106,i===3?teal:'#ebf3de');
          label(x,y,.717,.54,.399,digit,i===3?paper:ink);
        }
        for(const [x,w,title,c] of [[-1.226,.69,'0',paper],[-.407,.69,'.',paper],[.812,1.518,'=',lime]]){
          box(x,-2.139,.54,w,.608,.28,.124,c);
          if(title==='.')rod([x,-2.22,.69],[x,-2.22,.696],.047,ink);
          else label(x,-2.11,.709,.43,.399,title,ink);
        }
        for(let i=0;i<3;i++)box(-1.946,.963+i*.22,-.08,.155,.121,.311,.047,slate);
      });
      group([2.17,1.68,1.28],[-.025,.128,-.085],()=>{
        // Bent paper curling away from the printer.
        const W=4.041;
        grid(1,46,(i,j)=>{
          const a=j/46*3.01;
          return vertex([(i-.5)*W,-1.831-sin(a)*.41,(1-cos(a))*.51],
            [0,-sin(a),cos(a)],color('#eff8e4'));
        });
        box(0,.17,0,W,4.046,.052,.017,paper);
        for(let k=0;k<24;k++){
          const x=-W*.5+k*W/24;
          triangle([x,2.181,.021],[x+W/24,2.181,.021],[x+W/48,2.29,.021],paper);
        }
        label(0,1.79,.062,3.451,.392,t('LOCALIZATION','多语种项目'),key);
        label(0,1.28,.062,3.594,.346,'EN   JA   FR   DE   ES   PT',teal);
        for(let k=0;k<15;k++)for(let y of [.94,-.595])
          box((k-7)*.236,y,.05,.133,.026,.012,.005,slate);
        for(let [y,name,num,c] of [
          [.544,t('P01','项目 01'),'+15,000',ink],[-.169,t('Other 7','其余 7 项'),reveal?'−6,700':'?',teal],
          [-1.047,t('NET','合计'),'+8,300',key]]){
          if(y<-.6||y<0&&reveal)box(0,y,.046,3.659,.625,.024,.008,y<-.6?lime:'#c0f5de');
          label(-1.157,y,.083,1.19,.351,name,c);
          label(.755,y,.084,1.91,.471,num,c);
        }
        for(let k=0;k<36;k++){
          const x=-1.545+k*.0873;
          box(x,-1.594,.07,k%4===2?.019:k%3?.052:.073,.245,.025,.008,key);
        }
      });
    }
    function radar(check){
      // An issue of a research digest, with a magnified extract anchored to its source.
      const red='#b42d20',ink='#261d19',cream='#fffdf3',wine='#772431',line='#998d7e',highlight='#ffd64f';
      for(let j=2;j>=0;j--)group([-1.18-j*.24,1.64,-j*.18],[-.083,.16,.113+j*.109],()=>{
        box(0,0,0,4.233,5.16,.085,.013,j===2?wine:j?'#e7c6a5':cream);
        if(j)return;
        label(-.658,2.219,.065,2.05,.269,t('AI RESEARCH','人工智能研究'),red);
        label(1.391,2.219,.065,.98,.266,'N° 04',red);
        for(let h of [1.948,.885,-1.962])box(0,h,.073,3.81,.027,.028,.008,ink);
        label(0,1.459,.071,3.76,.889,'CheckList',ink,zero,700);
        // Printed matrix. Guide rows are not measured data.
        for(let i=0;i<2;i++)for(let j=0;j<8;j++){
          const w=j===7?1.21:1.754;
          box(-1.861+i*1.971+w/2,.627-j*.118,.069,w,.038,.018,.008,j===0?ink:line);
        }
        box(-.36,-1.152,.068,3.157,1.286,.035,.012,'#f3e9d6');
        label(-1.026,-.819,.108,1.43,.319,t('Table 4','表 4'),wine);
        for(let i=0;i<7;i++)box(-1.695+.312*i,-1.341,.096,.144,.116+.523*(1+cos(i*3.27))*.45,.028,.01,i===0||i===4?red:ink);
        label(-1.347,-2.234,.064,1,.236,'ACL',ink);
        // Paperclip
        cable(sample(72,k=>{
          const a=k*PI*3.21,r=.161-.057*k;
          return [-1.885+r*cos(a),2.346+(.514-.135*k)*sin(a),.124+.041*k];
        }),.029,'#858385');
      });
      // A wax-red thread ties the callout to a single point in the printed page.
      const pin=[-1.45,.537,.266];
      cable(sample(52,u=>[pin[0]+u*3.47,pin[1]+1.16*u-.39*sin(u*PI*2),pin[2]+.145*u]),.027,red);
      rod(pin,sum(pin,[0,0,.19]),.06,'#50504c');
      ball(-1.45,.54,.447,.137,.137,.115,red);
      group([1.647,1.426,.728],[.045,.12,-.089],()=>{
        box(0,0,0,4.194,3.331,.101,.046,'#f7e8c3');
        for(let y of [1.523,-1.506])box(0,y,.067,3.937,.021,.028,.008,red);
        label(0,1.035,.086,3.453,.521,t('TABLE  4','表 4'),wine);
        if(check)box(0,.322,.077,3.565,.653,.034,.014,highlight);
        label(0,.304,.189,3.15,.486,check?t('Tests written','编写的测试项'):t('Which unit?','单位是什么？'),ink);
        for(let k of [-1,1]){
          label(k*.895,-.493,.094,1.697,.722,k<0?'13.5':'5.8',ink);
          label(k*.895,-1.11,.096,1.605,.321,k<0?t('Assisted','有辅助'):t('Unaided','无辅助'),wine);
        }
        if(check) cable(sample(65,k=>[1.861*cos(k*6.52),.31+.417*sin(k*6.52)+.045*cos(k*6.52),.177]),.023,red);
      });
      group([2.19,3.36,-.425],[-.1,.1,-.821],()=>{
        rod([0,-1.56,0],[0,1.52,0],.145,red);
        rod([0,1.49,0],[0,1.741,0],.155,'#d7ae64');
        rod([0,1.738,0],[0,1.949,0],.145,ink);
        rod([0,-1.56,0],[0,-2.017,0],.145,'#f4cc92',.038);
        rod([0,-2.017,0],[0,-2.153,0],.038,red,.005);
      });
    }
    // Language lab. Two textbook editions recorded on distinctly marked cassettes.
    function listening(s){
      const shell=s?'#7750ed':'#ff4b26', dark=s?'#4b1f9e':'#bb221b', light=s?'#a485ff':'#ff8461';
      const indigo='#261939', paper='#fff4d7', yellow='#ffcb38', metal='#e8e4e6';
      const bands=s?['#2edabb','#4ab7fb','#8653ed','#ee599f']:['#ffcd26','#ff8721','#fb4231','#7534cc'];
      const disk=(x,y,z,r,c,d=.025)=>rod([x,y,z-d],[x,y,z],r,c);
      // A die-cut, rounded rectangular laminate, with an independently sized edge radius.
      function plate(x,y,z,w,h,r,c,d=.038){
        const col=color(c);
        group([x,y,z],zero,()=>grid(36,4,(i,j)=>{
          const corner=Math.floor((i%36)/9),a=(corner+(i%9)/8)*pitch;
          const u=cos(a),v=sin(a),X=(corner===0||corner===3?1:-1)*(w/2-r),Y=(corner<2?1:-1)*(h/2-r);
          const rad=r-(j===3?.014:0);
          return vertex(j===4?[0,0,0]:[X+rad*u,Y+rad*v,[-d,-.016,-.008,0][j]],
            j<2?[u,v,0]:j===2?[u*.707,v*.707,.707]:[0,0,1],col);
        }));
      }
      group([0,1.70,0],[0,0,.175],()=>{
        // Loose magnetic tape twists out through the head opening, then curls behind the shell.
        const path=[[-.85,-1.95,0],[-2.5,-2.02,.5],[-3.72,-1.31,.28],[-3.66,-.48,-.76],
          [-2.98,-.64,-1.4],[-2.65,-1.57,-1.95],[-1.27,-2.41,-1.2],[1.07,-2.52,.03],
          [3.19,-2.18,.39],[4.17,-1.16,-.12],[4.02,-.34,-1.13],[3.46,-.46,-1.36],
          [3.54,-1.31,-.7],[3.96,-1.64,.35],[3.63,-2.08,.68],[2.18,-2.05,.37],[1,-1.96,0]];
        const point=u=>{
          const i=clamp(Math.floor(u),0,path.length-2),a=u-i;
          return path[i].map((p,k)=>{
            const l=path[max(0,i-1)][k],q=path[i+1][k],r=path[min(path.length-1,i+2)][k];
            return p+.5*a*(q-l+a*(2*l-5*p+4*q-r+a*(3*p-3*q+r-l)));
          });
        };
        grid(224,3,(i,j)=>{
          const u=i/14,tangent=unit(sub(point(u+.004),point(u-.004)));
          const across=unit(cross(tangent,[.25,sin(u*.83),1]));
          const side=cross(tangent,across),angle=u*1.44;
          const n=sum(mul(across,cos(angle)),mul(side,sin(angle))),w=cross(n,tangent);
          return vertex(sum(point(u),mul(w,[-.127,-.112,.112,.127][j])),n,color(j===0||j===3?'#843336':'#381d34'));
        });
        box(0,0,0,6.32,4,.78,.2,dark);
        for(let k of [-1,1]){
          box(0,0,.202*k,6.38,4.05,.369,.18,shell);
          for(let i=0;i<13;i++)box(k*3.185,.875-i*.145,.088,.021,.062,.167,.009,dark);
          for(let x of [-2.25,2.25])box(x,2.02,.04,.65,.031,.23,.014,dark);
        }
        // Four fasteners and moulded lip around the printed stock.
        for(let x of [-2.944,2.944])for(let y of [-1.79,1.79]){
          disk(x,y,.395,.11,dark);disk(x,y,.41,.082,metal);
          for(let angle of [.33,1.90])box(x,y,.416,.129,.023,.012,.005,indigo,[0,0,angle]);
        }
        plate(0,.211,.407,5.722,3.169,.229,dark);
        plate(0,.214,.439,5.61,3.065,.19,paper);
        bands.forEach((c,i)=>box(0,.38-i*.317,.45,5.609,.32,.019,.005,c));
        label(0,1.387,.465,3.32,.631,s?'Meadow 7':'Harbor 7',indigo,zero,850);
        label(0,.859,.468,3.195,.417,'At the library',indigo);
        label(0,-.991,.473,2.61,.495,s?'Jo / Pat':'Mia / Leo',indigo,zero,780);
        plate(-2.194,1.115,.479,.839,.835,.128,indigo);
        label(-2.194,1.113,.492,.59,.64,s?'B':'A',paper,zero,900);
        if(s){
          ball(2.135,1.055,.465,.333,.228,.035,'#03b29b');
          ball(2.316,1.228,.467,.172,.171,.035,'#03b29b');
          ball(2.37,1.247,.51,.035,.035,.012,indigo);
          rod([2.454,1.19,.479],[2.65,1.15,.479],.077,'#ff9433',.003);
          ball(2.036,1.081,.499,.204,.106,.026,yellow,[0,0,-.34]);
        }else{
          disk(2.19,1.12,.468,.418,yellow);ring(2.19,1.12,.477,.419,.034,indigo);
          rod([2.19,1.12,.491],[2.19,.802,.491],.031,indigo);
          rod([2.19,1.12,.491],[2.347,.959,.491],.035,indigo);
          disk(2.19,1.12,.53,.049,indigo);
        }
        // A recessed tape gauge between the two six-toothed hubs.
        plate(0,-.105,.487,4.116,1.339,.661,paper);
        plate(0,-.105,.508,4.006,1.244,.621,indigo);
        plate(0,-.105,.522,1.376,.715,.079,'#87415a');
        plate(0,-.105,.554,1.279,.629,.075,'#442336');
        for(let k=-4;k<=4;k++)box(k*.133,.106,.562,.03,k%2?.108:.194,.014,.005,paper);
        box(0,-.26,.569,.994,.044,.026,.012,light);
        for(let sign of [-1,1]){
          const x=sign*1.32,y=-.105;
          disk(x,y,.536,.561,'#603241');
          disk(x,y,.557,.493,paper);
          disk(x,y,.584,.37,indigo);
          moving(sign<0?20:21,()=>{
            for(let k=0;k<6;k++){
              const a=k*TAU/6;
              box(x+.331*cos(a),y+.331*sin(a),.59,.197,.122,.075,.023,paper,[0,0,a]);
              if(k%2===0)disk(x+.45*cos(a+.44),y+.45*sin(a+.44),.57,.034,dark);
            }
          });
          [2,4,6,3,5,2].forEach((v,i)=>box(sign*(1.635+i*.162),-.987,.458,.091,.064*v,.03,.014,bands[(i+2)%4]));
        }
        // Pressure pad, alignment holes and guide pins along the tape head.
        plate(0,-1.732,.472,4.48,.60,.105,dark,.103);
        plate(0,-1.738,.492,4.38,.557,.091,shell);
        for(let i=0;i<4;i++)box(0,-1.558-i*.106,.502,1.561,.043,.027,.013,light);
        for(let sign of [-1,1]){
          for(let [u,r] of [[1.182,.095],[1.83,.159]]){
            disk(sign*u,-1.752,.512,r+.033,dark);
            disk(sign*u,-1.752,.529,r,indigo);
          }
          for(let i=0;i<5;i++)box(sign*2.536,-1.521-i*.074,.405,.388,.029,.042,.013,dark);
        }
      });
    }
    function talent(s){
      // A consumer robotics setting for the fictional operations role J01.
      const shell='#fcfaf7',silk='#e0dcd7',gold='#cf9771',bronze='#885d48';
      const glass='#1a1b1e',carbon='#353539',black='#090b0d',led='#64f5d1';
      const cylinder=(a,b,r,c,end=r)=>rod([0,a,0],[0,b,0],r,c,end);
      const bezel=(y,r,w,c)=>ring(0,y,0,r,w,c,[pitch,0,0]);
      // Charging station with a recessed bay, fluted door and a two-part lid.
      group([1.805,-.49,-1.563],[0,.065,0],()=>{
        shade(.12,.005,0,4.8,3.55,.38);
        box(0,.099,0,3.04,.18,2.09,.084,carbon);
        box(0,.8,-.28,3,1.4,1.37,.13,glass);
        for(const side of [-1,1]){
          box(1.396*side,1.01,.54,.25,1.79,.95,.11,silk);
          box(.71*side,.61,.418,.35,.104,.06,.026,gold);
        }
        box(0,2.62,0,3.07,2.44,2.04,.225,shell);
        box(0,2.56,1.01,2.82,1.84,.096,.047,silk);
        for(let k=-13;k<=13;k++)box(k*.098,2.56,1.066,.081,1.74,.068,.031,shell);
        box(0,3.31,1.126,1.18,.16,.065,.03,gold);
        box(0,3.32,1.154,.74,.05,.014,.006,bronze);
        box(0,3.912,0,3.07,.45,2.04,.2,glass);
        box(0,4.074,0,3,.064,1.98,.031,gold);
        box(0,4.15,0,3.035,.148,2.01,.073,shell);
        box(0,4.23,0,.022,.014,1.8,.006,'#bab7b4');
        box(0,3.93,1.023,.415,.036,.022,.01,led);
        for(let x of [-.56,.56])box(x,4.23,.53,.71,.023,.13,.011,silk);
      });
      // Low drum, isolating bumper, optical window, lidar turret and edge brush.
      group([-1.22,-.5,.982],[0,.045,0],()=>{
        shade(0,.012,.02,5.63,5.46,.47);
        shade(0,.014,0,4.62,4.53,.69);
        group([-1.52,.08,.97],[0,0,0],()=>{
          cylinder(-.057,.06,.24,black);
          for(const angle of [-.14,.67,1.57]){
            const ray=(r,u)=>[-cos(u)*r,-.036,sin(u)*r];
            rod([0,0,0],ray(.62,angle),.06,carbon);
            for(let k=-3;k<=3;k++)rod(ray(.51,angle),ray(1.17,angle+k*.036),.024,black,.009);
          }
        });
        cylinder(.043,.29,1.74,glass,1.988);
        cylinder(.236,.655,1.991,silk,2.04);
        cylinder(.631,1.006,2.054,glass);
        cylinder(1.004,1.061,2.054,gold);
        cylinder(1.059,1.128,2.043,shell,1.99);
        bezel(1.083,1.975,.052,shell);
        bezel(1.127,1.812,.009,'#a39e9a');
        box(0,.822,2.036,.975,.34,.182,.088,black);
        for(let k of [-1,0,1]){
          const r=k?.068:.146;
          rod([k*.313,.817,2.116],[k*.313,.817,2.145],r,k?carbon:bronze);
          rod([k*.313,.817,2.143],[k*.313,.817,2.154],r*.745,black);
          ball(k*.313+.015,.849,2.154,r*.25,r*.25,.008,k?'#94a2b6':'#6aaad6');
        }
        group([0,1.131,-.38],[0,0,0],()=>{
          cylinder(-.012,.063,.582,silk,.5);
          bezel(.047,.502,.027,gold);
          cylinder(.051,.285,.465,black);
          for(const a of [-1.26,-.41,.45,1.37])
            group(zero,[0,a,0],()=>box(0,.168,.464,.085,.232,.062,.029,silk));
          cylinder(.266,.325,.506,gold);
          cylinder(.325,.402,.51,shell,.448);
          bezel(.374,.441,.035,shell);
          cylinder(.398,.407,.27,silk);
        });
        box(0,1.139,.87,.948,.034,.32,.017,silk);
        for(let x of [-.29,0,.29]){
          rod([x,1.146,.87],[x,1.178,.87],.11,x?shell:carbon);
          ring(x,1.182,.87,.049,.011,x?bronze:led,[pitch,0,0]);
        }
      });
      // Only C02 gives explicit evidence of independent reporting work.
      moving(25,()=>{
        for(let i=0;i<3;i++){
          const match=s&&i===1;
          group([-3.642+i*1.523,2.13+(i===1?.533:0)+i*.22,-.54],[ -.365,.31,0],()=>{
            const tint=match?'#145f54':glass;
            rod([0,0,-.088],[0,0,.056],.65,tint);
            ring(0,0,.05,.618,.035,match?led:gold);
            ball(0,.24,.075,.145,.145,.061,shell);
            ball(0,.019,.075,.241,.106,.057,shell);
            label(0,-.301,.085,.73,.314,'C0'+(i+1),shell);
            if(match){
              box(0,.852,.11,2.25,.488,.144,.064,led);
              label(0,.85,.195,1.975,.31,t('Independently','独立维护'),glass);
            }
          });
        }
      });
    }
    [globalQA,workshop,ledger,radar,listening,talent][index](step);
    if(cols>24||mesh.length/stride>=65536)throw Error('Set exceeds atlas or index limit');
    return {data:new Float32Array(mesh),ids:new Uint16Array(ids),atlas,index};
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
    varying float surface;
    varying vec2 tex;
    void main(){
      vec3 v=p;
      vec3 normal0=n;
      surface=part;
      base=tint;
      if(part>=8.&&part<=10.){
        float a=.23*sin(.48*time);
        mat2 yaw=mat2(cos(a),-sin(a),sin(a),cos(a));
        v.xz=yaw*v.xz;
        normal0.xz=yaw*n.xz;
      }
      if(part==20.||part==21.){
        vec2 hub=part==20.?vec2(-1.28156,1.36678):vec2(1.31812,1.82643);
        float a=(part==20.?-.75:-.96)*time;
        mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
        v.xy=hub+spin*(v.xy-hub);
        normal0.xy=spin*n.xy;
      }
      if(part==25.)v.y+=.048*sin(time*1.6);
      if(part==31.||part==32.)v.x+=(part==31.?-1.:1.)*.068*sin(time*1.8);
      vec3 L=normalize(vec3(-.52,1.,.48));
      vec3 A=normalize(cross(vec3(0.,0.,1.),L));
      vec3 B=cross(L,A);
      vec3 q=v-vec3(0.,1.6,0.);
      lightP=vec3(dot(A,q),dot(B,q),-dot(L,q))*.092+.5;
      normal=normal0; tex=uv;
      vec3 pos=view*q;
      float w=1.-pos.z*.025;
      gl_Position=depthPass?vec4(lightP*2.-1.,1.):vec4(pos.xy*frame.xy+frame.zw*w,-pos.z*.12,w);
    }`;
  const fragment=`
    precision highp float;
    varying vec3 base,normal,lightP;
    varying float surface;
    varying vec2 tex;
    uniform mat3 view;
    uniform bool depthPass;
    uniform float theme;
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
      if(surface>=8.&&surface<=11.){
        vec3 norm=view*N;
        float edge=pow(1.-max(0.,norm.z),2.5);
        vec3 c=base;
        if(surface==8.){
          c=mix(vec3(.004,.024,.094),vec3(.019,.23,.35),clamp(dot(norm,vec3(-.4,.65,.42)),0.,1.));
          c+=vec3(.04,.82,.98)*edge;
          c+=vec3(.57,.04,.23)*max(0.,norm.x)*edge;
        }else if(surface==9.)c*=.62+.36*norm.z+.21*norm.y;
        else if(surface==10.)c*=.7;
        gl_FragColor=vec4(c,1.);return;
      }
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
      if(theme==0.)paint+=vec3(.015,.26,.29)*max(-eye.x,0.)*edge+vec3(.31,.02,.115)*max(eye.x,0.)*edge;
      if(theme==1.)paint+=vec3(.11,.12,.16)*rim+vec3(.1,.06,.015)*gloss;
      if(theme==2.)paint+=vec3(.04,.13,.085)*max(0.,eye.y)+vec3(.055,.094,.075)*edge;
      if(theme==3.)paint=mix(paint,base*vec3(1.,.976,.938),.45)-vec3(.11,.097,.07)*occ;
      if(theme==4.)paint+=vec3(.17,.062,.016)*gloss+vec3(.101,.008,.07)*rim;
      if(theme==5.)paint=paint*vec3(1.055,1.019,.972)+.045*rim;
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
      load({data,ids,atlas,index}){
        gl.uniform1f(u('theme'),index);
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
          if(part>=8&&part<=10){
            const u=.23*sin(.48*a),q=x;x=q*cos(u)+z*sin(u);z=z*cos(u)-q*sin(u);
          }
          if(part===20||part===21){
            const u=(part===20?-.75:-.96)*a,cx=part===20?-1.28156:1.31812,cy=part===20?1.36678:1.82643;
            const q=x-cx,r=y-cy;
            x=cx+q*cos(u)-r*sin(u);y=cy+q*sin(u)+r*cos(u);
          }
          if(part===25)y+=.048*sin(a*1.6);
          if(part===31||part===32)x+=(part===31?-1:1)*.068*sin(a*1.8);
          y-=1.6;
          const d=m[2]*x+m[5]*y+m[8]*z,k=1/(1-.025*d);
          p[i]=(1+f[2]+(m[0]*x+m[3]*y+m[6]*z)*k*f[0])*w*.5;
          p[i+1]=(1-f[3]-(m[1]*x+m[4]*y+m[7]*z)*k*f[1])*h*.5;
          p[i+2]=d*k;
          const X=v[i+3],Y=v[i+4],Z=v[i+5];
          p[i+3]=.75+.16*Y+.045*Z+.225*max(0,-.52*X+Y+.48*Z);
          p[i+4]=0;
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
    const baseYaw=[-.094,-.26,-.245,-.135,-.275,-.34],basePitch=[.177,.28,.166,.132,.17,.44];
    function angle(x,y){
      return [cos(x),sin(x)*sin(y),-sin(x)*cos(y),0,cos(y),sin(y),sin(x),-cos(x)*sin(y),cos(x)*cos(y)];
    }
    function fitFrame(scene,canvas,m){
      const d=scene.data,aspect=canvas.width/canvas.height;
      let l=10,b=10,r=-10,h=-10;
      for(let i=0;i<d.length;i+=12){
        if(d[i+9]<-1.5)continue;
        const x=d[i],y=d[i+1]-1.6,z=d[i+2],k=1/(1-.025*(x*m[2]+y*m[5]+z*m[8]));
        const a=(x*m[0]+z*m[6])*k,v=(x*m[1]+y*m[4]+z*m[7])*k;
        l=min(l,a);r=max(r,a);b=min(b,v);h=max(h,v);
      }
      const scale=min(1.89*aspect/(r-l),1.84/(h-b),.36);
      return [scale/aspect,scale,-(l+r)*.5*scale/aspect,-(h+b)*.5*scale];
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
    function fit(m){return fitFrame(scene,canvas,m)}
    let frame;
    function draw(){
      const yaw=baseYaw[index]+dx, pitch=clamp(basePitch[index]+dy,.07,1.015);
      if(!frame)frame=fit(angle(yaw,pitch));
      const m=angle(yaw+px+(index===0?.032:.054)*sin(phase*.72)+transition*.2,pitch+py+.018*sin(phase*.89));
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
      dispose(){off=true;cancelAnimationFrame(req);size.disconnect();visible.disconnect();actions.abort();renderer.dispose();if(gl)gl.getExtension('WEBGL_lose_context')?.loseContext()}
    };
  }
  // Draw each cover once when it comes near the viewport, sharing a single small surface.
  mount.covers=function(cards){
    let buffer,gl,artist,observer,idle,disposed=false;
    const waiting=new Set(cards),queue=[];
    const run=window.requestIdleCallback?(fn=>requestIdleCallback(fn,{timeout:400})):fn=>setTimeout(fn,16);
    function release(){
      artist?.dispose();artist=null;buffer=null;
      gl?.getExtension('WEBGL_lose_context')?.loseContext();gl=null;
    }
    function next(){
      idle=null;
      if(disposed)return;
      const card=queue.shift();
      if(!card)return;
      if(!artist){
        buffer=document.createElement('canvas');
        buffer.width=584;buffer.height=286;
        try{
          gl=buffer.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
          if(gl)artist=engine(gl);
        }catch{
          buffer=buffer.cloneNode(false);gl=null;
        }
        if(!artist)artist=software(buffer.getContext('2d'));
      }
      const k=Number(card.dataset.cover),scene=build(k,0);
      const m=angle(baseYaw[k]+[.14,-.045,.055,-.08,.04,-.07][k],basePitch[k]);
      artist.load(scene);artist.draw(m,fitFrame(scene,buffer,m),0);
      const out=card.getContext('2d');
      out.drawImage(buffer,0,0,card.width,card.height);
      card.classList.add('ready');
      waiting.delete(card);
      if(queue.length)idle=run(next);
      if(!waiting.size)release();
    }
    if(waiting.size){
      observer=new IntersectionObserver(entries=>{
        for(const item of entries)if(item.isIntersecting&&waiting.has(item.target)){
          observer.unobserve(item.target);queue.push(item.target);
        }
        if(queue.length&&!idle)idle=run(next);
      },{rootMargin:'240px'});
      waiting.forEach(card=>observer.observe(card));
    }
    return ()=>{
      disposed=true;observer?.disconnect();release();
      if(idle)(window.cancelIdleCallback||clearTimeout)(idle);
    };
  };
  return mount;
})();
