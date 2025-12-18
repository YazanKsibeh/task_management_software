// How it works section with three steps
import { FaUserPlus, FaTasks, FaProjectDiagram } from 'react-icons/fa'

function HowItWorks() {
  const steps = [
    {
      icon: <FaUserPlus size={48} aria-hidden="true" />,
      iconLabel: 'Sign up icon',
      title: 'Build Your Workspace',
      description: "Set up your environment in seconds to begin organizing your team's priorities."
    },
    {
      icon: <FaTasks size={48} aria-hidden="true" />,
      iconLabel: 'Add tasks icon',
      title: 'Map Your Workflow',
      description: 'Create tasks and set priorities that align with the way your team actually works.'
    },
    {
      icon: <FaProjectDiagram size={48} aria-hidden="true" />,
      iconLabel: 'Start organizing icon',
      title: 'Accelerate Progress',
      description: 'Invite your team to collaborate and move work from planning to completion.'
    }
  ]

  return (
    <section className="section how-it-works-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
                <p className="section-subtitle">From setup to success—streamline your project flow in three simple steps.</p>
        </div>
        <div className="how-it-works">
          {steps.map((step, index) => (
            <div key={index} className="step">
              <div className="step-visual">
                <div className="step-icon-wrapper" aria-label={step.iconLabel}>
                  {step.icon}
                </div>
                <div className="step-number-badge">{index + 1}</div>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
        <div className="how-it-works-cta">
          <button className="cta-button secondary" aria-label="See a demo of TaskFlow">
            See Demo
          </button>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
