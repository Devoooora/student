
const courses = document.getElementById("courses");
const addButton = document.getElementById("addCourse");

addButton.addEventListener("click", function() {

    const newCourse = document.createElement("div");

    newCourse.className = "course";

    newCourse.innerHTML = `
        <input type="text" placeholder="نام درس">
        <input type="number" placeholder="واحد">
        <input type="number" placeholder="نمره">
    `;

    courses.appendChild(newCourse);

});





const calculateButton = document.getElementById("calculate");

calculateButton.addEventListener("click", function() {

    const courseList = document.querySelectorAll(".course");

    let totalScore = 0;
    let totalUnits = 0;

    courseList.forEach(function(course) {

        const inputs = course.querySelectorAll("input");

        const units = Number(inputs[1].value);
        const score = Number(inputs[2].value);

        totalScore += units * score;
        totalUnits += units;

    });

    if (totalUnits === 0) {
        alert("لطفاً اطلاعات دروس را وارد کنید.");
        return;
    }

    const average = totalScore / totalUnits;

    document.getElementById("average").textContent =
        average.toFixed(2);

    document.getElementById("totalUnits").textContent =
        "مجموع واحدها: " + totalUnits;

});
