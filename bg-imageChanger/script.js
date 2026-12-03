// 現在の時刻（時）を取得
const currentHour = new Date().getHours();

const target = document.querySelector(".bg-time");
if(currentHour >= 5 && currentHour < 11) {
    // 朝
    target.classList.add("morning");
} else if(11 <= currentHour && currentHour < 17) {
    // 昼
    target.classList.add("daytime");
} else {
    // 夜
    target.classList.add("night");
}