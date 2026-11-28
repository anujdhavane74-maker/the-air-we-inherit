"""Rebuild the private exhibition's 42-second photographic overture.

Requires Python, Pillow, NumPy, FFmpeg (libx264 + libvpx-vp9), and the fonts
listed below. All picture and sound layers are assembled locally. No internet.
"""
from pathlib import Path
import math
import subprocess
import tempfile
import wave

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance

ROOT = Path(__file__).resolve().parents[1]
PHOTOS = ROOT / "dist/assets/photos"
OUT = ROOT / "dist/assets/film"
W, H, FPS, TOTAL = 1280, 720, 24, 42
FONT = "/usr/share/fonts/opentype/urw-base35/NimbusSansNarrow-Bold.otf"
BODY = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
ACID, IVORY = (226,247,108), (248,246,232)
SCENES = [
    (0, 7, "delhi", "DELHI  /  ARCHIVE 2019", "A BREATH.", ["Across a city, the morning begins", "with the same small act."]),
    (7, 14, "lungs", "INSIDE THE BODY", "BELOW THE SURFACE.", ["Fine particles can travel deep into the lungs.", "Some can reach the bloodstream."]),
    (14, 22, "beijing", "BEIJING  /  PHOTOGRAPH 2021", "CHANGE WAS POSSIBLE.", ["Beijing tackled coal combustion and vehicle emissions.", "Annual mean PM₂.₅ fell 35% from 2013 to 2017."]),
    (22, 29, "london", "LONDON  /  PHOTOGRAPH 2014", "ONE STREET AT A TIME.", ["London expanded its Ultra Low Emission Zone.", "It tracks roadside nitrogen dioxide to assess the change."]),
    (29, 36, "delhi-street", "DELHI  /  PHOTOGRAPH 2014", "WHOSE JOURNEY?", ["Which streets would you measure first?", "Which sources would you change?", "Whose journey would become easier?"]),
    (36, 42, "delhi-hero", "DELHI  /  PHOTOGRAPH 2006", "THE AIR WE INHERIT", ["Look at the evidence. Choose an action.", "Imagine a different morning."]),
]
CAPTIONS = [
    "Across a city, the morning begins with the same small act. A breath.",
    "Fine particles can travel deep into the lungs. Some can reach the bloodstream.",
    "Beijing tackled coal combustion and vehicle emissions. Its annual mean PM₂.₅ fell 35% from 2013 to 2017.",
    "London expanded its Ultra Low Emission Zone. It tracks roadside nitrogen dioxide to assess the change.",
    "Which streets would you measure first? Which sources would you change? Whose journey would become easier?",
    "Look at the evidence. Choose an action. Imagine a different morning.",
]

def lungs():
    """An original schematic. The moving motif illustrates the route, not a measured dose."""
    img = Image.new("RGB", (W, H), (17,32,35))
    d = ImageDraw.Draw(img)
    for x in range(0,W,28): d.line([(x,0),(x,H)],fill=(27,43,43))
    for y in range(0,H,28): d.line([(0,y),(W,y)],fill=(27,43,43))
    def line(points, colour, width=1):
        d.line(points,fill=colour,width=width,joint="curve")
    def branch(x,y,length,angle,depth):
        if not depth: return
        nx,ny=x+length*math.cos(angle),y+length*math.sin(angle)
        line([(x,y),(nx,ny)],(109+depth*3,155+depth*4,139+depth*4),max(1,depth-1))
        branch(nx,ny,length*.72,angle+.47,depth-1)
        branch(nx,ny,length*.7,angle-.43,depth-1)
    for flip in (-1,1):
        def map_x(x): return 806+flip*x
        points=[(8,203),(20,168),(46,148),(76,150),(109,173),(146,210),(178,260),(199,310),(215,376),(217,445),(205,482),(182,494),(140,485),(92,478),(54,453),(28,410),(17,352)]
        d.polygon([(map_x(x),y) for x,y in points],fill=(39,68,65),outline=(134,173,153),width=2)
        line([(map_x(3),99),(map_x(3),224),(map_x(43),273),(map_x(80),308),(map_x(117),373)],(176,196,169),6)
        for x,y,l,a in [(44,270,49,1.56),(54,280,44,.03),(82,312,56,.80),(94,335,57,1.46),(116,371,38,1.11),(62,286,42,-.97)]:
            branch(map_x(x),y,l, a if flip==1 else math.pi-a,6)
    for y in range(101,218,10): line([(801,y),(811,y)],(176,196,169),2)
    for x,y in [(806,99),(807,121),(805,145),(806,188),(815,229),(835,259),(868,289),(893,333)]:
        d.ellipse((x-4,y-4,x+4,y+4),fill=ACID)
    return img

def prepare_photo(path):
    with Image.open(path) as src:
        img = ImageOps.exif_transpose(src).convert("RGB")
    img = ImageOps.fit(img,(W+180,H+102),method=Image.Resampling.LANCZOS)
    img = ImageEnhance.Color(img).enhance(.68)
    return ImageEnhance.Contrast(img).enhance(1.07)

