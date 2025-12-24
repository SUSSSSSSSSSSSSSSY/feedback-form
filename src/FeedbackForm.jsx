import { useState, useRef } from "react";

export default function FeedbackForm() {
  const [review, setReview] = useState(""); 
  const ratingRef = useRef();

  const [submittedReview, setSubmittedReview] = useState(null);
  const [submittedRating, setSubmittedRating] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const ratingValue = ratingRef.current.value;

    if (!review.trim()) {
      setError("Відгук не може бути пустим!");
      return;
    }

    setError("");
    setSubmittedReview(review);
    setSubmittedRating(ratingValue);

    setReview("");
  };

  const handleReset = () => {
    setReview("");
    ratingRef.current.value = "5";
    setSubmittedReview(null);
    setSubmittedRating(null);
    setError("");
  };

  return (
    <div style={styles.container}>
      <h2>Форма для відгуків</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label>
          Ваш відгук:
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Введіть ваш відгук..."
            style={styles.textarea}
          />
        </label>

        <label>
          Рейтинг:
          <select defaultValue="5" ref={ratingRef} style={styles.select}>
            <option value="1">⭐</option>
            <option value="2">⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="5">⭐⭐⭐⭐⭐</option>
          </select>
        </label>

        {error && <p style={styles.error}>{error}</p>}

        <button type="submit" style={styles.buttonSend}>Відправити</button>
        <button type="button" onClick={handleReset} style={styles.buttonReset}>
          Скинути
        </button>
      </form>

      {submittedReview && (
        <div style={styles.resultBox}>
          <h3>Ваш відгук:</h3>
          <p>{submittedReview}</p>

          <h3>Обраний рейтинг:</h3>
          <p>{submittedRating} ⭐</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "20px auto",
    padding: "20px",
    borderRadius: "10px",
    background: "#f3f3f3"
  },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  textarea: { width: "100%", height: "120px", padding: "10px" },
  select: { padding: "5px", fontSize: "16px" },
  buttonSend: { padding: "8px", background: "green", color: "white", border: "none" },
  buttonReset: { padding: "8px", background: "gray", color: "white", border: "none" },
  error: { color: "red" },
  resultBox: {
    marginTop: "20px",
    padding: "10px",
    background: "white",
    borderRadius: "8px"
  }
};
