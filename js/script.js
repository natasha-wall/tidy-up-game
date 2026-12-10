let levelCompleted = false; //global variable defining the state of the game
let playerName = ""; //global variable that will hold the name 
let chosenAvatar = null; //global variable that will keep the chosen avatar
let voices = []; //global variable for storing loaded voices for mum's speech
let femaleVoice; //global variable that will store a female voice
let mumCheck; //global variable that holds a timer that keeps checking if mum is still talking
let level = $("body").data("level"); //a global variable that contains level number depending on what html page is loaded
let buttonClick = $(".key-press")[0]; //a global variable containing audio for key press sound
let avatarSelect = $(".avatar-select")[0]; //a global variable containing audio for avatar selection
let inBetweenTune = $(".in-between-tune")[0]; //a global variable containing the tune for instructions screen
if (inBetweenTune) { // if the tune is playing then adjust its volume 
    inBetweenTune.volume = 0.2;
};
if (avatarSelect) { 
    avatarSelect.volume = 0.2;
};

function showPlayer() { //user defined function that will display name/avatar
    $(".player-name").text(playerName || "Player"); //displays the value of typed name in the div
    $(".avatar").html('<img src="' + chosenAvatar + '" alt="player avatar">'); //inserts an image element
    //into a div with a coded image path as chosenAvatar
}

$(".avatar-option").on("click", function () { //sound that plays each time user clicks on avatar
    avatarSelect.play();
})

$("#name-input").on("keydown", function () { //sound that plays when user types into input field
    buttonClick.play();
})

const mumsReactions = { //an array of low, medium and high score mum's reactions
    lowScore: ["I see you made a start but got distracted...",
        "Practice makes perfect! I think you should have another go.",
    "Oh dear, I think the mess is winning! Let's try that again!"],
    
    mediumScore: ["Well, you tried....But try harder next time!",
        "Getting better! I can almost see the carpet now",
    "Halfway there! Keep that up and the room will be spotless!"],
    
    highScore: ["Nice job! You got the hang of it!",
        "Finally, I can see the floor!",
    "Wow, well done! Is it even the same bedroom?"]
};

function randomReaction(scoreLevel) { //user defined global function that returns a random reaction from subarray 
    const subArray = mumsReactions[scoreLevel]; // depending on score level (low, medium, high) which is passed as a parameter "scoreLevel"
    const randomIndex = Math.floor(Math.random() * subArray.length); //creating a random index
    return subArray[randomIndex]; //returning a random reaction from the array above
};

function showMumsReaction(levelToCheck, levelPossibleTotal) {//global function that will display mums reaction depending 
    //on the score for the level turned into percentage plus changing her image between happy and angry
   
    let levelScore = Number(localStorage.getItem("level" + levelToCheck + "Score")) || 0;//getting the score from local storage and turning it into integer        
    let percentage = (levelScore * 100) / levelPossibleTotal; //a local variable that will keep the score as a percentage
    let reaction; //the local variable that keeps the random reaction 
    let image; //the local variable that keeps mum's image either happy or angry one
    let talkImage; //the local variable that keeps mum's talking image either happy one or angry one

    //the following conditional statements define the value of the above mentioned variables depending on the score percentage
if (percentage <= 50) { 
    reaction = randomReaction("lowScore");
    image = "images/angry-mum.svg";
    talkImage = "images/angry-mum-talking.svg";

} else if (percentage <= 70) {
    reaction = randomReaction("mediumScore");
    image = "images/mum-happy.svg";
    talkImage = "images/mum-happy-talking.svg";
} else {
    reaction = randomReaction("highScore");
    image = "images/mum-happy.svg";
    talkImage = "images/mum-happy-talking.svg";
    }

    //a local variable containing an object relating to mum's reactions comprising of a random reaction, image and a talking image
    const mumsReactionsObject = {
        reactionsTypes: reaction,
        mumsImage: image,
        talkingImage: talkImage
    }

    //displaying object values in the appropriate html elements
    $(".change-reaction").text(mumsReactionsObject.reactionsTypes).show();
    $(".angry-mother").attr("src", mumsReactionsObject.mumsImage);
    $(".angry-mother-talking").attr("src", mumsReactionsObject.talkingImage);
}




