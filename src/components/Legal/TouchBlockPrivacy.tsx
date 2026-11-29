import { Link } from "react-router-dom";
import usePageMeta from "@/hooks/usePageMeta.ts";

const LAST_UPDATED = "8 August 2026";
const CONTACT_EMAIL = "tamjedpeace@gmail.com";

interface Permission {
  name: string;
  code: string;
  reason: string;
}

/**
 * Permissions declared in the shipped Touch Block release build. This list is
 * cross-checked against the app's AndroidManifest — Google compares the policy
 * against the manifest and the Data safety form, and a mismatch is a
 * documented cause of rejection. Do not add an entry here that the app does
 * not actually request.
 */
const PERMISSIONS: Permission[] = [
  {
    name: "Display over other apps",
    code: "SYSTEM_ALERT_WINDOW",
    reason:
      "Draws the floating button and the transparent layer that absorbs touches. This is the app's core function and it cannot work without it. The overlay only appears after you start the service yourself.",
  },
  {
    name: "Foreground service",
    code: "FOREGROUND_SERVICE, FOREGROUND_SERVICE_SPECIAL_USE",
    reason:
      "Keeps the floating button available while you use other apps. Android would otherwise stop it, removing the block without warning.",
  },
  {
    name: "Notifications",
    code: "POST_NOTIFICATIONS",
    reason:
      "Shows an ongoing notification while the service runs, so you can always see that it is active and return to the app to stop it.",
  },
  {
    name: "Vibration",
    code: "VIBRATE",
    reason:
      "Gives short haptic feedback when you lock or unlock the screen.",
  },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <section className="mb-10">
      <h2 className="font-display text-xl font-semibold mb-3 text-ink">
        {title}
      </h2>
      <div className="text-mute leading-relaxed space-y-3">
        {children}
      </div>
    </section>
  );
}

function TouchBlockPrivacy(): React.ReactElement {
  usePageMeta({
    title: "Touch Block — Privacy Policy",
    description:
      "Privacy policy for the Touch Block Android app — no data collection, no analytics, no network access. Permission usage explained.",
    path: "/touch-block/privacy",
  });
  return (
    <section className="relative min-h-screen py-20">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8 relative z-10 pt-16">
        <div className="text-center mb-12">
          <span className="kicker mb-6">~/touch-block — legal</span>
          <h1 className="h-display text-4xl sm:text-5xl text-ink mt-6 mb-4">
            Privacy <span className="text-accent">Policy</span>
          </h1>
          <p className="text-lg text-mute">Touch Block for Android</p>
          <p className="font-mono text-xs text-faint mt-2">
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        <article className="card p-6 sm:p-10">
          <Section title="Summary">
            <p className="text-ink text-lg">
              Touch Block does not collect, store, transmit or share any
              personal data. The app has no analytics, no advertising, no
              accounts and no network connection of any kind.
            </p>
          </Section>

          <Section title="Data we collect">
            <p>
              None. Touch Block does not request access to your contacts,
              location, camera, microphone, files, or any other personal
              information. Nothing you do in the app leaves your device,
              because the app has no internet access.
            </p>
          </Section>

          <Section title="Permissions and why they are needed">
            <p>
              Touch Block requests the following Android permissions. Each is
              used only for the app&apos;s single function of blocking screen
              touches:
            </p>
            <ul className="space-y-4 mt-4">
              {PERMISSIONS.map((permission) => (
                <li key={permission.code}>
                  <span className="font-semibold text-ink">
                    {permission.name}
                  </span>{" "}
                  <code className="px-2 py-0.5 rounded-md text-xs font-mono bg-card border border-line text-accent">
                    {permission.code}
                  </code>
                  <p className="mt-1">{permission.reason}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              None of these permissions are used to gather information about
              you. Touch Block does not request the internet permission, so it
              cannot send anything anywhere even in principle.
            </p>
          </Section>

          <Section title="Children">
            <p>
              Touch Block is intended for adults. It is not directed at
              children and does not knowingly collect information from anyone.
            </p>
          </Section>

          <Section title="Third parties">
            <p>
              Touch Block contains no third-party software development kits, no
              advertising libraries and no analytics services. No data is
              shared with anyone, because no data is gathered.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              If this policy changes, the revised version will be posted on
              this page with an updated date.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about this policy can be sent to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-accent font-medium underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </Section>
        </article>

        <div className="text-center mt-10">
          <Link
            to="/"
            className="btn btn-ghost"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default TouchBlockPrivacy;
