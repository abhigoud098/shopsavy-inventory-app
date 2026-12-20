import React from "react";
import { Link as RouterLink, type LinkProps } from "react-router-dom";

interface NextLinkProps extends Omit<LinkProps, "to"> {
  href: string;
  children: React.ReactNode;
}

export default function Link({ href, children, ...props }: NextLinkProps) {
  return (
    <RouterLink to={href} {...props}>
      {children}
    </RouterLink>
  );
}