if (level > 1 && localStorage.getItem("backToPocketMoney") !== "yes") { //if the level is 2 or 3 then playerName and chosenAvatar will be retrieved 
    //from chosen ones and saved in local storage
    playerName = localStorage.getItem("playerName") || "Player";
    chosenAvatar = localStorage.getItem("chosenAvatar") || "images/avatar1.png";
    showPlayer(); //displays the stored name and avatar in the divs on consecutive pages
    $("#instructions").hide().delay(100).slideDown(800); //displaying instructions div with a slide down animation

    showMumsReaction(level - 1, $("body").data("prev-total")); //running the function with parameters for (level - 1), because we retrieve the
    //level number from html data value from body of the page and take away 1 because this reaction will pertain the previous level and maximum
    //score is also taken from data of the body on the page

}

let itemsLeft = $(".draggable").length;//number of items left on the floor to drag

//global variables containing audio elements with sounds
let levelAudio = $('.bg-music')[0]; //main theme for the game
let beeps = $('.beeps')[0]; 
let levelPassed = $('.level-passed')[0];
let yeyFireworks = $(".yey-fireworks")[0];

let fireworks = $(".fireworks-animation"); //global variable representing fireworks animation

let score = 0;// a global score variable that adds up throughout the game level
let level1Score; // a global variable that stores level 1 score
let level2Score; // a global variable that stores level 2 score
let level3Score; // a global variable that stores level 3 score
let totalScore; // a global variable that stores total score

const highScores = JSON.parse(localStorage.getItem("highScores")) || []; //creating a global variable highScores - retrieving the string from local storage and
//turning it back to an array

function saveHighScore() { //defining a function that will save the score, name, avatar and game id inside an array "highScores"
    const lastGameId = Date.now(); //a local variable that stores a unique ID number for the last game played
    const playerResult = { // a variable that stores "playerResult" object consisting of total score, name, avatar, game ID
        totalScore: totalScore,
        name: playerName,
        avatar: chosenAvatar,
        gameId: lastGameId
    };
    highScores.push(playerResult); //adding an object to the highScores array
    highScores.sort((a, b) => b.totalScore - a.totalScore); //sorting the array biggest number goes first
    localStorage.setItem("highScores", JSON.stringify(highScores)); //writing highScores array into local storage with a method that turns the array into string so the local storage can store it
    localStorage.setItem("lastGameId", lastGameId); //writing the last game ID into the local storage
};




let payRate = $("#score").data("value"); //pay depends on the preset value on each level page
let counter; //global variable representing timer that will be going down
let clearTimer; //global variable that holds the function that stops the timer

function playSound(selector, speed) { //function that plays sounds with parameters selector and speed 
    let sound = $(selector)[0];
    if (!sound) {
        console.log("Sound not found:", selector);
        return;
    }

    sound.currentTime = 0;
    sound.playbackRate = speed || 1;
    sound.play().catch(function () { });
}

$(".play-again-btn").on("click", function () {//allows to play again with the same name/avatar
    buttonClick.play();
    localStorage.removeItem("level1Score");//removing local storage scores
    localStorage.removeItem("level2Score");
    localStorage.removeItem("level3Score");
    localStorage.removeItem("gameSaved"); //remove game saved note
    localStorage.removeItem("finalReaction"); //remove saved finalReaction object that is used for going back and forth from "pocket money" screen to "leaderboard"

    localStorage.setItem("playAgain", "yes"); //leaves a special note for level 1
    setTimeout(function () {
       window.location.href = "level1.html";//redirecting to starting screen  
    }, 400)           
});

$(".home-btn").on("click", function () { //home button allows to start afresh
    //wiping all player data except leaderboard data
    buttonClick.play();
    localStorage.removeItem("playerName");
    localStorage.removeItem("chosenAvatar");
    localStorage.removeItem("level1Score");
    localStorage.removeItem("level2Score");
    localStorage.removeItem("level3Score");
    localStorage.removeItem("gameSaved");
    localStorage.removeItem("finalReaction");

    setTimeout(function () {
        window.location.href = "level1.html";//redirecting to starting screen 
     }, 400)   

    
});    

