// Each five-stop palette goes from shadow to highlight. All colors may be edited.
const palettes = Object.fromEntries(Object.entries({
  'Alpenglow':'0d1428 34305b 996080 ff9966 fff5c1',
  'Iris':'080821 342197 5361ff b788ff fce3ff',
  'Glacier':'06162b 103955 176784 46c9cb c3fff0',
  'Borealis':'030e24 112958 026a88 29edbe c2ffe0',
  'Brass':'10191e 243638 725639 d6a45a ffe8a9',
  'Stardust':'050b20 1a2255 5347a0 9aa5ff fef2de',
  'Terracotta':'311733 8e3346 dc6646 f9b86e fff0ca',
  'Ultraviolet':'08091a 291450 8f43d4 ff82b1 ffe6c6',
  'Solstice':'120e23 32234c ae4f53 ff9554 ffe6a5',
  'Sorbet':'190f53 5631c3 d9499d ff7256 fff09e',
  'Seaglass':'032629 0e5452 459780 aac691 f9edb8',
  'Moonlight':'050d21 102950 225d95 76c8ed e5f9ff',
  'Lagoon':'062139 076688 38b7b0 f7c067 fff1cb',
  'Ember':'190e31 632065 f05640 ff9856 ffe8be',
  'Bauhaus':'172539 215da2 da5142 f7b63c f8e7ca',
  'Graphite':'14171d 323943 626b77 a7adb8 edf1f4',
  'Midnight':'10111a 151724 212746 494463 98713d',
  'Charcoal':'131414 191a19 212222 2e3140 594c32',
  'Daybreak':'414891 9d92df f4abaf ffe3c0 fffced',
  'Rosewater':'633153 a35b80 dc8191 f8c8bb fff3eb',
  'Ink on paper':'f6eedc cdb99b 92755a 424251 10243b'
}).map(([n,s])=>[n,s.split(' ').map(x=>'#'+x)]));
const range = (id,label,init,min,max,unit='',step=1) => ({id,label,init,min,max,unit,step,type:'range'});
const toggle = (id,label,init=true) => ({id,label,init,type:'toggle'});
// One of a few named options; its value is the option's index (0, 1, ...), so it also reads as a whole-number range.
const choice = (id,label,init,options) => ({id,label,init,min:0,max:options.length-1,unit:'',step:1,options,type:'choice'});
const design = (id,name,category,palette,seed,grain,controls) => ({id,name,category,palette,seed,grain,controls});
const starsOn=toggle('stars','Show stars');
const designs = [
  design('ridges','Ridgelines','Landscape','Alpenglow',485032,16,[
    range('layers','Mountain layers',7,3,11),range('rugged','Ruggedness',57,5,100,'%'),
    range('mist','Valley mist',49,0,100,'%'),range('sun','Sun size',92,0,185),
    toggle('trees','Pine trees'),starsOn]),
  design('silk','Silk Threads','Abstract','Iris',820936,5,[
    range('ribbons','Ribbons',3,1,6),range('threads','Strands per ribbon',130,16,280),
    range('flow','Wave height',68,10,100,'%'),range('spread','Ribbon width',68,8,100,'%'),
    range('tilt','Tilt',-10,-45,45,'°'),toggle('glow','Soft glow')]),
  design('facets','Facets','Geometric','Glacier',144351,3,[
    range('size','Cell size',182,50,380),range('jitter','Irregularity',83,0,100,'%'),
    range('angle','Light direction',-44,-180,180,'°'),range('contrast','Facet contrast',54,0,100,'%'),
    toggle('lines','Lines between cells'),range('stroke','Line width',2.5,0.5,7,'',0.5)]),
  design('aurora','Aurora','Landscape','Borealis',501974,12,[
    range('bands','Light curtains',2,1,4),range('bend','Wave height',62,10,100,'%'),
    range('rays','Ray length',63,15,100,'%'),range('streaks','Vertical streaks',47,0,100,'%'),
    starsOn,toggle('land','Mountain horizon')]),
  design('contours','Contour Map','Abstract','Brass',947441,8,[
    range('scale','Terrain scale',78,26,160,'%'),range('levels','Contour density',42,12,85),
    range('width','Line weight',1.9,0.6,5,'',0.1),range('tint','Elevation tint',28,0,100,'%'),
    toggle('major','Highlight every fifth line')]),
  design('chart','Star Chart','Space','Stardust',189249,9,[
    range('count','Star count',1950,100,6000,'',50),range('figures','Constellations',8,0,18),
    range('size','Star size',106,30,200,'%'),range('haze','Milky Way',74,0,100,'%'),
    toggle('grid','Celestial grid'),starsOn,toggle('glints','Starbursts')]),
  design('dunes','Dunes','Landscape','Terracotta',396812,21,[
    range('layers','Dune layers',5,2,8),range('slope','Dune height',63,10,100,'%'),
    range('shadow','Shadow depth',60,0,100,'%'),range('sun','Sun size',110,0,240),
    range('birds','Birds',7,0,20),toggle('ripples','Sand ripples')]),
  design('dots','Dot Matrix','Geometric','Ultraviolet',664328,3,[
    range('spacing','Grid spacing',20,9,65),range('size','Dot diameter',76,5,100,'%'),
    range('scale','Wave frequency',46,5,100,'%'),range('curve','Grid distortion',46,0,100,'%'),
    toggle('squares','Square dots',false),toggle('offset','Stagger rows',false)]),
  design('orbits','Orbits','Space','Solstice',178345,12,[
    range('rings','Orbital paths',8,2,16),range('tilt','Inclination',-21,-75,75,'°'),
    range('size','Planet radius',207,52,344),range('moons','Satellites',6,0,12),
    toggle('dashes','Dashed paths'),starsOn]),
  design('bloom','Bloom','Abstract','Sorbet',958725,13,[
    range('petals','Folds',3,1,7),range('scale','Fold width',78,25,130,'%'),
    range('curve','Bend',61,0,100,'%'),range('angle','Rotation',-36,-180,180,'°'),
    range('soft','Softness',40,0,100,'%')]),
  design('mosaic','Mosaic','Geometric','Seaglass',682439,10,[
    range('size','Cell size',132,48,320),range('jitter','Irregularity',88,0,100,'%'),
    range('variation','Color variation',52,0,100,'%'),range('gap','Grout width',6,0,22),
    toggle('light','Light grout',false),toggle('bevel','Beveled edges')]),
  design('lunar','Moonlit Lake','Landscape','Moonlight',754047,11,[
    range('moon','Moon radius',153,38,265),range('altitude','Moon height',53,12,90,'%'),
    range('ripples','Water texture',55,5,100,'%'),range('fog','Cloud cover',35,0,100,'%'),
    starsOn,toggle('reflection','Moon reflection')]),
  design('paper','Paper Cut','Abstract','Lagoon',337058,20,[
    range('layers','Paper layers',10,4,20),range('bend','Undulation',59,0,100,'%'),
    range('depth','Shadow depth',66,0,100,'%'),range('angle','Rotation',16,-90,90,'°'),
    toggle('edges','Highlight edges')]),
  design('glass','Fluted Glass','Abstract','Ember',452091,9,[
    range('width','Flute width',65,12,220),range('refract','Refraction',77,0,100,'%'),
    range('angle','Glass angle',0,-80,80,'°'),range('size','Glow size',84,10,130,'%'),
    toggle('highlight','Edge highlights')]),
  design('bauhaus','Bauhaus','Geometric','Bauhaus',130624,16,[
    range('columns','Columns',8,3,16),range('stripes','Stripes',6,2,14),
    range('density','Motif density',93,10,100,'%'),range('gap','Spacing',0,0,35),
    toggle('rings','Concentric circles')]),
  design('solid','Solid Color','Abstract','Graphite',834901,0,[
    range('tone','Color stop',2,1,5),toggle('blend','Blend a second color',false),
    range('other','Second color stop',3,1,5),range('angle','Gradient angle',30,-180,180,'°')])
];
// Additional wallpaper designs. Controls are in design units at 1920 × 1080.
Object.assign(palettes,Object.fromEntries(Object.entries({
  'Harbor':'08132b 293365 8e5781 f8a464 fff2be',
  'Pine':'061e26 0e4246 487772 a7b7a0 fff1c9',
  'Neon':'0c0724 321162 9c2edc ff5b8c ffda75',
  'Coast':'083e62 018090 45cfbe edc58a fff7de',
  'Meadow':'152d40 306361 9ba856 eb704c f9e9ba',
  'Tempest':'090a1f 201947 4f4087 a688eb f6f2ff',
  'Corona':'050810 352032 ad4929 ff9d38 fff5bf',
  'Andromeda':'070a1c 2a2660 6b63cb f39ac7 fff1ce',
  'Ocean':'02132c 093667 008da7 56e3df ffe4f4',
  'Porcelain':'073436 166761 7aab85 f07342 fff4d8',
  'Ice':'0b1c43 115592 4a9bc8 9ed9f1 f7ffff',
  'Walnut':'241317 593122 9c5b35 d99858 f8df96',
  'Brocade':'0c1622 0c3841 13706a da9942 ffe39e',
  'Riviera':'0e2843 236d89 ef624b f4ac44 fff0c8',
  'Ceramic':'262942 295c68 d86e57 d8a764 f5e2ce',
  'Copper':'080f1c 152932 377071 ec9953 fde4a3',
  'Ultramarine':'050e25 132d76 3856cb 57bef1 d4f6ff',
  'Opal':'110f30 40368d 8a76dc 55dcca f9f0e1',
  'Pastel':'463567 9572cc f193bd f9bf90 fff5ce',
  'Volcanic':'100c23 551750 e63c60 fe832b ffe388'
}).map(([n,s])=>[n,s.split(' ').map(x=>'#'+x)])));
const moreDesigns=[
  design('harbor','City Lights','Landscape','Harbor',117351,9,[
    range('towers','Buildings per layer',24,8,44),range('height','Skyline height',78,30,100,'%'),
    range('windows','Lit windows',53,0,100,'%'),range('moon','Moon radius',78,0,155),
    toggle('water','River reflections'),starsOn]),
  design('forest','Pine Mist','Landscape','Pine',378493,17,[
    range('layers','Forest layers',5,3,8),range('height','Tree height',79,28,128,'%'),
    range('fog','Fog density',71,0,100,'%'),range('beams','Sunbeams',8,0,22),
    toggle('birds','Flock of birds')]),
  design('synth','Synthwave','Landscape','Neon',562903,6,[
    range('sun','Sun radius',273,80,345),range('bands','Sun stripes',9,0,18),
    range('grid','Grid spacing',105,52,210),range('peak','Mountain height',67,0,100,'%'),
    toggle('mesh','Wireframe peaks'),starsOn]),
  design('coast','Shoreline','Landscape','Coast',737033,16,[
    range('beach','Beach width',31,5,62,'%'),range('angle','Shore angle',-25,-50,50,'°'),
    range('waves','Breakers',5,1,10),range('foam','Sea foam',74,0,100,'%'),toggle('rocks','Beach stones')]),
  design('balloons','Balloon Valley','Landscape','Daybreak',570930,17,[
    range('number','Balloons',9,1,22),range('size','Balloon size',86,35,125,'%'),
    range('stripes','Fabric panels',10,4,18,'',2),range('hills','Rolling hills',5,2,9),toggle('clouds','High clouds')]),
  design('storm','Stormfront','Landscape','Tempest',711992,15,[
    range('bolts','Lightning bolts',3,1,7),range('forks','Branching',59,0,100,'%'),
    range('rain','Rain density',37,0,100,'%'),range('clouds','Cloud depth',65,10,100,'%'),toggle('land','Distant hills')]),
  design('eclipse','Eclipse','Space','Corona',405071,7,[
    range('size','Lunar radius',276,100,440),range('corona','Corona reach',63,10,100,'%'),
    range('flare','Flare angle',-40,-180,180,'°'),range('offset','Sun offset',9,0,100,'%'),toggle('spark','Diamond ring'),starsOn]),
  design('galaxy','Spiral Galaxy','Space','Andromeda',344321,9,[
    range('arms','Spiral arms',4,2,8),range('wind','Twist',61,18,100,'%'),
    range('tilt','Galaxy tilt',-27,-90,90,'°'),range('depth','Apparent thickness',62,18,100,'%'),
    range('dust','Stardust',67,10,100,'%'),starsOn]),
  design('trails','Star Trails','Space','Moonlight',897106,10,[
    range('count','Star trails',1260,180,2400,'',10),range('arc','Exposure arc',52,5,180,'°'),
    range('width','Trail width',1.7,.5,4,'',.1),range('pole','Pole height',69,10,105,'%'),toggle('trees','Forest silhouette')]),
  design('phases','Moon Phases','Space','Graphite',338978,8,[
    range('count','Moons',7,3,11),range('phase','Phase shift',0,-180,180,'°'),
    range('tilt','Row tilt',-9,-27,27,'°'),range('texture','Surface texture',67,0,100,'%'),
    toggle('guide','Orbit guides'),starsOn]),
  design('garden','Wildflowers','Nature','Meadow',487104,15,[
    range('blooms','Flowers',64,12,110),range('petals','Petal count',8,4,16),
    range('wind','Stem lean',16,-50,50,'°'),range('size','Bloom size',78,30,140,'%'),
    toggle('fireflies','Fireflies')]),
  design('fern','Fern Fronds','Nature','Pine',642019,14,[
    range('fronds','Fronds',13,4,28),range('leaves','Leaf pairs',17,7,32),
    range('curve','Stem curve',63,0,100,'%'),range('size','Leaf length',81,30,130,'%'),toggle('veins','Leaf veins')]),
  design('jelly','Jellyfish','Nature','Ocean',352689,9,[
    range('count','Jellyfish',5,1,10),range('size','Bell size',95,45,125,'%'),
    range('arms','Tentacles',25,5,55),range('flow','Current',53,0,100,'%'),toggle('bubbles','Plankton')]),
  design('koi','Koi Pond','Nature','Porcelain',471886,10,[
    range('fish','Koi',6,1,14),range('size','Fish size',98,50,143,'%'),
    range('pads','Lily pads',25,0,48),range('rings','Ripple circles',7,0,18),
    toggle('petals','Water lilies')]),
  design('snow','Snow Crystals','Nature','Ice',470362,6,[
    range('flakes','Ice crystals',41,8,90),range('size','Crystal size',78,25,136,'%'),
    range('arms','Branches per arm',4,2,8),range('drift','Fine snow',58,0,100,'%'),toggle('tips','Diamond tips')]),
  design('rings','Tree Rings','Nature','Walnut',263943,16,[
    range('count','Growth rings',67,20,132),range('ecc','Irregularity',59,0,100,'%'),
    range('knots','Knots',3,1,6),range('cuts','Radial cracks',7,0,20),toggle('woodlines','Fine grain lines')]),
  design('truchet','Truchet Tiles','Pattern','Riviera',349821,8,[
    range('cell','Tile size',144,65,310),range('bands','Parallel paths',3,1,6),
    range('width','Path width',68,20,95,'%'),range('bias','Turn bias',45,5,95,'%'),toggle('nodes','Corner dots')]),
  design('deco','Deco Fans','Pattern','Brocade',704578,14,[
    range('size','Fan width',230,90,390),range('flutes','Fan ribs',13,5,27,'',2),
    range('rings','Gold arcs',3,1,6),range('weight','Stroke width',3,1,7,'',.5),toggle('gem','Diamond inlays')]),
  design('plaid','Tartan','Pattern','Bauhaus',761671,11,[
    range('size','Repeat size',315,120,585),range('width','Band width',66,18,100,'%'),
    range('angle','Cloth angle',0,-45,45,'°'),range('fibers','Weave texture',54,0,100,'%'),toggle('pin','Pinstripes')]),
  design('chips','Terrazzo','Pattern','Ceramic',858009,19,[
    range('density','Stone density',70,13,100,'%'),range('size','Chip size',70,34,124,'%'),
    range('sides','Chip corners',6,3,11),range('dust','Fine speckles',45,0,100,'%'),toggle('light','Light cement')]),
  design('circuits','Circuitry','Pattern','Copper',363071,4,[
    range('spacing','Trace spacing',27,15,53),range('chips','Processors',7,2,13),
    range('width','Copper width',3,1,9,'',.5),range('lights','Powered traces',34,0,100,'%'),toggle('vias','Solder pads')]),
  design('weave','Basket Weave','Pattern','Lagoon',568331,12,[
    range('spacing','Ribbon spacing',110,50,220),range('width','Ribbon width',82,30,100,'%'),
    range('angle','Weave angle',35,-60,60,'°'),range('bands','Threads per ribbon',7,1,19),toggle('shade','Fold shadows')]),
  design('cubes','Isometric City','Geometric','Ultramarine',284117,5,[
    range('size','Block width',112,42,245),range('rise','Extrusion height',190,5,370),
    range('rough','Height variation',51,0,100,'%'),range('lights','Lit rooftops',18,0,100,'%'),toggle('edge','Outlined blocks'),
    choice('sides','Tower shape',1,['Triangles','Squares','Hexagons']),range('play','Random play',0,0,100,'%'),range('decay','Crumbling',0,0,100,'%')]),
  design('honey','Honeycomb','Geometric','Brass',258923,6,[
    range('cell','Hexagon radius',82,30,180),range('gap','Gap width',7,0,22),
    range('edge','Bevel depth',12,0,27,'%'),range('gold','Accent tiles',15,0,85,'%'),toggle('wire','Wireframe',false)]),
  design('warp','Warp Grid','Geometric','Opal',578923,8,[
    range('size','Square width',129,39,255),range('twist','Twist',65,-100,100,'%'),
    range('warp','Distortion',46,0,100,'%'),range('angle','Rotation',-18,-90,90,'°'),toggle('line','Grid lines only',false)]),
  design('rosette','Guilloché','Geometric','Brocade',215200,6,[
    range('lobes','Rosette lobes',13,5,29),range('passes','Engraved lines',68,12,116),
    range('depth','Petal depth',52,5,100,'%'),range('size','Rosette size',88,45,140,'%'),toggle('side','Side rosettes')]),
  design('kaleido','Kaleidoscope','Geometric','Ultraviolet',865228,7,[
    range('slices','Mirror segments',12,6,24,'',2),range('layers','Crystal layers',9,4,16),
    range('twist','Facet rotation',54,0,100,'%'),range('gap','Lead lines',3,0,10),toggle('jewel','Center jewel')]),
  design('marble','Marbled Ink','Abstract','Lagoon',655348,12,[
    range('scale','Vein spacing',64,20,140,'%'),range('flow','Swirl',64,5,100,'%'),
    range('tilt','Vein angle',-31,-90,90,'°'),range('vein','Gold veins',51,0,100,'%'),toggle('invert','Reverse tones',false)]),
  design('bokeh','Bokeh','Abstract','Pastel',971154,10,[
    range('count','Lights',100,20,230),range('size','Lens blur',78,15,140,'%'),
    range('focus','Focus band',49,0,100,'%'),range('rim','Edge light',44,0,100,'%'),toggle('hex','Hexagonal aperture',false)]),
  design('wind','Flow Field','Abstract','Seaglass',127859,7,[
    range('density','Stroke density',61,15,100,'%'),range('length','Stroke length',94,10,185),
    range('curl','Curl',57,0,100,'%'),range('scale','Flow scale',62,20,140,'%'),toggle('taper','Tapered ends')]),
  design('wave','Soundwave','Abstract','Iris',728703,4,[
    range('bars','Frequency bars',184,40,360),range('beats','Peaks',7,2,18),
    range('level','Amplitude',79,10,100,'%'),range('gap','Space between bars',36,0,85,'%'),
    toggle('mirror','Mirrored waveform'),toggle('grid','Meter grid')]),
  design('lava','Lava Lamp','Abstract','Volcanic',524707,4,[
    range('blobs','Droplets',22,5,40),range('size','Droplet radius',97,45,160),
    range('soft','Edge softness',31,0,100,'%'),range('rim','Rim glow',64,0,100,'%'),toggle('depth','Internal shading')])
];
// The third collection, among them a few fractals. Controls are in design units at 1920 × 1080.
Object.assign(palettes,Object.fromEntries(Object.entries({
  'Nebula':'030308 1f6f96 7fb46a e0898f fff0e2',
  'Seahorse':'07102a 1b3a72 2f86a8 e7a95c fff3dc',
  'Filigree':'05070f 15213b 3c5b86 e2b268 fff4dc',
  'Phoenix':'050714 1c1a4a 8c2a7a ff6a3d ffe6b0',
  'Lapis':'050a1e 15296e 2f63c4 dcaa4e fcf1d6',
  'Jade':'04120f 0d3d31 2b876a e0b866 f8f1d9',
  'Sakura':'1b1430 4a2a52 a35a80 f3a5b8 fff2e6',
  'Accretion':'030305 24121a a1381a f5a24a fff7e8',
  'Comet':'040814 14264c 4f93d8 f2c47f fff8e8',
  'Regolith':'040507 1b2236 63666d aca89f f6f2e8',
  'Mesa':'1b1128 4a2a4c b0492f ec9150 ffe3ad',
  'Paddy':'1a2433 356b85 86a86e f2a77e fff1d8',
  'Arctic':'061528 0d3b5c 2a7fa6 9fd6e6 fff3e0',
  'Beacon':'050a18 12223f 35557a f2b665 fff4da',
  'Lavender':'1f1634 4a3a80 8f78c9 f2a37c ffe8c0',
  'Reef':'03132b 07416a 138799 f4756a ffe3c4',
  'Peacock':'030a16 0c2b5e 08878f 2f9a58 f3c56c',
  'Nacre':'0a1220 263c58 7f93b4 e6c2b6 fdf7ee',
  'Meadowlight':'14261f 405a39 c2a460 f5c27c fff7e7',
  'Bamboo':'0b1a12 1f3d27 4c7a3f a6c67a f6f1cf',
  'Azulejo':'10204f 1f4fa6 5f93d4 bdd5ee fbf8f1',
  'Zellige':'101820 145a4c 2a64a8 dca545 f4ecd8',
  'Oak':'1a110b 4e2f19 94602f d29a5c f6dcae',
  'Calico':'1f2a52 b03a30 3d857a e6a637 f7eedb',
  'Indigo':'0a1430 1c335f 41679a a6bcd6 f3eee1',
  'Mineral':'0d121a 22324a 56708a d6a66a f9efdc',
  'Silver':'070912 1b2136 505b7e b0b9cf fff7ea',
  'Loom':'0b0e1c 1f2848 2f9fb0 f27a5d ffe3aa',
  'Spectrum':'06060e 6a2cf0 0aa8ec ff3b4e fff06e',
  'Incense':'07080e 171a2a 434a66 a7a6b8 ffe6c4',
  'Wash':'f6f1e7 efbcc2 c98fb5 6f8fcf 2f4688',
  'Afterglow':'04050c 16214d 1c9cf0 ff3f87 ffc46e',
  'Impasto':'121520 233a63 a6433a e19a3e f4e6c8'
}).map(([n,s])=>[n,s.split(' ').map(x=>'#'+x)])));
Object.assign(palettes,Object.fromEntries(Object.entries({
  'Arcade':'3f3d41 5e9aa3 f0745a f2c566 f3f1c4',
  'Lamplight':'070b1f 1c2a5e 5b6592 e3ac68 fff3d2',
  'Lullaby':'1d2f78 2f56b4 5f8edb a9caf2 fff2b0',
  'Mahogany':'0c0806 34190e 77401f cf8838 ffe1a3'
}).map(([n,s])=>[n,s.split(' ').map(x=>'#'+x)])));
Object.assign(palettes,Object.fromEntries(Object.entries({
  'Peacock II':'1f75fe 009fa9 00a499 63a600 00ad65',
  'Scarlet macaw':'1f75fe 0098a0 ff6400 ff9130 e4d507',
  'Kingfisher':'a81b12 b33300 9744c3 0074da ff8000',
  'Iris II':'7836d9 9f60d9 ef86c3 ff9b7d efcc00',
  'Lagoon II':'1f75fe c2b280 00d2f6 00dbea 24e0da',
  'Rainbow lorikeet':'4169e1 0bab50 00a9dd 00c5d1 68ff33',
  'Mandrill':'6a0dad 9a63de b55cd9 be9600 ff9022',
  'Gouldian finch':'6811af 0066a9 4169e1 ff0000 00a56d',
  'Green-and-black poison dart frog':'000000 0000ff 228b22 40e0d0 00ff00',
  'Golden pheasant':'000000 008000 ff2400 ffa500 ffd700',
  'Dusk':'ed2939 f65500 c57df7 ff8229 fb81c9',
  'Supercell sky':'0087bd 00b1a9 10c97b 9ecd2e f5bd1f',
  'Twilight rose':'aa51c3 766ec8 fc41b2 c48dff 87cefa',
  'Aurora borealis':'8800ff 00a9ff ffaa44 fed500 92ff00',
  'NEXRAD radar':'0000f6 9955c9 ff00ff e7c000 ffff00',
  'Warming stripes':'67000d cb181d 4292c6 fc9272 fee0d2',
  'Weather map temperatures':'716eee fe1284 ff7bc3 19c5ff c5ee03',
  'Koppen climates':'960000 b46400 6496ff ffcd00 64ffff',
  'Saffir-Simpson hurricane':'a188fc ff9e59 6ec1ea ffd98c ffffd9',
  'US AQI':'7e0023 8f3f97 ff0000 00e400 ffff00',
  'European EAQI':'960032 7d2181 ff5050 50f0e6 f0e641',
  'Spectrum II':'0062ff ff6e00 00d5ff 53ff00 d5ff00',
  'Universal indicator':'8000ff 008fd0 00a096 fe7c0b fac400',
  'Neon sign':'5040ff 008ee0 ff757e ff9e80 00ffef',
  'Flame test':'960018 008000 dc143c c8a2c8 ffff00',
  'Ember II':'8b0000 f50000 ff660a ff9900 efcc00',
  'Anodised titanium':'800080 0000ff 008000 ffc0cb ffd700',
  'Stainless heat tint':'00008b 0000ff a52a2a ff00ff ffffe0',
  'Gems by hardness':'26619c e0115f 9966cc 0bda51 ffbf00',
  'Deep time':'812b92 f04028 34b2c9 7fc64e ffe619',
  'Turbo':'c32503 3d9efe fdae35 2aefa1 8bff4b',
  'Plasma':'ab2494 d5536f ed7953 fba238 f7e425',
  'Viridis':'3b528b 24878e 28ae80 73d056 fde725',
  'Magma':'8c2981 d0416f f4695c fea36f fcf0b2',
  'Inferno':'7f1e6c c33b4f ea632a fb9b06 f1ef75',
  'Cividis':'5b606e 838179 a59c74 c8b866 fce236',
  'Buda':'b302b3 cd4f7e eb6f60 eaaf61 eae365',
  'Hawaii':'8a0079 a45d3f b0962d 9cdd7f aee6fc',
  'Batlow':'2c665d 627941 c8913b fdb1ab faccfa',
  'Thermal':'7c4d90 b15f82 e4735f fb9f3d f4dc4b',
  'Helix':'1e6542 877a3a ce7d8c cda2e0 cce9ef',
  'Yellow-orange-red':'800026 ea2920 fd8c3c fece6a ffffcc',
  'Yellow-green-blue':'081d58 225ca7 2b9fc2 76cabc e6f5b2',
  'Cool (cyan to magenta)':'b649ff 926dff ff00ff 49b6ff 00ffff',
  'CMR map':'1e1e64 782e9b f73f2d e69107 e7e787',
  'BRG (blue, red, green)':'4800b7 0000ff da0025 fe0100 00ff00',
  'Seismic':'000092 2121ff 5d5dff ff6969 ffe5e5',
  'Gist earth':'112977 368771 5ea04b c1a367 e1bfb0',
  'Terrain to sky':'aa8753 baae9a cac3b8 bdcc96 efebc0',
  'Purple to amber':'380b5c b05606 e9932d cbc9e2 f7f7f6',
  'Tol bright':'aa3377 228833 ee6677 ccbb44 66ccee',
  'Tol muted':'332288 117733 cc6677 44aa99 ddcc77',
  'ColorBrewer Set1':'984ea3 e41a1c 999999 ff7f00 ffff33',
  'Tableau 10 (tab10)':'8c564b 1f77b4 7f7f7f e377c2 bcbd22',
  'IBM Carbon categorical':'012749 8a3800 9f1853 a56eff b28600',
  'ZX Spectrum':'0000d8 d80000 d800d8 00d8d8 d8d800',
  'Colodore C64':'2e2c9b 8e3c97 706deb 75cec8 a9ff9f',
  'VIC-20 VIC chip':'42348b 7e70ca 559e4a 85d4dc ffffb0',
  'Apple II lo-res':'843d52 00a360 ffa0d0 d0c3ff d0dd8d',
  'CPC off-primaries':'00007f 0080ff ff0080 ff7f00 80ff00',
  'Classic Mac 16':'562c05 0000d4 90713a 1fb714 fcf305',
  'Windows 16 dark then bright':'000080 0000ff 808000 ff00ff ffff00',
  'Intellivision STIC':'002dff 546e00 00a756 75cc80 faea50',
  'PICO-8':'7e2553 008751 ff004d ffa300 ffec27',
  'Tokyo Night':'ff007c 41a6b5 7aa2f7 ff9e64 9ece6a',
  'VS Code Dark+ tokens':'d16969 569cd6 ce9178 b5cea8 dcdcaa',
  'Solarized accents':'dc322f d33682 268bd2 b58900 2aa198',
  'Nord frost and aurora':'bf616a d08770 b48ead 8fbcbb ebcb8b',
  'Tango medium shades':'75507b cc0000 c17d11 f57900 edd400',
  'Traffic lights':'c1121c 379a5a ff8300 a4ca50 e2ce22',
  'Pipe marking (ASME A13.1)':'5e4034 00539f c8102e ff7900 ffd100',
  'Resistor code':'000000 964b00 008000 ffa500 ffffff',
  'Fibre-optic TIA-598':'000000 8000ff ff0000 ffa500 ffffff',
  'Tokyo Metro':'9c5e31 8f76d6 009bbf 00bb85 ff9500',
  'MTR Hong Kong':'923011 007dc5 ed1d24 00ab4e bac429',
  'Tube by opening':'003688 00782a b36305 0098d4 ffd300',
  'Subway bullets':'0039a6 996633 00933c 00add0 fccc0a',
  'Old masters\' pigments':'120a8f 1c8abe bd8200 3fb1b6 74d023',
  'Heraldic tinctures':'8c004b aa00aa 009600 fa9632 ffdc0a',
  'Salubra 1959 keyboard':'6c2b3b d15c32 a4aa35 de8da0 f4bd48',
  'Fiesta original glazes':'13294b 27654a d2042d daac49 f2efde',
  'Memphis Milano':'8338ec 3a86ff ff4b8b ff9f1c ffe14d',
  'Pantone years 2007-2023':'0f4c81 595ca1 b565a7 88b04b f5df4d',
  'Crayola 8-box':'000000 af593e ed0a3f 01a368 fbe870',
  'Highlighters':'c500f9 f84ae0 ff7c79 ffa00f f5f501',
  'Brick to mint':'cb4154 3eb489 ff9300 ffaa00 fcd804',
  'Olive to lilac':'808000 5c8bd4 549bad 49a996 c8a2c8',
  'Olympic rings':'000000 0081c8 ee334e 00a651 fcb131',
  'Tibetan prayer flags':'0000ff 008000 ff0000 ffff00 ffffff',
  'Pokemon types':'5c483b 883688 ff6996 ee99ac f8d030',
  'Tetris Guideline':'00008b ff0000 ff00ff ffa500 ffff00',
  'LEGO classic (LDraw)':'5f3109 b40000 d3359d a5ca18 fac80a',
  'Snooker potting order':'000000 a52a2a 008000 ff0000 ffff00',
  'Pool balls 1 to 8':'000000 800080 008000 ff0000 ffff00',
  'Mood ring':'0000ff 008000 ff0000 ffbf00 ffc0cb',
  'USDA tomato ripeness':'a61c1e c74034 d97b58 e3a857 c9c17f',
  'Beer SRM':'261716 8d4c32 bf813a d5bc26 f8f753'
}).map(([n,s])=>[n,s.split(' ').map(x=>'#'+x)])));
// How the menu lists the palettes: every palette in exactly one group (build.py checks).
const paletteGroups=[
  ['Nature and animals',['Bamboo','Coast','Golden pheasant','Gouldian finch','Green-and-black poison dart frog','Harbor','Iris','Iris II','Kingfisher','Lagoon','Lagoon II','Lavender','Mandrill','Meadow','Meadowlight','Mesa','Ocean','Paddy','Peacock','Peacock II','Phoenix','Pine','Rainbow lorikeet','Reef','Riviera','Sakura','Scarlet macaw','Seaglass','Seahorse']],
  ['Sky and weather',['Accretion','Afterglow','Alpenglow','Andromeda','Arctic','Aurora borealis','Borealis','Comet','Corona','Daybreak','Dusk','European EAQI','Glacier','Ice','Koppen climates','Midnight','Moonlight','Nebula','NEXRAD radar','Regolith','Saffir-Simpson hurricane','Solstice','Stardust','Supercell sky','Tempest','Twilight rose','US AQI','Warming stripes','Weather map temperatures']],
  ['Science and materials',['Anodised titanium','Brass','Charcoal','Copper','Deep time','Ember','Ember II','Flame test','Gems by hardness','Graphite','Indigo','Jade','Lapis','Mahogany','Mineral','Nacre','Neon sign','Oak','Opal','Silver','Spectrum','Spectrum II','Stainless heat tint','Ultramarine','Ultraviolet','Universal indicator','Volcanic','Walnut']],
  ['Art, design and culture',['Azulejo','Bauhaus','Beacon','Brick to mint','Brocade','Calico','Ceramic','Crayola 8-box','Fiesta original glazes','Filigree','Heraldic tinctures','Highlighters','Impasto','Incense','Ink on paper','Lamplight','Loom','Lullaby','Memphis Milano','Old masters\' pigments','Olive to lilac','Olympic rings','Pantone years 2007-2023','Pastel','Porcelain','Rosewater','Salubra 1959 keyboard','Terracotta','Tibetan prayer flags','Wash','Zellige']],
  ['Scientific color maps',['Batlow','BRG (blue, red, green)','Buda','Cividis','CMR map','Cool (cyan to magenta)','Gist earth','Hawaii','Helix','Inferno','Magma','Plasma','Purple to amber','Seismic','Terrain to sky','Thermal','Turbo','Viridis','Yellow-green-blue','Yellow-orange-red']],
  ['Chart palettes',['ColorBrewer Set1','IBM Carbon categorical','Tableau 10 (tab10)','Tol bright','Tol muted']],
  ['Retro computers',['Apple II lo-res','Classic Mac 16','Colodore C64','CPC off-primaries','Intellivision STIC','PICO-8','VIC-20 VIC chip','Windows 16 dark then bright','ZX Spectrum']],
  ['Editor and terminal themes',['Nord frost and aurora','Solarized accents','Tango medium shades','Tokyo Night','VS Code Dark+ tokens']],
  ['Standards and transit',['Fibre-optic TIA-598','MTR Hong Kong','Pipe marking (ASME A13.1)','Resistor code','Subway bullets','Tokyo Metro','Traffic lights','Tube by opening']],
  ['Games and toys',['Arcade','LEGO classic (LDraw)','Mood ring','Neon','Pokemon types','Pool balls 1 to 8','Snooker potting order','Tetris Guideline']],
  ['Food and drink',['Beer SRM','Sorbet','USDA tomato ripeness']]
];
const newestDesigns=[
  design('buddha','Buddhabrot','Fractal','Nebula',480112,5,[
    range('depth','Orbit depth',600,150,2400,'',50),range('exposure','Exposure',55,0,100,'%'),
    range('glow','Soft glow',30,0,100,'%'),range('scale','Figure size',100,60,125,'%'),
    range('tilt','Rotation',0,-90,90,'°'),starsOn]),
  design('mandel','Seahorse Valley','Fractal','Seahorse',313813,6,[
  range('zoom','Magnification',50,0,100,'%'),range('tilt','Rotation',0,-90,90,'°'),
  range('bands','Colour bands',4,1,8),range('light','Light angle',-45,-150,150,'°'),
  range('width','Filigree width',8,4,20),toggle('relief','Embossed relief')]),
  design('julia','Julia Filigree','Fractal','Filigree',264093,6,[
    range('shape','Shape',0,-100,100),range('zoom','Zoom',100,60,160,'%'),
    range('tilt','Rotation',0,-45,45,'°'),range('lace','Lace net',60,0,100,'%'),
    range('glow','Thread glow',50,0,100,'%'),toggle('fill','Filled interior')]),
  design('flame','Fractal Flame','Fractal','Phoenix',229815,6,[
    range('symmetry','Rotational symmetry',1,1,8),range('exposure','Exposure',100,25,200,'%'),
    range('gamma','Gamma',2.8,1.2,5,'',.1),range('zoom','Zoom',100,50,170,'%'),
    range('tilt','Rotation',0,-90,90,'°'),toggle('glow','Soft glow',false)]),
  design('apollo','Apollonian Gasket','Fractal','Lapis',701820,7,[
    range('depth','Packing depth',7,2,8),range('size','Gasket size',100,50,150,'%'),
    range('outline','Line weight',2.5,.5,6,'',.5),range('shade','Depth shading',60,0,100,'%'),
    range('tilt','Rotation',0,-90,90,'°'),toggle('glow','Inner glow')]),
  design('dragon','Dragon Curve','Fractal','Jade',318406,8,[
    range('order','Folds',10,7,12),range('copies','Dragons',4,1,4),
    range('width','Line width',36,20,40,'%'),range('tilt','Rotation',0,-60,60,'°'),
    range('glow','Glow',60,0,100,'%'),toggle('rounded','Rounded corners')]),
  design('canopy','Fractal Canopy','Fractal','Sakura',350017,10,[
    range('depth','Branch levels',10,6,12),range('spread','Branch angle',27,12,48,'°'),
    range('ratio','Branch length',74,60,84,'%'),range('wind','Wind lean',12,-35,35,'°'),
    range('blooms','Blossom density',70,0,100,'%'),toggle('petals','Falling petals')]),
  design('blackhole','Event Horizon','Space','Accretion',527310,8,[
    range('size','Horizon size',138,70,230),range('tilt','Disk inclination',9,2,30,'°'),
    range('disk','Disk width',58,0,100,'%'),range('beaming','Doppler brightness',56,0,100,'%'),
    range('swirl','Turbulence',64,0,100,'%'),starsOn]),
  design('comet','Comet','Space','Comet',731942,10,[
    range('length','Tail length',78,30,100,'%'),range('curve','Dust tail curve',52,0,100,'%'),
    range('angle','Tail angle',50,0,75,'°'),range('ion','Ion tail',58,0,100,'%'),
    range('dust','Dust density',70,20,100,'%'),toggle('land','Horizon silhouette')]),
  design('moonscape','Moonscape','Space','Regolith',527311,12,[
    range('craters','Craters',70,10,100,'%'),range('planet','Planet size',290,110,520),
    range('phase','Planet phase',30,4,100,'%'),range('horizon','Horizon height',56,32,74,'%'),
    range('light','Sun angle',9,2,30,'°'),starsOn]),
  design('canyon','Canyon Mesas','Landscape','Mesa',100002,14,[
    range('mesas','Rock formations',7,3,12),range('height','Cliff height',70,40,100,'%'),
    range('strata','Rock layers',14,4,32),range('haze','Haze',55,0,100,'%'),
    range('sun','Sun size',72,0,150),toggle('river','River')]),
  design('terraces','Rice Terraces','Landscape','Paddy',120547,11,[
    range('steps','Terraces',11,5,22),range('hills','Hills',4,2,6),
    range('curve','Contour curve',62,0,100,'%'),range('water','Flooded paddies',72,0,100,'%'),
    range('mist','Valley mist',50,0,100,'%'),toggle('reflect','Sky reflections')]),
  design('icebergs','Icebergs','Landscape','Arctic',417305,8,[
    range('count','Icebergs',3,1,7),range('size','Iceberg size',100,55,140,'%'),
    range('waterline','Waterline height',58,38,74,'%'),range('depth','Water clarity',60,0,100,'%'),
    range('facets','Ice facets',6,3,14),toggle('floes','Ice floes')]),
  design('lighthouse','Lighthouse','Landscape','Beacon',318274,12,[
    range('beam','Beam angle',35,-45,60,'°'),range('reach','Beam reach',60,10,100,'%'),
    range('haze','Haze',55,0,100,'%'),range('waves','Swell',55,0,100,'%'),
    range('height','Cliff height',55,15,100,'%'),starsOn]),
  design('lavender','Lavender Fields','Landscape','Lavender',702417,14,[
    range('rows','Rows',7,3,16),range('horizon','Horizon height',60,40,78,'%'),
    range('curve','Field curve',35,0,100,'%'),range('bloom','Flower texture',60,0,100,'%'),
    range('sun','Sun size',70,0,160),toggle('tree','Lone tree')]),
  design('coral','Coral Reef','Nature','Reef',512408,9,[
    range('fans','Sea fans',4,1,9),range('branch','Branching',80,0,100,'%'),
    range('depth','Water haze',55,0,100,'%'),range('rays','Light rays',60,0,100,'%'),
    range('fish','Fish',18,0,48),toggle('bubbles','Bubbles')]),
  design('peacock','Peacock Feathers','Nature','Peacock',318502,9,[
    range('count','Feathers',34,8,70),range('size','Eye size',100,60,150,'%'),
    range('barbs','Barb density',62,10,100,'%'),range('spread','Fan spread',115,50,180,'°'),
    range('shine','Iridescence',60,0,100,'%'),toggle('shaft','Central shafts')]),
  design('nautilus','Nautilus','Nature','Nacre',418263,9,[
    range('chambers','Chambers',12,6,24),range('growth','Spiral growth',45,0,100,'%'),
    range('size','Shell size',100,55,140,'%'),range('tilt','Rotation',0,-150,150,'°'),
    range('pearl','Pearl sheen',60,0,100,'%'),toggle('guides','Spiral guides',false)]),
  design('dandelion','Dandelion Seeds','Nature','Meadowlight',503118,12,[
    range('heads','Seed heads',3,1,6),range('size','Head size',100,55,140,'%'),
    range('seeds','Drifting seeds',30,0,80),range('wind','Wind angle',15,-30,45,'°'),
    range('fluff','Filament density',70,20,100,'%'),toggle('bokeh','Background bokeh')]),
  design('bamboo','Bamboo Grove','Nature','Bamboo',147256,12,[
    range('stalks','Stalks',12,5,24),range('layers','Depth layers',4,2,7),
    range('leaves','Leaves',70,0,100,'%'),range('lean','Sway',6,-20,20,'°'),
    range('fog','Mist',55,0,100,'%'),toggle('rays','Light shafts')]),
  design('azulejo','Azulejo Tiles','Pattern','Azulejo',141421,9,[
    range('size','Tile size',256,128,420),range('detail','Motif detail',3,0,5),
    range('stroke','Brush weight',2.5,.5,5,'',.5),range('glaze','Glaze variation',50,0,100,'%'),
    range('grout','Grout width',5,0,16),toggle('wear','Worn edges',false)]),
  design('girih','Star Lattice','Pattern','Zellige',226367,9,[
    range('size','Pattern scale',250,150,440),range('points','Star points',10,6,12,'',2),
    range('band','Strap width',36,15,75,'%'),range('angle','Contact angle',72,40,80,'°'),
    range('tilt','Rotation',0,-45,45,'°'),toggle('weave','Interlace')]),
  design('parquet','Herringbone','Pattern','Oak',318407,12,[
    range('size','Plank length',300,140,520),range('ratio','Plank width',22,12,40,'%'),
    range('angle','Rotation',0,-90,90,'°'),range('variation','Tone variation',55,0,100,'%'),
    range('light','Window light',70,0,100,'%'),toggle('chevron','Chevron cut',false)]),
  design('quilt','Patchwork Quilt','Pattern','Calico',404,12,[
    range('size','Block size',300,150,420),range('variety','Block variety',40,0,100,'%'),
    range('prints','Fabric prints',62,0,100,'%'),range('puff','Padding',58,0,100,'%'),
    range('tilt','Rotation',-8,-45,45,'°'),toggle('stitches','Stitching')]),
  design('shibori','Shibori','Pattern','Indigo',712604,10,[
    range('style','Technique',2,1,3),range('size','Fold size',160,70,300),
    range('bleed','Dye bleed',42,0,100,'%'),range('angle','Angle',0,-45,45,'°'),
    range('depth','Dye depth',78,30,100,'%'),toggle('weave','Cloth texture')]),
  design('penrose','Penrose Tiling','Geometric','Mineral',711097,7,[
    range('size','Tile size',100,40,180),range('tilt','Rotation',0,-30,30,'°'),
    range('shade','Orientation shading',45,0,100,'%'),range('gap','Line width',2,0,10,'',.5),
    range('focus','Centre offset',40,0,100,'%'),toggle('arcs','Arc markings',false)]),
  design('moire','Moiré','Geometric','Silver',489853,6,[
    range('spacing','Line spacing',18,10,36),range('twist','Twist',27,0,100,'%'),
    range('offset','Centre offset',30,0,100,'%'),range('weight','Line weight',40,10,90,'%'),
    range('layers','Layers',2,2,3),toggle('circles','Concentric circles')]),
  design('strings','String Art','Geometric','Loom',656597,7,[
    range('pins','Pins',200,48,360,'',4),range('factor','Multiplier',3,2,9),
    range('figures','Figures',4,1,6),range('weight','Thread weight',1.5,.6,3,'',.1),
    range('tilt','Rotation',0,-45,45,'°'),toggle('nails','Show pins')]),
  design('prism','Prism Light','Geometric','Spectrum',545140,8,[
  range('angle','Beam angle',12,6,22,'°'),range('spread','Dispersion',62,10,100,'%'),
  range('size','Prism size',430,280,620),range('glow','Glow',55,0,100,'%'),
  range('dust','Dust motes',45,0,100,'%'),toggle('floor','Floor reflection')]),
  design('smoke','Smoke Plumes','Abstract','Incense',160816,8,[
    range('plumes','Plumes',3,1,5),range('curl','Curl',62,0,100,'%'),
    range('rise','Rise height',90,50,100,'%'),range('wisps','Strands',70,16,150),
    range('spread','Spread',60,0,100,'%'),toggle('glow','Glow')]),
  design('watercolor','Watercolor','Abstract','Wash',711097,12,[
    range('washes','Washes',6,3,14),range('layers','Glaze layers',2,1,5),
    range('bleed','Edge softness',25,0,100,'%'),range('granulation','Granulation',40,0,100,'%'),
    range('paper','Paper texture',32,0,100,'%'),toggle('blooms','Blooms')]),
  design('lights','Light Painting','Abstract','Afterglow',545140,8,[
    range('trails','Trails',3,1,6),range('loops','Loop complexity',45,0,100,'%'),
    range('width','Trail width',3.5,1.5,9,'',.1),range('glow','Glow',60,0,100,'%'),
    range('decay','Fade',50,0,100,'%'),toggle('sparks','Sparks')]),
  design('brush','Brushstrokes','Abstract','Impasto',213154,9,[
    range('strokes','Strokes',90,20,200),range('size','Brush width',120,40,240),
    range('length','Stroke length',520,160,1100),range('flow','Direction coherence',72,0,100,'%'),
    range('bristles','Bristle texture',65,0,100,'%'),toggle('canvas','Canvas texture')]),
  design('maze','Colorful Maze','Pattern','Arcade',815273,6,[
  choice('layout','Color layout',0,['Patches','Random','Hilbert curve','Gradient','Rings','By path']),
  range('path','Path width',16,8,40),range('wall','Wall width',25,10,44),
  range('round','Corner roundness',0,0,100,'%'),range('runs','Corridor length',75,0,100,'%'),
  toggle('islands','Square islands')]),
  design('sconces','Wall Lights','Pattern','Lamplight',264470,9,[
  range('lights','Number of lights',3,1,6),range('brick','Brick size',40,26,72),
  range('spread','Beam width',32,0,100,'%'),range('glow','Light strength',65,0,100,'%'),
  range('depth','Mortar depth',60,0,100,'%'),choice('style','Fixture',0,['Box','Up and down','Globe'])]),
  design('twinkle','Whimsical Stars','Space','Lullaby',318204,8,[
  range('size','Star size',100,50,160,'%'),range('count','Number of stars',24,6,60),
  range('wash','Background color',60,0,100,'%'),range('dots','Little dots',60,0,200),
  range('glow','Star glow',60,0,100,'%'),toggle('moon','Crescent moon',false)]),
  design('library','Library','Pattern','Mahogany',670914,10,[
  range('colors','Book colorfulness',45,0,100,'%'),range('size','Book size',100,60,160,'%'),
  range('cobbled','Cobbled together',35,0,100,'%'),choice('lamps','Light style',0,['Candles','Lanterns','Lamps','Mixed']),
  range('count','Number of lights',5,1,10),range('warmth','Light warmth',60,0,100,'%')]),
  design('allcolors','All The Colors','Fractal','Pastel',42,0,[
  choice('tint','Colors',0,['Pastel','Every color','Palette']),range('shift','Hue shift',0,-180,180,'°'),
  range('x','Origin across',33,0,100,'%'),range('y','Origin down',33,0,100,'%'),
  choice('detail','Detail',2,['Coarse','Medium','Fine']),toggle('reverse','Reverse hue order',false)])
];
