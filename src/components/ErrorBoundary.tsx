import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F8F7] flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white border border-[#DCE5E1] rounded-2xl p-6 sm:p-8 text-center space-y-4">
            <h1 className="font-display text-2xl font-medium text-[#132B27]">
              Algo correu mal
            </h1>
            <p className="text-sm text-[#4B5F5A] leading-relaxed">
              Não foi possível apresentar esta secção neste momento. Tente
              recarregar a página.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
