"""Assembles the Wrong/Right video.
Usage: python3 build.py ASSETS_DIR OUT.mp4 [--vo vo.wav] SCENE...
SCENE = clip.mp4:start:end:wrong|right   (seconds; each scene freezes 0.9 s at its end)"""
import subprocess, sys, os, tempfile
A=sys.argv[1]; OUT=sys.argv[2]; args=sys.argv[3:]; VO=None
if args[:1]==['--vo']: VO=args[1]; args=args[2:]
FRZ=0.9; END=4.6; W,H=1920,1080
run=lambda c: subprocess.run(c,check=True)
tmp=tempfile.mkdtemp(); parts=[]; fx=[]; t0=0.0
for i,sc in enumerate(args):
    clip,ss,ee,kind=sc.rsplit(':',3); ss,ee=float(ss),float(ee); D=ee-ss; L=D+FRZ
    TI=max(0.0,D-0.7); TO=L-0.3; badge=f"{A}/badge-{kind}.png"; p=f"{tmp}/s{i}.mp4"
    x=f"if(lt(t,{TI}),-700,if(lt(t,{TI}+0.25),-700+760*(t-{TI})/0.25,if(lt(t,{TO}),60,60-760*(t-{TO})/0.25)))"
    run(['ffmpeg','-v','error','-y','-ss',str(ss),'-t',str(D),'-i',clip,'-loop','1','-i',badge,'-filter_complex',
         f"[0:v]setpts=PTS-STARTPTS,scale={W}:{H},fps=30,setsar=1,tpad=stop_mode=clone:stop_duration={FRZ}[v];"
         f"[1:v]scale=630:-1[b];[v][b]overlay=x='{x}':y=54:shortest=1,format=yuv420p[o]",
         '-map','[o]','-t',f"{L:.3f}",'-an','-c:v','libx264','-crf','18','-preset','medium',p])
    parts.append(p); snd='buzz' if kind=='wrong' else 'bell'
    fx+= [('whoosh_in',t0+TI,0.3),(snd,t0+TI+0.18,0.4),('whoosh_out',t0+TO,0.25)]; t0+=L
ec=f"{tmp}/end.mp4"
run(['ffmpeg','-v','error','-y','-loop','1','-i',f"{A}/endcard.png",'-filter_complex',
     f"[0:v]scale=3840:2160,zoompan=z='1+0.03*on/({END}*30)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s={W}x{H}:fps=30,fade=t=in:st=0:d=0.4,fade=t=out:st={END-0.5}:d=0.5,format=yuv420p[v]",
     '-map','[v]','-t',str(END),'-c:v','libx264','-crf','18',ec])
parts.append(ec); TOT=t0+END
lst=f"{tmp}/l.txt"; open(lst,'w').write(''.join(f"file '{p}'\n" for p in parts))
vid=f"{tmp}/v.mp4"; run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-c','copy',vid])
ins=['-i',f"{A}/music.wav"]; fc=''; mix='[m]'; n=1
if VO:
    ins+=['-i',VO]; ms=int((t0+0.4)*1000); fc+=f"[1:a]adelay={ms}|{ms},volume=1.6,apad,asplit=2[vo][vk];[0:a]volume=0.55,apad[m0];[m0][vk]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=400[m];"; mix='[m][vo]'; n=2
else: fc+="[0:a]volume=0.55,apad[m];"
for j,(name,at,vol) in enumerate(fx):
    k=len(ins)//2; ins+=['-i',f"{A}/{name}.wav"]; ms=int(at*1000); fc+=f"[{k}:a]adelay={ms}|{ms},volume={vol}[x{j}];"; mix+=f"[x{j}]"; n+=1
fc+=f"{mix}amix=inputs={n}:duration=first:normalize=0,alimiter=limit=0.95,atrim=end={TOT:.3f}[a]"
aud=f"{tmp}/a.wav"; run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',fc,'-map','[a]','-c:a','pcm_s16le',aud])
run(['ffmpeg','-v','error','-y','-i',vid,'-i',aud,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',OUT])
print(f"{OUT}: {TOT:.2f}s")
