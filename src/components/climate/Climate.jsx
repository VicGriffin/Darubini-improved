import React from 'react';
import { Link } from 'react-router-dom';
import wash from '../../assets/water3.jpeg';
import waste from '../../assets/programs/waste.jpeg'
import climate2 from '../../assets/programs/climate.jpeg'
import food from '../../assets/programs/food.jpeg'
import maternity from '../../assets/programs/maternity.jpeg'
import water from '../../assets/programs/water.jpeg'
import mental from '../../assets/programs/mental.jpeg'
import climate from '../../assets/climate1.jpeg';
import './climate.css';

function Climate() {
  return (
    <div className="climate">
      <img src={climate} alt="Climate change image" />
      <div className="content">
        <div className="climate-info">
        <h3>Climate Change</h3>
        <p>
          Climate change, a defining issue of our time, has far-reaching consequences that extend beyond the environment and economy, deeply affecting human health. As the planet warms, the frequency and intensity of extreme weather events increase, altering ecosystems and the spread of diseases. This article explores the multifaceted impacts of climate change on health and underscores the urgent need for comprehensive strategies to mitigate and adapt to these effects.
        </p>
        <p>
          Heat-Related Illnesses and Deaths <br />
          Rising global temperatures have led to more frequent and severe heatwaves, posing significant health risks. Heat stress, heat exhaustion, and heatstroke become more common, particularly affecting vulnerable populations such as the elderly, children, and those with chronic illnesses. Prolonged exposure to high temperatures exacerbates cardiovascular, respiratory, and kidney diseases, increasing mortality rates during heatwaves.
        </p>
        <p>
          Vector-Borne Diseases <br />
          Climate change alters the habitats and behaviors of disease vectors like mosquitoes and ticks, facilitating the spread of vector-borne diseases. Warmer temperatures and changing precipitation patterns extend the range and season of vectors, increasing the incidence of diseases such as malaria, dengue fever, Zika virus, and Lyme disease. Regions previously unaffected by these diseases are now experiencing outbreaks, challenging public health systems.
        </p>
        <p>
          Water and Food Security <br />
          Changes in water quality and availability due to climate change heighten the risk of waterborne diseases. Contaminated water supplies lead to outbreaks of diseases like cholera and other diarrheal illnesses. Additionally, climate change affects crop yields, leading to food shortages and malnutrition. Vulnerable regions face heightened food insecurity, with rising temperatures promoting the growth of foodborne pathogens, further compromising food safety.
        </p>
        <p>
          Air Quality <br />
          Deteriorating air quality is another significant health impact of climate change. Increased air pollution from wildfires, dust storms, and elevated ground-level ozone levels exacerbates respiratory conditions such as asthma and chronic obstructive pulmonary disease (COPD). Higher carbon dioxide levels and warmer temperatures also increase pollen production, worsening allergies and respiratory diseases.
        </p>
        <p>
          Extreme Weather Events <br />
          The frequency and severity of natural disasters, including hurricanes, floods, and storms, are on the rise due to climate change. These events cause injuries, deaths, and displacement, disrupting healthcare services and leading to long-term mental health issues. Destruction of infrastructure, including hospitals and clinics, hampers access to essential health services and emergency care, compounding the health crisis in affected areas.
        </p>
        <p>
          Mental Health <br />
          The direct and indirect effects of climate change, such as natural disasters and displacement, lead to increased stress, anxiety, and depression. Individuals affected by severe weather events and prolonged recovery processes are at higher risk of developing post-traumatic stress disorder (PTSD). The psychological toll of climate change is significant, affecting both individuals and communities.
        </p>
        <p>
          Nutritional Impacts <br />
          Climate change impacts agricultural productivity, affecting the availability and prices of nutritious food. Reduced crop yields and declining livestock production contribute to malnutrition, particularly in vulnerable populations. Ocean warming and acidification also impact fish stocks, affecting food security and nutrition for communities reliant on seafood.
        </p>
        <p>
          Population Displacement <br />
          Climate change-induced phenomena like sea-level rise, droughts, and extreme weather events force communities to migrate. This displacement leads to overcrowded living conditions, increasing the risk of communicable diseases. Additionally, the influx of displaced populations places additional strain on health services and infrastructure in receiving areas, challenging their capacity to respond effectively.
        </p>
        <p>
          Occupational Health <br />
          Individuals working in agriculture, construction, and other outdoor occupations face increased risks of heat-related illnesses and exposure to environmental hazards. Loss of livelihood due to climate impacts on agriculture and fisheries contributes to economic stress and associated health issues, affecting the well-being of entire communities.
        </p>
        <p>
          Ecosystem Services <br />
          Disruption of ecosystems and loss of biodiversity due to climate change affect the availability of medicinal plants and the natural regulation of disease vectors. Degraded ecosystems impair natural water filtration, leading to poorer water quality and increased health risks. The intricate link between ecosystems and human health underscores the importance of preserving biodiversity and ecosystem services.
        </p>
        <h3>WHO Africa Repository</h3>
        <p>
          According to the WHO Africa repository, between 2030 and 2050, climate change is expected to cause approximately 250,000 additional deaths per year, from malnutrition, malaria, diarrhea, and heat stress. The direct damage costs to health (i.e., excluding costs in health-determining sectors such as agriculture and water and sanitation) are estimated to be between US$ 2-4 billion/year by 2030.
        </p>
        <p>
          Areas with weak health infrastructure – mostly in developing countries – will be the least able to cope without assistance to prepare and respond.
        </p>
        <p>
          Reducing emissions of greenhouse gases through better transport, food, and energy-use choices can result in improved health, particularly through reduced air pollution.
        </p>
        </div>
      </div>
      <div className="more-programs">
        <h4>click to access more programs</h4>
        <div className="more-content">
          <img src={waste} alt="" />
          <p>waste management initiatives</p>
        </div>
        <Link to="">read more &#8599;</Link>
        <div className="more-content">
          <img src={wash} alt="" />
          <p> wash programs</p>
          </div>
          <Link to="/wash-programs">read more &#8599;</Link>
        <div className="more-content">
          <img src={mental} alt="" />
          <p>mental health and available resources</p>
          </div>
          <Link to="/mental">read more &#8599;</Link>
        <div className="more-content">
          <img src={climate} alt="" />
          <p>climate change and public health</p>
          </div>
          <Link to="/climate">read more &#8599;</Link>
        <div className="more-content">
          <img src={food} alt="" />
          <p>nutrition and overall wellness</p>
          </div>
          <Link to="/nutrition">read more &#8599;</Link>
        <div className="more-content">
          <img src={maternity} alt="" />
          <p>maternal health and weel-being</p>
          </div>
          <Link to="/maternal">read more &#8599; </Link>
      </div>
    </div>
  );
}

export default Climate;
