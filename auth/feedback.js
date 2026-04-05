function submitFeedback() {
  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;
  const rating = document.getElementById("rating").value;

  const newFeedback = {
    id: Date.now(),
    name,
    message,
    rating
  };

  feedbacks.push(newFeedback);

  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  alert("Feedback submitted!");

  // Clear form
  document.getElementById("name").value = "";
  document.getElementById("message").value = "";
}