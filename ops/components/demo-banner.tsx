import { demoModeEnabled, isPreviewDeploy, workspaceDomain } from "@/lib/access-config";

/**
 * Demo mode, a missing domain lock and a branch preview are all easy to be in
 * without noticing. None of them is allowed to be invisible.
 */
export function DemoBanner() {
  const demo = demoModeEnabled();
  const noDomainLock = !workspaceDomain();
  const preview = isPreviewDeploy();
  if (!demo && !noDomainLock && !preview) return null;

  return (
    <div role="status" className="border-b border-rose bg-blush px-5 py-2.5 text-xs">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-1">
        {demo ? (
          <span>
            <b>Demo mode.</b> Password sign-in is enabled and the data is invented. Set{" "}
            <code className="rounded bg-white px-1.5 py-0.5">DEMO_MODE=false</code> before real
            data goes in.
          </span>
        ) : null}
        {noDomainLock ? (
          <span>
            <b>Sign-in is not domain-locked.</b> Set{" "}
            <code className="rounded bg-white px-1.5 py-0.5">GOOGLE_WORKSPACE_DOMAIN</code> so only
            your company can sign in.
          </span>
        ) : null}
        {preview ? (
          <span>
            <b>Preview build.</b> This is a branch preview reading the live database. Anything you
            change here changes the real data.
          </span>
        ) : null}
      </div>
    </div>
  );
}
