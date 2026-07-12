import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Hook up an error-reporting service (Sentry, LogRocket, etc.) here.
    console.error("Uncaught error in component tree:", error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <section className="max-w-6xl mx-auto px-6 py-24 text-center">
          <p className="text-sm font-semibold tracking-wide text-red-600 uppercase">
            Something went wrong
          </p>
          <h1 className="mt-2 text-4xl font-bold text-gray-900 dark:text-gray-100">
            This page hit an unexpected error
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Please try reloading the page. If the problem persists, get in touch.
          </p>
          <div className="mt-8">
            <button
              onClick={this.handleReset}
              className="inline-block px-6 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Back to home
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
