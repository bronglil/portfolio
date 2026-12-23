import { Component, useEffect, useRef, useState } from "react";

import { isSmallDevice } from "../../utils/device";

// If a 3D scene can't start (phones limit how many can run), leave it out.
// Without this, React removes the whole page when a scene fails.
export class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn("3D scene skipped:", error?.message);
    this.props.onFail?.();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Starts a 3D scene only when it is about to scroll into view. Off screen it
// stops drawing; on phones and tablets it is removed, to free its memory.
// `children` gets true while the scene is in view.
const WhenVisible = ({ className = "w-full h-full", children }) => {
  const box = useRef(null);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setStarted(true);
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setStarted(true);
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const show = isSmallDevice ? visible : started;
  return (
    <div ref={box} className={className}>
      {show && <SceneBoundary>{children(visible)}</SceneBoundary>}
    </div>
  );
};

export default WhenVisible;
