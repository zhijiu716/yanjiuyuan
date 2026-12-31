const log=s=>document.querySelector('pre').textContent+=s+'\n'
log(location.protocol+' WebGL2 '+!!document.createElement('canvas').getContext('webgl2'))
document.querySelector('button').onclick=async()=>{
 const audio=new Audio('./tone.mp3')
 audio.play().then(()=>log('MP3 OK'),()=>log('MP3 FAIL'))
 try{const r=await fetch('./triangle.glb');const b=new DataView(await r.arrayBuffer())
 if(!r.ok||b.getUint32(0)!==0x676c5446||b.getUint32(8,true)!==b.byteLength)throw Error()
 log('GLB OK '+b.byteLength)}catch{log('GLB FAIL')}
 log('片段 '+(location.hash==='#check'?'OK':'请在链接末尾添加 #check'))
}