// Each cell corresponds to one sign in the regular sample. See qa/sample.py.
const pairs = {
  A: ['===!··==','==!=·==·','!==!!===','==!===·=','==!===!=','=====··='],
  B: ['!=!=···=','········','!=====·=','====·=·=','==·=·==·','=====··=']
};
const planes = [48, 144, 240];
function drawing(model) {
  const cells = pairs[model].join('');
  const agree = cells.split('=').length-1, compare = agree+cells.split('!').length-1;
  const labels = [
    [48, t('signs','张图稿')], [compare,t('paired','张可比')], [agree,t('agree','张一致')]
  ];
  const plate = 'M-172 -20 L-36 -88 Q-23 -94 -10 -88 L176 5 Q189 12 176 19 L40 87 Q27 94 14 87 L-172 -6 Q-185 -13 -172 -20Z';
  let svg = `<svg class="stack" viewBox="0 0 600 432" role="img" aria-label="${t('Model','模型')} ${model} · ${labels.map(p=>p.join(' ')).join(' / ')}">
    <defs>
    <pattern id="blueprint" width="84" height="42" patternUnits="userSpaceOnUse">
      <path d="M0 0L84 42M0 42L84 0" stroke="#b3c8ee" stroke-width=".7"/>
      <circle cx="42" cy="21" r="1.35" fill="#84a5e6"/>
    </pattern>
    <radialGradient id="soft"><stop offset=".25" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
    <mask id="fade"><rect width="600" height="432" fill="url(#soft)"/></mask>
    <linearGradient id="edge"><stop stop-color="#f4fcff"/><stop offset=".47" stop-color="#d8ebff"/><stop offset=".55" stop-color="white"/><stop offset=".64" stop-color="#a4c5ff"/><stop offset="1" stop-color="#e7f4ff"/></linearGradient>
    <linearGradient id="ice" x2=".68" y2="1"><stop stop-color="#fff" stop-opacity=".94"/><stop offset=".56" stop-color="#d2e6ff" stop-opacity=".96"/><stop offset="1" stop-color="#f6fbff"/></linearGradient>
    <linearGradient id="mid" x2=".4" y2="1"><stop stop-color="#256bf4"/><stop offset=".6" stop-color="#76afff"/><stop offset="1" stop-color="#b7d3ff"/></linearGradient>
    <linearGradient id="base" x2="1" y2=".6"><stop stop-color="#1743c9"/><stop offset=".55" stop-color="#1f57f7"/><stop offset=".95" stop-color="#649bff"/></linearGradient>
    <linearGradient id="footedge"><stop stop-color="#2d70ea"/><stop offset=".53" stop-color="#153dd8"/><stop offset=".56" stop-color="#568eff"/><stop offset=".58" stop-color="#1b58eb"/><stop offset="1" stop-color="#1539b2"/></linearGradient>
    <filter id="blur" x="-.4" y="-.5" width="1.8" height="2"><feGaussianBlur stdDeviation="13"/></filter>
    </defs>
    <rect width="600" height="432" fill="url(#blueprint)" mask="url(#fade)" />
    <g fill="none" stroke="#88abea" opacity=".76">
      <path d="M74 146h12m-6 -6v12M494 98h12m-6 -6v12M72 317h12m-6 -6v12M430 385h12m-6 -6v12"/>
      <path d="M127 103v221M481 118v211M327 209v198M277 27v203" stroke-dasharray="3 5"/>
    </g>`;
  for (let layer=2;layer>=0;layer--) {
    const dy = planes[layer]+69;
    const paint=['ice','mid','base'][layer];
    svg+=`<g transform="translate(300 ${dy})">
    <path d="${plate}" transform="translate(0 29)" fill="#1e5bdb" opacity="${layer===2?.26:.19}" filter="url(#blur)"/>
    <path d="M-178 -14v12q0 5 8 9L14 99q13 7 26 0l136 -68q6 -3 6 -8V11" fill="url(#${layer===2?'footedge':'edge'})" stroke="#5e95f9" stroke-width=".85"/>
    <path d="${plate}" fill="url(#${paint})" stroke="${layer===0?'#75a9fa':'#3e80ee'}" stroke-width="1"/>
    <path d="${plate}" transform="scale(.981 .967)" fill="none" stroke="white" opacity=".73"/>
    <g transform="matrix(1 .5 -1 .5 -23 -77)">`;
    Array.from(cells).forEach((c,i)=>{
      const x=(i%8)*22, y=Math.floor(i/8)*22;
      const filled=layer===0 || (layer===1?c!=='·':c==='=');
      const fill=['#3675f8','#eaf6ff','#f7fbff'][layer];
      svg+=`<rect class="cell" x="${x}" y="${y}" width="15.6" height="15.6" rx="3.5" fill="${filled?fill:'none'}" stroke="${layer===0?'#1559d3':'#eef6ff'}" stroke-width="1" opacity="${filled?(layer===0?.52+.46*(x+y)/265:1):.42}"/>`;
    });
    svg+='</g></g>';
  }
  const lines = [[422,99,474,55,498,1],[158,202,107,228,81,-1],[439,346,483,368,506,1]];
  labels.forEach(([n,label],i)=>{
    const [x,y,b,c,end,d]=lines[i];
    svg+=`<g fill="#2157ed">
    <path d="M${x} ${y}L${b} ${c}H${end}" fill="none" stroke="#5481da" stroke-width="1.25"/>
    <circle cx="${x}" cy="${y}" r="4.5" stroke="#fff" stroke-width="2"/>
    <text text-anchor="${d>0?'start':'end'}" x="${end+d*8}" y="${c+1}" font-size="24" font-weight="650" letter-spacing="-.7">${n}</text>
    <text text-anchor="${d>0?'start':'end'}" x="${end+d*8}" y="${c+20}" font-size="15" fill="#486188">${label}</text></g>`;
  });
  return svg+'</svg>';
}

