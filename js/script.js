const countText = document.getElementById("count");
const message = document.getElementById("message");
const loginButton = document.getElementById("login");
const resetButton = document.getElementById("reset");

let count = Number(localStorage.getItem("count"));
const goal = 7;

function updateView() {
    localStorage.setItem("count", count);

    countText.textContent = count;
    const remaining = goal - count;

    if (remaining <= 0) {
        message.textContent = "🎁 ログインボーナス獲得！";
        countText.style.color = "red";
        countText.style.fontWeight = "bold";
        loginButton.disabled = true;
        loginButton.textContent = "達成🎉";
    } else if (remaining === 1) {
        message.textContent = "📣 明日のログインでボーナスGet！";
        countText.style.color = "";
        countText.style.fontWeight = "bold";
        loginButton.disabled = false;
        loginButton.textContent = "ログインする";
    } else {
        message.textContent = "あと" + remaining + "回でボーナス！";
        countText.style.color = "";
        countText.style.fontWeight = "";
        loginButton.disabled = false;
        loginButton.textContent = "ログインする";
    }
}

loginButton.addEventListener("click", function() {
    count = count + 1;
    updateView();
});

resetButton.addEventListener("click", function(){
    count = 0;
    updateView();
});

updateView();