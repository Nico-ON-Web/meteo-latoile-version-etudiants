let datetime = document.querySelector(".datetime")
// je demande a ma machine la date du jour et l'heure
let D = new Date()
let date = D.toLocaleDateString()
let heure = D.toLocaleTimeString()

datetime.innerHTML =`<h2>${date}</h2>
                <h3>${heure}</h3>`



// on va aller interroger l'api : 
let url ="https://api.open-meteo.com/v1/forecast?latitude=45.42774742145758&longitude=4.40197872650626&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,weather_code"

fetch(url)
.then(rep=>{return rep.json()})
.then(data=>{
    console.log(data)
    // affichele temps du jour
    afficheToday(data.current)
    // change le background du body
    weatherBg(data.current.weather_code)
    // afficher les cartes de la meteo des autres jour
    afficherLaMeteoDesJoursSuivants(data.daily)
})


//role : affiche le temps qu'il fait aujourd'hui
//parametre : un objet, current , les infos du tempsqu'il fait actuellement
// retour: rien
function afficheToday(patate){
    // je recupere la div qui a la classe css current
    let div = document.querySelector(".current")
    // je construit mon petit bout de template
    let template = `<div class="picto-weather picto-${weatherAnalysis(patate.weather_code)}"></div>
                <p class="tmax">${patate.temperature_2m}°C</p>`
    // j'inecte le template dans la div
    div.innerHTML = template
}


// role : Transforme un code de temps en "mot"
// parametre : le code numerique
// retour : le mot correcpondant
function weatherAnalysis(code){
	
	if(code == 0){
		// clear sky
		return "sun"
	}else if(code >=1 && code < 45 ){
		// partialy cloudy
		return "suncloud"
	}else if(code >=45 && code < 61){
		// foggy & cloudy
		return "cloud"
	}else if((code >=61 && code < 71) ||(code >=80 && code < 85) ){
		// Rainy
		return "rain"
	}else if((code >=71 && code < 77) || (code>= 85 && code<95 )){
		// snow
		return "snow"
	}else if(code>95){
		// thunder
		return "thunder"
	}else{
		return "coucou"
	}
}


// ROle: Donner la bonne classe CSS au body en fonction du temps qu'il fait actuellement
// parametre: code, le code du temps qu'il fait
// retour : rien 

function weatherBg(code){
    // je reconstruit le nom de la classe CSS
    let classeCSS = `bg-weather-${weatherAnalysis(code)}`
    // bg-weath-
    // je la donne au body 
    document.querySelector("body").classList.add(classeCSS)
}


function afficherLaMeteoDesJoursSuivants(daily){
    // Daily est un objet avec des clés temperature_2m_max, tempetature_2m_min, weather_code, et time, il faut a chaque fois que je prenne la meme position dans les tableau pour afficher les petites cartes de demain, apres demain etc...
    // je vais chercher la zone dans laquelle injecter les petites carte
    let div = document.querySelector(".carousel-daily-container")
    // pour chaque element des tableaux : 
    for(let i=0; i<=6; i++){
        // je reconstruit le bout de template
        // je l'injecte dans la div
        let template = `<div class="dayly-weather">
                    <h4>${daily.time[i]}</h4>
                    <div class="minipicto minipicto-${weatherAnalysis(daily.weather_code[i])}"></div>
                    <h3 class="tmax">${daily.temperature_2m_max[i]}°C</h3>
                    <h3 class="tmin">${daily.temperature_2m_min[i]}°C</h3>  
                </div>`
        // j'affiche chaque petite carte dans la bonne div
        div.innerHTML += template
    }
}