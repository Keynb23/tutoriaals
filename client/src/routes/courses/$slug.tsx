import { createFileRoute } from "@tanstack/react-router";
import { NullishCourse } from "../../courses/NullishCourse";
import { DestructuringCourse } from "../../courses/DestructuringCourse";
import { TruthyFalsyCourse } from "../../courses/TruthyFalsyCourse";
import { ZodCourse } from "../../courses/ZodCourse";
import { TanstackQueryCourse } from "../../courses/TanstackQueryCourse";
import { ZustandCourse } from "../../courses/ZustandCourse";
import { JotaiCourse } from "../../courses/JotaiCourse";
import { ReactHookFormCourse } from "../../courses/ReactHookFormCourse";
import { CvaCourse } from "../../courses/CvaCourse";
import { TanstackRouterCourse } from "../../courses/TanstackRouterCourse";

const COURSE_MAP: Record<string, React.ComponentType> = {
  "nullish":         NullishCourse,
  "destructuring":   DestructuringCourse,
  "truthy-falsy":    TruthyFalsyCourse,
  "zod":             ZodCourse,
  "tanstack-query":  TanstackQueryCourse,
  "zustand":         ZustandCourse,
  "jotai":           JotaiCourse,
  "react-hook-form": ReactHookFormCourse,
  "cva":             CvaCourse,
  "tanstack-router": TanstackRouterCourse,
};

function CourseRoute() {
  const { slug } = Route.useParams();
  const CourseComponent = COURSE_MAP[slug];

  if (!CourseComponent) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-4xl mb-4">🤔</p>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Course not found</h2>
        <p className="text-slate-500 mt-2">No course for slug: <code className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">{slug}</code></p>
      </div>
    );
  }

  return <CourseComponent />;
}

export const Route = createFileRoute("/courses/$slug")({
  component: CourseRoute,
});
