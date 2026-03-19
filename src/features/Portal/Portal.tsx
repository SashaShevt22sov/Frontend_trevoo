import { ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

interface PortalProps {
  children: ReactNode;
  wrapperId?: string;
}

export const Portal = ({
  children,
  wrapperId = "modals-root",
}: PortalProps) => {
  const wrapperElement = document.getElementById(wrapperId);

  if (!wrapperElement) {
    return null;
  }

  return createPortal(children, wrapperElement);
};
