import "server-only";

// Demo mode serves sample data instead of calling the OpenG2P IAM backend.
// It is on when DEMO_MODE=true, and by default on Vercel (where no IAM backend
// is reachable). Set DEMO_MODE=false to force the real backend.
export function isDemoMode(): boolean {
    const flag = process.env.DEMO_MODE?.toLowerCase();
    if (flag === "true") return true;
    if (flag === "false") return false;
    return process.env.VERCEL === "1";
}
