import './about.css'
import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import type { Variants } from 'framer-motion'

const STATS = [
  { value: '5+',   label: 'years_of_coding',    suffix: '+', num: 5  },
  { value: '0',    label: 'undefined_behavior', suffix: '',  num: 0  },
  { value: '3',    label: 'tech_internships',   suffix: '',  num: 3  },
  { value: '10+',  label: 'shipped_projects',   suffix: '+', num: 10 },
  { value: '∞',    label: 'curiosity.level',    suffix: '∞', num: -1 },
]

const INTERESTS = [
  'Embedded Systems', 'AI & Machine Learning', 'Space & Robotics',
  'Systems Programming', '3D Graphics', 'Volleyball'
]

interface EducationItemData {
  id: string
  school: string
  degree: string
  duration: string
  meta: string
}

const EDUCATION: EducationItemData[] = [
  {
    id: 'agh',
    school: 'AGH University of Krakow',
    degree: 'B.Sc. Computer Science for Embedded Systems',
    duration: '2026 - Present',
    meta: 'Member of AGH Space Systems (Rover Team)',
  },
  {
    id: 'szybinski',
    school: 'Władysław Szybiński School Complex, Cieszyn',
    degree: 'Programming Technician (INF.03 & INF.04)',
    duration: '2021 - 2026',
    meta: '97% vocational exam · 86% extended CS Matura',
  },
]

interface Job {
  id: string,
  role: string,
  firm: string,
  description: React.ReactNode,
  startDate: string,
  duration: string,
}

const EXPERIENCES: Job[] = [
  {
    id: 'agh-space-systems',
    role: 'Rover Team - Electronics & Firmware',
    firm: 'AGH Space Systems',
    duration: 'Nov 2026 - Present',
    startDate: '2026-11',
    description: (
      <>
        Designing and developing electronics and embedded firmware for the AGH Space Systems rover.
      </>
    )
  },
  {
    id: 'dt-poland',
    role: 'Software & QA Intern',
    firm: 'Digital Technology Poland (DTP)',
    duration: 'Mar 2025 - Apr 2025',
    startDate: '2025-03',
    description: (
      <>
        Redesigned the E2E test architecture by migrating <strong>250 tests</strong> from Cypress to <strong>Playwright</strong> with multithreaded execution, cutting full-day cycles down to a few dozen minutes. Optimized Digital Twin data flows by an average of <strong>70%</strong> and built a regression suite to catch inconsistencies before release.
      </>
    )
  },
  {
    id: 'zzoz-hospital',
    role: 'Mobile App Developer Intern',
    firm: 'Healthcare Facilities Team in Cieszyn',
    duration: 'May 2024 - Jun 2024',
    startDate: '2024-05',
    description: (
      <>
        Built a <strong>Kotlin</strong> Android app for tracking hundreds of medical devices, replacing outdated barcode scanners and manual Excel entry. Gathered requirements directly from hospital staff, cutting per-item registration time from <strong>~1 minute to a few seconds</strong>.
      </>
    )
  },
  {
    id: 'vitalis-erasmus',
    role: 'IT & Software Intern',
    firm: 'VITALIS (Erasmus+ International Internship, Germany)',
    duration: 'Mar 2024',
    startDate: '2024-03',
    description: (
      <>
        Planned, deployed, and optimized company IT infrastructure (OS, networks, servers), designed a <strong>SmartHome</strong> network and websites, and collaborated on software development and testing within an international English-speaking team.
      </>
    )
  }
]

function ExperienceItem({ job, index }: { job: Job; index: number }) {
  return (
    <motion.div
      className="experience-item"
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
    >
      <div className="experience-header">
        <div className="exp-title-row">
          <span className="exp-role">{job.role}</span>
          <span className="exp-duration">{job.duration}</span>
        </div>
        <span className="exp-firm">@ {job.firm}</span>
      </div>
      <p className="card-body-text">{job.description}</p>
    </motion.div>
  )
}

