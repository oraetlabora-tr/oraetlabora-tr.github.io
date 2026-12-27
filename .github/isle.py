import pymupdf, glob, os, sys
# Yatay taranmis (iki sayfa yan yana) kitaplari tek sayfalara ayirir; digerlerini oldugu gibi temizler.
G,C=sys.argv[1],sys.argv[2]
CILT={"rabbin-duasi":[529,510,514,517,518,518,519,519,522,522,516,521,522,521,522,531,528,521,526,515,520,509,502,499,496,498,500,497,499,500],
"bizdeki-umut":[500,507,503,511,508,508,503,511,509,504,511,506,507,503,504,498,506,506,500,498,502,502,506],
"kutsal-sirlar":[493,498,500,499,499,502,501,520,518,550,518,550,519,518,518,519,553],
"tanrinin-istegini-bilmek":[496,500,500,500,499,501,502,504,499,504,499,508,507,510,509,508,507,510,504,511,509],
"yasam-ekmegi":[509,518,526,527,527,526,528,527,530,531,536,533,531,513,523,520,524,521,524,516,522,528,524,527,532,504,497,494,507,498,500,502,511,486,503,498,502,507]}
YAN={'rabbin-duasi':.43,'bizdeki-umut':.49}                       # sayfa eni (tarama kenarlarini atar)
TEK={'rabbin-duasi':{1:.284,30:.284},'bizdeki-umut':{1:.255}}     # ortadaki tek sayfanin sol kenari
os.makedirs(C,exist_ok=True)
for f in sorted(glob.glob(G+'/*.pdf')):
    ad=os.path.basename(f)[:-4]; d=pymupdf.open(f)
    if ad=='yetmis-kere-yedi-kez': d[8].set_rotation(180)          # taramada bas asagi
    if ad=='iman-aciklamasi':                                      # 4-9 arasi ikiser sayfa; 13. sayfa iki kez taranmis
        o=pymupdf.open(); i=[]
        for p in d:
            w,h=p.rect.width,p.rect.height; n=p.number
            if 3<=n<=8:
                i.append((n,pymupdf.Rect(0,.135*h,.497*w,.87*h)))
                if n<8: i.append((n,pymupdf.Rect(.497*w,.135*h,w,.87*h)))
            else: i.append((n,pymupdf.Rect(.125*w,0,.875*w,h)))
        for n,q in i:
            s=o.new_page(width=446,height=842); s.show_pdf_page(s.rect,d,n,clip=q,keep_proportion=True)
        o.set_metadata(d.metadata); d=o
    if ad in CILT:
        o=pymupdf.open(); c=iter(CILT[ad]); y=YAN.get(ad); i=[]
        for p in d:
            r=p.rect; w,h=r.width,r.height
            if w<h: i.append((p.number,r)); continue
            g=next(c)/1000
            if p.number+1 in TEK.get(ad,{}): x=TEK[ad][p.number+1]; i.append((p.number,pymupdf.Rect(x*w,0,(x+y)*w,h))); continue
            i.append((p.number,pymupdf.Rect(max(0,g-(y or 1))*w,0,g*w,h))); i.append((p.number,pymupdf.Rect(g*w,0,min(1,g+(y or 1))*w,h)))
        en=sorted(q.width for _,q in i)[len(i)//2]; boy=sorted(q.height for _,q in i)[len(i)//2]
        for n,q in i:
            s=o.new_page(width=en,height=boy); s.show_pdf_page(s.rect,d,n,clip=q,keep_proportion=True)
        o.set_metadata(d.metadata); d=o
    d.save(os.path.join(C,ad+'.pdf'),garbage=4,deflate=True)
    print(ad,len(d),os.path.getsize(os.path.join(C,ad+'.pdf')))