function preview(i) {
  const title = [
    t('Paired comparison','同批对比'),t('Delivery review','交付复核'),t('Forecast variance','预测偏差'),
    t('Reading notes','研究导读'),t('Voice preview','角色试听'),t('Evidence review','证据复核')
  ][i];
  const units = ['N = 29','DF-0001','USD','CheckList','Harbor 7','J01'];
  let body;
  if (i===0) {
    body=[23,26].map((n,k)=>`<div class="bars"><b>${k?'B':'A'}</b><div>${Array.from({length:29},(_,j)=>`<i class="${j<n?'on':''}"></i>`).join('')}</div><strong>${n}/29</strong></div>`).join('');
  } else if (i===1) {
    body=`<div class="flow">${['2/3','2/2','3/3'].map((v,k)=>`<div><span>${v}</span>${[t('Initial','初审'),t('Revised','改稿'),t('Rechecked','复验')][k]}</div>`).join('<i>→</i>')}</div>`;
  } else if (i===2) {
    body=`<div class="fall"><div>+$15,000</div><div>−$6,700</div><div>+$8,300</div></div>`;
  } else if (i===3) {
    body=`<div class="notes"><div>${t('What numbers support this?', '有哪些数字支持这个结论？')}</div><div><span>13.5</span> vs <span>5.8</span> ${t('tests','个测试项')} <sup>[1]</sup></div></div>`;
  } else if (i===4) {
    body=`<div class="sound">${[0,1].map(s=>`<div><b>${s?'Leo':'Mia'}</b>${Array.from({length:66},(_,j)=>`<i style="height:${2+Math.round((.45+.55*Math.sin(j*.21+s*3))*Math.abs(Math.sin(j*.85+s))**.65*23)}px"></i>`).join('')}</div>`).join('')}</div>`;
  } else {
    body=`<div class="checks">${[t('Handled','负责'),t('Independently','独立维护'),t('Helped','协助')].map((s,j)=>`<div><b>C0${j+1}</b><span>${s}</span><i>${j===1?'✓':'?'}</i></div>`).join('')}</div>`;
  }
  return `<div class="figure fig${i}" aria-hidden="true"><div class="little"><div class="title"><strong>${title}</strong><span>${units[i]}</span></div><div class="sample">${body}</div></div></div>`;
}
