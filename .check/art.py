from PIL import Image,ImageDraw
import math as m
from random import Random
r=Random(13)
im=Image.new('RGB',(1536,1536),'#10283c')
d=ImageDraw.Draw(im)
for y in range(1536):
 d.line((0,y,1536,y),fill=(12,31+int(20*(1-y/1536)),52+int(20*(1-y/1536))))
gold='#f5ce83';aqua='#81daca'
for i in range(72):
 t=m.pi*i/36
 def pt(l):return (768+l*m.cos(t),768+l*m.sin(t))
 d.line([pt(568),pt(630 if i%6==0 else 590)],gold,width=8 if i%6==0 else 4)
for angle,col in [(-.66,gold),(.66,aqua)]:
 for j in range(5):
  points=[]
  for n in range(501):
   t=n*m.pi/250;x=(545-j*54)*m.cos(t);y=(208-j*22)*m.sin(t)
   points.append((768+x*m.cos(angle)-y*m.sin(angle),768+x*m.sin(angle)+y*m.cos(angle)))
  d.line(points,col,width=23 if not j else 8)
d.ellipse((695,695,841,841),gold)
for name,k in [('icon-192',192),('icon-512',512),('apple-touch-icon',180)]:im.resize((k,k),Image.Resampling.LANCZOS).save('icons/'+name+'.png')
# Molecular orbital contour illustration
s=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" fill="none">']
for i in range(150):
 x,y=r.randrange(400),r.randrange(320)
 s.append(f'<circle cx="{x}" cy="{y}" r="{r.choice([.45,.8,1])}" fill="#ffe2ac" opacity=".5"/>')
s+=['<g transform="translate(200 160) rotate(-29)">','<circle r="142" stroke="#f5ce83" opacity=".28" stroke-dasharray="2 4"/>','<ellipse rx="190" ry="49" stroke="#f5ce83" opacity=".5"/>','<path d="M-208 0H208M0 -180V180" stroke="#fff" opacity=".45" stroke-dasharray="3 5"/>']
for sign,col in [(1,aqua),(-1,gold)]:
 for j in range(19):
  pts=[]
  for n in range(161):
   t=n*m.pi/80
   x=(158-4*j)*m.cos(t);y=sign*(61+(52-2.5*j)*m.sin(t)*(.54+1.4*m.cos(t)**2))
   pts.append('%.1f,%.1f'%(x,y))
  s.append(f'<polygon points="{" ".join(pts)}" stroke="{col}" fill="{col}" fill-opacity=".033" stroke-opacity=".8" stroke-width=".95"/>')
 s.append(f'<circle cx="{sign*78}" r="7" fill="#ffedcd"/>')
open('icons/orbit.svg','w').write(''.join(s)+'</g></svg>')
