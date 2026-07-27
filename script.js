console.log("Script.js loaded successfully!");

const text = [
    "SOFTWARE ENGINEER",
    "WEB DEVELOPER",
    "PROGRAMMER",
    "CODER",
    "WEB DESIGNER"
];

let speed = 100;
let textIndex = 0;
let characterIndex = 0;
let isDeleting = false;

// Try to find the element
const textElements = document.querySelector(".changing-text");
console.log("Element found:", textElements);

// If element exists, test it
if (textElements) {
    textElements.textContent = "TESTING...";
    console.log("Text set to: TESTING...");
} else {
    console.error("ERROR: .changing-text element NOT found!");
}

function typeEffect() {
    if (!textElements) {
        console.error("textElements is null!");
        return;
    }

    const currentText = text[textIndex];
    console.log("Typing:", currentText, "Index:", characterIndex);
    
    if (!isDeleting) {
        // Typing
        textElements.textContent = currentText.substring(0, characterIndex + 1);
        characterIndex++;
        
        if (characterIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1000);
            return;
        }
    } else {
        // Deleting
        textElements.textContent = currentText.substring(0, characterIndex - 1);
        characterIndex--;
        
        if (characterIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % text.length;
            setTimeout(typeEffect, 500);
            return;
        }
    }
    
    setTimeout(typeEffect, isDeleting ? 50 : speed);
}

// Start when DOM is ready
document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM fully loaded!");
    typeEffect();
});