const fs = require('node:fs')

const playlist = ["Joji-Nitrous.mp3","Joji-Yeah Right.mp3","Joji-Sanctuary.mp3","Joji-Slow Dancing In The Dark.mp3","Joji-Tick-Tock.mp3","tofubeats-fallin.mp3", "tofubeats-taxi.mp3","tofubeats-I Can Feel It.mp3","tofubeats-Lonely Nights.mp3","tofubeats-Nirvana.mp3",
    "New Jeans-Cookie.mp3","New Jeans-OMG.mp3","New Jeans-Ditto.mp3","New Jeans-Super Shy.mp3","New Jeans-How Sweet.mp3"]

async function createPlaylist (playlist){
    try {
        playlist.forEach(song => {
            fs.appendFile(song,song,(err)=>{
                if(err == null){
                    console.log("Lagu Berhasil Ditambahkan!!")
                }
            })
        });
    } catch (err) {
        throw err
    }
}

createPlaylist(playlist)