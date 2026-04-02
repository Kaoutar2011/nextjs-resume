export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10 text-gray-900">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-xl bg-white shadow-lg">
        <header className="bg-gray-900 px-8 py-8 text-white">
          <h1 className="text-4xl font-bold">Kaoutar Baalia</h1>
          <p className="mt-2 text-sm text-gray-300">
            kbaalia@usf.com | (813) 456-7890 | Tampa, Florida
          </p>
        </header>

        <div className="px-8 py-8">
          <section>
            <h2 className="mb-3 text-lg font-semibold uppercase tracking-widest text-gray-700">
              Summary
            </h2>
            <p className="text-sm leading-6">
              I am a Business Analytics and Information Systems student
              graduating in Summer 2027, developing a strong skill set where
              analytical thinking meets real-world technology. This
              helps me understand how data moves through a system and how it can
              support smarter business decisions.
            </p>
            <p className="mt-3 text-sm leading-6">
              My goal is to grow into an IT or Systems Analyst role where I can
              identify inefficiencies, improve processes, and build
              systems that work effectively. I bring a problem-solving mindset
              supported by technical skills in SQL, coding, and data tools. I
              enjoy finding the root cause of problems, exploring the data, and
              helping design practical solutions.
            </p>
          </section>

          <section className="mt-6 border-t border-gray-200 pt-6">
            <h2 className="mb-3 text-lg font-semibold uppercase tracking-widest text-gray-700">
              Education
            </h2>

            <article>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-semibold">University of South Florida</h3>
                  <p className="text-sm text-gray-600">
                    Bachelor of Science in Business Analytics and Information
                    Systems
                  </p>
                </div>
                <p className="text-sm text-gray-500">Expected Summer 2027</p>
              </div>
            </article>
          </section>

          <section className="mt-6 border-t border-gray-200 pt-6">
            <h2 className="mb-3 text-lg font-semibold uppercase tracking-widest text-gray-700">
              Work Experience
            </h2>

            <article className="mb-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-semibold">
                    Clinical Administrative Coordinator
                  </h3>
                  <p className="text-sm text-gray-600">Al Boustane</p>
                </div>
                <p className="text-sm text-gray-500">2005-2011</p>
              </div>

              <p className="mt-3 text-sm leading-6">
                In this role, I was responsible for collecting and managing
                patient data with a high level of accuracy and confidentiality.
                I worked directly with patients to gather personal and medical
                information, update records, and ensure data was properly
                organized and accessible within the office system.
              </p>

              <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-6">
                <li>
                  Collected, entered, and maintained accurate patient data
                  across electronic health record systems.
                </li>
                <li>
                  Served as a primary point of contact for patients, providing
                  clear communication and professional support.
                </li>
                <li>
                  Used Tableau, Excel, and Microsoft Access to track, manage,
                  and report patient information.
                </li>
                <li>
                  Prepared reports and presentations using Microsoft Word and
                  PowerPoint for administrative staff.
                </li>
                <li>
                  Assisted clinical staff with administrative tasks that
                  supported patient care delivery.
                </li>
                <li>
                  Processed insurance verification and handled billing
                  documentation.
                </li>
                <li>
                  Helped improve data accuracy by maintaining a more organized
                  patient record tracking process.
                </li>
                <li>
                  Maintained confidentiality when handling sensitive patient
                  information.
                </li>
              </ul>
            </article>
          </section>

          <section className="mt-6 border-t border-gray-200 pt-6">
            <h2 className="mb-3 text-lg font-semibold uppercase tracking-widest text-gray-700">
              Skills
            </h2>

            <div className="space-y-2 text-sm leading-6">
              <p>
                <span className="font-medium">Technical:</span> HTML, CSS,
                JavaScript, SQL, Tableau
              </p>
              <p>
                <span className="font-medium">Microsoft Tools:</span> Excel,
                Access, Word, PowerPoint
              </p>
              <p>
                <span className="font-medium">Professional Skills:</span>
                Critical thinking, communication, teamwork, data organization,
                problem-solving
              </p>
            </div>
          </section>

          <footer className="mt-8 border-t border-gray-200 pt-4 text-center text-xs text-gray-500">
            © 2026 Kaoutar Baalia
          </footer>
        </div>
      </div>
    </main>
  );
}