if (localStorage.getItem("playAgain") === "yes") { //reading the note from the last screen
    playerName = localStorage.getItem("playerName"); //retrieving player name from local storage
    chosenAvatar = localStorage.getItem("chosenAvatar");
    showPlayer(); //function that places the existing name/avatar into appropriate divs
    $("#intro").hide(); //skips the intro
    $("#instructions").hide().delay(100).slideDown(700); //shows instructions
    inBetweenTune.play();
    $(".music-switch span").text("OFF");
    $(".back-btn").hide();
    localStorage.removeItem("playAgain"); //removes the special note
}

$("#back-from-leaderboard").on("click", function () { //back button that is on leaderboard and takes you back to "pocket money" screen
    buttonClick.play();    
    localStorage.setItem("backToPocketMoney", "yes"); //saving a note when leaving the leaderboard that will be read on "pocket money" screen
    setTimeout(function () {
        window.location.href = "level3.html";
   }, 400)    
     
});

if (localStorage.getItem("backToPocketMoney") === "yes") { //reading the note that we saved and if it's true
    playerName = localStorage.getItem("playerName"); //retrieving player name and avatar from local storage
    chosenAvatar = localStorage.getItem("chosenAvatar");     
    showPlayer(); //displaying player information in appropriate div
    showEarningsBreakdown(); //running the function that will display the earnings breakdown
  
    const saved = JSON.parse(localStorage.getItem("finalReaction"));//retrieving and changing back into object from string finalReaction object
    //that we created and saved to make sure mum's final reaction doesnt change when we are going to leaderboard and then back to "pocket money" screen
    if (saved) { //if variable containing object exists then display the following values from the object
        $(".change-final-reaction").text(saved.text).show();
        $(".angry-mother").attr("src", saved.image); 
        $(".angry-mother-talking").attr("src", saved.talkingImage);
    }
    $("#intro").hide();
    $("#instructions").hide();
    $(".game-screen").hide();
    $("#pocket-money-time").show();
    inBetweenTune.play();
    $(".music-switch span").text("OFF");
    localStorage.removeItem("backToPocketMoney"); //once the note was used and code has run we remove the note from storage
}

$(".top-three-btn").on("click", function () { //button to go to leaderboard
    buttonClick.play();

    if (localStorage.getItem("gameSaved") !== "yes") { //this game hasnt been saved yet
        localStorage.setItem("mostRecentScore", totalScore); //saving total score into local storage
        setStorage();
        saveHighScore();
        localStorage.setItem("gameSaved", "yes"); //leave the note: saved, don't save again when leaving "pocket money screen" to go to "leaderboard"
    }  
    setTimeout(function () {
        window.location.href = "leaderboard.html"; //go to the leaderboard after 4ms
   }, 400)    
});

function playerAward() { //function that plays award sound, shows fireworks animation when at leaderboard if you are in the top 3
yeyFireworks.play();
    fireworks.show();
    setTimeout(function () {
        fireworks.fadeOut(3000); 
    }, 5000)
};


