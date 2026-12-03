const submitButton = document.querySelector("#submitButton")
const colorwayInfo = document.querySelector("#colorwayInfo")
const sizeInfo = document.querySelector("#sizeInfo")

let showDetails=false;

function getColorwayInfo(isDetailed) {
    if (isDetailed) {
return "This Is It"
    } else { 
        return "Sometimes it's hard to decide; so the best way to narrow down the options is to think of your favorite colorway or which retro catches your eye. Maybe it's the classic Chicago Bulls 11s red, black, and white? How about the Phoenix Suns 8s purple, organge, and black?";
    }
 }

function handleSubmitClick() {
showDetails = !showDetails;
colorwayInfo.textContent = getColorwayInfo(showDetails);

if (showDetails) {
submitButton.textContent = "Show Summary"
} else {
submitButton.textContent = "Show Details"
}
}


submitButton.addEventListener("click",handleSubmitClick);