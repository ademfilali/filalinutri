import React from 'react';
import { RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  variant?: 'page' | 'section';
  title?: string;
  description?: string;
  retryLabel?: string;
  homeLabel?: string;
  onGoHome?: () => void;
  resetKey?: string | number;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Controlled recovery boundary for lazy-loaded routes and interactive scientific modules.
 * Intentionally avoids exposing stack traces or internal technical details to users.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error): void {
    // Keep diagnostics minimal in production without leaking details into UI copy.
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error.message);
    }
  }

  public componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  private handleRetry = (): void => {
    this.setState({ hasError: false });
  };

  public render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const {
      variant = 'page',
      title = variant === 'page'
        ? 'This view could not be loaded.'
        : 'Interactive module temporarily unavailable.',
      description = 'Please try again. Your navigation and selected language remain active.',
      retryLabel = 'Try again',
      homeLabel = 'Return Home',
      onGoHome,
    } = this.props;

    if (variant === 'section') {
      return (
        <div
          role="alert"
          className="border border-white/15 bg-[#061430] px-6 py-10 text-center text-[#FAFAF8] sm:px-10"
        >
          <p className="editorial-kicker-dark">Recovery</p>
          <h3 className="mt-2 font-editorial text-2xl font-medium text-[#FAFAF8]">
            {title}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-300">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex min-h-[40px] items-center gap-2 border border-[#C9B182] bg-[#C9B182] px-4 py-2 text-xs font-semibold text-[#061430] transition-colors hover:border-[#DFCBA4] hover:bg-[#DFCBA4]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{retryLabel}</span>
            </button>
          </div>
        </div>
      );
    }

    return (
      <section
        role="alert"
        className="flex min-h-[60vh] items-center justify-center bg-[#FAFAF8] px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="w-full max-w-lg border border-slate-200 bg-white p-8 text-center sm:p-10">
          <p className="editorial-kicker-light">Recovery</p>
          <h2 className="mt-2 font-editorial text-3xl font-medium text-[#0F172A]">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {description}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{retryLabel}</span>
            </button>
            {onGoHome && (
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false });
                  onGoHome();
                }}
                className="inline-flex min-h-[44px] items-center border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2558] transition-colors hover:border-[#0A2558]"
              >
                {homeLabel}
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }
}
