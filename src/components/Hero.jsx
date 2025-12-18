// Hero section with headline and dashboard mockup
function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>What if your tools worked like you do?</h1>
            <p>A task platform that adapts to your workflow—for teams that collaborate and minds that create.</p>
            <div className="cta-wrapper">
              <button className="cta-button" aria-label="Get started with TaskFlow - Create your free account">Get Started</button>
              <p className="cta-trust-text">No credit card required</p>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-dashboard-mockup">
              <div className="dashboard-header">
                <div className="dashboard-logo"></div>
                <div className="dashboard-menu">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              
              <div className="dashboard-content">
                <div className="dashboard-title">My Tasks</div>
                
                <div className="dashboard-progress">
                  <div className="progress-label">Progress</div>
                  <div className="progress-bar">
                    <div className="progress-fill"></div>
                  </div>
                  <div className="progress-text">75%</div>
                </div>
                
                <div className="dashboard-tasks">
                  <div className="task-card task-done">
                    <div className="task-checkbox checked"></div>
                    <div className="task-info">
                      <div className="task-header">
                        <div className="task-title">Design new dashboard</div>
                        <div className="task-deadline">Oct 24</div>
                      </div>
                      <div className="task-footer">
                        <div className="task-tags">
                          <span className="task-tag tag-high">High Priority</span>
                          <span className="task-tag tag-design">Design</span>
                        </div>
                        <div className="task-avatars">
                          <div className="task-avatar avatar-1"></div>
                        </div>
                      </div>
                      <div className="task-meta">Done</div>
                    </div>
                  </div>
                  
                  <div className="task-card task-active">
                    <div className="task-checkbox"></div>
                    <div className="task-info">
                      <div className="task-header">
                        <div className="task-title">Review team proposals</div>
                        <div className="task-deadline">Due tomorrow</div>
                      </div>
                      <div className="task-footer">
                        <div className="task-tags">
                          <span className="task-tag tag-medium">Medium</span>
                        </div>
                        <div className="task-avatars">
                          <div className="task-avatar avatar-2"></div>
                          <div className="task-avatar avatar-3"></div>
                        </div>
                      </div>
                      <div className="task-meta">In progress</div>
                    </div>
                  </div>
                  
                  <div className="task-card">
                    <div className="task-checkbox"></div>
                    <div className="task-info">
                      <div className="task-header">
                        <div className="task-title">Plan Q1 strategy</div>
                        <div className="task-deadline">Oct 30</div>
                      </div>
                      <div className="task-footer">
                        <div className="task-tags">
                          <span className="task-tag tag-strategy">Strategy</span>
                        </div>
                        <div className="task-avatars">
                          <div className="task-avatar avatar-1"></div>
                          <div className="task-avatar avatar-2"></div>
                          <div className="task-avatar avatar-3"></div>
                          <div className="task-avatar-more">3+</div>
                        </div>
                      </div>
                      <div className="task-meta">Due next week</div>
                    </div>
                  </div>
                </div>
                
                <div className="dashboard-action">
                  <div className="dashboard-button">
                    <span className="dashboard-button-icon">+</span>
                    <span className="dashboard-button-text">Quick Add</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
