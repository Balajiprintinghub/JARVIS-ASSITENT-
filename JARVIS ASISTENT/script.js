let recognition;

function startListening() {
  if (!('webkitSpeechRecognition' in window)) {
    alert("Speech Recognition not supported in this browser.");
    return;
  }

  recognition = new webkitSpeechRecognition();
  recognition.lang = "hi-IN"; // Hindi/Indian language
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.start();

  recognition.onresult = function(event) {
    let command = event.results[0][0].transcript.toLowerCase();
    document.getElementById("status").innerText = "You said: " + command;
    processCommand(command);
  };

  recognition.onerror = function() {
    document.getElementById("status").innerText = "⚠️ Error occurred, repairing...";
    setTimeout(() => startListening(), 2000);
  };
}

function processCommand(command) {
  if (command.includes("hello") || command.includes("namaste")) {
    speak("Hello! How can I help you?");
  } else if (command.includes("time")) {
    let time = new Date().toLocaleTimeString();
    speak("The time is " + time);
  } else if (command.includes("date")) {
    let date = new Date().toLocaleDateString();
    speak("Today's date is " + date);
  } else if (command.includes("search")) {
    let query = command.replace("search", "").trim();
    window.open("https://www.google.com/search?q=" + query, "_blank");
    speak("Here are the search results for " + query);
  } else {
    speak("Let me check on Google for that.");
    window.open("https://www.google.com/search?q=" + command, "_blank");
  }
}

function speak(text) {
  let utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-IN";
  speechSynthesis.speak(utterance);
  document.getElementById("response").innerText = text;
}