import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

type TabId = "profile" | "notifications" | "privacy" | "appearance";

const TABS: { id: TabId; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "notifications", label: "Notifications" },
  { id: "privacy", label: "Privacy" },
  { id: "appearance", label: "Appearance" },
];

function cn(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

function ToggleField({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  const descriptionId = description ? `${id}-description` : undefined;

  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
      <div className="min-w-0 flex-1">
        <label
          htmlFor={id}
          className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
        >
          {label}
        </label>
        {description ? (
          <p
            id={descriptionId}
            className="mt-1 text-sm text-zinc-600 dark:text-zinc-400"
          >
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        id={id}
        aria-checked={checked}
        {...(descriptionId ? { "aria-describedby": descriptionId } : {})}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:focus-visible:outline-sky-400",
          checked
            ? "bg-sky-600 dark:bg-sky-500"
            : "bg-zinc-300 dark:bg-zinc-600",
        )}
      >
        <span className="sr-only">{label}</span>
        <span
          aria-hidden
          className={cn(
            "pointer-events-none inline-block h-6 w-6 translate-x-0 transform rounded-full bg-white shadow transition",
            checked && "translate-x-5",
          )}
        />
      </button>
    </div>
  );
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const headingId = useId();
  return (
    <section className="space-y-4 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-5 dark:border-zinc-800 dark:bg-zinc-900/30 sm:p-6" aria-labelledby={headingId}>
      <header className="space-y-1">
        <h2
          id={headingId}
          className="text-base font-semibold text-zinc-900 dark:text-zinc-50"
        >
          {title}
        </h2>
        {description ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
        ) : null}
      </header>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function TextField({
  id,
  label,
  type = "text",
  autoComplete,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...(hintId ? { "aria-describedby": hintId } : {})}
        className={cn(
          "block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm",
          "placeholder:text-zinc-400",
          "focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 dark:focus:border-sky-400 dark:focus:ring-sky-400/25",
          "dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100",
        )}
      />
      {hint ? (
        <p id={hintId} className="text-xs text-zinc-500 dark:text-zinc-400">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  hint?: string;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...(hintId ? { "aria-describedby": hintId } : {})}
          className={cn(
            "block w-full appearance-none rounded-lg border border-zinc-300 bg-white px-3 py-2 pr-10 text-sm shadow-sm",
            "focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 dark:focus:border-sky-400 dark:focus:ring-sky-400/25",
            "dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100",
          )}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-zinc-500 dark:text-zinc-400"
        >
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </div>
      {hint ? (
        <p id={hintId} className="text-xs text-zinc-500 dark:text-zinc-400">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function TabPanel({
  id,
  labelledBy,
  hidden,
  children,
}: {
  id: string;
  labelledBy: string;
  hidden: boolean;
  children: ReactNode;
}) {
  return (
    <div
      role="tabpanel"
      id={id}
      aria-labelledby={labelledBy}
      hidden={hidden}
      tabIndex={hidden ? -1 : 0}
      className="space-y-6 outline-none"
    >
      {children}
    </div>
  );
}

function SaveRegion({
  tabTitle,
  status,
  onSave,
  busy,
}: {
  tabTitle: string;
  status: "idle" | "saved";
  onSave: () => void;
  busy: boolean;
}) {
  const statusId = useId();
  return (
    <div className="flex flex-col gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
      <p
        id={statusId}
        role="status"
        aria-live="polite"
        className="min-h-5 text-sm text-zinc-600 dark:text-zinc-400"
      >
        {status === "saved" ? "Your changes were saved." : "\u00a0"}
      </p>
      <button
        type="button"
        onClick={onSave}
        disabled={busy}
        className={cn(
          "inline-flex min-h-11 min-w-[44px] items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition",
          "bg-sky-600 text-white hover:bg-sky-700 active:bg-sky-800",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:focus-visible:outline-sky-400",
          "disabled:pointer-events-none disabled:opacity-60",
          "dark:bg-sky-500 dark:hover:bg-sky-400 dark:active:bg-sky-300 dark:text-zinc-950",
        )}
        aria-label={`Save changes for ${tabTitle}`}
        aria-describedby={statusId}
      >
        {busy ? "Saving…" : "Save changes"}
      </button>
    </div>
  );
}

export function SettingsPanel() {
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [saveStatus, setSaveStatus] = useState<Record<TabId, "idle" | "saved">>(
    () => ({
      profile: "idle",
      notifications: "idle",
      privacy: "idle",
      appearance: "idle",
    }),
  );
  const [savingTab, setSavingTab] = useState<TabId | null>(null);

  const [profile, setProfile] = useState({
    displayName: "Alex Morgan",
    email: "alex@example.com",
    bio: "Product designer who cares about inclusive UI.",
    timezone: "america-los_angeles",
  });

  const [notifications, setNotifications] = useState({
    emailDigest: true,
    pushMentions: true,
    marketing: false,
    frequency: "weekly",
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: "team",
    analytics: true,
    showActivity: false,
  });

  const [appearance, setAppearance] = useState({
    theme: "system" as "light" | "dark" | "system",
    density: "comfortable" as "comfortable" | "compact",
    accentPreview: "sky",
  });

  const applyDocumentTheme = useCallback((theme: "light" | "dark" | "system") => {
    const root = document.documentElement;
    root.classList.remove("dark");
    if (theme === "dark") root.classList.add("dark");
    if (theme === "system") {
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        root.classList.add("dark");
      }
    }
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("settings-theme") as
      | "light"
      | "dark"
      | "system"
      | null;
    if (stored === "light" || stored === "dark" || stored === "system") {
      setAppearance((a) => ({ ...a, theme: stored }));
      applyDocumentTheme(stored);
    } else {
      applyDocumentTheme("system");
    }
  }, [applyDocumentTheme]);

  useEffect(() => {
    if (appearance.theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => applyDocumentTheme("system");
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [appearance.theme, applyDocumentTheme]);

  const focusTab = (index: number) => {
    const len = TABS.length;
    const next = ((index % len) + len) % len;
    setActiveTab(TABS[next]!.id);
    requestAnimationFrame(() => tabRefs.current[next]?.focus());
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        e.preventDefault();
        focusTab(0);
        break;
      case "End":
        e.preventDefault();
        focusTab(TABS.length - 1);
        break;
      default:
        break;
    }
  };

  const simulateSave = async (tab: TabId) => {
    setSavingTab(tab);
    setSaveStatus((s) => ({ ...s, [tab]: "idle" }));
    await new Promise((r) => setTimeout(r, 650));
    setSavingTab(null);
    setSaveStatus((s) => ({ ...s, [tab]: "saved" }));
    window.setTimeout(() => {
      setSaveStatus((s) => ({ ...s, [tab]: "idle" }));
    }, 2500);
  };

  const handleSaveProfile = () => void simulateSave("profile");
  const handleSaveNotifications = () => void simulateSave("notifications");
  const handleSavePrivacy = () => void simulateSave("privacy");

  const handleSaveAppearance = () => {
    localStorage.setItem("settings-theme", appearance.theme);
    applyDocumentTheme(appearance.theme);
    void simulateSave("appearance");
  };

  const tabListId = `${baseId}-tablist`;
  const activeTabMeta = TABS.find((t) => t.id === activeTab)!;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="px-4 pt-4 sm:px-6">
          <p id={`${tabListId}-label`} className="sr-only">
            Settings sections
          </p>
          <div
            role="tablist"
            id={tabListId}
            aria-labelledby={`${tabListId}-label`}
            aria-orientation="horizontal"
            className="flex flex-wrap gap-2"
          >
            {TABS.map((tab, index) => {
              const selected = tab.id === activeTab;
              const tabId = `${baseId}-tab-${tab.id}`;
              const panelId = `${baseId}-panel-${tab.id}`;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId}
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => onTabKeyDown(e, index)}
                  className={cn(
                    "min-h-11 min-w-[44px] rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:focus-visible:outline-sky-400",
                    selected
                      ? "bg-sky-600 text-white shadow-sm dark:bg-sky-500 dark:text-zinc-950"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <TabPanel
          id={`${baseId}-panel-profile`}
          labelledBy={`${baseId}-tab-profile`}
          hidden={activeTab !== "profile"}
        >
          <FormSection
            title="Profile details"
            description="Information shown on your public profile and shared with your team."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                id={`${baseId}-display-name`}
                label="Display name"
                autoComplete="name"
                value={profile.displayName}
                onChange={(v) => setProfile((p) => ({ ...p, displayName: v }))}
              />
              <TextField
                id={`${baseId}-email`}
                label="Email"
                type="email"
                autoComplete="email"
                value={profile.email}
                onChange={(v) => setProfile((p) => ({ ...p, email: v }))}
              />
            </div>
            <TextField
              id={`${baseId}-bio`}
              label="Bio"
              value={profile.bio}
              onChange={(v) => setProfile((p) => ({ ...p, bio: v }))}
              hint="A short introduction visible to people you collaborate with."
            />
            <SelectField
              id={`${baseId}-timezone`}
              label="Time zone"
              value={profile.timezone}
              onChange={(v) => setProfile((p) => ({ ...p, timezone: v }))}
              options={[
                { value: "america-los_angeles", label: "Pacific Time (US & Canada)" },
                { value: "america-new_york", label: "Eastern Time (US & Canada)" },
                { value: "europe-london", label: "London" },
                { value: "asia-tokyo", label: "Tokyo" },
              ]}
            />
          </FormSection>
          <SaveRegion
            tabTitle="Profile"
            status={saveStatus.profile}
            onSave={handleSaveProfile}
            busy={savingTab === "profile"}
          />
        </TabPanel>

        <TabPanel
          id={`${baseId}-panel-notifications`}
          labelledBy={`${baseId}-tab-notifications`}
          hidden={activeTab !== "notifications"}
        >
          <FormSection
            title="Notification channels"
            description="Choose how we reach you about account activity."
          >
            <ToggleField
              id={`${baseId}-digest`}
              label="Email digest"
              description="A summary of unread activity sent to your inbox."
              checked={notifications.emailDigest}
              onChange={(next) =>
                setNotifications((n) => ({ ...n, emailDigest: next }))
              }
            />
            <ToggleField
              id={`${baseId}-push-mentions`}
              label="Push for mentions"
              description="Instant alerts when someone @mentions you."
              checked={notifications.pushMentions}
              onChange={(next) =>
                setNotifications((n) => ({ ...n, pushMentions: next }))
              }
            />
            <ToggleField
              id={`${baseId}-marketing`}
              label="Product updates"
              description="Occasional tips, surveys, and feature announcements."
              checked={notifications.marketing}
              onChange={(next) =>
                setNotifications((n) => ({ ...n, marketing: next }))
              }
            />
            <SelectField
              id={`${baseId}-frequency`}
              label="Digest frequency"
              value={notifications.frequency}
              onChange={(v) =>
                setNotifications((n) => ({ ...n, frequency: v }))
              }
              options={[
                { value: "daily", label: "Daily" },
                { value: "weekly", label: "Weekly" },
                { value: "never", label: "Never" },
              ]}
              hint="Applies when email digest is enabled."
            />
          </FormSection>
          <SaveRegion
            tabTitle="Notifications"
            status={saveStatus.notifications}
            onSave={handleSaveNotifications}
            busy={savingTab === "notifications"}
          />
        </TabPanel>

        <TabPanel
          id={`${baseId}-panel-privacy`}
          labelledBy={`${baseId}-tab-privacy`}
          hidden={activeTab !== "privacy"}
        >
          <FormSection
            title="Visibility & data"
            description="Control who can see your work and how product analytics are used."
          >
            <SelectField
              id={`${baseId}-visibility`}
              label="Profile visibility"
              value={privacy.profileVisibility}
              onChange={(v) =>
                setPrivacy((p) => ({ ...p, profileVisibility: v }))
              }
              options={[
                { value: "private", label: "Private — only you" },
                { value: "team", label: "Team — organization members" },
                { value: "public", label: "Public — anyone with the link" },
              ]}
            />
            <ToggleField
              id={`${baseId}-analytics`}
              label="Share usage analytics"
              description="Helps us improve performance and fix bugs faster."
              checked={privacy.analytics}
              onChange={(next) =>
                setPrivacy((p) => ({ ...p, analytics: next }))
              }
            />
            <ToggleField
              id={`${baseId}-activity`}
              label="Show online status"
              description="Let teammates see when you are active in the workspace."
              checked={privacy.showActivity}
              onChange={(next) =>
                setPrivacy((p) => ({ ...p, showActivity: next }))
              }
            />
          </FormSection>
          <SaveRegion
            tabTitle="Privacy"
            status={saveStatus.privacy}
            onSave={handleSavePrivacy}
            busy={savingTab === "privacy"}
          />
        </TabPanel>

        <TabPanel
          id={`${baseId}-panel-appearance`}
          labelledBy={`${baseId}-tab-appearance`}
          hidden={activeTab !== "appearance"}
        >
          <FormSection
            title="Theme & layout"
            description="Adjust contrast, density, and how colors adapt in dark mode."
          >
            <SelectField
              id={`${baseId}-theme`}
              label="Color theme"
              value={appearance.theme}
              onChange={(v) => {
                const next = v as "light" | "dark" | "system";
                setAppearance((a) => ({ ...a, theme: next }));
                applyDocumentTheme(next);
              }}
              options={[
                { value: "system", label: "System default" },
                { value: "light", label: "Light" },
                { value: "dark", label: "Dark" },
              ]}
              hint="Uses Tailwind dark: utilities via a class on the document root."
            />
            <SelectField
              id={`${baseId}-density`}
              label="Interface density"
              value={appearance.density}
              onChange={(v) =>
                setAppearance((a) => ({
                  ...a,
                  density: v as "comfortable" | "compact",
                }))
              }
              options={[
                { value: "comfortable", label: "Comfortable spacing" },
                { value: "compact", label: "Compact spacing" },
              ]}
            />
            <SelectField
              id={`${baseId}-accent-preview`}
              label="Accent preview (sample)"
              value={appearance.accentPreview}
              onChange={(v) =>
                setAppearance((a) => ({ ...a, accentPreview: v }))
              }
              options={[
                { value: "sky", label: "Sky (default in this UI)" },
                { value: "violet", label: "Violet" },
                { value: "emerald", label: "Emerald" },
              ]}
              hint="Demonstrates another dropdown; full token theming is not wired in this demo."
            />
          </FormSection>
          <SaveRegion
            tabTitle="Appearance"
            status={saveStatus.appearance}
            onSave={handleSaveAppearance}
            busy={savingTab === "appearance"}
          />
        </TabPanel>

        <p className="sr-only" aria-live="polite">
          Active section: {activeTabMeta.label}. When a tab has focus, use arrow keys to move
          between sections.
        </p>
      </div>
    </div>
  );
}
