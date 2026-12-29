SK='#cf9468';SK2='#b97c52';DK='#1c2b39'
def lengan(d,hx,hy,rot=0,fist=False):
    fg=''.join(f'<path d="M{x} 0V{-l}" stroke="{SK}" stroke-width="17" stroke-linecap="round"/>' for x,l in ((-24,36),(-8,46),(8,44),(24,34))) if not fist else ''
    ft=f'<path d="M-22-8v14M-7-12v16M8-12v16" stroke="{SK2}" stroke-width="4" stroke-linecap="round"/>' if fist else ''
    return f'<path d="{d}" fill="none" stroke="#cfdbeb" stroke-width="74" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="#f1f5fc" stroke-width="66" stroke-linecap="round" stroke-linejoin="round"/>§<g transform="translate({hx} {hy}) rotate({rot})">{fg}<path d="M30 4L46-14" stroke="{SK}" stroke-width="17" stroke-linecap="round"/><rect x="-33" y="-20" width="66" height="54" rx="25" fill="{SK}"/>{ft}</g>'
def owner(m,full=False):
    st=f'fill="none" stroke="{DK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"'
    pipi='<g fill="#f08a72" opacity=".55"><circle cx="-50" cy="28" r="14"/><circle cx="50" cy="28" r="14"/></g>'
    eye=lambda dx,dy,r=11:f'<g class="mata" fill="{DK}"><circle cx="{-31+dx}" cy="{dy}" r="{r}"/><circle cx="{31+dx}" cy="{dy}" r="{r}"/></g><g fill="#fff"><circle cx="{-28+dx}" cy="{dy-4}" r="3.6"/><circle cx="{34+dx}" cy="{dy-4}" r="3.6"/></g>'
    tetes='<path d="M0-22q20 26 0 36-20-10 0-36z" fill="#6bb8ff"/>'
    if m=='senang':
        f=pipi+f'<g {st}><path d="M-45 2q14-19 28 0M17 2q14-19 28 0M-46-28q14-9 28-3M18-31q14-6 28 3"/></g><path d="M-27 28h54a27 29 0 0 1-54 0z" fill="{DK}"/><path d="M-15 48a17 12 0 0 1 30 0q-15 11-30 0z" fill="#fb7868"/>'
        one=lengan('M120 262L212 306L206 178',206,136,8,True); arm=one+'@'+one
    elif m=='lemot':
        f=f'<g fill="#fff"><ellipse cx="-31" cy="3" rx="18" ry="17"/><ellipse cx="31" cy="3" rx="18" ry="17"/></g><g fill="{DK}"><circle cx="-24" cy="-1" r="9"/><circle cx="38" cy="-1" r="9"/></g><path d="M-51 5v-22h40v14zM11 3v-20h40v14z" fill="{SK}"/><g {st}><path d="M-50-5h38M12-5h38M-48-26h32M14-34q18-10 34 0M-14 42q16-9 32 0"/></g>'
        arm=lengan('M-128 262L-150 322L-40 330',0,328,82,True)+lengan('M128 262L176 268L94 146',84,96,-14,True)
    elif m=='error':
        f=f'<g fill="#fff" stroke="{DK}" stroke-width="6"><circle cx="-31" cy="-1" r="20"/><circle cx="31" cy="-1" r="20"/></g><g fill="{DK}"><circle cx="-31" cy="-1" r="6.5"/><circle cx="31" cy="-1" r="6.5"/></g><g {st}><path d="M-54-32q14-14 30-16M54-32q-14-14-30-16"/></g><ellipse cy="47" rx="19" ry="23" fill="{DK}"/><ellipse cy="59" rx="12" ry="9" fill="#fb7868"/>'
        one=lengan('M118 262L222 236L152 80',116,26,-38).replace('M30 4L46-14','M-30 4L-46-14'); arm=one+'@'+one
    else:
        f=pipi+eye(5,-6)+f'<g {st}><path d="M-48-30h28M20-42q16-9 30 2M-9 40q14-12 28 2"/></g>'
        arm=lengan('M-128 262L-140 330L-60 318',-14,308,74,True)+lengan('M128 262L170 268L66 158',40,102,-18,True)
    ex=''; blk=''
    if '@' in arm:
        s,h=arm.split('@')[0].split('§'); kr='<g transform="scale(-1 1)">'
        blk=s+kr+s+'</g>'; arm=h+kr+h+'</g>'
    arm=arm.replace('§','')
    if m in('lemot','error'): ex=f'<g transform="translate(108 -78)">{tetes}</g>'
    if m=='error': ex+=f'<g transform="translate(-112 -84) scale(.8)">{tetes}</g>'
    bawah=f'<path d="M-92 560h74l-6 190h-60zM18 560h74l-8 190H24z" fill="#33475e"/><path d="M-92 772q0-34 40-34h34v34zM92 772q0-34-40-34H18v34z" fill="{DK}"/><path d="M-160 300q0-90 90-104H70q90 14 90 104l14 300H-174z" fill="#f1f5fc" stroke="#cfdbeb" stroke-width="4"/><path d="M0 250V600" stroke="#cfdbeb" stroke-width="5"/>' if full else ''
    badan=f'<path d="M-172 440V300q0-88 100-106H72q100 18 100 106v140z" fill="#f1f5fc" stroke="#cfdbeb" stroke-width="4"/>' if not full else ''
    return f'''{blk}{bawah}{badan}<path d="M-46 190L0 300 46 190z" fill="#7fb2ff"/><path d="M-76 196L-14 330 0 296-44 186zM76 196L14 330 0 296 44 186z" fill="#e8eff9" stroke="#cfdbeb" stroke-width="4" stroke-linejoin="round"/><path d="M0 300V440" stroke="#cfdbeb" stroke-width="5"/>
<g><path d="M0-122C-78-122-112-66-110 2C-108 70-126 128-132 176C-92 238-40 252 0 252C40 252 92 238 132 176C126 128 108 70 110 2C112-66 78-122 0-122Z" fill="#2b62d9"/><path d="M-84 96C-60 170 40 190 118 128L132 176C92 238 40 252 0 252C-30 252-62 244-92 222C-60 196-72 140-84 96Z" fill="#1f4bb0" opacity=".55"/><ellipse cy="6" rx="79" ry="86" fill="{SK}"/><path d="M-79 0C-78-66-40-88 0-88C40-88 78-66 79 0C66-48 36-62 0-62C-36-62-66-48-79 0Z" fill="#1f4bb0"/>{f}</g>
<g transform="translate(96 284)"><rect x="-24" y="-24" width="48" height="48" rx="12" fill="#28a45f"/><path d="M-5-15H5V-5H15V5H5V15H-5V5H-15V-5H-5z" fill="#fff"/></g>{arm}{ex}'''
