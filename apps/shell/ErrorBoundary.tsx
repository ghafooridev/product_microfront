import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Remote application failed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          <p>Please try again later.</p>
        </div>
      );
    }

    return this.props.children;
  }
}