if ($(".leaderboard").length) { //if leaderboard page exists do the following:   

    if (highScores[0]) { //is there a 1st place player?
        $(".first-place-img").attr("src", highScores[0].avatar); //use image src path under avatar key from highScores array position 1
        $(".leader-score-first").text("£" + Number(highScores[0].totalScore).toFixed(2)); //use value of totalScore key from highScores array with a number method to 2 decimal places
        $(".first-place-name").text(highScores[0].name); //use name key value from the same array
    }

    if (highScores[1]) {
        $(".second-place-img").attr("src", highScores[1].avatar);
        $(".leader-score-second").text("£" + Number(highScores[1].totalScore).toFixed(2));
        $(".second-place-name").text(highScores[1].name);
    }

    if (highScores[2]) {
       $(".third-place-img").attr("src", highScores[2].avatar);
       $(".leader-score-third").text("£" + Number(highScores[2].totalScore).toFixed(2));
       $(".third-place-name").text(highScores[2].name);
    }

    let currentGameId = Number(localStorage.getItem("lastGameId")); //retrieving current game ID parsed as a number
    
if (highScores[0] && currentGameId === highScores[0].gameId) { //if the score is the highest and current game ID is the same as ID relating to the highest score
    $(".leaderboard-message").text("Congratulations! You've done AWESOME!"); //then send the following message
    $(".gold-rosette").addClass("current-player"); //and add current player class that highlights the rosette relating to the player who won in this game
    playerAward(); //playing award sound and animation

} else if (highScores[1] && currentGameId === highScores[1].gameId) { //if the score is second
    $(".leaderboard-message").text("Fantastic! You've come second!");    
    $(".silver-rosette").addClass("current-player");
    playerAward();

} else if (highScores[2] && currentGameId === highScores[2].gameId) { //if the score is third
    $(".leaderboard-message").text("Well done! You've come third!");    
    $(".bronze-rosette").addClass("current-player");
    playerAward();

} else { //if the score is not in the top 3 then get the most recent score from the local storage and display it in the message 
    
    let lastScore = JSON.parse(localStorage.getItem("mostRecentScore"));
    $(".leaderboard-message").text("Your score is £" + lastScore.toFixed(2) + ". Keep tidying to make the Top 3!"); 
    }   
    startMumSpeaking($("#wrapper"));
};

$(".avatar-option").on("click", function () { //when clicked on, avatars get .selected class 
    //removed from all avatars and then added to the one that's been clicked
    $(".avatar-option").removeClass("selected");
    $(this).addClass("selected");
    chosenAvatar = $(this).attr("src"); //chosenAvatar is saved with the image path that's been chosen  
    $('input[name=playerName]').focus();
})

function loadVoices() { //function that loads female voices in various browsers
    voices = window.speechSynthesis.getVoices();

    femaleVoice = voices.find(voice =>
        (voice.lang === "en-GB" || voice.lang === "en-US") &&
        /Female|Microsoft Zira|Sonia|Libby|Maisie/i.test(voice.name)
    );
}

loadVoices(); //loading the voices
speechSynthesis.onvoiceschanged = loadVoices;

    function readBubbles(screen) { //function that reads text on screen
        speechSynthesis.cancel(); //stop anything already being said    

        screen.find(".bubble, .speak").each(function () { //reads only class .bubble and .speak on screen, in order
            let speech = new SpeechSynthesisUtterance($(this).text());
            speech.lang = "en-GB";
            speech.pitch = 1.2;             

            console.log("voices found:", voices.length);
            console.log("chosen:", femaleVoice);

            if (femaleVoice) {
                speech.voice = femaleVoice;
            }
      
            speechSynthesis.speak(speech);
        });

        let mouthOpen = false; //global variable that works as a switch between mouth open and not open

      
        clearInterval(mumCheck);  //stops any interval checking timer whether mum is speaking or not that is already running before 
        //starting a new one
        mumCheck = setInterval(function () { //function that keeps checking every 180ms if mum is speaking or not
            if (!speechSynthesis.speaking) { //she's finished speaking
                stopMum(); //run the function that changes talking image to silent and stops speech
                mouthOpen = false; //resets the switch so the mouth starts closed next time
                $(".mums-voice span").text("ON"); //changes text on the button that switches mum's voice on/off
            } else { //otherwise she is still speaking
                mouthOpen = !mouthOpen; //flips the switch to true
                $(".angry-mother-talking").toggle(mouthOpen); //toggles between mouthOpen value true/false and hides/shows the talking image 
                //(every 180ms) that sits on top of the image with her mouth shut creating an animation of her talking
                $(".mums-voice span").text("OFF");//text on the button shows "OFF" to switch her voice off
            }
        }, 180);
    }

    function stopMum() { //function that changes the image from talking to silent and stops speech synthesis
        clearInterval(mumCheck); //stop checking
        speechSynthesis.cancel(); //stop talking
        $(".angry-mother-talking").hide();
}
    
