import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Start Reading 📖
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Home | ${siteConfig.title}`}
      description="An open-source textbook for Physical AI & Humanoid Robotics">
      <HomepageHeader />
      <main>
        <section className={styles.homeSection}>
          <div className="container">
            <div className="row">
              <div className="col col--10 col--offset-1">
                <Heading as="h2" className="text--center">
                  Welcome to the world of Physical AI and Humanoid Robotics!
                </Heading>
                <p className="text--center">
                  This open-source textbook provides a comprehensive guide to understanding and building intelligent robots that interact with the physical world. From foundational concepts to advanced control systems and humanoid design, embark on a journey to explore the exciting frontier where AI meets embodiment.
                </p>
                <p className="text--center">
                  Navigate through the modules using the sidebar to delve into ROS2, simulation, hardware, VLA systems, and more. Each section is designed to provide both theoretical knowledge and practical insights.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
