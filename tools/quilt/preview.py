import struct,math,sys,cairocffi as c
COL=["f6ecd6","e8ab3d","cf5f3c","dd8f8a","8fc49f","3f9d95","8c2d2c","1a5c5b","1d2b2c","b9764a","cfc9bd","7d4a34"]
PAL={"sand":("24345b",{1:"e8b04a",2:"e07f5f",7:"3f5082"}),"aurora":("101c35",{1:"7fd4e2",2:"5b8fe0",3:"bdbdf0",5:"4fa3c9",6:"8a7bd8",7:"2b3d66"}),"deccan":("7f3422",{1:"f0b860",2:"30383a",3:"e6b08e",4:"bcc78f",5:"d9c9a8",6:"4a1d14",7:"a0513a"}),"mist":("24445a",{1:"e0b35c",2:"d58a63",3:"d3a6c6",4:"a9cdb9",5:"8fc0d6",6:"76456b",7:"42677f"})}
TH={"hi":"sand","en":"aurora","mr":"deccan","ks":"mist"}
import json,os
D="../../src/assets/quilt/";M=json.load(open(D+"layout.json"))
for n in sys.argv[1:]:
    T=n.split("-")[-1];T=TH.get(T,T);bg,pp=PAL.get(T,("073b3a",{}));m=M[n];s=c.ImageSurface(c.FORMAT_RGB24,m["w"],m["h"]);x=c.Context(s);x.set_source_rgb(*[int(bg[j:j+2],16)/255 for j in(0,2,4)]);x.paint();x.set_line_cap(1)
    b=open(D+n+".bin","rb").read()
    for i in range(0,len(b),6):
        X,Y,a,q=struct.unpack("<HHBB",b[i:i+6]);X/=32;Y/=32;a=a/255*math.pi;l=max(1,(q>>4)-3)/2;h=pp.get(q&15,COL[q&15]);r=[int(h[j:j+2],16)/255 for j in(0,2,4)];dx,dy=math.cos(a)*l,math.sin(a)*l
        for off,w,co in((1.0,3.1,[v*.0 +.02 for v in r]),(0,2.9,r),(-.8,0.9,[min(1,v*1.18+.05) for v in r])):
            x.set_source_rgb(*co);x.set_line_width(w);x.move_to(X-dx,Y-dy+off);x.line_to(X+dx,Y+dy+off);x.stroke()
    s.write_to_png(f"/tmp/q-{n}.png")
