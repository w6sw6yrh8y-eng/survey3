document.getElementById("surveyForm").addEventListener("submit", function(e){
  e.preventDefault();

  const answer = document.getElementById("answer").value;

  if (answer.trim() === "") {
    alert("សូមបញ្ចូលចម្លើយ");
    return;
  }

  let data = JSON.parse(localStorage.getItem("surveyAnswers")) || [];
  data.push({
    answer: answer,
    time: new Date().toLocaleString()
  });

  localStorage.setItem("surveyAnswers", JSON.stringify(data));

  document.getElementById("popup").classList.add("show");
  this.reset();
});

function closePopup() {
  document.getElementById("popup").classList.remove("show");
}

function submitSurvey() {
  const answer = document.getElementById("answer").value;

  if (answer.trim() === "") {
    alert("សូមបញ្ចូលមតិរបស់អ្នក");
    return;
  }
  
  // thank you popup
  alert("🎉 Thank you for your response!");

  // optional: clear textarea
  document.getElementById("answer").value = "";
}