def score(path):
    rate=32000
    t=np.arange(TOTAL*rate,dtype=np.float64)/rate
    left=np.zeros(t.size); right=np.zeros(t.size)
    def add(freq,start,duration,gain,pan):
        ix=(t>=start)&(t<start+duration)
        tt=t[ix]-start
        env=(1-np.exp(-tt*.82))*np.exp(-tt/(duration*.68))*np.minimum(1,(duration-tt)/.8)
        sig=(np.sin(2*np.pi*freq*tt)+.19*np.sin(2*np.pi*freq*2*tt+.5)+.08*np.sin(2*np.pi*freq*3*tt))*env*gain
        left[ix]+=sig*(1-pan*.45);right[ix]+=sig*(.55+pan*.45)
    for st,notes in [(0,[65.41,98,146.83]),(7,[65.41,103.83,155.56]),(14,[73.42,110,164.81]),(22,[82.41,123.47,185]),(29,[65.41,98,146.83]),(36,[87.31,130.81,196])]:
        for i,f in enumerate(notes): add(f,st+.08*i,min(8.5,TOTAL-st-.08*i),.074,i*.48)
        for i in range(3):
            onset=st+.9+i*1.72
            if onset<TOTAL-.3: add(notes[i]*4,onset,min(3.7,TOTAL-onset),.031,i*.43)
    envelope=np.minimum(1,t/1.4)*np.minimum(1,(TOTAL-t)/2.3)
    track=np.column_stack((left*envelope,right*envelope))
    with wave.open(str(path),"wb") as wav:
        wav.setparams((2,2,rate,0,"NONE","not compressed"))
        wav.writeframes((track*32767).astype("<i2").tobytes())

def stamp(t): return f"00:00:{t:02d}.000"

def main():
    OUT.mkdir(parents=True,exist_ok=True)
    assets={name:prepare_photo(PHOTOS/f"{name}.webp") for name in ("delhi","beijing","london","delhi-street","delhi-hero")}
    assets["lungs"]=ImageOps.fit(lungs(),(W+180,H+102))
    y,x=np.mgrid[0:H,0:W]
    # Darken the type zone while retaining landmarks and city light above it.
    shade=np.clip((y/H-.36)*1.25,0,.71)+np.clip((.60-x/W)*.33,0,.19)+.06
    overlay=Image.new("RGB",(W,H),(9,15,14))
    mask=Image.fromarray((np.minimum(.88,shade)*255).astype("uint8"))
    label_font=ImageFont.truetype(MONO,21)
    title_font=ImageFont.truetype(FONT,88)
    body_font=ImageFont.truetype(BODY,31)
    prepared=[]
    for start,end,key,label,title,copy in SCENES:
        layer=Image.new("RGBA",(W,H))
        d=ImageDraw.Draw(layer)
        d.line([(62,408),(101,408)],fill=ACID,width=3)
        d.text((118,390),label,font=label_font,fill=ACID)
        d.text((60,421),title,font=title_font,fill=IVORY,stroke_width=0)
        for j,line in enumerate(copy): d.text((65,533+j*42),line,font=body_font,fill=IVORY)
        if start==36:
            credit_font=ImageFont.truetype(MONO,17)
            d.text((66,639),"PHOTOGRAPHS  Prami.ap90 · N509FZ · Dave Pape · Biswarup Ganguly · Ville Miettinen",font=credit_font,fill=IVORY)
            d.text((66,665),"ADAPTED FILM  CC BY-SA 4.0",font=credit_font,fill=ACID)
        prepared.append(layer)
    with tempfile.TemporaryDirectory() as td:
        audio=Path(td)/"score.wav";score(audio)
        mp4=OUT/"air-we-inherit.mp4"
        command=["ffmpeg","-hide_banner","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-i",str(audio),"-c:v","libx264","-threads","4","-preset","veryfast","-crf","24","-pix_fmt","yuv420p","-profile:v","main","-c:a","aac","-b:a","96k","-movflags","+faststart","-shortest",str(mp4)]
        enc=subprocess.Popen(command,stdin=subprocess.PIPE)
        black=Image.new("RGB",(W,H),(8,12,12))
        for idx,(start,end,key,label,title,copy) in enumerate(SCENES):
            src=assets[key]
            n=(end-start)*FPS
            for frame in range(n):
                amt=frame/max(n-1,1)
                scale=1.01+.047*amt
                cw,ch=W/scale,H/scale
                ax=.48+.10*amt if idx%2==0 else .65-.14*amt
                cx=(src.width-cw)*ax;cy=(src.height-ch)*(.4+.12*amt)
                shot=src.transform((W,H),Image.Transform.EXTENT,(cx,cy,cx+cw,cy+ch),Image.Resampling.BILINEAR)
                shot=Image.composite(overlay,shot,mask)
                visible=min(1,(frame+1)/(FPS*.45))
                layer=prepared[idx]
                shot.paste(layer,mask=layer.getchannel("A"))
                fade=min(visible, (n-frame)/(FPS*(1.1 if idx==len(SCENES)-1 else .28)),1.)
                if fade<1: shot=Image.blend(black,shot,fade)
                if idx==0 and frame==FPS: shot.save(OUT/"poster.webp",quality=83,method=6)
                enc.stdin.write(shot.tobytes())
        enc.stdin.close()
        if enc.wait()!=0: raise RuntimeError("MP4 encode failed")
        subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-i",str(mp4),"-vf","scale=960:540","-c:v","libvpx-vp9","-threads","4","-row-mt","1","-deadline","realtime","-cpu-used","6","-b:v","0","-crf","38","-c:a","libopus","-b:a","64k",str(OUT/"air-we-inherit.webm")],check=True)
    vtt=["WEBVTT",""]
    for i,(start,end,*_) in enumerate(SCENES):
        vtt.extend([f"{stamp(start)} --> {stamp(end)}",("[Soft instrumental score] " if i==0 else "")+CAPTIONS[i],""])
    (OUT/"captions.vtt").write_text("\n".join(vtt),encoding="utf-8")

if __name__=="__main__":
    main()
