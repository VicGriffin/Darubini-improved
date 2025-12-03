import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useNavigate } from 'react-router-dom';
import './enrol.css';

const EnrollmentForm = () => {
  const navigate = useNavigate();

  return (
    <div className="enrollment-form">
      <h2>Enroll in a Class at Darubini ya Afya</h2>
      <p className="enrollment-subtitle">
        Join our expert-led sessions on health education, disease prevention, first aid and more.
      </p>
      <Formik
        initialValues={{ fullName: '', email: '', phone: '', classType: '' }}
        validate={(values) => {
          const errors = {};
          if (!values.fullName) {
            errors.fullName = 'Full name is required';
          }
          if (!values.email) {
            errors.email = 'Email is required';
          } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
            errors.email = 'Please enter a valid email address';
          }
          if (!values.phone) {
            errors.phone = 'Phone number is required';
          }
          if (!values.classType) {
            errors.classType = 'Please select a class';
          }
          return errors;
        }}
        onSubmit={(values, { setSubmitting }) => {
          setTimeout(() => {
            alert(JSON.stringify(values, null, 2));
            setSubmitting(false);
            navigate('/thank-you');
          }, 400);
        }}
      >
        {({ isSubmitting }) => (
          <Form className="enrollment-form-inner">
            <div className="form-field">
              <label htmlFor="fullName">Full Name</label>
              <Field id="fullName" type="text" name="fullName" placeholder="Enter your full name" />
              <ErrorMessage name="fullName" component="div" className="error-text" />
            </div>

            <div className="form-field">
              <label htmlFor="email">Email Address</label>
              <Field id="email" type="email" name="email" placeholder="you@example.com" />
              <ErrorMessage name="email" component="div" className="error-text" />
            </div>

            <div className="form-field">
              <label htmlFor="phone">Phone Number</label>
              <Field id="phone" type="text" name="phone" placeholder="+254 700 000 000" />
              <ErrorMessage name="phone" component="div" className="error-text" />
            </div>

            <div className="form-field">
              <label htmlFor="classType">Class Type</label>
              <Field as="select" id="classType" name="classType">
                <option value="">Select a class</option>
                <option value="healthEducation">Health Education</option>
                <option value="diseasePrevention">Disease Prevention</option>
                <option value="firstAid">First Aid Training</option>
              </Field>
              <ErrorMessage name="classType" component="div" className="error-text" />
            </div>

            <button type="submit" disabled={isSubmitting} className="enrollment-submit">
              {isSubmitting ? 'Submitting...' : 'Enroll Now'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EnrollmentForm;