function startMumSpeaking(div) { //the function that starts mum speaking after a 1s delay
    setTimeout(function () {
        readBubbles(div);
    }, 1000);   
    $(".mums-voice span").text("OFF");//text on the button "OFF" - switch her voice off
}

$(".how-to-play-btn").on("click", function () {
    buttonClick.play(); //adding a sound to a button click
})


$("#player-form").on("submit", function (e) {
    e.preventDefault(); //stops the page reloading

    playerName = $("#name-input").val().trim(); //the text that was typed in with trimmed off empty spaces

    if (playerName === "") { //if nothing was entered - display error message
        $(".intro-error").text("Please type your name!");
        return; //do not proceed further until entry is made
    }

    if (!chosenAvatar) { //if avatar was not chosen - give an error message
        $(".intro-error").text("Please pick an avatar!");
        return;
    }

    setStorage(); //run set local storage function that collects desired data
    showPlayer(); //shows saved name and avatar on the next screen where avatar and name divs appear

    $("#intro").fadeOut(); //hide the first introductory screen when submit is pressed
    $("#instructions").hide().delay().fadeIn(500);//and show the instructions div
    inBetweenTune.play();
    $(".music-switch span").text("OFF");
    startMumSpeaking($("#instructions")); //start mum's speech with a timed delay and read selected div
})


function setStorage() { //defining the setStorage() for local storage which will save player name and avatar
    localStorage.setItem('playerName', playerName); 
    localStorage.setItem('chosenAvatar', chosenAvatar);     
}

//Mum reads out the speech bubbles

$(".mums-voice").on("click", function () { //switch button for mum's voice
    buttonClick.play(); //sound for button click
    if (speechSynthesis.speaking) { //mum is talking - stop her
        stopMum();
        $(".mums-voice span").text("ON"); //button text - Switch mum "ON"
        inBetweenTune.pause(); //the music pauses
        $(".music-switch span").text("ON"); //music switch button will say "ON" meaning "Switch it on"
    } else { //mum is quiet - read this screen's bubbles
        let screen = $(this).closest(".overlay-nav").parent(); //the screen this button is on (because some screens are in the same
        //html file). "this" is the button that was clicked and the parent div of its location identifies the screen for reading
        readBubbles(screen);
        $(".mums-voice span").text("OFF");
        inBetweenTune.play();
        $(".music-switch span").text("OFF");
    }
});




$(".back-btn").on("click", function () { //back button from instructions screen
    stopMum();
    buttonClick.play();
    $("#instructions").hide();
    $("#intro").show();
    inBetweenTune.play();
})


$(".startbtn").on("click", function () { //start the game button
    buttonClick.play();
    if (level === 1) { // if starting from level 1
        localStorage.removeItem("gameSaved"); //remove the saved note
    }    
    stopMum();
    $("#instructions").hide();
    $("#count-down-screen").slideDown(); //show the count down screen
    inBetweenTune.pause();
    startCountDownTimer(); //starting the count down timer
    setTimeout(function () { //play beeps with 1s in between to coincide with the timer numbers
        beeps.play();
    }, 1000);
         
})

//stop timer
    function stopTimer() { //function that stops the timer that clearTimer starts
        clearInterval(clearTimer);        
    }

    function startCountDownTimer() { //function that starts the count down in between the levels
        counter = 4; //starting the counter with 4
        clearTimer = setInterval(function () { //giving the variable clearTimer a function that will run every second decreasing the counter
            counter--; //and checking if the number is above 0 - showing the number, if not - stopping it and showing Go!
            if (counter > 0) {
                let countdown = $("#count-down-timer").text(counter); //displaying the counter value on screen
            } else  {
                stopTimer(); //stopping the timer when it reaches 0
                $("#count-down-timer").hide(); //hide the timer
                $(".go").text("GO!").css({ "font-family": "Magical Playful", "font-size": "15cqw", "color": "#09076b" });

                setTimeout(function () { //a timed start of the next level after the count down screen
                    $("#count-down-screen").hide();
                    startLevel();
                    inBetweenTune.pause();
                    levelAudio.play();
                }, 800);
            }
        }, 1000);
    } //end timer


