function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-container">
      <h2>Oops!</h2>

      <p>{message || "Something went wrong."}</p>

      {onRetry && (
        <button
          className="btn btn-primary"
          onClick={onRetry}
        >
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;