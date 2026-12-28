import subprocess as sp,aifc,json,pathlib
p=pathlib.Path('.check')
eps=[]
for i,s in enumerate((p/'talk').read_text().strip().split('\n\n'),1):
 lines=s.splitlines()
 rate=222
 while True:
  raw=b''; times=[]
  for j,line in enumerate(lines):
   f=str(p/'voice.aiff')
   sp.run(['say','-v',['Eddy (Chinese (China mainland))','Tingting'][j%2],'-r',str(rate),'-o',f,line],check=True)
   import io
   with aifc.open(io.BytesIO(pathlib.Path(f).read_bytes().replace(b'twos',b'NONE',1))) as a:
    assert a.getframerate()==22050 and a.getnframes()>10000
    times.append(round(len(raw)/44100,3))
    raw+=a.readframes(a.getnframes())+bytes(13230)
  d=len(raw)/44100
  print(i,rate,d,flush=True)
  if 91<d<149:break
  rate=round(rate*d/120)
 with aifc.open(str(p/'mix.aiff'),'w') as a:
  a.aiff();a.setparams((1,2,22050,0,b'NONE',b'not compressed'));a.writeframes(raw)
 url='./audio/ep%02d.m4a'%i
 sp.run(['/usr/bin/afconvert','-f','m4af','-d','aac','-b','64000',str(p/'mix.aiff'),url],check=True)
 eps.append(dict(url=url,lines=lines,times=times,duration=round(d,3)))
 pathlib.Path('data/podcasts_s1.js').write_text('const episodes='+json.dumps(eps,ensure_ascii=False,indent=2)+';')
