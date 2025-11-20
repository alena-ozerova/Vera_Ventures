import React from 'react';
import { cn } from '@/lib/utils';

export interface BackgroundPathsProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'accent' | 'subtle';
}

const BackgroundPaths = React.forwardRef<HTMLDivElement, BackgroundPathsProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variantClasses = {
      default: 'bg-gradient-to-br from-blue-50 via-white to-purple-50',
      accent: 'bg-gradient-to-br from-blue-100 via-white to-purple-100',
      subtle: 'bg-gradient-to-br from-gray-50 via-white to-gray-50',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'fixed inset-0 -z-10 overflow-hidden',
          variantClasses[variant],
          className
        )}
        {...props}
      >
        {/* SVG decorative paths */}
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 40 L 40 0 M 0 0 L 0 40 M 40 40 L 40 0"
                stroke="rgba(99, 102, 241, 0.05)"
                fill="none"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Decorative blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>
    );
  }
);
BackgroundPaths.displayName = 'BackgroundPaths';

export default BackgroundPaths;
