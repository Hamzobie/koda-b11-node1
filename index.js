const fs = require('node:fs')
const path = require("node:path")

const playlist = ["Joji-Nitrous.mp3","Joji-Yeah Right.mp3","Joji-Sanctuary.mp3","Joji-Slow Dancing In The Dark.mp3","Joji-Tick-Tock.mp3",
    "tofubeats-fallin.mp3", "tofubeats-taxi.mp3","tofubeats-I Can Feel It.mp3","tofubeats-Lonely Nights.mp3","tofubeats-Nirvana.mp3",
    "New Jeans-Cookie.mp3","New Jeans-OMG.mp3","New Jeans-Ditto.mp3","New Jeans-Super Shy.mp3","New Jeans-How Sweet.mp3"]


const createPlaylist=(playlist)=>{
    const dir  = "My Playlist"
    fs.mkdir(dir,(err)=>{
        if(err == null){
            console.log("Playlist berhasil dibuat")
        }
    })
    playlist.forEach(song => {
    fs.appendFile(path.join(dir,song),song,(err)=>{
        if(err==null){
            console.log("Lagu Berhasil Ditambahkan!!")
        }
    })
    });
}

createPlaylist(playlist)

