import { HiPlus } from 'react-icons/hi2';

const steps = [
    {
        title: 'Plan around the user flow',
        description: 'I use the Figma screens and project brief to map what a user needs to do, then break that flow into tasks I can track in GitHub or Notion.',
    },
    {
        title: 'Build the screens and connect the data',
        description: 'I use React for the web or Flutter for mobile, then connect the screens to Firebase or an API. I test requests in Postman and check loading, empty and error states as I go.',
    },
    {
        title: 'Hand over the project',
        description: 'I organize the final assets and documentation in Drive so the next person has what they need to pick up the project.',
    },
];

export default function HowIWork() {
    return (
        <section id="how-i-work" className="section shell split-section lined-section">
            <h2>How I <em>work</em></h2>
            <div className="process-list section-panel">
                {steps.map(step => (
                    <details key={step.title}>
                        <summary>{step.title}<HiPlus aria-hidden="true" /></summary>
                        <p>{step.description}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
