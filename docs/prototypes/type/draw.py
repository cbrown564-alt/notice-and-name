"""Original display sketches. Run with uv run --with shapely --with fonttools draw.py"""
from pathlib import Path
from shapely import LineString, Point, Polygon, union_all, orient_polygons
from shapely.affinity import affine_transform as transform
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.svgLib.path import parse_path
from fontTools.misc.bezierTools import cubicPointAtT

# Pen paths, baseline 0, written upwards.
oval='M200 475C458 475 458 19 200 19C-58 19 -58 475 200 475Z'
arch='C42 513 342 575 342 326L342 25'
bowl='M365 266C365 553 7 536 7 233C7 -65 365 -47 365 238'
paths={
'N':'M20 22L20 680L499 20L499 679',
'E':'M388 677H20V24H409M20 366H312',
'F':'M388 677H20V24M20 366H312',
'A':'M0 20L241 679L483 20M79 230H404',
'T':'M0 679H512M256 679V22',
'Y':'M0 680L235 343L467 680M235 343V22',
'o':oval,'a':bowl+'M365 463V24','d':bowl+'M365 717V24',
'g':bowl+'M365 459V-17C365 -219 119 -254 35 -141',
'q':bowl+'M365 459V-188',
'b':'M8 717V25M8 220C8 -56 369 -53 369 260C369 556 8 540 8 240',
'p':'M8 461V-184M8 220C8 -56 369 -53 369 260C369 556 8 540 8 240',
'h':'M8 715V24M8 286'+arch,'n':'M8 461V24M8 286'+arch,
'm':'M8 461V24M8 286C41 512 305 558 305 326V24M305 286C339 512 602 558 602 326V24',
'u':'M8 464V164C8 -59 311 -10 344 196M344 464V23',
'r':'M8 461V24M8 251C33 401 102 494 243 463',
'l':'M8 718V24','i':'M8 461V24','j':'M118 461V-50C118 -157 69 -211 -46 -172',
'k':'M8 718V24M9 185L311 461M133 299L334 22',
'f':'M76 -2V543C76 687 164 751 298 684M0 442H242',
't':'M92 612V150C92 16 164 -6 277 65M0 442H246',
'c':'M354 382C278 552 7 489 7 243C7 17 219 -53 362 113',
'e':'M17 244L354 271C354 554 7 542 7 243C7 17 219 -53 362 113',
's':'M299 397C236 515 12 496 12 374C12 225 312 289 312 138C312 -7 69 -21 0 100',
'v':'M0 459L174 20L349 459','w':'M0 459L141 21L291 455L443 21L585 459',
'x':'M0 461L333 25M0 25L332 461','z':'M0 455H325L0 35H330',
'y':'M0 459L177 43M363 459L143 -52C96 -158 41 -214 -51 -167',
'&':'M583 33C464 -38 300 182 169 352C-62 648 259 767 328 603C405 421 0 360 0 181C0 -42 386 -76 475 339H573',
'.':'', ' ':''
}

def strokes(path):
    pen=RecordingPen()
    parse_path(path,pen)
    for op,points in pen.value:
        if op=='moveTo':
            line=list(points)
        elif op=='lineTo':
            line.extend(points)
        elif op=='curveTo':
            curve=(line[-1],*points)
            line.extend(cubicPointAtT(*curve,i/32) for i in range(1,33))
        else:
            yield line