let musicOff = true; // global variable storing true/false value that will be used to switch the music on and off

$(".music-switch-level").on("click", function () { //switch for the main game tune on actual levels screens
    buttonClick.play();
    musicOff = !musicOff;   //flipping the switch between true and false
    $("audio").prop("muted", musicOff); //sets the property of audio elements to muted if "musicOff" is true 
    if (musicOff) { // if the variable value is true the pause the audio
        levelAudio.pause();
        $(".music-switch-level span").text("ON");        
    } else { // if the value is false then play the tune
        levelAudio.play();
        $(".music-switch-level span").text("OFF");
    }
});

$(".music-switch").on("click", function () { //switch for the in between levels screens where the other tune is used
    buttonClick.play();
    musicOff = !musicOff;
    $("audio").prop("muted", musicOff);
    if (musicOff) {
        inBetweenTune.pause();
        $(".music-switch span").text("ON");
       
    } else {
        inBetweenTune.play();
        $(".music-switch span").text("OFF");
    }
});



$(".next-level-btn").on("click", function () { //next level button that takes you to the next html level file with a 3s delay
    buttonClick.play();
    setTimeout(function () {
         window.location.href = "level" + (level + 1) + ".html"; 
    }, 300)       
});

function showEarningsBreakdown() { //function that retrieves number values for scores on all 3 levels from local storage
    //and calculates the total score in pounds then writes the numbers into appropriate divs to show score breakdown 
    level1Score = Number(localStorage.getItem('level1Score')) || 0;
    level2Score = Number(localStorage.getItem('level2Score')) || 0;
    level3Score = Number(localStorage.getItem('level3Score')) || 0;
    totalScore = (level1Score/100 + level2Score/100 + level3Score/100);
    $(".total-pay").text("£" + totalScore.toFixed(2));
    $(".level1-pay").text("£" + (level1Score/100).toFixed(2) + " / £1.40");
    $(".level2-pay").text("£" + (level2Score/100).toFixed(2) + " / £3.20");
    $(".level3-pay").text("£" + (level3Score/100).toFixed(2) + " / £5.40");
}

const mumsFinalReactions = { //an array consisting of subarrays of mums final reactions for the final totals screen
        lowScore: ["Is that it? That’ll barely buy you a packet of crisps!",
        "That’s not much pocket money. Maybe tomorrow you’ll try harder?",
        "A few coins are better than none... just about. I think you should try again...",
    "I know you can do better! Try again!"],
        
        mediumScore: ["You earned a fair bit, but I’m still tripping over socks!",
        "Not bad at all! Enough for a little something from the shop.",
        "Getting there! A bit faster and you’d have a full piggy bank.",
        "That’s a decent day’s pay. Now let’s see you beat it!"],
        
        highScore: ["Wow, look at all that money! You can treat yourself this weekend.",
            "I can actually see the carpet! You’ve earned every penny",
            "What a superstar! Your room has never looked so good.",
        "That’s a lot of pocket money! Don’t spend it all at once!"]
    };
    
    function randomFinalReaction(scoreLevel) { //a function returning a subarray with a random index to pick a random reaction
        const subArray = mumsFinalReactions[scoreLevel];
        const randomIndex = Math.floor(Math.random() * subArray.length);
        return subArray[randomIndex];
    };
    
