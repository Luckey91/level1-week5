const submitButton = document.querySelector("#submitButton")
const capturePhoto = document.querySelector("#capturePhoto")

let showDetails=false;

function getcapturePhoto(isDetailed) {
    if (isDetailed) {
return "Looks Great!"
    } else { 
        return "Make sure the backgrounds you use contrast well with the colorway of the shoe. Try taking photos outside in natural sunshine or use the shoe box as a prop to show off the style of the shoe.";
    }
 }

function handleSubmitClick() {
showDetails = !showDetails;
capturePhoto.textContent = getcapturePhoto(showDetails);

if (showDetails) {
submitButton.textContent = "Show Summary"
} else {
submitButton.textContent = "Show Details"
}
}

submitButton.addEventListener("click",handleSubmitClick);