import React from "react";

// Catches runtime errors anywhere below the app shell and shows a branded
// recovery card instead of React unmounting the whole tree to a blank page.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Keep a console trace for debugging; the UI stays branded and quiet.
    console.error("Unhandled error caught by ErrorBoundary:", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="error-boundary" role="alert">
        <div className="error-boundary-card">
          <span className="error-boundary-icon" aria-hidden="true">⚠️</span>
          <h1>Something went wrong</h1>
          <p>An unexpected error interrupted the app. Reloading usually fixes it.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload Application
          </button>
        </div>
      </div>
    );
  }
}