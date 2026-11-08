interface ToastProps {
  title: string;
  body: string;
  onDismiss: () => void;
}

/*
 * DOCU: Toast card. Position comes from the parent.
 * @param {string} title - Bold first line
 * @param {string} body - Message text
 * @param {function} onDismiss - Called when the X is clicked
 */
export default function Toast({ title, body, onDismiss }: ToastProps) {
  return (
    <div
      role="status"
      className="relative w-[340px] max-w-[calc(100vw-2rem)] rounded-[14px] border border-zinc-800 bg-zinc-900 p-3.5 pr-10 text-white shadow-[0_1px_2px_rgba(0,0,0,0.2),0_12px_32px_rgba(0,0,0,0.25)]"
    >
      <div className="text-[13px] font-semibold">{title}</div>
      <p className="mt-1 text-[12px] leading-relaxed text-zinc-400">{body}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 3L9 9M9 3L3 9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}