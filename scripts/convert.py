import re,sys
src=open(sys.argv[1]).read()
body=src[src.index('<div style="min-height:100vh'):src.index('</x-dc>')].strip()
# testimonial: no fake quote
body=re.sub(r'<svg aria-hidden="true" width="56" height="44".*?</svg>\n','<span style="font:600 13px Inter,system-ui,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#8EA6FF">Uit de praktijk</span>\n',body,flags=re.S)
body=body.replace('[CITAAT KLANT — bijv. dat bijna iedereen de dag na de sessie al iets toepaste]','Na één sessie op kantoor ging bijna iedereen de volgende dag al iets anders doen.')
body=re.sub(r'<a href="#contact" style="color:#0A0F1E;font-weight:600">\[E-MAILADRES\]</a>\n','',body)
body=body.replace('min-height:100vh;','')
def camel(p):
    p=p.strip()
    if p.startswith('-webkit-'): p='Webkit-'+p[8:]
    return re.sub(r'-([a-z])',lambda m:m.group(1).upper(),p)
def style(m):
    decls=[];buf='';depth=0
    for ch in m.group(1):
        if ch=='(':depth+=1
        if ch==')':depth-=1
        if ch==';' and depth==0: decls.append(buf);buf=''
        else: buf+=ch
    if buf.strip(): decls.append(buf)
    out=[]
    for d in decls:
        if ':' not in d: continue
        k,v=d.split(':',1)
        out.append(f'{camel(k)}:{repr(v.strip()).replace(chr(39),chr(34)) if chr(34) not in v else repr(v.strip())}')
    return 'style={{'+','.join(out)+'}}'
body=re.sub(r'style="([^"]*)"',style,body)
body=body.replace(' class="',' className="')
for a in ['stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','font-family','font-size','text-anchor']:
    body=body.replace(f' {a}="',f' {camel(a)}="')
body=body.replace('<br>','<br />')
body=re.sub(r'<(path|circle|line|text)([^>]*)></\1>',r'<\1\2 />',body)
open(sys.argv[2],'w').write('/* Gegenereerd uit het designconcept (canvas) */\nexport default function Home() {\n  return (\n'+body+'\n  );\n}\n')
