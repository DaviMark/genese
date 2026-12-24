// Gera as ilustrações do README (capa, passos e alicerce).
// Precisa de Playwright, da fonte Inter e do pacote lucide-static (ícones, licença ISC).
// Uso: node docs/imagens/gerar.js <pasta do lucide-static>
const {chromium}=require('playwright');const fs=require('fs');
const L=process.argv[2],O=__dirname;
const ic=(n,s=24,c='currentColor',w=2)=>fs.readFileSync(`${L}/icons/${n}.svg`,'utf8').replace(/<!--.*?-->/s,'').replace('width="24"',`width="${s}"`).replace('height="24"',`height="${s}"`).replace('stroke-width="2"',`stroke-width="${w}"`).replace('<svg',`<svg style="color:${c};flex:none"`);
const css=`*{box-sizing:border-box;margin:0}body{font-family:Inter;color:#333;background:transparent;-webkit-font-smoothing:antialiased}
.f{width:1200px;background:#fff;border:1px solid #EBEBEB;border-radius:16px;padding:44px;position:relative;margin-bottom:20px}
.row{display:flex;align-items:center}.b{border-radius:14px;padding:14px 18px;font-size:21px;line-height:1.35;max-width:330px}
.me{background:#3B63F6;color:#fff;margin-left:auto;border-bottom-right-radius:4px}.ai{background:#F1F1F1;border-bottom-left-radius:4px}
.lab{font-size:19px;font-weight:600;color:#666;margin-bottom:18px}
.win{border:1px solid #D6D6D6;border-radius:12px;overflow:hidden;background:#fff}
.btn{background:#3B63F6;color:#fff;border-radius:6px;font-weight:600;display:flex;align-items:center;gap:6px}`;
const rows=[['09:00','Thor','Ana Souza','Pronto','#30A46C'],['10:00','Mel','Carlos Lima','No banho','#3B63F6'],['11:00','Bidu','Rita Alves','Marcado','#666'],['14:00','Luna','João Reis','Marcado','#666'],['15:00','Nina','Paula Dias','Marcado','#666'],['16:00','Bob','Caio Melo','Marcado','#666']];
const capa=`<div class="f row" id="capa" style="gap:34px;align-items:stretch">
<div style="width:370px;display:flex;flex-direction:column;gap:14px"><div class="lab" style="margin-bottom:4px">Você conta a ideia</div>
<div class="b me">Um cliente quer controlar os banhos do pet shop.</div>
<div class="b ai">O que mais dá problema hoje?</div>
<div class="b me">Dois pets marcados no mesmo horário.</div>
<div class="b ai">Entendi. Fiz uma tela para ele ver. Posso construir?</div>
<div class="b me">Pode!</div></div>
<div class="row">${ic('arrow-right',44,'#3B63F6',2.5)}</div>
<div style="flex:1;display:flex;flex-direction:column"><div class="lab">A IA constrói <span style="font-weight:400">(exemplo ilustrativo)</span></div>
<div class="win" style="flex:1;display:flex">
 <div style="width:168px;background:#FBFBFB;border-right:1px solid #EBEBEB;padding:18px 12px;font-size:17px">
  <div class="row" style="gap:8px;font-weight:600;margin-bottom:22px;padding:0 6px">${ic('paw-print',20,'#3B63F6')}Pet Feliz</div>
  ${[['calendar','Banhos',1,'#3B63F6'],['paw-print','Pets',0,'#30A46C'],['users','Donos',0,'#E5820D']].map(x=>`<div class="row" style="gap:9px;padding:9px 8px;border-radius:6px;${x[2]?'background:#EBEBEB;font-weight:500':'color:#666'}">${ic(x[0],19,x[3])}${x[1]}</div>`).join('')}
 </div>
 <div style="flex:1"><div class="row" style="justify-content:space-between;padding:14px 18px;border-bottom:1px solid #EBEBEB"><div class="row" style="gap:9px;font-size:20px;font-weight:600">${ic('calendar',21,'#3B63F6')}Banhos de hoje</div><div class="btn" style="font-size:17px;padding:8px 13px">${ic('plus',18,'#fff',2.5)}Novo banho</div></div>
 <div style="display:grid;grid-template-columns:82px 90px 1fr 112px;font-size:17px">
 ${['Hora','Pet','Dono','Situação'].map(h=>`<div style="padding:11px 14px;color:#666;border-bottom:1px solid #EBEBEB">${h}</div>`).join('')}
 ${rows.map(r=>`<div class=c>${r[0]}</div><div class=c style="font-weight:600">${r[1]}</div><div class=c>${r[2]}</div><div class=c style="color:${r[4]};font-weight:500">${r[3]}</div>`).join('')}
 </div></div></div></div></div><style>.c{padding:15px 14px;border-bottom:1px solid #EBEBEB;white-space:nowrap}</style>`;
