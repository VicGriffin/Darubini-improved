import React from 'react';
import { Link } from 'react-router-dom';
import maternalHealthImage from '../../assets/maternal.jpg';
import wash from '../../assets/water3.jpeg';
import waste from '../../assets/programs/waste.jpeg';
import climate2 from '../../assets/programs/climate.jpeg';
import food from '../../assets/programs/food.jpeg';
import maternity from '../../assets/programs/maternity.jpeg';
import mental from '../../assets/programs/mental.jpeg';
import './maternal.css'

function Maternal() {
  return (
    <div className="climate">
      <img src={maternalHealthImage} alt="Maternal Health program" />
      <div className="content">
        <div className="climate-info">
          <h3>Maternal Health</h3>
          <p>
            Maternal health encompasses the well-being of women during pregnancy, childbirth, and the postpartum period. Key factors contributing to maternal illness and death include bleeding, infections, high blood pressure, unsafe abortions, and obstructed labor.
          </p>
          <p>
            Addressing sexual and reproductive health is also a matter of human rights. Inadequate progress in this area negatively impacts various health outcomes, including infant and child mortality rates and HIV prevention and care.
          </p>
          <p>
            In Africa, there are significant disparities within regions regarding basic maternal health services like antenatal care. While Southern Africa achieved nearly universal coverage in 2010, around one-third of pregnant women in West Africa lacked access to these vital services.
          </p>
          <p>
            Early childbearing poses increased health risks for both mothers and infants. It is also associated with lower educational attainment and higher poverty levels. The African Region has the highest adolescent birth rate, with approximately 120 births per 1,000 adolescent women.
          </p>
          <p>
            Greater access to safe, affordable, and effective contraceptive methods has given individuals more choices and opportunities for responsible reproductive decision-making.
          </p>
          <h3>According to the WHO Africa repository</h3>
          <p>
            Every day, approximately 830 women die from preventable causes related to pregnancy and childbirth.
            99% of all maternal deaths occur in developing countries.
            Maternal mortality is higher in women living in rural areas and among poorer communities.
            Young adolescents face a higher risk of complications and death as a result of pregnancy than other women.
            Skilled care before, during, and after childbirth can save the lives of women and newborn babies.
            Between 1990 and 2015, maternal mortality worldwide dropped by about 44%.
            Between 2016 and 2030, as part of the Sustainable Development Goals, the target is to reduce the global maternal mortality ratio to less than 70 per 100,000 live births.
          </p>
          <h3>Our Objectives</h3>
          <ol>
            <li>Educate women and communities about prenatal care, safe childbirth practices, and postpartum care.</li>
            <li>Offer information and resources on contraception and reproductive health.</li>
            <li>Ensure that services are accessible to underserved and remote communities.</li>
            <li>Establish peer support groups for expectant and new mothers.</li>
            <li>Use media campaigns to highlight maternal health issues and the importance of healthcare access.</li>
            <li>Research local maternal health challenges to tailor interventions effectively.</li>
            <li>Train local healthcare workers in modern practices and emergency care to improve service delivery.</li>
            <li>Offer support during emergencies or natural disasters to ensure continued maternal care.</li>
          </ol>
        </div>
      </div>
      <div className="more-programs">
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
          <img src={climate2} alt="Climate Change and Public Health" />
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

export default Maternal;
