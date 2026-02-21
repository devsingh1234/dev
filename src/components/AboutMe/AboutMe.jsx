import React from 'react';
import './AboutMe.css';

const AboutMe = () => {
    return (
        <div className="about-me-page">
            <header className="about-header">
                <h1>About Me</h1>
                <div className="profile-subtitle">DevOps Engineer & Software Developer</div>
            </header>

            <main className="about-main">
                <section className="about-section">
                    <p>
                        <strong>Divyansh Kumar Singh</strong> is a DevOps Engineer and Software Developer with over two years of professional experience in designing, deploying, and managing scalable cloud-native applications. He specializes in DevOps, cloud infrastructure, backend development, and distributed systems, with strong expertise in Kubernetes, Docker, MySQL, Java, Node.js, Angular, and cloud platforms such as AWS, GCP, and Oracle Cloud.
                    </p>
                    <p>
                        Currently working as an <strong>SDE-1 (DevOps)</strong>, Divyansh has hands-on experience in building CI/CD pipelines, containerizing applications, managing Kubernetes clusters, automating deployments, and ensuring high availability and reliability of production systems. He has worked extensively with microservices architectures, infrastructure automation, and database systems, gaining deep practical knowledge of system design, database optimization, and cloud operations.
                    </p>
                    <p>
                        Divyansh holds a Bachelor of Technology degree from GLA University and is certified in Oracle Cloud Infrastructure and Microsoft Azure Fundamentals, demonstrating his commitment to continuous learning and cloud excellence.
                    </p>
                    <p>
                        Beyond his professional work, he actively builds personal projects using modern full-stack technologies such as Angular, Next.js, Express.js, Prisma, and MySQL. He is passionate about improving system performance, mastering DevOps practices, and advancing his expertise in cloud engineering, distributed systems, and AI/ML.
                    </p>
                    <p>
                        His career goal is to become a highly skilled <strong>DevOps and Cloud Architect</strong>, contribute to large-scale systems, and achieve top-tier engineering roles in leading technology organizations.
                    </p>
                </section>

                <section className="tech-stack">
                    <h3>Technologies & Skills</h3>
                    <div className="tech-tags">
                        <span>Kubernetes</span>
                        <span>Docker</span>
                        <span>AWS</span>
                        <span>GCP</span>
                        <span>Oracle Cloud</span>
                        <span>Java</span>
                        <span>Node.js</span>
                        <span>Angular</span>
                        <span>MySQL</span>
                        <span>CI/CD</span>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default AboutMe;
