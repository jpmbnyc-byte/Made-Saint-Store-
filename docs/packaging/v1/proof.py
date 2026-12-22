from PIL import Image,ImageFont,ImageDraw
from pathlib import Path
out=Path(__file__).resolve().parent
root=out.parents[2]
rows=[line.split('|')[1:4] for line in (root/'docs/footwear-lineup-assets.md').read_text().splitlines() if line.startswith(('| 1101','| Genesis','| Saint Fold'))]
assert len(rows)==13
rows.append(['1212 Runner','Cognac / Oxblood / Ivory','1212-runner'])
ink='#131725'
board=Image.new('RGB',(1600,1750),ink)
def label(img,x,y,t,n,color=ink):
    font=ImageFont.truetype('LiberationSans-Bold.ttf',n)
    ImageDraw.Draw(img).text((x,y),t,font=font,fill=color)
logo=Image.open(root/'public/brand/wordmark.png').convert('RGBA').resize((300,74))
board.paste('white',(60,48,360,122),logo.getchannel('A'))
label(board,960,70,'FOOTWEAR    /    LABEL PROOFS     +     01',28,'white')
for i,row in enumerate(rows):
    model,color,key=map(str.strip,row)
    card=Image.new('RGB',(728,198),'#f5efe3')
    p=out/'1212-runner.png' if key=='1212-runner' else root/f'public/footwear/lineup/{key}.png'
    shoe=Image.open(p).convert('RGBA')
    if key=="1212-runner":
        shoe=shoe.crop(shoe.getchannel("A").point(lambda a: 255 if a>128 else 0).getbbox())
    shoe=shoe.crop(shoe.getbbox())
    shoe.thumbnail((260,166))
    card.paste(shoe,((300-shoe.width)//2,(198-shoe.height)//2),shoe)
    draw=ImageDraw.Draw(card)
    draw.line((300,18,300,180),ink,2)
    draw.line((300,116,728,116),ink,2)
    label(card,326,14,model.upper(),37)
    label(card,326,67,color.upper(),23)
    label(card,326,133,'EU    42',32)
    board.paste(card,(60+752*(i%2),172+216*(i//2)))
label(board,60,1694,'DESIGN REVIEW     /     SAMPLE SIZE ONLY',23,'white')
board.save(out/'03-labels.png')
