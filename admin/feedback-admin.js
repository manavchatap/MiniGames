const container = document.getElementById("feedbackList");

function loadFeedback() {
  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

  container.innerHTML = "";

  feedbacks.forEach((fb, index) => {
    container.innerHTML += `
      <div class="card bg-secondary p-3 mb-3">
        <h5>${fb.name}</h5>
        <p>${fb.message}</p>
        <p>Rating: ${"⭐".repeat(fb.rating)}</p>

        <button class="btn btn-danger btn-sm" onclick="deleteFeedback(${index})">
          Delete
        </button>
      </div>
    `;
  });
}

function deleteFeedback(index) {
  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

  feedbacks.splice(index, 1);

  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  loadFeedback();
}

loadFeedback();