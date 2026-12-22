// Build a 1200 x 630 indexed PNG using only Worker APIs.
async function card(amount){
 const glyphs={
  '0':'75557','1':'26227','2':'71747','3':'71717','4':'55711','5':'74717','6':'74757','7':'71111','8':'75757','9':'75717',
  '$':'37635',T:'72222',O:'75557',K:'55655',E:'74747',N:'57775',R:'65655',I:'72227',M:'57755',A:'25755',L:'44447',S:'74717',V:'55552',G:'74557',Y:'55222',U:'55557',C:'74447'
 }
 const pixels=new Uint8Array(1201*630)
 function line(str,y,size,color){
  let x=600-(str.length*4-1)*size/2
  for(const c of str){
   for(let row=0;row<5;row++)for(let col=0;col<3;col++){
    if(Number(glyphs[c]?.[row])&(4>>col)){
     for(let k=0;k<size;k++){
      const p=1201*(y+row*size+k)+x+col*size+1
      pixels.fill(color,p,p+size)
     }
    }
   }
   x+=size*4
  }
 }
 line('TOKENTRIM',90,12,1)
 const price='$'+Math.round(amount)
 line(price,220,Math.min(38,Math.floor(1080/(8*price.length))*2),2)
 line('ANNUAL SAVINGS',490,12,1)
 const u32=n=>new Uint8Array([n>>>24,n>>>16,n>>>8,n])
 function chunk(type,data){
  const name=new TextEncoder().encode(type)
  let crc=-1
  for(const bytes of [name,data])for(const b of bytes){
   crc^=b
   for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  return [u32(data.length),name,data,u32(~crc)]
 }
 const compressed=new Uint8Array(await new Response(new Blob([pixels]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer())
 return new Response(new Blob([new Uint8Array([137,80,78,71,13,10,26,10]),
 ...chunk('IHDR',new Uint8Array([...u32(1200),...u32(630),8,3,0,0,0])),
 ...chunk('PLTE',new Uint8Array([16,62,51,255,255,255,193,246,140])),
 ...chunk('IDAT',compressed),...chunk('IEND',new Uint8Array())]),{headers:{'Content-Type':'image/png','Cache-Control':'public,max-age=3600'}})
}
