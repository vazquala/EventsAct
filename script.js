// ============================================
// 🎨 Interactive Profile Card — Activity
// DOM & Event Listeners
// ============================================
//
// WHAT YOU ALREADY KNOW:
//   ✅ Variables (let, const)
//   ✅ Functions (function declarations)
//   ✅ Template literals (`Hello ${name}`)
//   ✅ document.querySelector()
//   ✅ element.addEventListener("click", ...)
//
// YOUR JOB:
//   Complete each TODO below. Every TODO tells you
//   exactly WHICH element to select and WHAT to do.
//   The HTML and CSS are done — you only write JS.
//
// TOTAL: 7 TODOs across 4 features
// ============================================


// ── FEATURE 1: Update Name ──────────────────
// When the user types a name and clicks "Update Name":
//   - The profile name text changes to what they typed
//   - The avatar letter changes to the first letter of the name
//   - The status bar updates to show a confirmation message

// TODO 1: Select the elements you need.
//   Use document.querySelector() to grab each of these by their id:
//     - The input box         → id="name-input"
//     - The update button     → id="update-btn"
//     - The profile name text → id="profile-name"
//     - The avatar circle     → id="avatar"
//     - The status bar        → id="status"
//   Store each one in a variable using const.

const inputBox = document.querySelector("#name-input");
const updateButton = document.querySelector("#update-btn");
const profileName = document.querySelector("#profile-name");
const avatarCircle = document.querySelector("#avatar");
const statusBar = document.querySelector("#status");

// TODO 2: Add a "click" event listener to the update button.
//   Inside the listener function:
//     a) Read the text from the input box using .value
//     b) Set the profile name's .textContent to that value
//     c) Set the avatar's .textContent to the FIRST CHARACTER
//        of the name (hint: use [0] on the string)
//     d) Set the status bar's .textContent to a message like:
//        "✅ Name updated to [name]!" using a template literal
//     e) Clear the input box by setting its .value to ""
updateButton.addEventListener("click", () => {
    const text = inputBox.value;
    profileName.textContent = text;
    avatarCircle.textContent = text[0];
    statusBar.textContent = `✅ Name updated to ${text}!`;
    inputBox.value = "";
});

// ── FEATURE 2: Theme Toggle ─────────────────
// When the user clicks "Toggle Theme":
//   - The page switches between dark and light mode
//   - The status bar shows which mode is now active

// TODO 3: Select the theme button (id="theme-btn")
//   and the <body> element (use "body" as the selector).

const themeButton = document.querySelector("#theme-btn");
const body = document.querySelector("body");

// TODO 4: Add a "click" event listener to the theme button.
//   Inside the listener function:
//     a) Use body.classList.toggle("light-mode") to switch themes
//     b) Update the status bar .textContent to say either
//        "☀️ Light mode!" or "🌙 Dark mode!"
//        (hint: check body.classList.contains("light-mode"))

themeButton.addEventListener("click", () => {
    body.classList.toggle("light-mode")
    if (body.classList.contains("light-mode")) {
        statusBar.textContent = `️☀ Light mode!`;
    } else {
        statusBar.textContent = `️🌙 Dark mode!`;
    }
});

// ── FEATURE 3: Like Button ──────────────────
// When the user clicks "Like This Profile":
//   - The like count goes up by 1
//   - The status bar shows how many total likes

// TODO 5: Select the like button (id="like-btn") and
//   the like count display (id="like-count").
//   Also create a let variable called "likes" starting at 0.

const likeButton = document.querySelector("#like-btn");
const likeCountDisplay = document.querySelector("#like-count");
let likes = 0;

// TODO 6: Add a "click" event listener to the like button.
//   Inside the listener function:
//     a) Increase the likes variable by 1
//     b) Set the like count display's .textContent to the new value
//     c) Update the status bar to say:
//        "❤️ You have [likes] like(s)!" using a template literal

likeButton.addEventListener("click", () => {
    likes++;
    likeCountDisplay.textContent = likes;
    statusBar.textContent = `❤️ You have ${likes} like(s)!`;
})

// ── FEATURE 4: Reset Button ─────────────────
// When the user clicks "Reset Everything":
//   - Name goes back to "Your Name"
//   - Avatar goes back to "?"
//   - Like count resets to 0
//   - Status bar says "🔄 Everything has been reset!"

// TODO 7: Select the reset button (id="reset-btn").
//   Add a "click" event listener. Inside:
//     a) Set profile name .textContent back to "Your Name"
//     b) Set avatar .textContent back to "?"
//     c) Set the likes variable back to 0
//     d) Set like count display .textContent to "0"
//     e) Set status bar .textContent to "🔄 Everything has been reset!"

const resetButton = document.querySelector("#reset-btn");
resetButton.addEventListener("click", () => {
    profileName.textContent = "Your Name";
    avatarCircle.textContent = "?";
    likes = 0;
    likeCountDisplay.textContent = "0";
    statusBar.textContent = "🔄 Everything has been reset!";
})