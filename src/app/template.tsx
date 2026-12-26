import type { ReactNode } from "react";

/** Remounts on every navigation, which replays the green and gold curtain. */
export default function Template({ children }: { children: ReactNode }) {
  return <><div className="curtain" aria-hidden="true"><i /><i /><i /><i /><i /></div>{children}</>;
}
