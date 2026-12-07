import Image from "next/image";
import abaPaywayIcon from "@/assets/iconsAba.png";
import bakongIcon from "@/assets/barkongIcon.png";
import { skills } from "@/data/profile";

const devicon = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}.svg`;
// Brand-coloured single-colour icons for things Devicon doesn't have
const simple = (slug: string, hex: string) => `https://cdn.simpleicons.org/${slug}/${hex}`;

const paymentIcons = {
  "ABA PayWay": abaPaywayIcon,
  "Bakong KHQR": bakongIcon,
};

const technologyIcons: Record<string, string> = {
  // Backend
  Java: devicon("java/java-original"),
  "Spring Boot": devicon("spring/spring-original"),
  PHP: devicon("php/php-original"),
  Laravel: devicon("laravel/laravel-original"),
  "Node.js / Express": devicon("nodejs/nodejs-original"),
  "Node.js": devicon("nodejs/nodejs-original"),
  "Dart Frog": devicon("dart/dart-original"),
  Vania: devicon("dart/dart-original"),
  "JWT Auth": simple("jsonwebtokens", "D63AFF"),

  // Frontend
  JavaScript: devicon("javascript/javascript-original"),
  TypeScript: devicon("typescript/typescript-original"),
  React: devicon("react/react-original"),
  "React.js": devicon("react/react-original"),
  "Next.js": devicon("nextjs/nextjs-original"),
  "Tailwind CSS": devicon("tailwindcss/tailwindcss-original"),
  "Redux Toolkit": devicon("redux/redux-original"),
  Vue: devicon("vuejs/vuejs-original"),
  "Vue 3": devicon("vuejs/vuejs-original"),
  AngularJS: devicon("angularjs/angularjs-original"),
  Dart: devicon("dart/dart-original"),
  "C++": devicon("cplusplus/cplusplus-original"),

  // Mobile App
  Flutter: devicon("flutter/flutter-original"),

  // Data
  MySQL: devicon("mysql/mysql-original"),
  PostgreSQL: devicon("postgresql/postgresql-original"),
  MongoDB: devicon("mongodb/mongodb-original"),

  // Cloud & DevOps
  Docker: devicon("docker/docker-original"),
  AWS: devicon("amazonwebservices/amazonwebservices-original"),
  "AWS EC2": devicon("amazonwebservices/amazonwebservices-original"),
  "AWS S3": devicon("amazonwebservices/amazonwebservices-original"),
  "AWS (EC2, S3)": devicon("amazonwebservices/amazonwebservices-original"),
  "CI/CD": simple("githubactions", "2088FF"),
  Jenkins: devicon("jenkins/jenkins-original"),

  // Tools
  Git: devicon("git/git-original"),
  GitHub: devicon("github/github-original"),
  Postman: simple("postman", "FF6C37"),
  Figma: devicon("figma/figma-original"),
};

const chipClass =
  "inline-flex items-center gap-2 border border-ink/20 bg-[#fbf9f3] px-3 py-1.5 " +
  "text-sm font-semibold leading-none text-neutral-800 transition duration-150 " +
  "hover:-translate-x-px hover:-translate-y-px hover:bg-white hover:shadow-[3px_3px_0_var(--color-ink)]";

const iconClass = "h-4 w-4 shrink-0 object-contain";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-4 py-10 text-neutral-800 sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-5 gap-y-2 sm:mb-10">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-widest text-margin">04</span>
            <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">Stack</h2>
          </div>
          <p className="font-display text-base text-muted sm:text-lg">// the toolbox</p>
        </div>

        {/* Groups */}
        <div className="grid gap-x-16 gap-y-9 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.group}>
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-muted">// {group.group}</h3>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const icon = technologyIcons[item];
                  const paymentIcon =
                    item === "ABA PayWay" || item === "Bakong KHQR"
                      ? paymentIcons[item]
                      : undefined;

                  return (
                    <li key={item} className={chipClass}>
                      {paymentIcon ? (
                        <Image
                          src={paymentIcon}
                          alt=""
                          width={20}
                          height={20}
                          className="h-4 w-4 shrink-0 rounded-sm object-contain"
                        />
                      ) : icon ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={icon}
                          alt=""
                          width={16}
                          height={16}
                          loading="lazy"
                          className={iconClass}
                        />
                      ) : null}
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="mt-10 border-t border-dashed border-ink/30 sm:mt-14" />
      </div>
    </section>
  );
}
