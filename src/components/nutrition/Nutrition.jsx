import React from 'react';
import { Link } from 'react-router-dom';
import wash from '../../assets/water3.jpeg';
import waste from '../../assets/programs/waste.jpeg';
import climate from '../../assets/programs/climate.jpeg';
import food from '../../assets/programs/food.jpeg';
import maternity from '../../assets/programs/maternity.jpeg';
import mental from '../../assets/programs/mental.jpeg';
import nutritionImage from '../../assets/nutrition.jpg'; 
import './nutrition.css';

function Nutrition() {
  return (
    <>
      <div className="climate">
        <img src={nutritionImage} alt="Nutrition and Health program" />
        <div className="content">
          <div className="climate-info"> 
            <h3>Nutrition and Health</h3>
            <p>
              Malnutrition, encompassing both undernutrition and overnutrition, is a major public health concern in Africa. Undernutrition, including stunting, wasting, and micronutrient deficiencies, affects millions of children and adults. According to the World Health Organization (WHO), nearly 40% of children under five in Africa are stunted, reflecting chronic undernutrition. This condition impairs cognitive development, physical growth, and immune function, leading to a higher susceptibility to infections and diseases.
            </p>
            <p>
              Micronutrient deficiencies, particularly of iron, vitamin A, and iodine, are widespread in Africa. Iron deficiency anemia is prevalent among women and children, causing fatigue, weakened immunity, and complications during pregnancy. Vitamin A deficiency can lead to blindness and increased mortality among children, while iodine deficiency results in goiter and cognitive impairments. Addressing these deficiencies through food fortification, supplementation, and dietary diversification is crucial for improving public health.
            </p>
            <p>
              Africa is experiencing a nutritional transition characterized by the coexistence of undernutrition and overnutrition within the same communities and even households. This "double burden" of malnutrition poses significant health challenges. Urbanization and lifestyle changes have led to an increase in obesity and diet-related non-communicable diseases (NCDs) such as diabetes, hypertension, and cardiovascular diseases. The shift towards processed foods high in sugar, salt, and unhealthy fats, combined with sedentary lifestyles, contributes to this growing epidemic. Obesity rates are rising, particularly among women and urban populations.
            </p>
            <p>
              The double burden of malnutrition places immense pressure on health systems already strained by infectious diseases and limited resources. Managing the complex interplay between undernutrition and overnutrition requires integrated approaches that address both ends of the nutritional spectrum. Strengthening primary healthcare, promoting healthy eating habits, and ensuring access to nutritious foods are essential components of this strategy.
            </p>
            <h3>Our Objectives</h3>
            <ol>
              <li>Implement community-based programs to educate individuals about the importance of balanced diets and proper nutrition.</li>
              <li>Develop and distribute educational materials (brochures, posters, videos).</li>
              <li>Support local agriculture by providing seeds, tools, and training to smallholder farmers.</li>
              <li>Advocate for policies that provide financial and technical support to farmers.</li>
              <li>Implement programs to address micronutrient deficiencies through supplementation and fortification.</li>
              <li>Focus on improving the nutrition of mothers and children to ensure healthy development.</li>
              <li>Partner with local governments and international agencies to coordinate relief efforts.</li>
              <li>Advocate for policies that support food security and nutrition at the local, national, and international levels.</li>
              <li>Support the strengthening of health systems to provide integrated nutrition services.</li>
              <li>Develop and implement social protection programs to support vulnerable populations.</li>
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
    </>
  );
}

export default Nutrition;
