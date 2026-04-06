import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { CourseLayout, Section, Callout, Card, Code } from "../components/course/CourseLayout";
import { CodeBlock } from "../components/course/CodeBlock";
import { Button } from "../components/ui/Button";
import { RegisterSchema, type RegisterFormData } from "../schemas/user.schema";

const CODE = `import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const RegisterSchema = z.object({
  name:     z.string().min(2, "Name must be at least 2 characters"),
  email:    z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role:     z.enum(["student", "instructor"], { message: "Please select a role" }),
  bio:      z.string().max(200).optional(),
});

type RegisterFormData = z.infer<typeof RegisterSchema>;

function RegisterForm() {
  const {
    register,       // connects inputs to form tracking
    handleSubmit,   // wraps your fn, only calls it when ALL valid
    formState: { errors, isSubmitting, isValid, isDirty },
    watch,          // subscribe to a field's live value
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterSchema),
    mode: "onChange", // validate on every keystroke
  });

  const role = watch("role"); // live value — drives conditional field

  const onSubmit = async (data: RegisterFormData) => {
    // Only reaches here if Zod validation passes
    // data is fully typed: RegisterFormData
    await submitToAPI(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} />
      {errors.name && <p>{errors.name.message}</p>}

      {role === "instructor" && (  // conditional field via watch()
        <textarea {...register("bio")} />
      )}

      <button disabled={isSubmitting || !isDirty}>Register</button>
    </form>
  );
}`;

export function ReactHookFormCourse() {
  const [submitted, setSubmitted] = useState<RegisterFormData | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting, isDirty, isValid }, reset, watch } =
    useForm<RegisterFormData>({
      resolver: zodResolver(RegisterSchema),
      mode: "onChange",
    });

  const role = watch("role");

  const onSubmit = async (data: RegisterFormData) => {
    await new Promise(r => setTimeout(r, 700));
    setSubmitted(data);
    reset();
  };

  return (
    <CourseLayout
      title="react-hook-form + Zod"
      subtitle="Validated forms with minimal re-renders and full type safety"
      tags={["react", "forms", "zod", "validation"]}
    >
      <Section label="How it works" icon="🗺️">
        <Card className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {["Zod Schema", "→", "zodResolver()", "→", "useForm()", "→", "register() + handleSubmit()", "→", "Typed submit data"].map((item, i) => {
              const isArrow = item === "→";
              return (
                <span
                  key={i}
                  className={isArrow ? "" : "px-2 py-1 rounded font-medium"}
                  style={isArrow
                    ? { color: "var(--text-muted)" }
                    : { background: "var(--bg-hover)", color: "var(--text)", border: "1px solid var(--border)" }
                  }
                >
                  {item}
                </span>
              );
            })}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {[
              { term: "register()",       desc: "Returns ref, onChange, onBlur for an input. Tracks value & validation state without re-rendering." },
              { term: "handleSubmit(fn)", desc: "Validates all fields. Only calls fn when every field passes Zod." },
              { term: "formState.errors", desc: "Per-field error messages from Zod issues. Populated after first validation." },
              { term: "watch('field')",   desc: "Subscribe to a field's live value. Great for conditional fields." },
              { term: "zodResolver()",    desc: "Bridge between Zod and react-hook-form. Runs safeParse on validate." },
              { term: "mode: 'onChange'", desc: "Validates on every keystroke. Use 'onBlur' for less aggressive UX." },
            ].map(({ term, desc }) => (
              <div key={term} className="rounded-lg p-3 space-y-1" style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}>
                <Code>{term}</Code>
                <p style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </Card>

        <Callout type="key">
          react-hook-form uses <strong>uncontrolled inputs</strong> (refs, not state). Zero re-renders while typing — unlike controlled inputs where every keystroke re-renders the whole form.
        </Callout>
      </Section>

      <Section label="Code" icon="💻">
        <CodeBlock code={CODE} title="RegisterForm.tsx" highlight={[16, 17, 18, 19, 20, 23, 24, 28, 29, 30]} />
      </Section>

      <Section label="Interactive Demo" icon="🎮">
        <Card>
          {submitted ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2" style={{ color: "#34d399" }}>
                <span className="text-xl">✓</span>
                <p className="font-semibold text-sm">Submitted — Zod + react-hook-form validated data:</p>
              </div>
              <pre
                className="rounded-lg p-4 text-xs font-mono overflow-auto"
                style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "#34d399" }}
              >
                {JSON.stringify(submitted, null, 2)}
              </pre>
              <Button size="sm" intent="secondary" onClick={() => setSubmitted(null)}>Try again</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Name" error={errors.name?.message}>
                  <input {...register("name")} placeholder="Alex Rivera"
                    className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ background: "var(--bg-hover)", border: `1px solid ${errors.name ? "rgba(248,113,113,0.5)" : "var(--border)"}`, color: "var(--text-strong)" }}
                  />
                </Field>

                <Field label="Email" error={errors.email?.message}>
                  <input {...register("email")} type="email" placeholder="alex@example.com"
                    className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ background: "var(--bg-hover)", border: `1px solid ${errors.email ? "rgba(248,113,113,0.5)" : "var(--border)"}`, color: "var(--text-strong)" }}
                  />
                </Field>

                <Field label="Password" error={errors.password?.message}>
                  <input {...register("password")} type="password" placeholder="min 8 characters"
                    className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ background: "var(--bg-hover)", border: `1px solid ${errors.password ? "rgba(248,113,113,0.5)" : "var(--border)"}`, color: "var(--text-strong)" }}
                  />
                </Field>

                <Field label="Role" error={errors.role?.message}>
                  <select {...register("role")}
                    className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none"
                    style={{ background: "var(--bg-hover)", border: `1px solid ${errors.role ? "rgba(248,113,113,0.5)" : "var(--border)"}`, color: "var(--text-strong)" }}
                  >
                    <option value="">Select a role...</option>
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                  </select>
                </Field>
              </div>

              {/* Conditional field — watch() in action */}
              {role === "instructor" && (
                <Field label="Bio — shown because you selected Instructor (watch() demo)" error={errors.bio?.message}>
                  <textarea {...register("bio")} rows={3} placeholder="Tell students about yourself..."
                    className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none resize-none"
                    style={{ background: "var(--bg-hover)", border: "1px solid var(--border)", color: "var(--text-strong)" }}
                  />
                </Field>
              )}

              {/* formState indicators */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "isDirty", active: isDirty },
                  { label: "isValid", active: isValid },
                ].map(({ label, active }) => (
                  <span
                    key={label}
                    className="text-xs font-mono px-2 py-1 rounded"
                    style={active
                      ? { background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)" }
                      : { background: "var(--bg-hover)", color: "var(--text-muted)", border: "1px solid var(--border)" }
                    }
                  >
                    {label}: {String(active)}
                  </span>
                ))}
              </div>

              <Button type="submit" disabled={isSubmitting || !isDirty}>
                {isSubmitting ? "Submitting..." : "Register"}
              </Button>
            </form>
          )}
        </Card>
      </Section>
    </CourseLayout>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium" style={{ color: "var(--text)" }}>{label}</label>
      {children}
      {error && <p className="text-xs font-mono" style={{ color: "#f87171" }}>{error}</p>}
    </div>
  );
}
