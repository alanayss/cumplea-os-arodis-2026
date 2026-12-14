
const phrases = [
    "Nunca olvides lo increíble que eres. ♡",

    "El mundo es un poquito más bonito porque estás en él.",

    "Mereces cosas tan bonitas como las que eres capaz de ofrecer.",

    "Ojalá la vida te sorprenda siempre con motivos para sonreír.",

    "Hay personas que simplemente hacen más agradable coincidir con ellas. Tú eres una de ellas.",

    "No tienes que ser perfecta para ser alguien extraordinaria.",

    "Espero que nunca te falten abrazos, aventuras y personas que te quieran.",

    "Que nunca pierdas esa esencia que te hace ser tú.",

    "Si alguna vez olvidas cuánto vales, aquí tienes un recordatorio: vales muchísimo.",

    "Me alegra que nuestros caminos hayan coincidido.",

    "Ojalá pudiera regalarte un poquito de toda la felicidad que mereces.",

    "Que este nuevo año de vida esté lleno de momentos que quieras guardar para siempre.",

    "Eres de esas personas que uno agradece haber conocido.",

    "Nunca dudes de lo especial que eres. 💜",

    "Un abrazo a la distancia, de alguien que te tiene mucho cariño."
];

const phraseElement = document.getElementById("phrase");
const button = document.getElementById("phraseButton");

let previousIndex = -1;

button.addEventListener("click", () => {

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * phrases.length);
    } while (randomIndex === previousIndex);

    previousIndex = randomIndex;

    phraseElement.style.opacity = "0";

    setTimeout(() => {
        phraseElement.textContent = phrases[randomIndex];
        phraseElement.style.opacity = "1";
    }, 300);

});