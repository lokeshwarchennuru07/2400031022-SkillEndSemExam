document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedbackForm");
  const resetBtn = document.getElementById("resetBtn");
  const attachmentInput = document.getElementById("attachment");
  const fileInfo = document.getElementById("fileInfo");
  const successMessage = document.getElementById("successMessage");

  const previewCard = document.getElementById("previewCard");
  const previewName = document.getElementById("previewName");
  const previewEmail = document.getElementById("previewEmail");
  const previewCourse = document.getElementById("previewCourse");
  const previewFaculty = document.getElementById("previewFaculty");
  const previewRating = document.getElementById("previewRating");
  const previewComments = document.getElementById("previewComments");
  const previewFile = document.getElementById("previewFile");

  // Error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const courseError = document.getElementById("courseError");
  const ratingError = document.getElementById("ratingError");
  const commentsError = document.getElementById("commentsError");

  // Handle file info display
  attachmentInput.addEventListener("change", () => {
    fileInfo.textContent = "";
    const file = attachmentInput.files[0];

    if (!file) return;

    const sizeKB = (file.size / 1024).toFixed(1);
    fileInfo.textContent = `Selected: ${file.name} (${sizeKB} KB)`;
  });

  // Form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent actual form submission (no backend here)
    clearErrors();
    successMessage.hidden = true;

    const isValid = validateForm();
    if (!isValid) return;

    // Show preview data (front-end only demo)
    const formData = new FormData(form);
    previewName.textContent = formData.get("studentName");
    previewEmail.textContent = formData.get("studentEmail");
    previewCourse.textContent = formData.get("course");
    previewFaculty.textContent = formData.get("facultyName") || "—";
    previewRating.textContent = formData.get("rating");
    previewComments.textContent = formData.get("comments");

    const file = attachmentInput.files[0];
    if (file) {
      const sizeKB = (file.size / 1024).toFixed(1);
      previewFile.textContent = `${file.name} (${sizeKB} KB)`;
    } else {
      previewFile.textContent = "No file uploaded";
    }

    previewCard.hidden = false;
    successMessage.hidden = false;

    // Optionally clear the form
    // form.reset();
  });

  // Reset button
  resetBtn.addEventListener("click", () => {
    clearErrors();
    successMessage.hidden = true;
    previewCard.hidden = true;
    fileInfo.textContent = "";
  });

  function clearErrors() {
    nameError.textContent = "";
    emailError.textContent = "";
    courseError.textContent = "";
    ratingError.textContent = "";
    commentsError.textContent = "";
  }

  function validateForm() {
    let valid = true;

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const course = document.getElementById("course").value.trim();
    const comments = document.getElementById("comments").value.trim();
    const rating = document.querySelector('input[name="rating"]:checked');

    if (!name) {
      nameError.textContent = "Name is required.";
      valid = false;
    }

    if (!email) {
      emailError.textContent = "Email is required.";
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      emailError.textContent = "Enter a valid email address.";
      valid = false;
    }

    if (!course) {
      courseError.textContent = "Course / Subject is required.";
      valid = false;
    }

    if (!rating) {
      ratingError.textContent = "Please select a rating.";
      valid = false;
    }

    if (!comments) {
      commentsError.textContent = "Please write your feedback.";
      valid = false;
    } else if (comments.length < 10) {
      commentsError.textContent = "Feedback should be at least 10 characters.";
      valid = false;
    }

    return valid;
  }
});
