'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import styles from './LandingPage.module.css';

const roles = [
  {
    key: 'student',
    label: 'Student',
    description: 'Access your schedule and assignments.',
  },
  {
    key: 'teacher',
    label: 'Teacher',
    description: 'Manage classes and communicate with students.',
  },
  {
    key: 'parent',
    label: 'Parent',
    description: "Stay updated on your child's progress.",
  },
];

const LandingPage: React.FC = () => {
  const router = useRouter();

  const handleLogin = (role: string) => {
    router.push(`/login?role=${role}`);
  };

  return (
    <div className={styles.landingContainer}>
      <header className={styles.hero}>
        <h1>Welcome to Schedule-AI</h1>
        <p>
          Smart scheduling for students, teachers, and parents. Seamlessly manage classes, assignments, and meetings.
        </p>
      </header>
      <section className={styles.loginOptions}>
        {roles.map((role) => (
          <div
            className={styles.loginCard}
            key={role.key}
            onClick={() => handleLogin(role.key)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleLogin(role.key);
            }}
          >
            <h2>{role.label}</h2>
            <p>{role.description}</p>
            <button type="button">Login as {role.label}</button>
          </div>
        ))}
      </section>
    </div>
  );
};

export default LandingPage;