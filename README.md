# 🧠 Quiz Game

A simple interactive quiz game built with **HTML, CSS, and JavaScript**.  
Test your knowledge, track your score, and see your final results!

LIVE URL: [HERE](https://basel-elyamany.github.io/Quiz-game/)

---

## 🚀 Features

- 🎮 Start screen to begin the quiz
- ❓ Multiple-choice questions
- ✅ Instant answer feedback (correct / incorrect)
- 📊 Progress bar
- 🧮 Score tracking
- 🔁 Restart quiz functionality

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)

---

## 📂 Project Structure

```
project/
│── index.html
│── style.css
│── script.js
│── README.md
```

---

## 🎯 How It Works

### 1. Start Quiz
Click the **Start Quiz** button to begin.

---

### 2. Answer Questions
- Click on one of the answers
- Correct answer → highlighted in green
- Wrong answer → highlighted in red, correct one is shown

---

### 3. Progress Tracking
- Question number updates
- Progress bar increases
- Score updates in real-time

---

### 4. Next Question
Click **Next** to move to the next question.

---

### 5. Final Result
At the end:
- Your score is displayed
- Option to restart the quiz

---

## 📜 Main JavaScript Logic

### 🔹 Quiz Data Structure
```js
let quiz = [
  {
    q: "Question",
    a: ["A", "B", "C", "D"],
    ca: "Correct Answer"
  }
];
```

---

### 🔹 showAnswer Function
- Checks if selected answer is correct
- Applies styles (correct / incorrect)
- Prevents multiple clicks
- Shows correct answer if wrong

---

### 🔹 nextQuestion Function
- Moves to next question
- Updates UI (question, answers, progress)
- Ends quiz when finished

---

### 🔹 progressChange Function
```js
progress.style.width = (current / total) * 100 + "%";
```

---

### 🔹 showResult Function
- Displays final score
- Shows result screen
- Enables restart

---
