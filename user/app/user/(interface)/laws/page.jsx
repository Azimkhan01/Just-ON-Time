import React from "react";

export default function Page() {
  return (
    <div className="min-h-screen bg-blue-50 text-black p-6 space-y-10">
      <h1 className="text-3xl font-bold text-blue-400">
        Legal Rights & Duties Guide
      </h1>

      {/* 1 */}
      <Section title="1. Constitutional Rights">
        <Image src="https://images.pexels.com/photos/8112197/pexels-photo-8112197.jpeg" alt="Justice and equality" />
        <List
          items={[
            "Right to Equality – No discrimination",
            "Freedom of Speech – Express freely",
            "Right to Life & Liberty",
            "Right to Education (6–14 years)",
            "Right against Exploitation",
            "Freedom of Religion",
            "Right to Legal Remedies",
          ]}
        />

        <SubTitle text="Fundamental Duties" />
        <List
          items={[
            "Respect Constitution & National Symbols",
            "Protect environment",
            "Promote harmony & respect women",
          ]}
        />
      </Section>

      {/* 2 */}
      <Section title="2. Women & Children Rights">
        <Image src="https://images.pexels.com/photos/31300821/pexels-photo-31300821.jpeg" alt="Women empowerment" />
        <List
          items={[
            "Equal Pay for Equal Work",
            "Protection from Domestic Violence",
            "Maternity Leave",
            "Safe Workplace (anti-harassment)",
            "Free Legal Aid",
            "POCSO Protection",
            "Ban on Child Marriage",
            "Right to Maintenance",
            "Ban on Sex Determination",
            "Anti-Dowry Laws",
          ]}
        />
      </Section>

      {/* 3 */}
      <Section title="3. Workplace & Labour Rights">
        <Image src="https://images.pexels.com/photos/9485310/pexels-photo-9485310.jpeg" alt="Workers and labor" />
        <List
          items={[
            "Minimum Wage",
            "Max working hours",
            "Weekly rest day",
            "Overtime pay",
            "Right to unions",
            "Safe working conditions",
            "Provident Fund",
            "Gratuity",
            "Notice period rules",
            "Injury compensation",
          ]}
        />
      </Section>

      {/* 4 */}
      <Section title="4. Disability & Transgender Rights">
        <Image src="https://images.pexels.com/photos/8777814/pexels-photo-8777814.jpeg" alt="Inclusion and accessibility" />
        <List
          items={[
            "No discrimination",
            "Right to self-identity",
            "Official identity",
            "Reservation in jobs/education",
            "Accessible infrastructure",
            "Inclusive education",
            "Protection from violence",
            "No forced treatment",
            "Government schemes",
            "Equal housing rights",
          ]}
        />
      </Section>

      {/* 5 */}
      <Section title="5. Criminal Law Rights">
        <Image src="https://images.pexels.com/photos/8731041/pexels-photo-8731041.jpeg" alt="Law and justice" />
        <List
          items={[
            "Innocent until proven guilty",
            "Right to file FIR",
            "Zero FIR",
            "Know reason for arrest",
            "Inform family",
            "24-hour rule",
            "Right to lawyer",
            "Right to silence",
            "Right to bail",
            "Free FIR copy",
          ]}
        />
      </Section>

      {/* 6 */}
      <Section title="6. Environmental Laws">
        <Image src="https://images.pexels.com/photos/9017729/pexels-photo-9017729.jpeg" alt="Environment protection" />
        <List
          items={[
            "Right to clean air & water",
            "NGT for cases",
            "Ban on plastics",
            "Factory waste control",
            "Wildlife protection",
            "Forest conservation",
            "Noise limits",
            "Waste segregation",
            "PIL rights",
            "Project clearance",
          ]}
        />
      </Section>
    </div>
  );
}

/* COMPONENTS */

function Section({ title, children }) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-blue-400 mb-3">{title}</h2>
      <div className="bg-white p-4 rounded-xl shadow space-y-4">
        {children}
      </div>
    </div>
  );
}

function Image({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-56 object-cover rounded-lg"
    />
  );
}

function SubTitle({ text }) {
  return (
    <h3 className="text-lg font-medium text-blue-400">{text}</h3>
  );
}

function List({ items }) {
  return (
    <ul className="list-disc pl-5 space-y-1">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}