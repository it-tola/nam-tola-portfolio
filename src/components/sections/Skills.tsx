import Image from "next/image";
import abaPaywayIcon from "@/assets/iconsAba.png";
import bakongIcon from "@/assets/barkongIcon.png";
import { skills } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";

const paymentIcons = {
  "ABA PayWay": abaPaywayIcon,
  "Bakong KHQR": bakongIcon,
};

const technologyIcons: Record<string, string> = {
  Java: "java/java-original",
  PHP: "php/php-original",
  JavaScript: "javascript/javascript-original",
  TypeScript: "typescript/typescript-original",
  Dart: "dart/dart-original",
  "C++": "cplusplus/cplusplus-original",
  "Spring Boot": "spring/spring-original",
  Laravel: "laravel/laravel-original",
  "Node.js": "nodejs/nodejs-original",
  Vue: "vuejs/vuejs-original",
  "Vue 3": "vuejs/vuejs-original",
  "React.js": "react/react-original",
  AngularJS: "angularjs/angularjs-original",
  MySQL: "mysql/mysql-original",
  PostgreSQL: "postgresql/postgresql-original",
  MongoDB: "mongodb/mongodb-original",
  Git: "git/git-original",
  GitHub: "github/github-original",
  Docker: "docker/docker-original",
  Jenkins: "jenkins/jenkins-original",
  "AWS (EC2, S3)": "amazonwebservices/amazonwebservices-original-wordmark",
  Figma: "figma/figma-original",
};

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((s) => (
          <NotebookCard
            key={s.group}
            className="relative overflow-hidden transition-transform duration-200 hover:-translate-y-1"
          >
            {/* Subtle background watermark stamp */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-3 -bottom-2 -rotate-12 text-4xl font-black tracking-widest uppercase text-brand opacity-[0.04]"
            >
              {s.group}
            </span>

            <h3 className="relative z-10 mb-3 text-xl font-bold">{s.group}</h3>

            <div className="relative z-10 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {s.items.map((item) => {
                const icon = technologyIcons[item];
                const paymentIcon =
                  item === "ABA PayWay" || item === "Bakong KHQR" ? paymentIcons[item] : undefined;
                const isTechnology = Boolean(icon || paymentIcon);

                return (
                  <div
                    key={item}
                    className={
                      isTechnology
                        ? "flex min-h-11 items-center gap-2 rounded-md border border-brand/20 bg-white/90 px-2.5 py-1.5 shadow-2xs"
                        : "flex min-h-11 items-center rounded-full border border-brand/25 bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand"
                    }
                  >
                    {paymentIcon ? (
                      <Image
                        src={paymentIcon}
                        alt=""
                        width={24}
                        height={24}
                        className="h-5 w-5 shrink-0 rounded-sm object-contain"
                      />
                    ) : icon ? (
                      <img
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`}
                        alt=""
                        width={18}
                        height={18}
                        className="h-4 w-4 shrink-0 object-contain"
                        loading="lazy"
                      />
                    ) : null}
                    <span className={isTechnology ? "text-xs font-semibold leading-tight" : ""}>
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>
          </NotebookCard>
        ))}
      </div>
    </Section>
  );
}