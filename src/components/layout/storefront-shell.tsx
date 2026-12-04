import type {ReactNode} from 'react';
import {SiteHeader} from './site-header';
import {SiteFooter} from './site-footer';
import {FloatingContact} from './floating-contact';

export function StorefrontShell({children}: {children: ReactNode}) {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content">{children}</main><SiteFooter/><FloatingContact/></>;
}
