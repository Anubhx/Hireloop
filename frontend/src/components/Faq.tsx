const QUESTIONS = [
  ["Will it apply to jobs without asking me?", "No. The agent prepares an application and waits for your approval."],
  ["Can I edit the cover letter?", "Yes. It opens in a text box before you approve."],
  ["Does the recruiter side work yet?", "Posting a job is there. The recruiter dashboard and pipeline currently show sample data."],
  ["What runs behind it?", "A Next.js interface over a FastAPI service, with the agents built in LangGraph and using Gemini."],
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="mt-20">
      <h2 id="faq-title" className="faq-title">Questions people ask</h2>
      {QUESTIONS.map(([question, answer]) => (
        <details key={question} className="faq-item">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}
