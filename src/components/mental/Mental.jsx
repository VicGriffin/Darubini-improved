import React from 'react';
import { Link } from 'react-router-dom';
import wash from '../../assets/water3.jpeg';
import waste from '../../assets/programs/waste.jpeg';
import climate from '../../assets/programs/climate.jpeg';
import food from '../../assets/programs/food.jpeg';
import mental from '../../assets/programs/mental.jpeg'
import maternity from '../../assets/programs/maternity.jpeg';
import mentalHealthImage from '../../assets/mental.jpg';
import './mental.css';

function Mental() {
  return (
    <div className="mental-health-programs">
      <img src={mentalHealthImage} alt="Mental Health program" />
      <div className="content"> 
        <div className="mental-health-info"> 
          <h3>Mental Health and Suicide Prevention</h3>
          <p>
            Mental health includes our emotional, psychological, and social well-being. It affects how we think, feel, and act. It also helps determine how we handle stress, relate to others, and make healthy choices. Mental health is important at every stage of life, from childhood and adolescence through adulthood.
          </p>
          <p>
            Nearly 800,000 people die by suicide each year, with many more attempting it. Each suicide is a tragedy that impacts families, communities, and entire nations, leaving lasting effects on those left behind. Suicide can occur at any stage of life and was the second leading cause of death among 15-29-year-olds worldwide in 2015.
          </p>
          <p>
            Suicide is not limited to high-income countries but is a global issue affecting all regions. In 2015, over 78% of suicides occurred in low- and middle-income countries.
          </p>
          <p>
            Suicide is a significant public health concern, but it is preventable with timely, evidence-based, and often low-cost interventions. Effective national responses require a comprehensive, multisectoral suicide prevention strategy.
          </p>
          <h3>WHO Africa Repository</h3>
          <p>
            According to the WHO Africa repository, close to 800,000 people die due to suicide every year. For every suicide, there are many more people who attempt suicide each year. A prior suicide attempt is the single most important risk factor for suicide in the general population.
          </p>
          <p>
            Suicide is the second leading cause of death among 15–29-year-olds. 78% of global suicides occur in low- and middle-income countries. Ingestion of pesticide, hanging, and firearms are among the most common methods of suicide globally.
          </p>
          <h3>Our Objectives</h3>
          <ol>
            <li>Conduct widespread campaigns to raise awareness about mental health issues and the importance of seeking help.</li>
            <li>Organize community events, workshops, and seminars to discuss mental health.</li>
            <li>Train local health workers to recognize and address mental health issues.</li>
            <li>Create support groups for individuals dealing with mental health issues and those affected by suicide.</li>
            <li>Train community members, educators, and healthcare providers to recognize and respond to mental health crises.</li>
            <li>Implement mental health programs in schools to support young people.</li>
            <li>Collaborate with other organizations to build a strong advocacy network.</li>
            <li>Conduct research to better understand mental health issues and the effectiveness of interventions.</li>
            <li>Implement targeted interventions in communities to address mental health and prevent suicide.</li>
            <li>Work to reduce the stigma associated with mental health issues and seeking help.</li>
          </ol>
        </div>
      </div>
      <div className="more-programs"> {/* Section for additional programs */}
        <h4>Click to access more programs</h4>
        <div className="more-content">
          <img src={waste} alt="Waste Management Initiatives" />
          <p>Waste management initiatives</p>
        </div>
        <Link to="">Read more &#8599;</Link>
        <div className="more-content">
          <img src={wash} alt="WASH Programs" />
          <p>WASH programs</p>
        </div>
        <Link to="/wash-programs">Read more &#8599;</Link>
        <div className="more-content">
          <img src={mental} alt="Mental Health and Available Resources" />
          <p>Mental health and available resources</p>
        </div>
        <Link to="/mental">Read more &#8599;</Link>
        <div className="more-content">
          <img src={climate} alt="Climate Change and Public Health" />
          <p>Climate change and public health</p>
        </div>
        <Link to="/climate">Read more &#8599;</Link>
        <div className="more-content">
          <img src={food} alt="Nutrition and Overall Wellness" />
          <p>Nutrition and overall wellness</p>
        </div>
        <Link to="/nutrition">Read more &#8599;</Link>
        <div className="more-content">
          <img src={maternity} alt="Maternal Health and Well-being" />
          <p>Maternal health and well-being</p>
        </div>
        <Link to="/maternal">Read more &#8599;</Link>
      </div>
    </div>
  );
}

export default Mental;
