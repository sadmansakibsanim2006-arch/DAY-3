const reasons = [

"1.Because your smile can brighten even my worst day. 😊",

"2.Because talking to you always feels like home. 🏡",

"3.Because you make ordinary moments feel special. ✨",

"4.Because your kindness inspires me every day. 🤍",

"5.Because I love dreaming about our future together. 🌸",

"6.Because even from far away, you make me feel close. 💙",

"7.Because your voice makes my heart feel calm. 🎵",

"8.Because every surprise for you makes me happier than you know. 🎁",

"9.Because loving you is the easiest thing I've ever done. ❤️",

"10.Because... you're you. And that's more than enough for me. ☁️"

];

let index = -1;

const reason = document.getElementById("reason");
const button = document.getElementById("nextBtn");
const counter = document.getElementById("counter");
const fill = document.getElementById("fill");

button.addEventListener("click", () => {

    index++;

    if(index < reasons.length){

        reason.style.opacity = 0;

        setTimeout(()=>{

            reason.innerHTML = reasons[index];

            reason.style.opacity = 1;

        },200);

        counter.innerHTML = `${index+1} / ${reasons.length}`;

        fill.style.width = `${((index+1)/reasons.length)*100}%`;

        if(index === reasons.length-1){

            button.innerHTML="🫂 One Last Surprise";

        }

    }

    else{

        document.querySelector(".card").innerHTML=`

        <p class="day">☁️ DAY 3 COMPLETE</p>

        <h1>Virtual Hug 🤍</h1>
        <img src="hug.png" class="hug-image" alt="Hug">

        <p style="font-size:20px;line-height:2;color:#2b5876;">

        Close your eyes for 10 seconds...

        <br>

        Imagine I'm standing in front of you.

        <br>

        Holding each other like yesterday evening...

        <br>

        And giving you the biggest hug. 🫂

        <br>

        Distance is temporary,

        but my love for you isn't.

        <br>

        ❤️

        <br>

        See you tomorrow...

        Day 4 is waiting. 🌸
        <br>
        THANK YOU SO MUCH FOR YESTERDAY EVENING..
        UNFORGETTABLE MOMENTS💋
        <br>
        I LOVE YOU SO MUCH DIGHI🫀

        </p>

        `;

    }

});
