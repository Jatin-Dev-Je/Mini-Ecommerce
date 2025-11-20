import React from 'react';

interface State { hasError: boolean; error?: Error }

class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Could log to monitoring service here
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught error', error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', textAlign: 'center' }} role="alert">
          <h2 style={{ marginTop: 0 }}>Something went wrong.</h2>
          {this.state.error && (
            <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.7rem', opacity: 0.7 }}>
              {this.state.error.message}
            </pre>
          )}
          <button className="button mt-2" onClick={this.handleRetry}>
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
