css+="@font-face{font-family:MP;src:url(../assets/font/maven-pro-latin-wght-normal.woff2);font-weight:400 900}"
def homepage():
    bintang=''.join('<svg width="30" height="30" viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.2L12 18l-6.3 3.5L7 14.300l-5.200-5 7.100-.9z" fill="#ffab00"/></svg>' for _ in range(5))
    menu=''.join(f'<b style="{"color:#2065d1" if m=="Home" else ""}">{m}</b>' for m in ['Home','Fitur','Harga','Testimoni'])
    return f'''<div style="position:absolute;inset:0;background:#fff;font-family:MP"></div>
<div style="position:absolute;left:0;right:0;top:0;height:74px;font-family:MP"><img src="../assets/gambar/logo-apotek-digital.png" style="position:absolute;left:28px;top:14px;height:46px"><div style="position:absolute;left:214px;top:25px;display:flex;gap:28px;font-size:19px">{menu}</div><div style="position:absolute;right:138px;top:16px;border:2px solid #8fb2ea;border-radius:9px;color:#2065d1;font-size:18px;font-weight:700;padding:8px 14px">MASUK</div><div style="position:absolute;right:26px;top:16px;border-radius:9px;background:#2065d1;color:#fff;font-size:18px;font-weight:700;padding:10px 15px">DAFTAR</div></div>
<div style="position:absolute;left:14px;top:128px;width:404px;text-align:center;font-family:MP"><div style="font-size:33px;font-weight:700">Software Apotek Handal</div>
<div style="font-size:63px;font-weight:800;line-height:1.25;letter-spacing:-.01em;background:linear-gradient(90deg,#5f7f9f,#2065d1 38%,#4b6f9c 65%,#b58a45);-webkit-background-clip:text;color:transparent">apotekdigital</div>
<div style="font-size:23px;font-weight:500;line-height:1.35;margin:8px 20px 10px">Satu aplikasi untuk semua kemudahan bisnis apotek Anda!</div>{bintang}
<div style="display:flex;gap:12px;justify-content:center;margin-top:20px;font-size:21px;font-weight:700;white-space:nowrap"><div style="background:#212b36;color:#fff;border-radius:10px;padding:12px 20px">Coba Gratis</div><div style="border:2px solid #212b36;border-radius:10px;padding:10px 16px">Agendakan Demo</div></div></div>
<img src="../assets/gambar/homepage-perangkat.png" style="position:absolute;right:4px;top:128px;width:374px">'''
def laptop(x,y,s=1):
    return f'''<div style="left:{x}px;top:{y}px;width:980px;height:600px;transform:scale({s});transform-origin:0 0;z-index:3">
<div style="position:absolute;left:0;top:556px;width:980px;height:60px;border-radius:50%;background:#1c3a66;opacity:.2;filter:blur(14px)"></div>
<div style="position:absolute;left:72px;top:0;width:836px;height:540px;background:#1a2133;border-radius:34px 34px 0 0;padding:22px"><div style="position:relative;width:792px;height:496px;border-radius:12px;overflow:hidden">{homepage()}</div></div>
<div style="position:absolute;left:0;top:540px;width:980px;height:42px;border-radius:8px 8px 44px 44px;background:linear-gradient(#e6ecf5,#aebbd2)"></div><div style="position:absolute;left:410px;top:540px;width:160px;height:16px;border-radius:0 0 14px 14px;background:#93a3bd"></div></div>'''
