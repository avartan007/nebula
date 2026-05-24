import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-nebula-900 flex items-center justify-center p-6">
          <div className="glass rounded-2xl p-8 max-w-md text-center">
            <div className="w-16 h-16 rounded-full bg-cosmic-red/20 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={28} className="text-cosmic-red" />
            </div>
            <h2 className="text-xl font-semibold text-star-white mb-2">
              Something went wrong
            </h2>
            <p className="text-sm text-star-dim mb-6">
              The cosmos experienced a glitch. Don&apos;t worry, it happens to the best of us.
            </p>
            {this.state.error && (
              <p className="text-xs text-cosmic-red/70 mb-4 font-mono bg-nebula-800/50 rounded-lg p-3 text-left overflow-auto">
                {this.state.error.message}
              </p>
            )}
            <button
              onClick={this.handleReset}
              className="px-6 py-3 bg-gradient-to-r from-cosmic-purple to-cosmic-blue rounded-xl text-white font-semibold text-sm flex items-center gap-2 mx-auto"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
