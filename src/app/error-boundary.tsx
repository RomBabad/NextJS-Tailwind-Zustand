import { Component, Suspense } from 'react';

import type { ErrorInfo, ReactNode } from 'react';

interface IErrorBoundaryProps {
  children: ReactNode;
}

interface IErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<IErrorBoundaryProps, IErrorBoundaryState> {
  constructor(props: IErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  static componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.log(error, errorInfo);
  }

  renderErrorContent() {
    const reloadPage = () => globalThis.location.reload();
    return (
      <div>
        <h2>{'Произошла непредвиденная ошибка'}</h2>
        <button onClick={reloadPage}>{'Обновить страницу'}</button>
      </div>
    );
  }

  render() {
    const { hasError } = this.state;
    const { children } = this.props;

    if (hasError) return <Suspense fallback="">{this.renderErrorContent()}</Suspense>;

    return children;
  }
}

export default ErrorBoundary;
