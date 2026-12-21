type EdgeListener = (direction: -1 | 1) => void;

const listeners = new Set<EdgeListener>();

export function emitCoverFlowEdge(direction: -1 | 1) {
  listeners.forEach((listener) => listener(direction));
}

export function subscribeCoverFlowEdge(listener: EdgeListener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
