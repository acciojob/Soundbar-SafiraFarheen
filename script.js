//your JS code here. If required.
const buttons = document.querySelectorAll(".btn");
const stopBtn=document.querySelector(".stop");
let currentAudio=null;

function stopSounds(){
	if(currentAudio){
		currentAudio.pause();
		currentAudio.currentTime=0;
	}
}

buttons.forEach((btn)=>{
	btn.addEventListener("click",()=>{
		stopSounds();
		const soundName=btn.textContent.trim();
		currentAudio=new Audio(`sounds/${soundName}.mp3`);
		currentAudio.play();
	});
});
stopBtn.addEventListener("click", stopSounds);

