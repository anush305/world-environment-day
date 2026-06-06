let today = new Date();
let currentYear = today.getFullYear();
let mainText = '';
let greeting = 'Happy World Enviroment Day!';

let worldEnviromentDayDate = new Date(currentYear, 5, 5);
worldEnviromentDayDate.setHours(0, 0, 0, 0);
today.setHours(0, 0, 0, 0);

const milliSecPerDay = 1000 * 60 * 60 * 24;

// If it is World Environment Day today, show greeting
if (today.getTime() == worldEnviromentDayDate.getTime()) {
    mainText = greeting;
    document.getElementById('banner-text').innerHTML = greeting;
    document.getElementById('theme').innerText = 'Inspired by Nature. For Climate. For Our Future.';
    document.getElementById('hashtag').innerText = '#NowForClimate';
}

else {
    // World Environment Day is yet to come
    if (today < worldEnviromentDayDate) {
        const daysToGo = getDateDifferenceInDays(worldEnviromentDayDate, today);
        if (daysToGo == 1)
            mainText = 'World Environment Day is tomorrow - On June 5';
        else
            mainText = 'World Environment Day is ' + daysToGo + ' days away - On June 5';
    } else { // WED is over
        const daysPast = getDateDifferenceInDays(today, worldEnviromentDayDate);
        if (daysPast == 1)
            mainText = 'World Environment Day was yesterday - On June 5';
        else if (daysPast > 1 && daysPast <= 30)
            mainText = 'World Environment Day was ' + daysPast + ' days back - On June 5';
        else { /*if (daysPast > 30) */
            let nextYearsWEDDate = new Date(currentYear + 1, 5, 5);
            nextYearsWEDDate.setHours(0, 0, 0, 0);
            let daysToGo = getDateDifferenceInDays(nextYearsWEDDate, today);
            mainText = 'World Environment Day is ' + daysToGo + ' days away - On June 5, ' + (currentYear + 1);
        }
    }
    document.getElementById('banner-text').innerHTML = mainText;
}

function getDateDifferenceInDays(givenDate, targetDate) {
    let diffInDays = Math.abs(Math.ceil((givenDate - targetDate) / milliSecPerDay));
    return diffInDays;
}

document.getElementById('theme').innerText = 'Inspired by Nature. For Climate. For Our Future.';
document.getElementById('hashtag').innerText = '#NowForClimate';

// console.log(mainText);