const servers = {
iceServers:[
{urls:"stun:stun.l.google.com:19302"}
]
}

let pc = new RTCPeerConnection(servers)

const localVideo=document.getElementById("localVideo")
const remoteVideo=document.getElementById("remoteVideo")

navigator.mediaDevices.getUserMedia({
video:true,
audio:true
}).then(stream=>{

localVideo.srcObject=stream

stream.getTracks().forEach(track=>{
pc.addTrack(track,stream)
})

})

pc.ontrack = event => {
remoteVideo.srcObject = event.streams[0]
}

const movie=document.getElementById("movie")

document.getElementById("playBtn").onclick=()=>{
movie.play()
sendSync("play",movie.currentTime)
}

document.getElementById("pauseBtn").onclick=()=>{
movie.pause()
sendSync("pause",movie.currentTime)
}

function sendSync(type,time){

console.log(type,time)

}