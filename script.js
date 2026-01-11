function calculateGrade() {
    let subjects = [];
    let total = 0;

    // Collect marks for 5 subjects
    for (let i = 1; i <= 5; i++) {
        let mark = parseFloat(prompt(`Enter marks for subject ${i}:`));

        // Validate input
        if (isNaN(mark) || mark < 0 || mark > 100) {
            alert("Invalid input! Please enter a number between 0 and 100.");
            return;
        }

        subjects.push(mark);
        total += mark;
    }

    // Calculate average
    let average = total / 5;

    // Assign Grade
    let grade = "";

    if (average >= 90) grade = "A";
    else if (average >= 80) grade = "B";
    else if (average >= 70) grade = "C";
    else if (average >= 60) grade = "D";
    else grade = "F";

    // Display Result
    document.getElementById("result").innerHTML = `
        Total Marks: ${total} <br>
        Average Marks: ${average.toFixed(2)} <br>
        Grade: ${grade}
    `;
}