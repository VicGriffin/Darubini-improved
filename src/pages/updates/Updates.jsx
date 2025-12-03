import React from 'react'
import './updates.css'

const updatesData = [
  {
    title: 'Community Health Outreach',
    day: 'Monday',
    description:
      'Our team visited local schools to provide health education sessions on hygiene, nutrition, and mental wellness.',
  },
  {
    title: 'Maternal Care Workshop',
    day: 'Wednesday',
    description:
      'Expectant mothers joined our specialists for a session on safe pregnancy practices and newborn care.',
  },
  {
    title: 'Climate & Health Forum',
    day: 'Friday',
    description:
      'We hosted a community forum to discuss how climate change is impacting public health in the region.',
  },
  {
    title: 'Youth Mental Health Clinic',
    day: 'Saturday',
    description:
      'Young people received counseling and tools to manage stress, anxiety, and other mental health challenges.',
  },
  {
    title: 'Nutrition Screening',
    day: 'Tuesday',
    description:
      'Families participated in a nutrition screening and received tailored diet recommendations.',
  },
  {
    title: 'WASH Facility Assessment',
    day: 'Thursday',
    description:
      'Our team assessed local water and sanitation facilities to ensure safe and reliable access.',
  },
]

function Updates() {
  return (
    <section className="updates-section">
      <div className="updates-header">
        <h2>Latest Updates</h2>
        <p>
          Stay informed about our latest programs, community outreach activities, and health initiatives
          happening at Darubini ya Afya.
        </p>
      </div>

      <div className="updates-content">
        {updatesData.map((update, index) => (
          <article key={index} className="link-content box">
            <div className="update-image-wrapper">
              <img src="/placeholder.jpg" alt={update.title} />
            </div>
            <div className="update-body">
              <span className="update-day">{update.day}</span>
              <h3>{update.title}</h3>
              <p>{update.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Updates
