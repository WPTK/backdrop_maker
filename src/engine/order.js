// The newest collection is spread through the gallery; the New filter shows it.
const newIds=new Set(newestDesigns.map(d=>d.id));
const sequence=('buddha maze harbor sconces marble twinkle mandel library allcolors jelly julia ridges honey flame rosette apollo silk forest dragon synth canopy facets galaxy blackhole coast comet aurora circuits moonscape deco canyon chart terraces koi bokeh icebergs contours lighthouse cubes garden lavender lunar coral lava trails peacock dunes nautilus wind balloons dandelion dots bamboo eclipse plaid azulejo orbits girih wave parquet fern mosaic quilt storm shibori truchet bloom penrose kaleido moire snow paper strings phases prism chips glass smoke warp watercolor rings bauhaus lights weave brush solid').split(' ');
const catalog=Object.fromEntries([...designs,...moreDesigns,...newestDesigns].map(d=>[d.id,d]));
designs.splice(0,designs.length,...sequence.map(id=>catalog[id]));

const byId=Object.fromEntries(designs.map(d=>[d.id,d]));
function defaultState(d) {
  return {id:d.id,seed:d.seed,colors:[...palettes[d.palette]],values:Object.fromEntries(d.controls.map(c=>[c.id,c.init])),brightness:100,intensity:100,grain:d.grain,subdued:false,darkText:false};
}

