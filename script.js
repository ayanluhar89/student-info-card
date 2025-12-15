const btn = document.getElementById("generatorbtn");
const marksInput = document.getElementById("marks");
const marksValue = document.getElementById("marksvalue");

marksInput.addEventListener("input", () => {
    marksValue.innerText = marksInput.value;
});

btn.addEventListener("click", () => {

    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const email = document.getElementById("email").value;
    const age = document.getElementById("age").value;
    const marks = marksInput.value;

    let genderEl = document.querySelector('input[name="gender"]:checked');
    let gender = genderEl ? genderEl.value : "--";

    let courses = [];
    document.querySelectorAll('.checkbox-group input:checked')
        .forEach(c => courses.push(c.value));

    document.getElementById("cardname").innerText = name || "Student Name";
    document.getElementById("cardroll").innerText = "Roll: " + (roll || "--");
    document.getElementById("cardemail").innerText = "Email: " + (email || "--");
    document.getElementById("cardage").innerText = "Age: " + (age || "--");
    document.getElementById("cardgender").innerText = "Gender: " + gender;
    document.getElementById("cardcourse").innerText =
        "Course: " + (courses.length ? courses.join(", ") : "--");
    document.getElementById("cardmarks").innerText =
        "Marks: " + marks + "/100";

    const photoInput = document.getElementById("photo");
    const cardImage = document.getElementById("cardimage");

    if (photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = e => cardImage.src = e.target.result;
        reader.readAsDataURL(photoInput.files[0]);
    }
});