const step=(n,t,d,v)=>`<div style="flex:1"><div class="v">${v}</div><div class="row" style="gap:11px;margin:22px 0 7px"><div class="n">${n}</div><div style="font-size:25px;font-weight:700;letter-spacing:-.4px">${t}</div></div><div style="font-size:20px;line-height:1.4;color:#666">${d}</div></div>`;
const passos=`<div class="f" id="passos"><div style="display:flex;gap:26px">
${step(1,'Conte','Do seu jeito, sem termo técnico.',`<div class="b me" style="margin:0;font-size:19px;padding:12px 16px">Quero controlar os banhos do pet shop.</div>`)}
${step(2,'Aprove','A IA pergunta e resume.',`<div class="card">${['Quem usa','O que resolve','Tamanho'].map(x=>`<div class="row" style="gap:9px;padding:6px 0">${ic('circle-check',22,'#30A46C')}${x}</div>`).join('')}</div>`)}
${step(3,'Mostre','O cliente vê a tela antes.',`<div style="position:relative"><div class="win" style="width:92px;height:148px;border:3px solid #333;border-radius:16px;padding:16px 9px"><div style="height:9px;width:46px;background:#333;border-radius:4px"></div>${[1,2,3].map(()=>`<div style="height:17px;background:#F1F1F1;border-radius:4px;margin-top:9px"></div>`).join('')}<div style="height:19px;background:#3B63F6;border-radius:5px;margin-top:10px"></div></div><div class="ok">${ic('thumbs-up',25,'#fff')}</div></div>`)}
${step(4,'Receba','Construído, testado e conferido.',`<div class="card" style="padding:0;width:196px;overflow:hidden"><div class="row" style="gap:6px;padding:10px 12px;border-bottom:1px solid #EBEBEB">${['#D6D6D6','#D6D6D6','#D6D6D6'].map(c=>`<i style="width:10px;height:10px;border-radius:9px;background:${c}"></i>`).join('')}</div><div class="row" style="justify-content:center;gap:16px;padding:27px 0">${ic('flask-conical',34,'#666')}${ic('shield-check',34,'#666')}${ic('rocket',34,'#3B63F6')}</div></div>`)}
</div><style>.v{height:190px;background:#FBFBFB;border:1px solid #EBEBEB;border-radius:12px;display:flex;align-items:center;justify-content:center;padding:18px}.n{width:36px;height:36px;border-radius:99px;background:#3B63F6;color:#fff;font-weight:700;font-size:20px;display:flex;align-items:center;justify-content:center}.card{background:#fff;border:1px solid #D6D6D6;border-radius:10px;padding:12px 18px;font-size:19px;font-weight:500}.ok{position:absolute;right:-32px;bottom:-8px;width:50px;height:50px;border-radius:99px;background:#30A46C;display:flex;align-items:center;justify-content:center;border:3px solid #FBFBFB}</style></div>`;
const bl=[['message-circle-question','Cliente'],['mouse-pointer-click','UX'],['layout-dashboard','Design e layout'],['blocks','Arquitetura'],['code-xml','Código'],['database','Dados e backup'],['shield-check','Segurança'],['scale','Governança'],['flask-conical','Testes'],['rocket','Publicação']];
const base=`<div class="f" id="alicerce" style="padding-bottom:40px"><div style="display:flex;flex-direction:column;align-items:center">
<svg width="620" height="86" viewBox="0 0 620 86"><path d="M20 84 L310 6 L600 84" fill="none" stroke="#333" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>
<div style="width:540px;border:5px solid #333;border-top:0;border-bottom:0;padding:22px 0 26px;margin-top:-7px;text-align:center"><div style="font-size:34px;font-weight:700;letter-spacing:-.6px">Seu projeto</div>
<div class="row" style="justify-content:center;gap:26px;margin-top:16px;font-size:20px;color:#666">${[['globe','Site'],['app-window','Sistema'],['monitor','Desktop'],['scroll-text','Script']].map(x=>`<span class="row" style="gap:7px">${ic(x[0],22,'#666')}${x[1]}</span>`).join('')}</div></div>
<div style="width:100%;background:#3B63F6;color:#fff;font-size:23px;font-weight:600;text-align:center;padding:15px;border-radius:10px 10px 0 0">O alicerce já vem pronto</div>
<div style="width:100%;display:grid;grid-template-columns:repeat(5,1fr);gap:10px;padding-top:10px">${bl.map(x=>`<div style="border:1px solid #D6D6D6;border-radius:8px;background:#FBFBFB;padding:22px 8px 19px;display:flex;flex-direction:column;align-items:center;gap:12px;font-size:22px;font-weight:600">${ic(x[0],36,'#3B63F6')}${x[1]}</div>`).join('')}</div></div></div>`;
// Versão para celular: mesma arte, empilhada e com 640px de largura.
const cel=`.f{width:640px;padding:30px}
#capa{flex-direction:column;gap:18px!important}#capa>div{width:100%!important}#capa>div:nth-child(2){justify-content:center;transform:rotate(90deg)}
#capa .b{font-size:25px;max-width:430px}#capa .lab{font-size:24px}#capa .win>div:first-child{display:none}
#passos>div{display:grid!important;grid-template-columns:1fr 1fr;gap:30px 24px!important}#passos .v+.row>div:last-child{font-size:30px!important}#passos .v+.row+div{font-size:24px!important}
#alicerce svg[width="620"]{width:560px;height:auto}#alicerce>div>div:nth-child(2){width:488px!important}#alicerce>div>div:nth-child(4){grid-template-columns:1fr 1fr!important}#alicerce>div>div:nth-child(4)>div{font-size:27px!important}`;
(async()=>{const b=await chromium.launch();
for(const [suf,w,x] of [['',1240,''],['-celular',680,cel]]){const p=await b.newPage({viewport:{width:w,height:1000},deviceScaleFactor:2});
for(const [n,h] of [['capa',capa],['passos',passos],['alicerce',base]]){await p.setContent(`<meta charset=utf8><style>${css}</style>${h}<style>${x}</style>`);await p.evaluate(()=>document.fonts.ready);await p.locator('#'+n).screenshot({path:`${O}/${n}${suf}.png`,omitBackground:true})}}
await b.close()})()
