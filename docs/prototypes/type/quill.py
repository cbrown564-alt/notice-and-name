"""Run with uv run --with shapely --with fonttools quill.py. Only N and & change."""
from pathlib import Path
from shapely import Point, union_all, orient_polygons
from shapely.affinity import affine_transform
from fontTools.misc.bezierTools import cubicPointAtT
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

# Each cubic carries four pen radii, interpolated with the coordinates.
def stroke(start, *curves):
    outline = []
    for a,b,c in curves:
        for i in range(49):
            t=i/48
            x,y=cubicPointAtT(start[:2],a[:2],b[:2],c[:2],t)
            r=sum(w*p[2] for w,p in zip(((1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3),(start,a,b,c)))
            tip=Point(x,y).buffer(r,quad_segs=12)
            if outline:
                outline.append(previous.union(tip).convex_hull)
            else:
                outline.append(tip)
            previous=tip
        start=c
    return union_all(outline)

def reed():
    n=[
      stroke((13,18,12),((117,13,14),(115,37,21),(115,161,19)),((116,342,18),(115,483,18),(115,659,18))),
      stroke((49,683,12),((205,724,67),(334,227,70),(563,8,16))),
      stroke((563,8,17),((556,330,20),(511,760,17),(697,675,13))),
      Point(687,677).buffer(33),
      stroke((88,25,12),((134,22,20),(167,18,14),(212,18,12)))]
    amp=[
      stroke((710,154,12),((594,-45,49),(173,402,85),(173,546,57)),((173,720,29),(407,720,18),(407,569,40)),((407,402,18),(65,363,21),(65,177,61)),((65,-59,69),(466,-32,14),(564,332,19))),
      stroke((417,346,12),((498,408,36),(640,298,43),(699,410,12)))]
    return (677,n),(757,amp)

def tide():
    n=[
      stroke((-27,77,12),((191,-128,48),(111,353,16),(132,673,19))),
      stroke((23,609,12),((235,896,66),(295,100,82),(607,9,15))),
      stroke((607,9,15),((528,194,26),(518,760,15),(706,678,17)))]
    amp=[
      stroke((756,33,12),((585,-234,47),(162,360,80),(162,539,63)),((162,735,23),(435,730,19),(423,564,53)),((412,398,22),(62,390,23),(62,171,59)),((62,-62,64),(474,6,17),(546,344,23))),
      stroke((410,254,12),((457,409,70),(638,274,42),(673,427,11)))]
    return (680,n),(761,amp)

def loop():
    n=[
      stroke((146,235,14),((-68,226,34),(-8,-59,52),(104,30,20)),((197,104,14),(111,493,20),(168,667,16))),
      stroke((27,563,12),((274,989,58),(315,53,89),(638,8,15))),
      stroke((638,8,15),((562,233,18),(541,708,21),(706,708,23)),((833,708,61),(795,523,32),(605,498,12)))]
    amp=[
      stroke((426,540,14),((498,726,43),(134,746,27),(134,535,62)),((134,412,67),(307,362,17),(331,400,15)),((351,430,14),(60,399,24),(60,184,60)),((60,-48,68),(504,-78,16),(529,338,18))),
      stroke((318,241,11),((477,466,61),(654,192,65),(739,432,12))),
      Point(427,544).buffer(39)]
    return (719,n),(765,amp)

def glyph(parts):
    shape=affine_transform(union_all(parts),[1,.155,0,1,0,0]).simplify(.6)
    pen=TTGlyphPen(None)
    shape=orient_polygons(shape,exterior_cw=True)
    for poly in getattr(shape,'geoms',[shape]):
        for ring in [poly.exterior,*poly.interiors]:
            pen.moveTo(ring.coords[0])
            for p in ring.coords[1:-1]: pen.lineTo(p)
            pen.closePath()
    return pen.glyph(),round(shape.bounds[0])

base=Path(__file__).parent
for design in reed,tide,loop:
    font=TTFont(base/'Quill.ttf')
    variant=design.__name__.title()
    for ch,(width,parts) in zip('N&',design()):
        key=font.getBestCmap()[ord(ch)]
        font['glyf'][key],left=glyph(parts)
        font['hmtx'][key]=(width,left)
    for record in font['name'].names:
        record.string=record.toUnicode().replace('Quill','Quill'+variant).encode(record.getEncoding())
    font.save(base/(variant+'.ttf'))
