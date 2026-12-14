import { Link } from 'react-router-dom';
import type { AppModule } from '@stockroom/contracts';
import type { ReactNode } from 'react';
import { useAccess } from '../providers/AccessContext';
import { hasModule, moduleForPrivatePath, moduleSet } from '../../lib/rbac/moduleNav';
import { Button } from '../../components/ui/button';
import { SectionCard } from '../../components/ui/card';

export function NotPermittedPage() {
  return (
    <SectionCard title="Not permitted for your role">
      <div className="grid gap-3">
        <p>
          Your workspace role does not include access to this area. Use the menu to open a section
          you can work in, or sign in with a different demo account.
        </p>
        <Button asChild variant="outline" size="compact" className="w-fit">
          <Link to="/app">Workspace home</Link>
        </Button>
      </div>
    </SectionCard>
  );
}

type Props =
  | { module: AppModule; children: ReactNode; pathname?: never }
  | { pathname: string; children: ReactNode; module?: never };

export function RequireCapability({ children, ...rest }: Props) {
  const access = useAccess();
  if (!access.me) return null;
  const allowed = moduleSet(access.me.owner.permissions.modules);
  const module =
    'module' in rest && rest.module !== undefined
      ? rest.module
      : 'pathname' in rest
        ? moduleForPrivatePath(rest.pathname)
        : null;
  if (module && !hasModule(allowed, module)) return <NotPermittedPage />;
  return children;
}

export function ModuleAccessGuard({
  pathname,
  children,
}: {
  pathname: string;
  children: ReactNode;
}) {
  return <RequireCapability pathname={pathname}>{children}</RequireCapability>;
}