function showMumsFinalReaction(finalScore, finalPossibleTotal) { //function displaying mum's final reaction on the last screen
        //with parameters "finalScore" and the maximum possible score at the end
              
        let percentage = (finalScore * 100) / finalPossibleTotal; //a local variable storing a percentage score achieved for all levels
        let reaction; //a local variable containing mum's reaction
        let image; //a local variable containing mum's image
        let talkImage; //a local variable containing mum's talking svg image
    
    if (percentage <= 50) { //comparing the percentage variable with boundary cut offs for low, medium and high scores
        //and displaying varying values of the above stated variables
        reaction = randomFinalReaction("lowScore");
        image = "images/angry-mum.svg"; // giving the image variable value of the image path
        talkImage = "images/angry-mum-talking.svg";
    } else if (percentage <= 70) {
        reaction = randomFinalReaction("mediumScore");
        image = "images/mum-happy.svg";
        talkImage = "images/mum-happy-talking.svg";
    } else {
        reaction = randomFinalReaction("highScore");
        image = "images/mum-happy.svg";
        talkImage = "images/mum-happy-talking.svg";
        }

    const finalReaction = { //creating an object containing reaction, image and the talking image that will be saved
            //in order to use its saved values for going to leaderboard and back to make sure the reaction doesnt change randomly again
            text: reaction,
            image: image,
            talkingImage: talkImage
        };

        localStorage.setItem("finalReaction", JSON.stringify(finalReaction)); //saving the final reaction object into local storage turning it into string to save
        
    //displaying all final reaction elements in appropriate divs
        $(".change-final-reaction").text(finalReaction.text).show();
        $(".angry-mother").attr("src", finalReaction.image);
        $(".angry-mother-talking").attr("src", finalReaction.talkingImage);
    }



$(".your-earnings-btn").on("click", function () { //button at the end of the game displaying the final results screen
    buttonClick.play();
    $("#pocket-money-time").slideDown();
    inBetweenTune.play();
    startMumSpeaking($("#pocket-money-time"));    
    $(".your-earnings-btn").hide();
    showEarningsBreakdown();    
    showMumsFinalReaction(totalScore, 10);    
});

