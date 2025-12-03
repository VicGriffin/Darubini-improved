import React from 'react';
import { Link } from 'react-router-dom';
import waste from '../../assets/programs/waste.jpeg';
import climate from '../../assets/programs/climate.jpeg';
import food from '../../assets/programs/food.jpeg';
import maternity from '../../assets/programs/maternity.jpeg';
import mental from '../../assets/programs/mental.jpeg';
import wash from '../../assets/water3.jpeg';
import './wash.css';

function WashPrograms() {
  return (
    <div className="wash-programs"> {/* Main container for the WASH programs section */}
      <img src={wash} alt="WASH program" />
      <div className="content"> {/* Container for the content section */}
        <div className="wash-info"> {/* Information section */}
          <div className='hero-wash'>
            <h3>WASH Programs and Resources</h3>
          </div>
          <p>
            Contaminated water and poor sanitation are linked to the transmission of diseases like cholera, diarrhea, dysentery, hepatitis A, typhoid, and polio. Lack of adequate or properly managed water and sanitation services exposes individuals to preventable health risks. This is especially true in healthcare facilities where the absence of proper water, sanitation, and hygiene services increases the risk of infection for both patients and staff. Worldwide, 15% of patients acquire an infection during a hospital stay, with this rate being significantly higher in low-income countries.
          </p>
          <p>
            Inadequate management of urban, industrial, and agricultural wastewater results in dangerously contaminated or chemically polluted drinking water for hundreds of millions of people.
          </p>
          <p>
            Each year, an estimated 842,000 people die from diarrhea due to unsafe drinking water, sanitation, and hand hygiene. However, diarrhea is largely preventable, and addressing these risk factors could save the lives of 361,000 children under the age of five annually. When water is not readily available, people may prioritize handwashing less, increasing the risk of diarrhea and other diseases.
          </p>
          <p>
            Diarrhea is the most well-known disease associated with contaminated food and water, but other hazards exist. Nearly 240 million people suffer from schistosomiasis, a chronic disease caused by parasitic worms contracted from infested water.
          </p>
          <p>
            In many regions, water-borne insects transmit diseases like dengue fever. These insects, known as vectors, can breed in clean water, including household drinking water containers. Simple measures like covering water storage containers can reduce vector breeding and also decrease fecal contamination of water at the household level.
          </p>
          <h3>WHO Africa Repository</h3>
          <p>
            According to the WHO Africa repository, contaminated water and poor sanitation are linked to the transmission of diseases like cholera, diarrhea, dysentery, hepatitis A, typhoid, and polio. Lack of adequate or properly managed water and sanitation services exposes individuals to preventable health risks. This is especially true in healthcare facilities where the absence of proper water, sanitation, and hygiene services increases the risk of infection for both patients and staff. Worldwide, 15% of patients acquire an infection during a hospital stay, with this rate being significantly higher in low-income countries.
          </p>
          <p>
            Inadequate management of urban, industrial, and agricultural wastewater results in dangerously contaminated or chemically polluted drinking water for hundreds of millions of people.
          </p>
          <p>
            Each year, an estimated 842,000 people die from diarrhea due to unsafe drinking water, sanitation, and hand hygiene. However, diarrhea is largely preventable, and addressing these risk factors could save the lives of 361,000 children under the age of five annually. When water is not readily available, people may prioritize handwashing less, increasing the risk of diarrhea and other diseases.
          </p>
          <p>
            Diarrhea is the most well-known disease associated with contaminated food and water, but other hazards exist. Nearly 240 million people suffer from schistosomiasis, a chronic disease caused by parasitic worms contracted from infested water.
          </p>
          <p>
            In many regions, water-borne insects transmit diseases like dengue fever. These insects, known as vectors, can breed in clean water, including household drinking water containers. Simple measures like covering water storage containers can reduce vector breeding and also decrease fecal contamination of water at the household level.
          </p>
          <h3>Our Objectives</h3>
          <ol>
            <li>Build and promote the use of sanitary latrines and toilets in communities and households.</li>
            <li>Implement systems for the safe treatment and disposal of urban, industrial, and agricultural wastewater.</li>
            <li>Conduct community-based educational programs on the importance of safe water, proper sanitation, and good hygiene practices.</li>
            <li>Promote handwashing with soap at critical times (after using the toilet, before eating, etc.) to reduce the incidence of diarrhea and other diseases.</li>
            <li>Educate communities about water-borne diseases and preventive measures, including the dangers of standing water and how to cover water storage containers to prevent vector breeding.</li>
            <li>Train healthcare workers in infection prevention and control practices, including proper hand hygiene and sanitation protocols.</li>
            <li>Advocate for and support the development of policies and regulations that ensure access to safe water and sanitation.</li>
            <li>Mobilize funding and resources for WASH projects through grants, donations, and partnerships.</li>
            <li>Implement systems to monitor and evaluate the impact of WASH interventions on community health and environmental sustainability.</li>
            <li>Facilitate Community-Led Total Sanitation programs to empower communities to eliminate open defecation and improve sanitation practices through participatory methods.</li>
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

export default WashPrograms;
