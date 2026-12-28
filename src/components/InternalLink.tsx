import React from 'react';
import { buildRoutePath, shouldInterceptClick } from '../lib/routing';
import type { LanguageCode, PageId } from '../types';
import { useRouteContext } from './RouteContext';

interface InternalLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: PageId;
  langOverride?: LanguageCode;
  hash?: string;
  onNavigate?: (page: PageId) => void;
  onAfterNavigate?: () => void;
}

/**
 * Renders a native crawlable `<a href="/{lang}/{page}">` link that supports
 * middle-click, modifier-click, copy-link, and search-engine discovery while
 * intercepting plain left-clicks for SPA History API navigation.
 */
export const InternalLink: React.FC<InternalLinkProps> = ({
  to,
  langOverride,
  hash,
  onNavigate,
  onAfterNavigate,
  onClick,
  children,
  ...rest
}) => {
  const ctx = useRouteContext();
  const resolvedLang = langOverride ?? ctx.lang;
  const href = `${buildRoutePath(resolvedLang, to)}${hash ? `#${hash}` : ''}`;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!shouldInterceptClick(e)) return;
    if (langOverride && langOverride !== ctx.lang) {
      return;
    }
    e.preventDefault();
    const navigateFn = onNavigate ?? ctx.onNavigate;
    navigateFn(to);
    onAfterNavigate?.();
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
