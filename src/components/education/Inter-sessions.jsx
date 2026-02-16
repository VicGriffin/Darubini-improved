import React, { useState } from 'react'
import './education.css'

function InterSessions() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const onlinePrograms = [
    {
      id: 1,
      title: 'Basic Health & Hygiene',
      category: 'health',
      duration: '4 weeks',
      level: 'Beginner',
      description: 'Learn essential health and hygiene practices for daily life.',
      students: 245,
      status: 'Ongoing',
      statusColor: 'success',
      image: '🏥'
    },
    {
      id: 2,
      title: 'Mental Wellness Workshop',
      category: 'mental',
      duration: '6 weeks',
      level: 'All Levels',
      description: 'Comprehensive mental health awareness and coping strategies.',
      students: 189,
      status: 'Starting Soon',
      statusColor: 'warning',
      image: '🧠'
    },
    {
      id: 3,
      title: 'Maternal Health Essentials',
      category: 'maternal',
      duration: '8 weeks',
      level: 'Beginner',
      description: 'Pre and post-natal care education for expecting mothers.',
      students: 156,
      status: 'Ongoing',
      statusColor: 'success',
      image: '👶'
    },
    {
      id: 4,
      title: 'Water, Sanitation & Hygiene',
      category: 'wash',
      duration: '5 weeks',
      level: 'Intermediate',
      description: 'Understanding WASH principles and implementation strategies.',
      students: 312,
      status: 'Ongoing',
      statusColor: 'success',
      image: '💧'
    },
    {
      id: 5,
      title: 'Nutrition for All Ages',
      category: 'nutrition',
      duration: '6 weeks',
      level: 'All Levels',
      description: 'Balanced nutrition principles and healthy eating habits.',
      students: 267,
      status: 'Ongoing',
      statusColor: 'success',
      image: '🥗'
    },
    {
      id: 6,
      title: 'Climate Change & Health',
      category: 'climate',
      duration: '7 weeks',
      level: 'Intermediate',
      description: 'Understanding the intersection of climate and public health.',
      students: 198,
      status: 'Upcoming',
      statusColor: 'warning',
      image: '🌍'
    },
  ]

  const categories = [
    { value: 'all', label: 'All Programs' },
    { value: 'health', label: 'Health' },
    { value: 'mental', label: 'Mental' },
    { value: 'maternal', label: 'Maternal' },
    { value: 'wash', label: 'WASH' },
    { value: 'nutrition', label: 'Nutrition' },
    { value: 'climate', label: 'Climate' },
  ]

  const filteredPrograms = selectedCategory === 'all' 
    ? onlinePrograms 
    : onlinePrograms.filter(program => program.category === selectedCategory)

  return (
    <section className="online-programs">
      <div className="programs-container">
        <div className="programs-header">
          <h2 className="animate-fade-in-up">Our Online Programs</h2>
          <p className="animate-fade-in-up">Learn from home at your own pace with our comprehensive online courses</p>
        </div>

        {/* Category Filter */}
        <div className="filter-section animate-fade-in-up">
          <h3>Choose a Category</h3>
          <div className="filter-buttons">
            {categories.map((category, index) => (
              <button
                key={category.value}
                className={`filter-btn ${selectedCategory === category.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.value)}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="programs-grid">
          {filteredPrograms.map((program, index) => (
            <div
              key={program.id}
              className="online-program-card animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="program-image-wrapper">
                <div className="program-emoji">{program.image}</div>
                <span className={`badge badge-${program.statusColor}`}>{program.status}</span>
              </div>

              <div className="program-content">
                <h3>{program.title}</h3>
                <p className="program-description">{program.description}</p>

                <div className="program-meta">
                  <div className="meta-item">
                    <span className="meta-icon">⏱️</span>
                    <span>{program.duration}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">📊</span>
                    <span>{program.level}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">👥</span>
                    <span>{program.students} enrolled</span>
                  </div>
                </div>

                <div className="program-footer">
                  <button className="enroll-btn">Enroll Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="no-programs">
            <p>No programs found in this category. Try another filter!</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default InterSessions
