// Features section with three feature cards
import { FaCheckCircle, FaCalendarAlt, FaUsers } from 'react-icons/fa'

function Features() {
  const features = [
    {
      icon: <FaCheckCircle size={40} aria-hidden="true" />,
      iconLabel: 'Task management icon',
      title: 'Coordinated Task Flow',
      description: 'Plan, assign, and move tasks forward with clarity and focus.'
    },
    {
      icon: <FaCalendarAlt size={40} aria-hidden="true" />,
      iconLabel: 'Deadline tracking icon',
      title: 'Aligned Deadlines',
      description: 'Stay on track with shared timelines and proactive notifications.'
    },
    {
      icon: <FaUsers size={40} aria-hidden="true" />,
      iconLabel: 'Collaboration tools icon',
      title: 'Connected Teamwork',
      description: 'Collaborate seamlessly with instant updates and clear progress visibility.'
    }
  ]

  return (
    <section className="section features-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">In Sync, In Motion</h2>
          <p className="section-subtitle">Features that align collaboration and accelerate progress.</p>
        </div>
        <div className="features">
          {features.map((feature, index) => (
            <div key={index} className={`feature-card ${index === 0 ? 'feature-primary' : ''}`}>
              <div className="feature-icon" aria-label={feature.iconLabel}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
