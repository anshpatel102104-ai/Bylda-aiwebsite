// The two parts of the moving waveform represent the buyer and the rep.
// The coaching slide brings both halves into alignment.
function signal(canvas, slide, t){
 const c=canvas.getContext('2d')
 const tau=Math.PI*2
 const focus=[.51,.37,.6,.66][slide]
 c.clearRect(0,0,1200,590)
 c.save();c.translate(600,533);c.scale(1,.075)
 const shadow=c.createRadialGradient(0,0,2,0,0,572)
 shadow.addColorStop(0,'#42201f48');shadow.addColorStop(.7,'#42201f14');shadow.addColorStop(1,'#42201f00')
 c.fillStyle=shadow;c.fillRect(-580,-580,1160,1160);c.restore()
 for(let i=0;i<=86;i++){
  const u=i/86,phase=t*.95,side=u<focus
  const shape=Math.sin(Math.PI*u)**.7
  const center=255+shape*(37*Math.sin(tau*u+phase*.58)+30*Math.sin(tau*2*u-phase*.35))
  const swell=Math.pow(.5+.5*Math.cos(tau*(u*2.04-.46)+.57*Math.sin(phase)),1.3)
  const ry=43+shape*(32+155*swell+12*Math.cos(phase+u*11))
  const rx=ry*(.43+.12*Math.sin(u*tau+phase*.48))
  const twist=-.25+.47*Math.cos(u*tau*1.43-phase*.32)
  const x=78+u*1044
  c.save()
  c.translate(x,center);c.rotate(twist);c.scale(rx,ry)
  const fill=c.createLinearGradient(-.65,-1,.28,1)
  const colors=side?['#d97e8b','#b33649','#8e1529','#4e0513','#72101e','#bd3d51']:['#918c86','#524d4b','#2a2726','#100e0d','#211c1a','#514b47']
  ;[0,.14,.32,.63,.86,1].forEach((pos,j)=>fill.addColorStop(pos,colors[j]))
  const rim=c.createLinearGradient(0,-1,.5,1)
  rim.addColorStop(0,'#ffffffcc');rim.addColorStop(.33,'#ffffff6b');rim.addColorStop(.56,'#ffffff1a');rim.addColorStop(.92,'#ffffff88')
  c.beginPath();c.arc(0,0,1,0,tau);c.fillStyle=fill;c.fill();c.lineWidth=.014;c.strokeStyle=rim;c.stroke()
  c.restore()
 }
}
