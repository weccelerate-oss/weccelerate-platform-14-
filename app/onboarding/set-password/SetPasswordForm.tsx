'use client';

import { useActionState, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { Lock, Eye, EyeOff, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { setNewPassword, type SetPasswordState } from './actions';

const INITIAL: SetPasswordState = { success: false, message: '' };

export function SetPasswordForm({
  userEmail,
  landingUrl = '/portal/dashboard',
}: {
  userEmail: string;
  /** Where to walk the user after they pick a password. Advisors (MENTOR)
   *  belong on their desk, not in the entrepreneur portal. */
  landingUrl?: string;
}) {
  const [state, formAction, isPending] = useActionState(setNewPassword, INITIAL);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const { update } = useSession();

  useEffect(() => {
    if (state.success) {
      // JWTs don't refresh from the DB on their own, so the token still
      // carries mustChangePassword=true and the portal layout would bounce
      // the user straight back here. We used to solve that by signing them
      // out — which meant a brand-new entrepreneur was kicked to /login
      // seconds after arriving. Instead we clear the flag *inside* the live
      // session (the jwt callback handles trigger==='update') and walk them
      // into the portal still signed in.
      const t = setTimeout(() => {
        update({ mustChangePassword: false })
          .then(() => {
            window.location.href = landingUrl;
          })
          .catch(() => {
            window.location.href = landingUrl;
          });
      }, 800);
      return () => clearTimeout(t);
    }
  }, [state.success, update, landingUrl]);

  return (
    <form
      action={formAction}
      className="bg-fg/[0.03] border border-fg/15 rounded-sm p-6 sm:p-8 backdrop-blur-sm"
    >
      {/* Display the email so user knows which account they're securing */}
      <div className="mb-5 rounded-sm bg-fg/[0.03] border border-fg/15 p-3">
        <div className="text-[10px] text-fg/65 mb-1">חשבון</div>
        <div className="text-sm font-mono text-fg/85" dir="ltr">{userEmail}</div>
      </div>

      <Field
        name="password"
        label="סיסמה חדשה"
        show={showPassword}
        onToggle={() => setShowPassword((v) => !v)}
        disabled={isPending}
      />
      <Field
        name="confirm"
        label="אישור סיסמה"
        show={showConfirm}
        onToggle={() => setShowConfirm((v) => !v)}
        disabled={isPending}
      />

      <ul className="mb-5 space-y-1 text-[11px] text-fg/65">
        <li>· לפחות 8 תווים</li>
        <li>· אות גדולה אחת לפחות (A-Z)</li>
        <li>· אות קטנה אחת לפחות (a-z)</li>
        <li>· מספר אחד לפחות</li>
        <li>· תו מיוחד אחד לפחות (!@#$%^&*-)</li>
      </ul>

      {state.message && !state.success && (
        <div className="mb-4 flex items-start gap-2 rounded-sm border border-red-500/30 bg-red-500/10 p-3 text-sm text-bad">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <div>{state.message}</div>
            {state.errors && state.errors.length > 0 && (
              <ul className="mt-1 list-disc pr-5 text-xs">
                {state.errors.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {state.success && (
        <div className="mb-4 flex items-center gap-2 rounded-sm border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-good">
          <CheckCircle className="w-4 h-4" />
          הסיסמה הוגדרה. מעביר אותך להתחברות עם הסיסמה החדשה...
        </div>
      )}

      <button
        type="submit"
        disabled={isPending || state.success}
        className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-accent to-accent text-ink px-6 py-3 font-bold rounded-sm shadow-lg shadow-transparent hover:shadow-xl hover:shadow-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lock className="w-5 h-5" />}
        הגדר סיסמה והמשך
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  show,
  onToggle,
  disabled,
}: {
  name: string;
  label: string;
  show: boolean;
  onToggle: () => void;
  disabled: boolean;
}) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-xs font-semibold text-fg/75 mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={show ? 'text' : 'password'}
          required
          minLength={8}
          maxLength={128}
          autoComplete="new-password"
          disabled={disabled}
          dir="ltr"
          className="w-full bg-fg/[0.03] border border-fg/15 rounded-sm px-4 py-3 pe-12 text-fg placeholder:text-fg/65 focus:border-mark/50 focus:outline-none focus:ring-2 focus:ring-mark/30 transition disabled:opacity-50"
        />
        <button
          type="button"
          onClick={onToggle}
          tabIndex={-1}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-fg/65 hover:text-fg/85 transition"
          aria-label={show ? 'הסתר סיסמה' : 'הצג סיסמה'}
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
