"""Rebuild the app face with uv run --with shapely --with fonttools python display.py."""
from pathlib import Path
from fontTools.ttLib import TTFont
from draw import draw

# Use the exact outlines and spacing approved in the pairing study.
base = Path(__file__).parent
font = TTFont(base / 'Quill.ttf')
cmap = font.getBestCmap()
for char, face in [('N','Tide'), ('&','Reed')]:
    source = TTFont(base / (face+'.ttf'))
    key = cmap[ord(char)]
    font['glyf'][key] = source['glyf'][key]
    font['hmtx'][key] = source['hmtx'][key]

oval='M297 688C686 688 686 10 297 10C-92 10 -92 688 297 688Z'
cap='M493 576C420 789 4 709 4 333C4 10 307 -92 503 144'
bowl='M14 20V676C596 775 585 235 14 312'
paths={
 'B':'M14 22V680C510 764 540 370 14 370C593 417 616 -60 14 22',
 'C':cap,'D':'M14 22V679C682 795 695 -64 14 22',
 'G':'M514 564C412 817 4 674 4 335C4 53 251 -71 503 70V298H336',
 'H':'M16 680V21M499 680V21M16 346L499 362',
 'I':'M12 680V21M-95 680H120M-95 21H120',
 'J':'M273 679V229C273 -18 42 -45 0 98M147 679H380',
 'K':'M14 680V21M14 241L467 681M179 403C262 302 375 19 520 21',
 'L':'M14 680V21C158 53 340 -3 436 87',
 'M':'M0 22L66 681L334 47L596 681L650 22',
 'O':oval,'P':bowl,'Q':oval+'M204 150C338 199 438 -124 651 -54',
 'R':bowl+'M219 311C305 197 365 -5 514 26',
 'S':'M434 584C384 731 20 724 20 535C20 347 449 343 449 168C449 -13 89 -47 0 116',
 'U':'M12 679V247C12 -72 501 -58 501 247V679',
 'V':'M0 678L250 21L525 678',
 'W':'M0 678L186 21L414 644L618 21L844 678',
 'X':'M0 678L508 21M0 21L508 678','Z':'M12 669H493L0 29H508',
 '-':'M0 243L211 252',
}
for ch,path in paths.items():
    key=f'uni{ord(ch):04X}'
    glyph,metrics=draw('Quill',ch,path)
    font['glyf'][key]=glyph
    font['hmtx'][key]=metrics
    for table in font['cmap'].tables:
        if table.isUnicode(): table.cmap[ord(ch)]=key
for record in font['name'].names:
    record.string=record.toUnicode().replace(' Study','').replace('Study','').encode(record.getEncoding())
font.save(base.parents[2]/'assets'/'NoticeQuill.ttf')
