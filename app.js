const askBtn = document.getElementById("askBtn");

askBtn.addEventListener("click", async () => {

    const question = document.getElementById("question").value;

    const response = await fetch("/ask", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            question: question
        })
    });

    const data = await response.json();

    document.getElementById("answer").innerText = data.answer;
});