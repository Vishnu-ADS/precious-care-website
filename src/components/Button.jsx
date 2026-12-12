import React from "react";

const BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

const VARIANTS = {
  default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
  outline:
    "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
  ghost: "hover:bg-accent hover:text-accent-foreground",
};

const SIZES = {
  default: "h-12 px-5 py-2",
  sm: "h-8 rounded-md px-3 text-xs",
  lg: "h-[52px] rounded-md px-6",
  icon: "h-12 w-12",
};

export function Button({
  variant = "default",
  size = "default",
  className = "",
  asChild = false,
  children,
  ...props
}) {
  const classes = `${BASE} ${VARIANTS[variant] || VARIANTS.default} ${
    SIZES[size] || SIZES.default
  } ${className}`.trim();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: `${classes} ${children.props.className || ""}`.trim(),
      ...props,
    });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
