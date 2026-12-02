/* Gegenereerd uit het designconcept (canvas) */
export default function Home() {
  return (
<div style={{background:"var(--c-bg)",color:"var(--c-tekst)",fontFamily:"Inter,system-ui,sans-serif",overflow:"hidden"}}>

<header style={{position:"relative",zIndex:"5",borderBottom:"1px solid var(--c-lijn-1)"}}>
<nav style={{maxWidth:"1240px",margin:"0 auto",padding:"22px 32px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"20px",flexWrap:"wrap"}} aria-label="Hoofdmenu">
<a href="#top" style={{textDecoration:"none",display:"flex",alignItems:"baseline",gap:"8px"}}><span style={{font:"800 24px Unbounded,system-ui,sans-serif",color:"var(--c-kop)",letterSpacing:"-.5px"}}>FITTER<span style={{color:"var(--c-punt)"}}>.</span></span><span style={{font:"600 12px Inter,system-ui,sans-serif",letterSpacing:"2.5px",textTransform:"uppercase",color:"var(--c-tekst-3)"}}>op de werkvloer</span></a>
<div style={{display:"flex",alignItems:"center",gap:"28px",flexWrap:"wrap"}}>
<a href="#aanpak" style={{color:"var(--c-nav)",textDecoration:"none",fontWeight:"500",fontSize:"15px"}}>Werkwijze</a>
<a href="#thema" style={{color:"var(--c-nav)",textDecoration:"none",fontWeight:"500",fontSize:"15px"}}>Thema's</a>
<a href="/kennisbank" style={{color:"var(--c-nav)",textDecoration:"none",fontWeight:"500",fontSize:"15px"}}>Kennisbank</a>
<a href="#over" style={{color:"var(--c-nav)",textDecoration:"none",fontWeight:"500",fontSize:"15px"}}>Over ons</a>
<a className="cta" href="#contact" style={{background:"var(--c-accent)",color:"var(--c-inkt)",textDecoration:"none",font:"700 15px Inter,system-ui,sans-serif",padding:"13px 22px",borderRadius:"999px",minHeight:"44px",boxSizing:"border-box",display:"inline-flex",alignItems:"center"}}>Plan een kennismaking</a>
</div></nav></header>

<section id="top" style={{position:"relative",padding:"72px 32px 96px"}}>
<div aria-hidden="true" className="drift" style={{position:"absolute",inset:"0",backgroundImage:"linear-gradient(var(--c-raster) 1px,transparent 1px),linear-gradient(90deg,var(--c-raster) 1px,transparent 1px)",backgroundSize:"64px 64px",WebkitMaskImage:"radial-gradient(ellipse at 70% 40%,#000 10%,transparent 70%)",maskImage:"radial-gradient(ellipse at 70% 40%,#000 10%,transparent 70%)"}}></div>
<div style={{position:"relative",maxWidth:"1240px",margin:"0 auto",display:"flex",flexWrap:"wrap",alignItems:"center",gap:"40px"}}>
<div style={{flex:"1 1 520px",minWidth:"0",display:"flex",flexDirection:"column",gap:"28px"}}>
<span style={{alignSelf:"flex-start",display:"inline-flex",alignItems:"center",gap:"10px",padding:"8px 16px",border:"1px solid var(--c-badge-rand)",borderRadius:"999px",font:"600 13px Inter,system-ui,sans-serif",letterSpacing:"1.5px",textTransform:"uppercase",color:"var(--c-accent-tekst)"}}><span className="pulse" style={{width:"8px",height:"8px",borderRadius:"50%",background:"var(--c-accent)"}}></span>Vitaliteitsprogramma voor werkgevers</span>
<h1 style={{margin:"0",font:"800 clamp(40px,6vw,82px)/1.02 Unbounded,system-ui,sans-serif",letterSpacing:"-2px",color:"var(--c-kop)",textWrap:"balance"}}>Niet weten.<br /><span style={{color:"var(--c-accent-tekst)"}}>Doen.</span></h1>
<p style={{margin:"0",maxWidth:"560px",fontSize:"20px",lineHeight:"1.6",color:"var(--c-tekst-2)",textWrap:"pretty"}}>Meer energie, focus en veerkracht voor uw medewerkers. Een wetenschappelijk onderbouwd leefstijlprogramma dat verder gaat dan bewustwording: meetbare voortgang en gewoontes die blijven.</p>
<div style={{display:"flex",flexWrap:"wrap",gap:"14px"}}>
<a className="cta" href="#contact" style={{background:"var(--c-accent)",color:"var(--c-inkt)",textDecoration:"none",font:"700 17px Inter,system-ui,sans-serif",padding:"18px 30px",borderRadius:"999px",minHeight:"56px",boxSizing:"border-box",display:"inline-flex",alignItems:"center",gap:"10px"}}>Plan een kennismaking <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--c-inkt)"}}><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
<a href="#aanpak" style={{color:"var(--c-tekst)",textDecoration:"none",font:"600 17px Inter,system-ui,sans-serif",padding:"18px 26px",borderRadius:"999px",border:"1px solid var(--c-lijn-3)",minHeight:"56px",boxSizing:"border-box",display:"inline-flex",alignItems:"center"}}>Bekijk de aanpak</a>
</div>
<div style={{display:"flex",flexWrap:"wrap",gap:"34px",paddingTop:"12px",borderTop:"1px solid var(--c-lijn-2)"}}>
<div style={{display:"flex",flexDirection:"column",gap:"2px"}}><span style={{font:"800 34px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>4</span><span style={{fontSize:"14px",color:"var(--c-tekst-3)"}}>fasen, van meting tot borging</span></div>
<div style={{display:"flex",flexDirection:"column",gap:"2px"}}><span style={{font:"800 34px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>12</span><span style={{fontSize:"14px",color:"var(--c-tekst-3)"}}>weken actief aan de slag</span></div>
<div style={{display:"flex",flexDirection:"column",gap:"2px"}}><span style={{font:"800 34px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>0 → na</span><span style={{fontSize:"14px",color:"var(--c-tekst-3)"}}>meetbaar verschil</span></div>
</div></div>
<div style={{flex:"1 1 440px",display:"flex",justifyContent:"center",minWidth:"0"}}>
<div className="stage" style={{position:"relative",width:"480px",height:"480px",perspective:"1200px"}}>
<div aria-hidden="true" style={{position:"absolute",inset:"-60px",borderRadius:"50%",background:"radial-gradient(circle,var(--c-gloed),transparent 62%)"}}></div>
<div aria-hidden="true" className="spin" style={{position:"absolute",inset:"0",transformStyle:"preserve-3d"}}>
<div style={{position:"absolute",inset:"30px",borderRadius:"50%",border:"2px solid var(--c-ring-1)",opacity:"1",transform:"rotateY(0deg)"}}></div>
<div style={{position:"absolute",inset:"30px",borderRadius:"50%",border:"2px solid var(--c-ring-2)",opacity:"0.8",transform:"rotateY(45deg)"}}></div>
<div style={{position:"absolute",inset:"30px",borderRadius:"50%",border:"2px solid var(--c-ring-1)",opacity:"0.55",transform:"rotateY(90deg)"}}></div>
<div style={{position:"absolute",inset:"30px",borderRadius:"50%",border:"2px solid var(--c-ring-2)",opacity:"0.45",transform:"rotateY(135deg)"}}></div>
<div style={{position:"absolute",inset:"30px",borderRadius:"50%",border:"1px dashed var(--c-ring-2)",opacity:".6",transform:"rotateX(90deg)"}}></div>
<div style={{position:"absolute",inset:"80px",borderRadius:"50%",border:"1px solid var(--c-ring-3)",transform:"rotateX(90deg)"}}></div>

</div>
<div aria-hidden="true" className="pulse" style={{position:"absolute",left:"160px",top:"160px",width:"160px",height:"160px",borderRadius:"50%",background:"var(--c-bol)",boxShadow:"var(--c-bol-schaduw)"}}></div>
<span className="float" style={{position:"absolute",left:"-10px",top:"70px",animationDelay:"0s",display:"flex",alignItems:"center",gap:"8px",padding:"10px 16px",borderRadius:"999px",background:"var(--c-glas)",border:"1px solid var(--c-lijn-glas)",backdropFilter:"blur(8px)",font:"600 14px Inter,system-ui,sans-serif",color:"var(--c-tekst)"}}><span style={{width:"8px",height:"8px",borderRadius:"50%",background:"var(--c-accent)"}}></span>Energie</span>
<span className="float" style={{position:"absolute",right:"-20px",top:"120px",animationDelay:"1.4s",display:"flex",alignItems:"center",gap:"8px",padding:"10px 16px",borderRadius:"999px",background:"var(--c-glas)",border:"1px solid var(--c-lijn-glas)",backdropFilter:"blur(8px)",font:"600 14px Inter,system-ui,sans-serif",color:"var(--c-tekst)"}}><span style={{width:"8px",height:"8px",borderRadius:"50%",background:"var(--c-accent)"}}></span>Focus</span>
<span className="float" style={{position:"absolute",left:"10px",bottom:"70px",animationDelay:"2.6s",display:"flex",alignItems:"center",gap:"8px",padding:"10px 16px",borderRadius:"999px",background:"var(--c-glas)",border:"1px solid var(--c-lijn-glas)",backdropFilter:"blur(8px)",font:"600 14px Inter,system-ui,sans-serif",color:"var(--c-tekst)"}}><span style={{width:"8px",height:"8px",borderRadius:"50%",background:"var(--c-accent)"}}></span>Stress</span>
<span className="float" style={{position:"absolute",right:"0px",bottom:"40px",animationDelay:"3.8s",display:"flex",alignItems:"center",gap:"8px",padding:"10px 16px",borderRadius:"999px",background:"var(--c-glas)",border:"1px solid var(--c-lijn-glas)",backdropFilter:"blur(8px)",font:"600 14px Inter,system-ui,sans-serif",color:"var(--c-tekst)"}}><span style={{width:"8px",height:"8px",borderRadius:"50%",background:"var(--c-accent)"}}></span>Herstel</span>

</div></div></div></section>

<section style={{padding:"30px 32px 90px"}}>
<div style={{maxWidth:"1240px",margin:"0 auto",display:"flex",flexWrap:"wrap",gap:"48px",alignItems:"flex-start"}}>
<h2 style={{flex:"1 1 380px",margin:"0",font:"700 clamp(30px,3.6vw,48px)/1.1 Unbounded,system-ui,sans-serif",letterSpacing:"-1px",color:"var(--c-kop)",textWrap:"balance"}}>Kunnen we nog FITTER<span style={{color:"var(--c-punt)"}}>.</span>?</h2>
<div style={{flex:"1 1 520px",display:"flex",flexDirection:"column",gap:"18px"}}>
<p style={{margin:"0",fontSize:"19px",lineHeight:"1.65",color:"var(--c-tekst-2)",textWrap:"pretty"}}>Een gezonde organisatie heeft medewerkers die in de basis goed functioneren. De uitdaging is dat zo te houden, en beter te maken. Daar zijn wij voor.</p>
<p style={{margin:"0",fontSize:"16px",lineHeight:"1.6",color:"var(--c-tekst-3)",textWrap:"pretty"}}>Geen symptoombestrijding en geen aanpak voor acuut verzuim: medewerkers met een burn-out hebben andere zorg nodig. Wij versterken en beschermen het gezonde fundament van uw organisatie.</p>
</div></div></section>

<section id="thema" style={{padding:"40px 32px 110px"}}>
<div style={{maxWidth:"1240px",margin:"0 auto",display:"flex",flexDirection:"column",gap:"44px"}}>
<div style={{display:"flex",flexDirection:"column",gap:"12px",maxWidth:"720px"}}>
<span style={{font:"600 13px Inter,system-ui,sans-serif",letterSpacing:"2px",textTransform:"uppercase",color:"var(--c-label)"}}>Vier thema's</span>
<h2 style={{margin:"0",font:"700 clamp(30px,3.6vw,48px)/1.1 Unbounded,system-ui,sans-serif",letterSpacing:"-1px",color:"var(--c-kop)"}}>Meer energie. Meer focus. <span style={{color:"var(--c-accent-tekst)"}}>Minder gedoe.</span></h2>
</div>
<div style={{display:"flex",flexWrap:"wrap",gap:"22px"}}>
<div style={{flex:"1 1 220px",perspective:"900px"}}>
<div className="float" style={{animationDelay:"0.0s",transform:"rotateY(14deg) rotateX(8deg)",transformStyle:"preserve-3d",background:"var(--c-kaart-vlak)",border:"1px solid var(--c-kaart-rand)",borderRadius:"22px",padding:"28px",boxShadow:"0 40px 60px -30px var(--c-kaart-schaduw),0 0 0 1px var(--c-kaart-gloed) inset",display:"flex",flexDirection:"column",gap:"18px",minHeight:"250px"}}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{font:"800 44px Unbounded,system-ui,sans-serif",color:"transparent",WebkitTextStroke:"1.5px var(--c-kaart-accent)"}}>01</span>
<svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--c-kaart-accent)"}}><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg></div>
<h3 style={{margin:"0",font:"700 26px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>Energie</h3>
<p style={{margin:"0",color:"var(--c-tekst-zacht)",fontSize:"16px",lineHeight:"1.55"}}>Geen middagdip meer die de rest van de dag opslokt.</p></div></div>
<div style={{flex:"1 1 220px",perspective:"900px"}}>
<div className="float" style={{animationDelay:"0.8s",transform:"rotateY(5deg) rotateX(8deg)",transformStyle:"preserve-3d",background:"var(--c-kaart-vlak)",border:"1px solid var(--c-kaart-rand)",borderRadius:"22px",padding:"28px",boxShadow:"0 40px 60px -30px var(--c-kaart-schaduw),0 0 0 1px var(--c-kaart-gloed) inset",display:"flex",flexDirection:"column",gap:"18px",minHeight:"250px"}}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{font:"800 44px Unbounded,system-ui,sans-serif",color:"transparent",WebkitTextStroke:"1.5px var(--c-kaart-accent)"}}>02</span>
<svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--c-kaart-accent)"}}><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" /></svg></div>
<h3 style={{margin:"0",font:"700 26px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>Focus</h3>
<p style={{margin:"0",color:"var(--c-tekst-zacht)",fontSize:"16px",lineHeight:"1.55"}}>Scherper denken, ook als de agenda vol staat.</p></div></div>
<div style={{flex:"1 1 220px",perspective:"900px"}}>
<div className="float" style={{animationDelay:"1.6s",transform:"rotateY(-5deg) rotateX(8deg)",transformStyle:"preserve-3d",background:"var(--c-kaart-vlak)",border:"1px solid var(--c-kaart-rand)",borderRadius:"22px",padding:"28px",boxShadow:"0 40px 60px -30px var(--c-kaart-schaduw),0 0 0 1px var(--c-kaart-gloed) inset",display:"flex",flexDirection:"column",gap:"18px",minHeight:"250px"}}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{font:"800 44px Unbounded,system-ui,sans-serif",color:"transparent",WebkitTextStroke:"1.5px var(--c-kaart-accent)"}}>03</span>
<svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--c-kaart-accent)"}}><path d="M3 12h4l3-8 4 16 3-8h4" /></svg></div>
<h3 style={{margin:"0",font:"700 26px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>Stress</h3>
<p style={{margin:"0",color:"var(--c-tekst-zacht)",fontSize:"16px",lineHeight:"1.55"}}>Grip op drukte in plaats van altijd ‘aan’ staan.</p></div></div>
<div style={{flex:"1 1 220px",perspective:"900px"}}>
<div className="float" style={{animationDelay:"2.4000000000000004s",transform:"rotateY(-14deg) rotateX(8deg)",transformStyle:"preserve-3d",background:"var(--c-kaart-vlak)",border:"1px solid var(--c-kaart-rand)",borderRadius:"22px",padding:"28px",boxShadow:"0 40px 60px -30px var(--c-kaart-schaduw),0 0 0 1px var(--c-kaart-gloed) inset",display:"flex",flexDirection:"column",gap:"18px",minHeight:"250px"}}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{font:"800 44px Unbounded,system-ui,sans-serif",color:"transparent",WebkitTextStroke:"1.5px var(--c-kaart-accent)"}}>04</span>
<svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--c-kaart-accent)"}}><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" /></svg></div>
<h3 style={{margin:"0",font:"700 26px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>Herstel</h3>
<p style={{margin:"0",color:"var(--c-tekst-zacht)",fontSize:"16px",lineHeight:"1.55"}}>Echt bijkomen na een drukke periode.</p></div></div>

</div></div></section>

<section style={{padding:"90px 32px",background:"var(--c-licht-bg)",color:"var(--c-inkt)"}}>
<div style={{maxWidth:"1240px",margin:"0 auto",display:"flex",flexWrap:"wrap",gap:"56px",alignItems:"center"}}>
<div style={{flex:"1 1 440px",display:"flex",flexDirection:"column",gap:"22px",minWidth:"0"}}>
<span style={{font:"600 13px Inter,system-ui,sans-serif",letterSpacing:"2px",textTransform:"uppercase",color:"var(--c-licht-accent)"}}>Herkenbaar?</span>
<h2 style={{margin:"0",font:"700 clamp(30px,3.6vw,46px)/1.1 Unbounded,system-ui,sans-serif",letterSpacing:"-1px"}}>Na de lunch gaat het licht uit.</h2>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:"14px"}}>
<div style={{background:"var(--c-licht-kaart)",border:"1px solid var(--c-licht-rand)",borderRadius:"16px",padding:"18px 20px",display:"flex",flexDirection:"column",gap:"4px"}}><strong style={{fontSize:"16px"}}>De middagdip</strong><span style={{color:"var(--c-licht-tekst-2)",fontSize:"15px",lineHeight:"1.5"}}>Concentratie en denksnelheid zakken weg na de lunch.</span></div>
<div style={{background:"var(--c-licht-kaart)",border:"1px solid var(--c-licht-rand)",borderRadius:"16px",padding:"18px 20px",display:"flex",flexDirection:"column",gap:"4px"}}><strong style={{fontSize:"16px"}}>Afnemende focus</strong><span style={{color:"var(--c-licht-tekst-2)",fontSize:"15px",lineHeight:"1.5"}}>Taken kosten meer moeite dan ze zouden moeten.</span></div>
<div style={{background:"var(--c-licht-kaart)",border:"1px solid var(--c-licht-rand)",borderRadius:"16px",padding:"18px 20px",display:"flex",flexDirection:"column",gap:"4px"}}><strong style={{fontSize:"16px"}}>Altijd ‘aan’</strong><span style={{color:"var(--c-licht-tekst-2)",fontSize:"15px",lineHeight:"1.5"}}>Veel werk, veel verantwoordelijkheid, weinig echt herstel.</span></div>
<div style={{background:"var(--c-licht-kaart)",border:"1px solid var(--c-licht-rand)",borderRadius:"16px",padding:"18px 20px",display:"flex",flexDirection:"column",gap:"4px"}}><strong style={{fontSize:"16px"}}>Lang zitten</strong><span style={{color:"var(--c-licht-tekst-2)",fontSize:"15px",lineHeight:"1.5"}}>Energie lekt weg; stijf en loom aan het eind van de dag.</span></div>
</div></div>
<div style={{flex:"1 1 500px",minWidth:"0",perspective:"1400px"}}>
<figure style={{margin:"0",background:"var(--c-grafiek-bg)",borderRadius:"26px",padding:"28px 28px 20px",transform:"rotateY(-12deg) rotateX(6deg)",boxShadow:"-40px 50px 80px -30px rgba(10,15,30,.55)",display:"flex",flexDirection:"column",gap:"12px"}}>
<figcaption style={{display:"flex",justifyContent:"space-between",gap:"12px",flexWrap:"wrap",font:"600 13px Inter,system-ui,sans-serif",color:"var(--c-grafiek-gedempt)"}}><span>Energie over een werkdag</span><span>Illustratief</span></figcaption>
<svg role="img" aria-label="Illustratie: energie zakt na de lunch weg zonder programma, en blijft stabieler met FITTER" viewBox="0 0 560 230" style={{width:"100%",height:"auto"}}>
<g stroke="currentColor" style={{color:"var(--c-grafiek-raster)"}}><line x1="20" y1="40" x2="540" y2="40" /><line x1="20" y1="100" x2="540" y2="100" /><line x1="20" y1="160" x2="540" y2="160" /></g>
<path d="M20 120 C80 70,140 60,200 72 S270 170,320 176 S430 120,470 140 S520 170,540 178" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6 7" style={{color:"var(--c-grafiek-2)"}} />
<path d="M20 110 C80 60,140 48,200 54 S270 92,320 90 S430 70,470 78 S520 96,540 100" fill="none" stroke="currentColor" strokeWidth="4" style={{color:"var(--c-grafiek-1)"}} />
<circle cx="320" cy="176" r="7" fill="currentColor" style={{color:"var(--c-grafiek-2)"}} /><circle cx="320" cy="90" r="7" fill="currentColor" style={{color:"var(--c-grafiek-1)"}} />
<g fontFamily="Inter,sans-serif" fontSize="13" fill="currentColor" style={{color:"var(--c-grafiek-gedempt)"}}><text x="20" y="220">08:00</text><text x="190" y="220">12:00</text><text x="305" y="220">14:00</text><text x="500" y="220">18:00</text></g>
</svg>
<div style={{display:"flex",gap:"22px",flexWrap:"wrap",font:"500 14px Inter,system-ui,sans-serif"}}><span style={{display:"flex",alignItems:"center",gap:"8px",color:"var(--c-grafiek-tekst)"}}><span style={{width:"22px",height:"0",borderTop:"3px dashed var(--c-grafiek-2)"}}></span>Zonder programma</span><span style={{display:"flex",alignItems:"center",gap:"8px",color:"var(--c-grafiek-tekst)"}}><span style={{width:"22px",height:"4px",background:"var(--c-grafiek-1)",borderRadius:"2px"}}></span>Met FITTER.</span></div>
</figure></div></div></section>

<section id="aanpak" style={{position:"relative",padding:"110px 32px 100px"}}>
<div style={{maxWidth:"1240px",margin:"0 auto",display:"flex",flexDirection:"column",gap:"30px"}}>
<div style={{display:"flex",flexDirection:"column",gap:"12px",maxWidth:"760px"}}>
<span style={{font:"600 13px Inter,system-ui,sans-serif",letterSpacing:"2px",textTransform:"uppercase",color:"var(--c-label)"}}>De aanpak</span>
<h2 style={{margin:"0",font:"700 clamp(30px,3.6vw,48px)/1.1 Unbounded,system-ui,sans-serif",letterSpacing:"-1px",color:"var(--c-kop)"}}>Vier stappen omhoog. <span style={{color:"var(--c-accent-tekst)"}}>Niet terug.</span></h2>
<p style={{margin:"0",fontSize:"18px",lineHeight:"1.6",color:"var(--c-tekst-2)"}}>Kleine veranderingen, groot verschil. Elke stap bouwt op de vorige, tot nieuwe gewoontes vanzelf gaan.</p>
</div>
<div style={{display:"flex",flexWrap:"wrap",gap:"20px",alignItems:"flex-end"}}>
<div style={{flex:"1 1 230px",display:"flex",flexDirection:"column",alignItems:"center",gap:"22px"}}>
<div style={{height:"250px",display:"flex",alignItems:"flex-end",justifyContent:"center",width:"100%"}}>
<div style={{width:"140px",height:"140px",marginBottom:"30px",background:"var(--c-trap-1)",borderRadius:"14px",transform:"rotateX(58deg) rotateZ(-45deg)",boxShadow:"1px 1px 0 var(--c-trap-schaduw),2px 2px 0 var(--c-trap-schaduw),3px 3px 0 var(--c-trap-schaduw),4px 4px 0 var(--c-trap-schaduw),5px 5px 0 var(--c-trap-schaduw),6px 6px 0 var(--c-trap-schaduw),7px 7px 0 var(--c-trap-schaduw),8px 8px 0 var(--c-trap-schaduw),9px 9px 0 var(--c-trap-schaduw),10px 10px 0 var(--c-trap-schaduw),11px 11px 0 var(--c-trap-schaduw),12px 12px 0 var(--c-trap-schaduw),13px 13px 0 var(--c-trap-schaduw),14px 14px 0 var(--c-trap-schaduw),44px 44px 50px var(--c-diep)",display:"flex",alignItems:"center",justifyContent:"center"}}>
<span style={{font:"800 46px Unbounded,system-ui,sans-serif",color:"var(--c-inkt)"}}>01</span></div></div>
<div style={{textAlign:"center",display:"flex",flexDirection:"column",gap:"8px",maxWidth:"260px"}}>
<h3 style={{margin:"0",font:"700 24px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>Meten</h3>
<p style={{margin:"0",color:"var(--c-tekst-zacht)",fontSize:"15.5px",lineHeight:"1.55"}}>Discrete nulmeting op energie, focus, stress en herstel. Zo weet u waar u staat.</p></div></div>
<div style={{flex:"1 1 230px",display:"flex",flexDirection:"column",alignItems:"center",gap:"22px"}}>
<div style={{height:"250px",display:"flex",alignItems:"flex-end",justifyContent:"center",width:"100%"}}>
<div style={{width:"140px",height:"140px",marginBottom:"56px",background:"var(--c-trap-2)",borderRadius:"14px",transform:"rotateX(58deg) rotateZ(-45deg)",boxShadow:"1px 1px 0 var(--c-trap-schaduw),2px 2px 0 var(--c-trap-schaduw),3px 3px 0 var(--c-trap-schaduw),4px 4px 0 var(--c-trap-schaduw),5px 5px 0 var(--c-trap-schaduw),6px 6px 0 var(--c-trap-schaduw),7px 7px 0 var(--c-trap-schaduw),8px 8px 0 var(--c-trap-schaduw),9px 9px 0 var(--c-trap-schaduw),10px 10px 0 var(--c-trap-schaduw),11px 11px 0 var(--c-trap-schaduw),12px 12px 0 var(--c-trap-schaduw),13px 13px 0 var(--c-trap-schaduw),14px 14px 0 var(--c-trap-schaduw),15px 15px 0 var(--c-trap-schaduw),16px 16px 0 var(--c-trap-schaduw),17px 17px 0 var(--c-trap-schaduw),18px 18px 0 var(--c-trap-schaduw),19px 19px 0 var(--c-trap-schaduw),20px 20px 0 var(--c-trap-schaduw),21px 21px 0 var(--c-trap-schaduw),22px 22px 0 var(--c-trap-schaduw),23px 23px 0 var(--c-trap-schaduw),24px 24px 0 var(--c-trap-schaduw),25px 25px 0 var(--c-trap-schaduw),26px 26px 0 var(--c-trap-schaduw),27px 27px 0 var(--c-trap-schaduw),28px 28px 0 var(--c-trap-schaduw),58px 58px 50px var(--c-diep)",display:"flex",alignItems:"center",justifyContent:"center"}}>
<span style={{font:"800 46px Unbounded,system-ui,sans-serif",color:"var(--c-inkt)"}}>02</span></div></div>
<div style={{textAlign:"center",display:"flex",flexDirection:"column",gap:"8px",maxWidth:"260px"}}>
<h3 style={{margin:"0",font:"700 24px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>Inspireren</h3>
<p style={{margin:"0",color:"var(--c-tekst-zacht)",fontSize:"15.5px",lineHeight:"1.55"}}>Een interactieve sessie: hoe leefstijl en stofwisseling uw werkdag sturen.</p></div></div>
<div style={{flex:"1 1 230px",display:"flex",flexDirection:"column",alignItems:"center",gap:"22px"}}>
<div style={{height:"250px",display:"flex",alignItems:"flex-end",justifyContent:"center",width:"100%"}}>
<div style={{width:"140px",height:"140px",marginBottom:"82px",background:"var(--c-trap-3)",borderRadius:"14px",transform:"rotateX(58deg) rotateZ(-45deg)",boxShadow:"1px 1px 0 var(--c-trap-schaduw),2px 2px 0 var(--c-trap-schaduw),3px 3px 0 var(--c-trap-schaduw),4px 4px 0 var(--c-trap-schaduw),5px 5px 0 var(--c-trap-schaduw),6px 6px 0 var(--c-trap-schaduw),7px 7px 0 var(--c-trap-schaduw),8px 8px 0 var(--c-trap-schaduw),9px 9px 0 var(--c-trap-schaduw),10px 10px 0 var(--c-trap-schaduw),11px 11px 0 var(--c-trap-schaduw),12px 12px 0 var(--c-trap-schaduw),13px 13px 0 var(--c-trap-schaduw),14px 14px 0 var(--c-trap-schaduw),15px 15px 0 var(--c-trap-schaduw),16px 16px 0 var(--c-trap-schaduw),17px 17px 0 var(--c-trap-schaduw),18px 18px 0 var(--c-trap-schaduw),19px 19px 0 var(--c-trap-schaduw),20px 20px 0 var(--c-trap-schaduw),21px 21px 0 var(--c-trap-schaduw),22px 22px 0 var(--c-trap-schaduw),23px 23px 0 var(--c-trap-schaduw),24px 24px 0 var(--c-trap-schaduw),25px 25px 0 var(--c-trap-schaduw),26px 26px 0 var(--c-trap-schaduw),27px 27px 0 var(--c-trap-schaduw),28px 28px 0 var(--c-trap-schaduw),29px 29px 0 var(--c-trap-schaduw),30px 30px 0 var(--c-trap-schaduw),31px 31px 0 var(--c-trap-schaduw),32px 32px 0 var(--c-trap-schaduw),33px 33px 0 var(--c-trap-schaduw),34px 34px 0 var(--c-trap-schaduw),35px 35px 0 var(--c-trap-schaduw),36px 36px 0 var(--c-trap-schaduw),37px 37px 0 var(--c-trap-schaduw),38px 38px 0 var(--c-trap-schaduw),39px 39px 0 var(--c-trap-schaduw),40px 40px 0 var(--c-trap-schaduw),41px 41px 0 var(--c-trap-schaduw),42px 42px 0 var(--c-trap-schaduw),72px 72px 50px var(--c-diep)",display:"flex",alignItems:"center",justifyContent:"center"}}>
<span style={{font:"800 46px Unbounded,system-ui,sans-serif",color:"var(--c-inkt)"}}>03</span></div></div>
<div style={{textAlign:"center",display:"flex",flexDirection:"column",gap:"8px",maxWidth:"260px"}}>
<h3 style={{margin:"0",font:"700 24px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>Activeren</h3>
<p style={{margin:"0",color:"var(--c-tekst-zacht)",fontSize:"15.5px",lineHeight:"1.55"}}>12 weken kleine, haalbare gewoontes, met begeleiding en gerichte communicatie.</p></div></div>
<div style={{flex:"1 1 230px",display:"flex",flexDirection:"column",alignItems:"center",gap:"22px"}}>
<div style={{height:"250px",display:"flex",alignItems:"flex-end",justifyContent:"center",width:"100%"}}>
<div style={{width:"140px",height:"140px",marginBottom:"108px",background:"var(--c-accent)",borderRadius:"14px",transform:"rotateX(58deg) rotateZ(-45deg)",boxShadow:"1px 1px 0 var(--c-trap-schaduw),2px 2px 0 var(--c-trap-schaduw),3px 3px 0 var(--c-trap-schaduw),4px 4px 0 var(--c-trap-schaduw),5px 5px 0 var(--c-trap-schaduw),6px 6px 0 var(--c-trap-schaduw),7px 7px 0 var(--c-trap-schaduw),8px 8px 0 var(--c-trap-schaduw),9px 9px 0 var(--c-trap-schaduw),10px 10px 0 var(--c-trap-schaduw),11px 11px 0 var(--c-trap-schaduw),12px 12px 0 var(--c-trap-schaduw),13px 13px 0 var(--c-trap-schaduw),14px 14px 0 var(--c-trap-schaduw),15px 15px 0 var(--c-trap-schaduw),16px 16px 0 var(--c-trap-schaduw),17px 17px 0 var(--c-trap-schaduw),18px 18px 0 var(--c-trap-schaduw),19px 19px 0 var(--c-trap-schaduw),20px 20px 0 var(--c-trap-schaduw),21px 21px 0 var(--c-trap-schaduw),22px 22px 0 var(--c-trap-schaduw),23px 23px 0 var(--c-trap-schaduw),24px 24px 0 var(--c-trap-schaduw),25px 25px 0 var(--c-trap-schaduw),26px 26px 0 var(--c-trap-schaduw),27px 27px 0 var(--c-trap-schaduw),28px 28px 0 var(--c-trap-schaduw),29px 29px 0 var(--c-trap-schaduw),30px 30px 0 var(--c-trap-schaduw),31px 31px 0 var(--c-trap-schaduw),32px 32px 0 var(--c-trap-schaduw),33px 33px 0 var(--c-trap-schaduw),34px 34px 0 var(--c-trap-schaduw),35px 35px 0 var(--c-trap-schaduw),36px 36px 0 var(--c-trap-schaduw),37px 37px 0 var(--c-trap-schaduw),38px 38px 0 var(--c-trap-schaduw),39px 39px 0 var(--c-trap-schaduw),40px 40px 0 var(--c-trap-schaduw),41px 41px 0 var(--c-trap-schaduw),42px 42px 0 var(--c-trap-schaduw),43px 43px 0 var(--c-trap-schaduw),44px 44px 0 var(--c-trap-schaduw),45px 45px 0 var(--c-trap-schaduw),46px 46px 0 var(--c-trap-schaduw),47px 47px 0 var(--c-trap-schaduw),48px 48px 0 var(--c-trap-schaduw),49px 49px 0 var(--c-trap-schaduw),50px 50px 0 var(--c-trap-schaduw),51px 51px 0 var(--c-trap-schaduw),52px 52px 0 var(--c-trap-schaduw),53px 53px 0 var(--c-trap-schaduw),54px 54px 0 var(--c-trap-schaduw),55px 55px 0 var(--c-trap-schaduw),56px 56px 0 var(--c-trap-schaduw),86px 86px 50px var(--c-diep)",display:"flex",alignItems:"center",justifyContent:"center"}}>
<span style={{font:"800 46px Unbounded,system-ui,sans-serif",color:"var(--c-inkt)"}}>04</span></div></div>
<div style={{textAlign:"center",display:"flex",flexDirection:"column",gap:"8px",maxWidth:"260px"}}>
<h3 style={{margin:"0",font:"700 24px Unbounded,system-ui,sans-serif",color:"var(--c-kop)"}}>Borgen</h3>
<p style={{margin:"0",color:"var(--c-tekst-zacht)",fontSize:"15.5px",lineHeight:"1.55"}}>Nameting en follow-up, zodat de nieuwe gewoontes blijven.</p></div></div>

</div></div></section>

<section style={{padding:"20px 32px 110px"}}>
<div style={{maxWidth:"1240px",margin:"0 auto",background:"var(--c-paneel-vlak)",border:"1px solid var(--c-paneel-rand)",borderRadius:"32px",padding:"48px",display:"flex",flexWrap:"wrap",gap:"48px",alignItems:"flex-end"}}>
<div style={{flex:"1 1 360px",display:"flex",flexDirection:"column",gap:"16px",minWidth:"0"}}>
<span style={{font:"600 13px Inter,system-ui,sans-serif",letterSpacing:"2px",textTransform:"uppercase",color:"var(--c-paneel-label)"}}>Fase 3 · Activeren</span>
<h2 style={{margin:"0",font:"700 clamp(28px,3.2vw,42px)/1.12 Unbounded,system-ui,sans-serif",letterSpacing:"-1px",color:"var(--c-paneel-kop)"}}>12 weken. Elke week één kleine stap.</h2>
<p style={{margin:"0",fontSize:"17px",lineHeight:"1.6",color:"var(--c-paneel-tekst)"}}>Beweegpauzes, praktische voedingskeuzes, eenvoudige technieken om met drukte om te gaan. Het past in een gewone werkdag, en de opvolging zorgt dat het niet bij goede voornemens blijft. Consistentie, geen wilskracht.</p>
</div>
<div style={{flex:"1 1 520px",minWidth:"0",display:"flex",alignItems:"flex-end",gap:"10px",padding:"10px 8px 0"}}>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"39px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W1</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"52px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W2</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"65px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W3</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"78px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W4</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"91px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W5</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"104px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W6</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"117px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W7</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"130px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W8</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"143px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W9</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"156px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W10</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"169px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W11</span></div>
<div style={{flex:"1 1 0",display:"flex",flexDirection:"column",alignItems:"center",gap:"10px",minWidth:"22px"}}><div style={{width:"100%",maxWidth:"44px",height:"182px",background:"var(--c-balk)",borderRadius:"6px 6px 2px 2px",boxShadow:"1px 1px 0 var(--c-balk-schaduw),2px 2px 0 var(--c-balk-schaduw),3px 3px 0 var(--c-balk-schaduw),4px 4px 0 var(--c-balk-schaduw),5px 5px 0 var(--c-balk-schaduw),6px 6px 0 var(--c-balk-schaduw),7px 7px 0 var(--c-balk-schaduw),8px 8px 0 var(--c-balk-schaduw)"}}></div><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-paneel-gedempt)"}}>W12</span></div>

</div></div></section>

<section style={{padding:"90px 32px",background:"var(--c-licht-bg)",color:"var(--c-inkt)"}}>
<div style={{maxWidth:"1240px",margin:"0 auto",display:"flex",flexWrap:"wrap",gap:"56px",alignItems:"center"}}>
<div style={{flex:"1 1 440px",minWidth:"0",perspective:"1400px",display:"flex",justifyContent:"center"}}>
<div style={{width:"100%",maxWidth:"460px",background:"var(--c-licht-kaart)",borderRadius:"24px",padding:"30px",transform:"rotateY(14deg) rotateX(5deg) rotateZ(-1deg)",boxShadow:"40px 50px 80px -30px rgba(10,15,30,.35),0 0 0 1px var(--c-licht-rand-2)",display:"flex",flexDirection:"column",gap:"20px"}}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:"10px",flexWrap:"wrap"}}><strong style={{font:"700 18px Unbounded,system-ui,sans-serif"}}>Teamrapport</strong><span style={{font:"600 12px Inter,system-ui,sans-serif",color:"var(--c-licht-tekst-4)",letterSpacing:"1px",textTransform:"uppercase"}}>Voorbeeldweergave</span></div>
<div style={{display:"flex",flexDirection:"column",gap:"6px"}}><span style={{font:"600 13px Inter,system-ui,sans-serif",color:"var(--c-licht-tekst-3)"}}>Energie</span>
<div style={{display:"flex",flexDirection:"column",gap:"4px"}}><div style={{height:"10px",width:"42%",background:"var(--c-licht-balk-2)",borderRadius:"5px"}}></div><div style={{height:"10px",width:"71%",background:"var(--c-licht-balk)",borderRadius:"5px"}}></div></div></div>
<div style={{display:"flex",flexDirection:"column",gap:"6px"}}><span style={{font:"600 13px Inter,system-ui,sans-serif",color:"var(--c-licht-tekst-3)"}}>Focus</span>
<div style={{display:"flex",flexDirection:"column",gap:"4px"}}><div style={{height:"10px",width:"48%",background:"var(--c-licht-balk-2)",borderRadius:"5px"}}></div><div style={{height:"10px",width:"69%",background:"var(--c-licht-balk)",borderRadius:"5px"}}></div></div></div>
<div style={{display:"flex",flexDirection:"column",gap:"6px"}}><span style={{font:"600 13px Inter,system-ui,sans-serif",color:"var(--c-licht-tekst-3)"}}>Stress</span>
<div style={{display:"flex",flexDirection:"column",gap:"4px"}}><div style={{height:"10px",width:"64%",background:"var(--c-licht-balk-2)",borderRadius:"5px"}}></div><div style={{height:"10px",width:"38%",background:"var(--c-licht-balk)",borderRadius:"5px"}}></div></div></div>
<div style={{display:"flex",flexDirection:"column",gap:"6px"}}><span style={{font:"600 13px Inter,system-ui,sans-serif",color:"var(--c-licht-tekst-3)"}}>Herstel</span>
<div style={{display:"flex",flexDirection:"column",gap:"4px"}}><div style={{height:"10px",width:"39%",background:"var(--c-licht-balk-2)",borderRadius:"5px"}}></div><div style={{height:"10px",width:"66%",background:"var(--c-licht-balk)",borderRadius:"5px"}}></div></div></div>

<div style={{display:"flex",gap:"18px",font:"500 13px Inter,system-ui,sans-serif",color:"var(--c-licht-tekst-2)",flexWrap:"wrap"}}><span style={{display:"flex",alignItems:"center",gap:"6px"}}><span style={{width:"12px",height:"12px",borderRadius:"3px",background:"var(--c-licht-balk-2)"}}></span>Nulmeting</span><span style={{display:"flex",alignItems:"center",gap:"6px"}}><span style={{width:"12px",height:"12px",borderRadius:"3px",background:"var(--c-licht-balk)"}}></span>Nameting</span><span>Geanonimiseerd, op teamniveau</span></div>
</div></div>
<div style={{flex:"1 1 460px",display:"flex",flexDirection:"column",gap:"22px",minWidth:"0"}}>
<span style={{font:"600 13px Inter,system-ui,sans-serif",letterSpacing:"2px",textTransform:"uppercase",color:"var(--c-licht-accent)"}}>Voor werkgevers</span>
<h2 style={{margin:"0",font:"700 clamp(30px,3.6vw,46px)/1.1 Unbounded,system-ui,sans-serif",letterSpacing:"-1px"}}>Geen hype. Resultaat dat u kunt meten.</h2>
<ul style={{margin:"0",padding:"0",listStyle:"none",display:"flex",flexDirection:"column",gap:"14px"}}>
<li style={{display:"flex",gap:"14px",alignItems:"flex-start",fontSize:"17px",lineHeight:"1.55"}}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--c-licht-accent)",flex:"none",marginTop:"2px"}}><path d="M5 12l5 5L20 7" /></svg>Duurzame gedragsverandering in plaats van een tijdelijke actie</li>
<li style={{display:"flex",gap:"14px",alignItems:"flex-start",fontSize:"17px",lineHeight:"1.55"}}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--c-licht-accent)",flex:"none",marginTop:"2px"}}><path d="M5 12l5 5L20 7" /></svg>Meetbare voortgang via nulmeting en nameting</li>
<li style={{display:"flex",gap:"14px",alignItems:"flex-start",fontSize:"17px",lineHeight:"1.55"}}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--c-licht-accent)",flex:"none",marginTop:"2px"}}><path d="M5 12l5 5L20 7" /></svg>Resultaten geborgd met follow-up</li>
<li style={{display:"flex",gap:"14px",alignItems:"flex-start",fontSize:"17px",lineHeight:"1.55"}}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--c-licht-accent)",flex:"none",marginTop:"2px"}}><path d="M5 12l5 5L20 7" /></svg>Laagdrempelig: past moeiteloos in de werkdag</li>
</ul></div></div></section>

<section id="over" style={{padding:"110px 32px"}}>
<div style={{maxWidth:"1000px",margin:"0 auto",display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",gap:"26px"}}>
<span style={{font:"600 13px Inter,system-ui,sans-serif",letterSpacing:"2px",textTransform:"uppercase",color:"var(--c-label)"}}>Uit de praktijk</span>
<p style={{margin:"0",font:"700 clamp(24px,3vw,38px)/1.3 Unbounded,system-ui,sans-serif",letterSpacing:"-.5px",color:"var(--c-kop)",textWrap:"balance"}}>Na één sessie op kantoor ging bijna iedereen de volgende dag al iets anders doen.</p>
<div style={{display:"flex",flexDirection:"column",gap:"4px"}}><strong style={{fontSize:"16px",color:"var(--c-tekst)"}}>Team Must Bewind &amp; Mentorschap</strong><span style={{fontSize:"14px",color:"var(--c-tekst-3)"}}>Sessie op locatie met Sander en Hanneke</span></div>
</div></section>

<section id="contact" style={{position:"relative",padding:"20px 32px 110px"}}>
<div style={{position:"relative",maxWidth:"1240px",margin:"0 auto",background:"var(--c-accent)",color:"var(--c-inkt)",borderRadius:"36px",padding:"64px 56px",display:"flex",flexWrap:"wrap",gap:"40px",alignItems:"center",overflow:"hidden"}}>
<div aria-hidden="true" className="hide-sm" style={{position:"absolute",right:"-170px",top:"-170px",width:"360px",height:"360px",perspective:"900px"}}>
<div className="spin" style={{position:"absolute",inset:"0",transformStyle:"preserve-3d"}}>
<div style={{position:"absolute",inset:"20px",borderRadius:"50%",border:"2px solid rgba(10,15,30,.35)"}}></div>
<div style={{position:"absolute",inset:"20px",borderRadius:"50%",border:"2px solid rgba(10,15,30,.25)",transform:"rotateY(60deg)"}}></div>
<div style={{position:"absolute",inset:"20px",borderRadius:"50%",border:"2px solid rgba(10,15,30,.18)",transform:"rotateY(120deg)"}}></div>
</div></div>
<div style={{position:"relative",flex:"1 1 520px",display:"flex",flexDirection:"column",gap:"18px",minWidth:"0"}}>
<h2 style={{margin:"0",font:"800 clamp(34px,4.6vw,64px)/1.02 Unbounded,system-ui,sans-serif",letterSpacing:"-2px"}}>Kennismaken?</h2>
<p style={{margin:"0",fontSize:"19px",lineHeight:"1.55",maxWidth:"560px"}}>Vrijblijvend sparren over wat FITTER. voor uw organisatie kan doen. Binnen een half uur weet u of het past.</p>
<div style={{display:"flex",flexWrap:"wrap",gap:"14px"}}>
<a className="cta" href="#contact" style={{background:"var(--c-knop-donker)",color:"var(--c-op-donker)",textDecoration:"none",font:"700 17px Inter,system-ui,sans-serif",padding:"18px 30px",borderRadius:"999px",minHeight:"56px",boxSizing:"border-box",display:"inline-flex",alignItems:"center"}}>Plan een kennismaking</a>
<a href="tel:+31618201446" style={{color:"var(--c-inkt)",textDecoration:"none",font:"600 17px Inter,system-ui,sans-serif",padding:"18px 26px",borderRadius:"999px",border:"2px solid var(--c-inkt)",minHeight:"56px",boxSizing:"border-box",display:"inline-flex",alignItems:"center"}}>06 18 20 14 46</a>
</div></div>
<div style={{position:"relative",flex:"0 1 300px",display:"flex",flexDirection:"column",gap:"10px",fontSize:"16px",lineHeight:"1.5"}}>
<strong style={{font:"700 16px Unbounded,system-ui,sans-serif"}}>FITTER. op de Werkvloer</strong>
<span>Notelstraat 42F<br />5085 EV Esbeek</span>
<span>06 18 20 14 46 · 06 53 17 69 40</span>
</div></div></section>

<footer style={{borderTop:"1px solid var(--c-lijn-1)",padding:"30px 32px"}}>
<div style={{maxWidth:"1240px",margin:"0 auto",display:"flex",flexWrap:"wrap",gap:"16px",justifyContent:"space-between",fontSize:"14px",color:"var(--c-tekst-3)"}}>
<span>© FITTER. op de Werkvloer</span>
<div style={{display:"flex",gap:"22px",flexWrap:"wrap"}}><a href="/kennisbank" style={{color:"var(--c-tekst-2)"}}>Kennisbank</a><a href="https://www.linkedin.com/company/fitter-op-de-werkvloer" style={{color:"var(--c-tekst-2)"}} rel="noopener">LinkedIn</a><a href="#top" style={{color:"var(--c-tekst-2)"}}>Privacyverklaring</a></div>
</div></footer>
</div>
  );
}
