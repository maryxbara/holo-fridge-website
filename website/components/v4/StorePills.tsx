import StoreLink from "../StoreLink";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site";
import { type Locale } from "@/lib/i18n";
import { t } from "@/lib/translations";

/** Compact App Store / Google Play pills for the v4 homepage. */
export default function StorePills({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <StoreLink href={APP_STORE_URL} store="app_store" className="v4-store">
        <svg aria-hidden viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M16.365 1.43c0 1.14-.42 2.22-1.13 3.04-.78.92-2.04 1.62-3.07 1.54-.13-1.1.43-2.27 1.13-3.05.79-.9 2.13-1.55 3.07-1.53zM20.5 17.18c-.55 1.27-.81 1.83-1.52 2.95-.99 1.55-2.39 3.49-4.12 3.5-1.54.02-1.94-1.01-4.04-1-2.1.01-2.54 1.02-4.08.99-1.73-.02-3.05-1.77-4.04-3.32-2.77-4.31-3.06-9.37-1.35-12.06 1.21-1.91 3.13-3.03 4.93-3.03 1.83 0 2.99 1.01 4.5 1.01 1.46 0 2.36-1.02 4.49-1.02 1.61 0 3.32.88 4.54 2.4-3.99 2.18-3.34 7.88.69 9.58z" />
        </svg>
        <span>{t(locale, "appStore")}</span>
      </StoreLink>
      {PLAY_STORE_URL ? (
        <StoreLink href={PLAY_STORE_URL} store="google_play" className="v4-store ghost">
          <svg aria-hidden viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
            <path d="M5 3.5v17l14-8.5z" />
          </svg>
          <span>{t(locale, "googlePlay")}</span>
        </StoreLink>
      ) : null}
    </div>
  );
}
