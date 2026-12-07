const fs = require('node:fs');
const path = require("node:path");

// const playlist = ["Joji-Nitrous.mp3","Joji-Yeah Right.mp3",
//      "Joji-Sanctuary.mp3","Joji-Slow Dancing In The Dark.mp3","Joji-Tick-Tock.mp3",
//      "tofubeats-fallin.mp3", "tofubeats-taxi.mp3","tofubeats-I Can Feel It.mp3",
//      "tofubeats-Lonely Nights.mp3","tofubeats-Nirvana.mp3","New Jeans-Cookie.mp3",
//      "New Jeans-OMG.mp3","New Jeans-Ditto.mp3","New Jeans-Super Shy.mp3",
//      "New Jeans-How Sweet.mp3"]

const topSongs = [
    {
        artist : "Joji", 
        song :["Nitrous","Yeah Right","Sanctuary","Slow Dancing In The Dark","Tick-Tock"]
    }
    ,{
        artist : "tofubeats", 
        song : ["fallin","taxi","I Can Feel It","Lonely Nights","Nirvana"]
    }
    ,{
        artist : "New Jeans", 
        song : ["Cookie","OMG","Ditto","Super Shy","How Sweet"]
    }
];

const createPlaylist=(playlist)=>{
    const dir  = "My Playlist"
    fs.mkdir(dir,(err)=>{
        if(err == null){
            console.log("Playlist berhasil dibuat")
        }
    })
    playlist.forEach(songs => {
        fs.appendFile(path.join(dir,songs),songs,(err)=>{
            if(err==null){
                console.log("Lagu Berhasil Ditambahkan!!"+songs)
            }
        })
    });
}

const newPlaylist = (topSong)=>{
    let newDir = "New Playlist";

    fs.mkdir(newDir,(err)=>{
        if(err == null){
            console.log("Playlist berhasil dibuat");
        }
    });
    topSong.forEach(songs => {
        let {artist,song}=songs;
        newDir = path.join(newDir,artist);

        fs.mkdir(newDir,(err)=>{
            if(err == null){
                console.log("Playlist berhasil dibuat");
            }
        });  
        song.forEach(song=>{
            let music = artist+"-"+song+".mp3";

            fs.appendFile(path.join(newDir,music),music,(err)=>{
                if(err==null){
                    console.log("Lagu Berhasil Ditambahkan!!"+song);
                }
            });
        });
        newDir = "New Playlist";
    });
    
};

// createPlaylist(playlist)
newPlaylist(topSongs);

