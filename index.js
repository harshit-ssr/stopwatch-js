const laps = document.getElementById("laps");
const display = document.getElementById("display");
let timer = null;
let startTime = 0;
let isRunning = false;
let elapsedTime = 0;
let lapRecorder ;
function start(){
    if(!isRunning){
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update, 10);
        isRunning = true;
        console.log(timer);
        lapRecorder = Date.now() - startTime;
        lapRecorder = Number(lapRecorder);
    }
 }

 function stop(){
   if(isRunning){
      clearInterval(timer);
      elapsedTime = Date.now() - startTime;
      lapRecorder = elapsedTime;
      lapRecorder = Number(lapRecorder);
      console.log(elapsedTime);
      isRunning = false;
   }
 }

 function reset(){
   clearInterval(timer);
   startTime = 0;
   isRunning = false;
   elapsedTime = 0;
   display.textContent = "00:00:00:00";
   laps.textContent = "00:00:00:00";
 }

 function lap(){
   lapRecorder = Date.now() - startTime;
   lapRecorder = Number(lapRecorder);
   let hour = Math.floor(elapsedTime / (1000 * 60 * 60));
   let minutes = Math.floor(elapsedTime / (1000 * 60 ) %60);
   let seconds = Math.floor(elapsedTime / 1000) %60;
   let miliseconds = Math.floor(elapsedTime % 1000 /10);
   
  hour = String(hour).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");
  miliseconds = String(miliseconds).padStart(2, "0");

  laps.textContent += `${hour}:${minutes}:${seconds}:${miliseconds}`+"\n";
   clearInterval(timer);
   startTime = 0;
   isRunning = false;
   elapsedTime = 0;
   display.textContent = "00:00:00:00";
   if(!isRunning){
      startTime = Date.now() - elapsedTime;
      timer = setInterval(update, 10);
      isRunning = true;
      console.log(timer);
  }
 }

 function update(){
    const currentTime =Date.now();
    elapsedTime = currentTime - startTime;
     let hour = Math.floor(elapsedTime / (1000 * 60 * 60));
     let minutes = Math.floor(elapsedTime / (1000 * 60 ) %60);
     let seconds = Math.floor(elapsedTime / 1000) %60;
     let miliseconds = Math.floor(elapsedTime % 1000 /10);
     
    hour = String(hour).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    miliseconds = String(miliseconds).padStart(2, "0");

    display.textContent = `${hour}:${minutes}:${seconds}:${miliseconds}`;
 }