function useCountUp(num: number, active: boolean, duration = 1400) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (!active || num <= 0) return
    const startTime = performance.now()
    let rafId = 0
    const tick = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.floor(eased * num))
      if (t < 1) rafId = requestAnimationFrame(tick)
      else setDisplay(num)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [num, active, duration])
  return display
}

function StatNode({ stat, index, active }: { stat: typeof STATS[0]; index: number; active: boolean }) {
  const count = useCountUp(stat.num, active)

  return (
    <motion.div
      className="stat-node"
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={active ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.5,
        ease: [0.34, 1.2, 0.64, 1],
        delay: index * 0.07
      }}
      whileHover={{
        scale: 1.04,
        borderColor: 'rgba(255, 160, 87, 0.5)',
        boxShadow: '0 0 24px rgba(255, 122, 26, 0.18)',
        transition: { type: 'spring', stiffness: 400, damping: 22 }
      }}
    >
      <motion.span
        className="stat-node-val"
        transition={{ duration: 1.2, delay: index * 0.07 + 0.3, ease: 'easeInOut' }}
      >
        {stat.num === -1 ? stat.value : `${count}${stat.suffix}`}
      </motion.span>
      <span className="stat-node-lbl">{stat.label}</span>
    </motion.div>
  )
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(6px)' },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      delay,
    }
  })
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const sortedExperiences = [...EXPERIENCES].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  )

  return (
    <section className="about section-wrapper" id="about" ref={ref}>
      <motion.div
        className="section-centered-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-tag">about.tsx - export default About</p>
        <h2 className="section-display-title">About <span className="marked">Me</span></h2>
      </motion.div>

      <div className="about-layout-container">
        <div className="about-stats-row">
          {STATS.map((stat, i) => (
            <StatNode key={stat.label} stat={stat} index={i} active={isInView} />
          ))}
        </div>

        <div className="about-text-grid">
          <div className="about-top-row">
            <motion.div
              className="about-card"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              custom={0.05}
              whileHover={{ borderColor: 'rgba(255, 160, 87, 0.35)', transition: { duration: 0.2 } }}
            >
              <p className="card-comment-tag">/** approach **/</p>
              <p className="card-body-text">
                I choose to work on complex optimization problems where efficiency isn&apos;t just a bonus, but a strict requirement.
                My goal is always to build clean, predictable software with a deep understanding of the underlying hardware, preferring direct control over layered abstractions.
              </p>

              <div className="approach-interests">
                <p className="card-comment-tag">/** core interests **/</p>
                <motion.div
                  className="interests-pill-box"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
                >
                  {INTERESTS.map(tag => (
                    <motion.span
                      className="interest-pill"
                      key={tag}
                      variants={{
                        hidden: { opacity: 0, scale: 0.8, y: 8 },
                        visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 350, damping: 20 } }
                      }}
                      whileHover={{
                        borderColor: 'rgba(255, 160, 87, 0.5)',
                        color: 'var(--purple-light)',
                        scale: 1.05,
                        transition: { duration: 0.15 }
                      }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="about-card"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              custom={0.1}
              whileHover={{ borderColor: 'rgba(255, 160, 87, 0.35)', transition: { duration: 0.2 } }}
            >
              <p className="card-comment-tag">/** education **/</p>
              <div className="education-list">
                {EDUCATION.map(edu => (
                  <div className="education-item" key={edu.id}>
                    <div className="edu-header">
                      <span className="edu-school">{edu.school}</span>
                      <span className="edu-duration">{edu.duration}</span>
                    </div>
                    <p className="edu-degree">{edu.degree}</p>
                    <p className="edu-meta">{edu.meta}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            className="about-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            custom={0.15}
            whileHover={{ borderColor: 'rgba(255, 160, 87, 0.35)', transition: { duration: 0.2 } }}
          >
            <p className="card-comment-tag">/** experience **/</p>
            <div className="experience-list">
              {sortedExperiences.map((job, index) => (
                <ExperienceItem key={job.id} job={job} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