function startLevel() { //the start of the game, game board div revealed

    if (levelCompleted) {
        return;
    }    

    $(".level-message").hide();//message at the end of level - hide at the start

    $(".draggable").draggable({
        disabled: false, //items are activated to drag
    }).css("opacity", 1); //items are fully opaque

    $(".bg-layer").fadeTo(500, 1); //background smoothly fades in to fully solid in 500ms
    
    showPlayer(); //displaying avatar and name in appropriate div on game board
    
    startTimer(); //starting the timer function defined below

    function startTimer() {
        counter = 25; //starting value of the count down timer
        clearTimer = setInterval(function () { //setting interval function that runs every second
            counter--;
            if (counter >= 0) { //while the timer is more or equals 0
                let countdown = $("#timer span").text(counter); //displaying the value in the div on the game board
            }
            if (counter < 0) { //when the counter value drops below 0 stop the timer
                stopTimer();
                $(".dropzone").droppable("disable"); //disable drop zones and draggable items
                $(".draggable").draggable({
                    disabled: true,
                }).css("opacity", 0.7); //changing opacity to slightly transparent
                levelCompleted = true;
                $(".bg-layer").fadeTo(500, 0.6); //changing opacity on the game board
                $(".level-message").show().text("Time is UP! You've earned £" + (score / 100).toFixed(2) + "!");
                levelPassed.play();
                levelAudio.pause();
                $(".music-switch-level span").text("ON");
                $(".next-level-btn").show();
               
                $(".your-earnings-btn").show();
            }
        }, 1000);
    } //end timer 
    


    $(".draggable").draggable({ //setting up draggable items
        revert: function (dropzone) { //revert if it is dropped over other place than dropzone
            if (!dropzone) return true;
            return dropzone.data("accepts") !== $(this).data("type"); //return data types mismatch
        },
        helper: "original", //the actual item leaves its position when being dragged
        containment: "#wrapper", //can't drag outside the wrapper div
        start: function (event, ui) { //when start dragging the item will scale up 
            ui.helper.css('transform', 'scale(1.5)');
        },
        stop: function (event, ui) { //when dragging stops the item scales back to original size
            ui.helper.css('transform', 'scale(1)');
        },
        zIndex: 100 //to make the items seen over the dropzones and not go behind
    });

    $(".dropzone").droppable({ //creating drop zones
        accept: '.draggable', //accepts this class       
        over: handleOverEvent, //a function that defines what happens to drop zone when item hovers over it
        out: handleOutEvent, //a function that defines what happens in the event of leaving the drop zone
        drop: handleDropEvent //attaching a function that will tell what happens when item is dropped
    });   

    function showCoins(activeZone) { //function that shows coins that you earn each time you drop correctly
        const coins = $(".coin"); //setting up the local variable that stores all coin images
        
        for (let i = 0; i < coins.length; i++) { //looping through all coins in html
            const coin = coins.eq(i);//gives us jQuery coin object on which we can use jQuery methods
            if (coin.data("levels") === level) { //show the coin that matches the level
                coin.stop(true, true) //stops any previous coins with their delay and fadeOut timing to avoid a big queue
                    //of animations stacking up in case items are dropped quickly
                    .show() //change visibility to show
                    .css("opacity", 1)
                    .position({ my: "center", at: "center", of: activeZone }) //position the coin in the center of active dropzone
                    .delay(500) //delay before fading out
                    .fadeOut(200);                    
            }
        }
    }
  

    function handleDropEvent(event, ui) {
        if (levelCompleted) { //if level completed then draggable item that is in the process
            ui.draggable.draggable("option", "revert", true); //of being dragged returns back to its place
            return; //and the code below doesnt run
        }
        let elementDataType = $(ui.draggable).attr('data-type');
        let dropzoneDataType = $(this).attr("data-accepts");

        if (dropzoneDataType === elementDataType) {
            ui.draggable.draggable("disable"); //disable the item            
            ui.draggable.hide('explode', { pieces: 8 }, 500, //break item into pieces when dropped correctly
                function () {
                    $(this).css({ display: "", visibility: "hidden" });//hide the item
                    playSound(".pop-sound", 1.7)
                });//end of hide
            
            showCoins(this);
                
            $(this).css({ opacity: 1, transform: "scale(1)" });

            score += payRate; //score increments by pay rate which is different for 3 levels
            itemsLeft--; //items still left on game board dicreasing by one each time
            if (itemsLeft === 0) { //when no items left to drag
                stopTimer(); //stop timer
                levelCompleted = true; //level is complete
                levelPassed.play(); //play level complete tune
                levelAudio.pause(); //pause the main game tune
                $(".music-switch-level span").text("ON"); // music switch now says "ON" for "turn on"
                $(".bg-layer").fadeTo(500, 0.6); //game board slightly faded
                $(".level-message").show().text("Well done! You've earned £" + (score / 100).toFixed(2) + "!");
                
                $(".next-level-btn").show(); //show the button for next level
                $(".your-earnings-btn").show(); //show the button for earnings at the end of the game (only on level 3)
            }
            $("#score span").text("£" + (score / 100).toFixed(2)); //display the score in the score div        
            localStorage.setItem("level" + level + "Score", score); //record the level score in the local storage

        } else if (level > 1) { //if the game level is 2 or 3 and the drop zone data type and draggable data type dont match
            score -= 5;  //decrease the score by 5          
            ui.draggable.effect("bounce"); //add a bounce back effect
            $(this).css({ opacity: 1, transform: "scale(1)"}).effect("shake"); //make the dropzone shake
            playSound(".boing-sound", 1.7); //play boing sound
            $("#score span").text("£" + (score / 100).toFixed(2)); //display the score
            $(".penalty-coin").stop(true, true).fadeIn(200).delay(500).fadeOut(200); //display the 5p penalty coin image (css positioned)
            
            localStorage.setItem("level" + level + "Score", score); //record the level score in the local storage
        } else { //all the same as above but works only on level 1
           
            ui.draggable.effect("bounce");
            $(this).css({ opacity: 1, transform: "scale(1)"}).effect("shake");     
            playSound(".boing-sound", 1.7);
            $("#score span").text("£" + (score / 100).toFixed(2));                       
            localStorage.setItem("level" + level + "Score", score);
        }

        
    } //end handleDropEvent
    
    function handleOverEvent(event, ui) { //function that defines what happens when draggable item hovers over drop zone
        $(this).css({ opacity: .7, transform: "scale(1.1)" }); //drop zone changes opacity and scales up
    } //end handleOverEvent

    function handleOutEvent(event, ui) { //function defining what happens when the item leaves the drop zone
        $(this).css({ opacity: 1, transform: "scale(1)" }); //drop zone goes back to original opacity and size
    } //end handleOutEvent

}