def draw(style,letter,path):
    serif=style=='Folio'
    script=style not in ('Halo','Folio')
    if serif:
        path={'a':'M26 367C70 531 337 505 337 339V97C337 18 375 5 435 48M337 294C226 230 0 256 0 114C0 -22 239 -20 337 146',
              'N':'M20 22V680M20 680L508 13M508 13V679'}.get(letter,path)
    if script:
        path={'l':'M8 718V117C8 10 44 -3 128 61',
              'e':'M8 197C408 248 339 482 213 481C26 480 -78 16 154 16C226 16 287 63 341 124',
              '&':'M530 9C391 -9 60 383 60 555C60 723 293 739 293 591C293 430 0 345 0 168C0 -52 359 -50 445 344M330 326C431 341 506 327 580 375'}.get(letter,path)
        if letter in 'aimnudh':
            x={'a':365,'i':8,'m':602,'n':342,'u':344,'d':365,'h':342}[letter]
            path=path[:-3] if path.endswith(('V23','V24')) else path[:-2]+'108'
            path+=f'V108C{x} 18 {x+32} -4 {x+104} 54'
    if style=='Quill':
        path={
            'N':'M16 18V688M16 688L513 6M513 6V680',
            'a':'M23 357C68 531 317 512 317 333V99C317 13 360 0 418 56M317 305C201 229 0 266 0 115C0 -35 239 -1 317 155',
            't':'M107 595V146C107 5 189 -13 292 81M0 448H270',
            '&':'M602 54C452 -88 97 398 97 545C97 731 369 732 356 562C345 407 0 390 0 167C0 -79 423 -12 466 337M367 318C452 365 530 296 592 376',
        }.get(letter,path)
    if style=='Brush':
        path={
            'N':'M0 12C27 224 32 466 8 663C120 502 339 103 489 28C453 248 465 526 502 689',
            'e':'M23 246C484 236 360 493 197 469C-77 434 -64 -170 357 99',
            't':'M119 614C48 256 1 -126 302 86M0 416L270 457',
            '&':'M576 32C397 36 77 428 94 573C112 725 368 707 341 559C311 391 0 390 0 162C0 -57 366 -52 514 352',
        }.get(letter,path)
    if style=='Thread':
        path={
            'N':'M-72 39C132 -119 41 639 52 686M-36 636C143 830 230 42 489 9M489 9C451 325 392 754 613 685',
            't':'M87 615C89 412 4 -167 282 79M-28 395C43 461 181 397 286 470',
            'l':'M6 244C252 574 112 845 42 643C-10 495 -42 -183 187 74',
            'c':'M278 330C437 545 68 539 11 252C-35 18 121 -85 353 119',
            'o':'M238 428C57 583 -104 47 126 17C349 -12 402 427 233 476C140 511 137 340 358 379',
            '&':'M677 107C477 -193 45 409 64 577C83 744 340 720 311 565C279 397 -34 392 4 156C43 -88 390 -17 483 318M290 257C344 403 523 237 619 395',
        }.get(letter,path)
    # Sweep an elliptical pen along each line, then merge the ink.
    rx,ry,angle,width,lean,space={
        'Quill':(61,16,.26,.95,.155,36),
        'Brush':(65,33,.48,.97,.205,35),
        'Thread':(34,15,.65,.88,.34,33),
        'Folio':(65,20,0,.97,0,36),'Sway':(48,21,.59,.87,.20,38),'Halo':(58,53,0,1.07,0,43)}[style]
    if serif and letter=='w': rx=48
    parts=[]
    for line in strokes(path):
        ink=LineString([(x/rx,(y-angle*x)/ry) for x,y in line]).buffer(1,quad_segs=14)
        parts.append(transform(ink,[rx,0,rx*angle,ry,0,0]))
        if style=='Quill':
            if letter=='N' and line[0][0]==line[-1][0]:
                parts[-1]=LineString(line).buffer(17)
                x,y=line[0] if line[0][1]==18 else line[-1]
                sign=1 if y==18 else -1
                parts.append(Polygon([(x+dx,y+sign*dy) for dx,dy in
                    [(-99,-16),(99,-16),(95,6),(33,18),(14,90),(-14,90),(-33,18),(-95,6)]]))
            if letter in 'imnruphldb' and line[0][1]>450:
                x,y=line[0]
                parts.append(Polygon([(x-126,y-15),(x+35,y+19),(x-42,y-83),(x-68,y-43),(x-126,y-38)]))
        if serif and letter=='N' and line[0][0]==line[-1][0]:
            parts[-1]=LineString(line).buffer(23)
        if serif and letter in 'NEFTilmnhrkpdu':
            for (x,y),(x2,y2) in [(line[0],line[1]),(line[-1],line[-2])]:
                if x==x2 and (y<40 or y>450):
                    s=1 if y<40 else -1
                    parts.append(Polygon([(x+dx,y+s*dy) for dx,dy in [(-123,-19),(123,-19),(122,3),(78,15),(61,70),(-61,70),(-78,15),(-122,3)]]))
    if style=='Quill' and letter in 'acrf':
        x,y={'a':(29,366),'c':(341,392),'r':(233,450),'f':(281,678)}[letter]
        parts.append(Point(x,y).buffer(59))
    if letter in 'ij.':
        x,y={'.':(0,61),'i':(8,654),'j':(118,654)}[letter]
        parts.append(Point(x,y).buffer({'Folio':74,'Quill':59,'Brush':81,'Thread':46}.get(style,67)))
    if serif and letter in 'acfrsy':
        x,y={'a':(26,367),'c':(344,388),'r':(231,452),'s':(282,400),'y':(-36,-154),'f':(279,679)}[letter]
        parts.append(Point(x,y).buffer(67))
    pen=TTGlyphPen(None)
    if not parts: return pen.glyph(),(245,0)
    shape=union_all(parts).simplify(.85)
    left,_,right,_=shape.bounds
    side=space-(17 if letter in 'ovwecsyx' else 0)
    if serif and letter in "NEFTilmnhrkpdu": side=16
    if style=='Quill' and letter in 'Nimnruphldb': side=12
    if style=='Thread' and letter in 'Nt': side=-8
    shape=transform(shape,[width,lean,0,1,side-left*width,0])
    shape=orient_polygons(shape,exterior_cw=True)
    for poly in getattr(shape,'geoms',[shape]):
        for ring in [poly.exterior,*poly.interiors]:
            pen.moveTo(ring.coords[0])
            for point in ring.coords[1:-1]: pen.lineTo(point)
            pen.closePath()
    return pen.glyph(),(round((right-left)*width+2*side),round(shape.bounds[0]))

def build(style):
    cmap={ord(c):f'uni{ord(c):04X}' for c in paths}
    data={'.notdef':(TTGlyphPen(None).glyph(),(500,0))}
    for c,path in paths.items(): data[cmap[ord(c)]]=draw(style,c,path)
    font=FontBuilder(1000,isTTF=True)
    font.setupGlyphOrder(list(data))
    font.setupCharacterMap(cmap)
    font.setupGlyf({k:v[0] for k,v in data.items()})
    font.setupHorizontalMetrics({k:v[1] for k,v in data.items()})
    font.setupHorizontalHeader(ascent=850,descent=-270)
    name='Notice '+style+' Study'
    font.setupNameTable(dict(familyName=name,styleName='Regular',fullName=name,psName=name.replace(' ','')))
    font.setupOS2(sTypoAscender=850,sTypoDescender=-270,usWinAscent=850,usWinDescent=270)
    font.setupPost()
    font.save(Path(__file__).with_name(style+'.ttf'))


if __name__=='__main__':
    import sys
    for style in sys.argv[1:] or ['Folio','Halo','Sway','Quill','Brush','Thread']:
        build(style)
