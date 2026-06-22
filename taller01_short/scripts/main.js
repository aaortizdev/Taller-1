
"use strict";


// Plantilla para cada canción:
let card_song = `<article class="song-card">
    <div class="cover">
        <img src="https://i.ytimg.com/vi/V9PVRfjEBTI/maxresdefault.jpg"
            alt="Portada: Billie Eilish - BIRDS OF A FEATHER (Official Music Video)">
        <span class="badge">3:51:00</span>
    </div>
    <div class="content">
        <h2 class="title">Billie Eilish - BIRDS OF A FEATHER (Official Music Video)</h2>
        <div class="meta">558,329,099 vistas</div>
        <div class="footer">
            <span class="channel">Canal: <a href="https://www.youtube.com/channel/UCDGmojLIoWpXok597xYo8cg"
                    target="_blank" rel="noopener noreferrer">Billie Eilish</a></span>
        </div>
    </div>
</article>`

// Formateador de números
let formatter = new Intl.NumberFormat('en-US');

// Ejemplo de uso:
// let views_witoutformat = 2536628;


// let views_withformat= formatter.format(views_witoutformat); 
// Valor de views_withformat: "2,536,628"


const showData = (url) => {
    const result =await fetch("https://raw.githubusercontent.com/DATA-DAWM/Datos/refs/heads/main/Youtube/only_songs.json");
    try{
        if(result.success){
            let container = document.getElementById("songs-grid");
            container.innerHTML = '';

            let products = result.body.slice(0,12);

            let categoriesXML = result.body;
            let categories = categoriesXML.getElementsByTagName("category");

            for (let category of categories) {
                let categoryHTML = `<option value="[TITLE]">[VIEW][DURATION][THUMBNAIL][CHANNEL][URL]</option>`;
                
                let title = category.getElementsByTagName("title")[0].textContent;
                let view_count = category.getElementsByTagName("view_count")[0].textContent;
                let duration = category.getElementsByTagName("duration_string")[0].textContent;
                let thumbnail = category.getElementsByTagName("thumbnail")[0].textContent;
                let channel = category.getElementsByTagName("channel")[0].textContent;
                let channel_url = category.getElementsByTagName("channel_url")[0].textContent;

                categoryHTML = categoryHTML.replaceAll("[TITLE]", title)
                categoryHTML = categoryHTML.replaceAll("[VIEW]", view_count);
                categoryHTML = categoryHTML.replaceAll("[DURATION]", duration_string);
                categoryHTML = categoryHTML.replaceAll("[THUMBNAIL]", thumbnail);
                categoryHTML = categoryHTML.replaceAll("[CHANNEL]", channel);
                categoryHTML = categoryHTML.replaceAll("[URL]", channel_url);


                container.innerHTML += categoryHTML;
            }

        }else{
            alert(result.body);
        }

    }catch(error){
        error(result.body);
    }
};

(() => {
    showData();
})();