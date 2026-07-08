import { Toaster, toast } from "react-hot-toast";

// Reusable toast utilities -----------------------------------------------
// You can import these functions anywhere in your app:
// import { notifySuccess, notifyError, notifyCustom } from './ReusableToastComponent'

export const notifySuccess = (message: any, opts: any = {}) => {
  return toast.success(message, {
    duration: opts.duration ?? 3000,
    position: opts.position ?? "top-right",
    // allow custom JSX via opts.render
    ...(opts.render ? { render: opts.render } : {}),
  });
};

export const notifyError = (message: any, opts: any = {}) => {
  return toast.error(message, {
    duration: opts.duration ?? 4000,
    position: opts.position ?? "top-right",
    ...(opts.render ? { render: opts.render } : {}),
  });
};

export const notifyWarning = (message: any, opts: any = {}) => {
  return toast(
    (t) => (
      <div
        className={`max-w-xs px-4 py-3 rounded-2xl shadow-lg border border-yellow-400 bg-yellow-100 text-yellow-900 flex items-start gap-3 transition-all transform ${
          t.visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="flex-1">{message}</div>
        <button
          aria-label="close"
          onClick={() => toast.dismiss(t.id)}
          className="text-sm opacity-60 hover:opacity-90"
        >
          ✕
        </button>
      </div>
    ),
    {
      duration: opts.duration ?? 4000,
      position: opts.position ?? "top-right",
    },
  );
};

export const notifyCustom = (renderFn: any, opts: any = {}) => {
  // renderFn should return JSX or string
  return toast.custom(
    (t) => (
      <div
        className={`max-w-xs px-4 py-3 rounded-2xl shadow-lg border flex items-start gap-3 transition-all transform ${
          t.visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="flex-1">
          {typeof renderFn === "function" ? renderFn(t) : renderFn}
        </div>
        <button
          aria-label="close"
          onClick={() => toast.dismiss(t.id)}
          className="text-sm opacity-60 hover:opacity-90"
        >
          ✕
        </button>
      </div>
    ),
    {
      duration: opts.duration ?? 5000,
      position: opts.position ?? "top-right",
    },
  );
};

// The Toaster wrapper component -----------------------------------------
export default function AppToaster({
  position = "top-right",
  gutter = 8,
}: any) {
  return (
    // react-hot-toast's Toaster controls the portaled toast container
    <Toaster
      position={position}
      /* toastOptions={{
                // default options for all toasts
                duration: 3000,
                style: {
                    // don't set colors here if you want to fully control via Tailwind classes inside custom renders
                    padding: 10,
                    background: "#4caf50",
                    color: "#fff",
                },
            }} */
      toastOptions={{
        duration: 3000,
        success: {
          style: {
            background: "#4caf50",
            color: "#fff",
            padding: 10,
          },
        },
        error: {
          style: {
            background: "red",
            color: "#fff",
            padding: 10,
          },
        },
        warning: {
          style: {
            background: "#f0b100",
            color: "#fff",
            padding: 10,
          },
        },
      }}
      containerStyle={{
        gap: gutter,
      }}
      // render a custom toast so default toasts look like Tailwind cards
      /*toastOptions={{
            // default for non-custom toasts
            className:
                "max-w-xs p-0 m-0 bg-transparent shadow-none",
        }}*/
    />
  );
}

// Usage notes (keep this comment in the file):
// 1) Install: npm install react-hot-toast
// 2) Place <AppToaster /> near the top-level (e.g. in App.jsx/_app.jsx)
// 3) Import helpers wherever you need them: import { notifySuccess } from './ReusableToastComponent'
// 4) Tailwind: this file uses Tailwind utility classes. Ensure Tailwind is configured in your project.
