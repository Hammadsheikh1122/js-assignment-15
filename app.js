var message = "hello world";
var upperCaseMessage = message.toUpperCase();
console.log("Upper Case:", upperCaseMessage);

var mixedCase = "PROGRAMMING is FUN";
var lowerCaseMessage = mixedCase.toLowerCase();
console.log("Lower Case:", lowerCaseMessage);

var text = "Modern Web Development";
var slicedText = text.slice(7, 10);
console.log("Sliced Text:", slicedText);

var originalText = "  javaScript development  ";

var formattedText = 
    originalText.trim().slice(0, 1).toUpperCase() + 
    originalText.trim().slice(1).toLowerCase();

console.log("Formatted Text:", formattedText);