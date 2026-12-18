import './skills.css'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { IconType } from 'react-icons'
import {
  SiC,
  SiCplusplus,
  SiRust,
  SiPython,
  SiTypescript,
  SiKotlin,
  SiRaspberrypi,
  SiEspressif,
  SiArm,
  SiKicad,
  SiOpengl,
  SiCmake,
  SiGit,
  SiDocker,
  SiLinux,
  SiBlender,
  SiNumpy,
  SiPytorch,
  SiScikitlearn,
} from 'react-icons/si'
import { FaMicrochip } from 'react-icons/fa'
import { FaMasksTheater } from 'react-icons/fa6'
import { TbCircuitResistor, TbBrain } from 'react-icons/tb'

type Skill = { name: string; Icon: IconType }

const CATEGORIES: {
  title: string
  shortTitle: string
  importStr: string
  tag?: string
  skills: Skill[]
}[] = [
  {
    title: 'Languages',
    shortTitle: '// @shanter/languages',
    importStr: "import * as languages from '@shanter/languages'",
    skills: [
      { name: 'C++',        Icon: SiCplusplus  },
      { name: 'C',          Icon: SiC          },
      { name: 'Rust',       Icon: SiRust       },
      { name: 'Python',     Icon: SiPython     },
      { name: 'TypeScript', Icon: SiTypescript },
      { name: 'Kotlin',     Icon: SiKotlin     },
    ],
  },
  {
    title: 'Embedded & Hardware',
    shortTitle: '// @shanter/embedded',
    importStr: "import * as embedded from '@shanter/embedded'",
    skills: [
      { name: 'RP2040',                   Icon: SiRaspberrypi     },
      { name: 'ESP32',                    Icon: SiEspressif       },
      { name: 'ARM',                      Icon: SiArm             },
      { name: 'Bare Metal / Embassy',     Icon: FaMicrochip       },
      { name: 'I2C · SPI · UART · DMA',   Icon: TbCircuitResistor },
      { name: 'PCB & Fusion 360',         Icon: SiKicad           },
    ],
  },
  {
    title: 'Systems, Graphics & Tools',
    shortTitle: '// @shanter/systems_tools',
    importStr: "import * as tools from '@shanter/systems_tools'",
    skills: [
      { name: 'OpenGL / wgpu', Icon: SiOpengl       },
      { name: 'CMake',         Icon: SiCmake        },
      { name: 'Git',           Icon: SiGit          },
      { name: 'Docker',        Icon: SiDocker       },
      { name: 'Playwright',    Icon: FaMasksTheater },
      { name: 'Linux',         Icon: SiLinux        },
      { name: 'Blender',       Icon: SiBlender      },
    ],
  },
  {
    title: 'AI & Machine Learning',
    shortTitle: '// @shanter/ai_ml',
    tag: 'learning',
    importStr: "import * as ai_ml from '@shanter/ai_ml'",
    skills: [
      { name: 'Machine Learning', Icon: TbBrain       },
      { name: 'NumPy',            Icon: SiNumpy       },
      { name: 'PyTorch',          Icon: SiPytorch     },
      { name: 'scikit-learn',     Icon: SiScikitlearn },
    ],
  },
]

function ImportLine({ raw }: { raw: string }) {
  const match = raw.match(/^import\s+\*\s+as\s+(\S+)\s+from\s+(['"].*?['"])$/)
  if (!match) return <span className="skill-import">{raw}</span>
  return (
    <span className="skill-import">
      <span className="keyword">import</span>&nbsp;
      <span className="braces">*</span>&nbsp;
      <span className="keyword">as</span>&nbsp;
      <span className="variables">{match[1]}</span>&nbsp;
      <span className="keyword">from</span>&nbsp;
      <span className="string">{match[2]}</span>
    </span>
  )
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(4px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.1
    }
  })
}

const badgeVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 360,
      damping: 22,
      delay: i * 0.04
    }
  })
}

export default function Skills() {
  return (
    <section className="skills section-wrapper" id="skills">
      <motion.div
        className="section-centered-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-tag">skills.cpp - tech_stack::config</p>
        <h2 className="section-display-title">Technical <span className="marked">Stack</span></h2>
      </motion.div>

      <div className="skills-layout-container">
        <motion.div
          className="skills-focus-banner"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        >
          <span className="banner-eyebrow">#define FOCUS</span>
          <p className="banner-text">
            C++ and Rust are where I&apos;m most at home, with Python, TypeScript and Kotlin around them. I move between firmware, game engines and software, and I like knowing what&apos;s happening underneath whichever one I&apos;m working on.
          </p>
        </motion.div>

        <div className="skills-modules-list">
          {CATEGORIES.map((cat, ci) => (
            <motion.div
              className="skill-ide-card"
              key={cat.title}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              custom={ci}
            >
              <div className="ide-card-header">
                <div className="ide-dots">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </div>
                <div className="ide-tab-title">
                  <span className="ide-import-full"><ImportLine raw={cat.importStr} /></span>
                  <span className="ide-import-short">{cat.shortTitle}</span>
                </div>
                {cat.tag && <span className="ide-card-tag">{cat.tag}</span>}
              </div>
              <div className="ide-card-body">
                {cat.skills.map((sk, si) => {
                  const IconComponent = sk.Icon
                  return (
                    <motion.div
                      className="skill-item-badge"
                      key={sk.name}
                      variants={badgeVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      custom={si}
                      whileHover={{
                        borderColor: 'rgba(255, 160, 87, 0.5)',
                        scale: 1.05,
                        transition: { duration: 0.15 }
                      }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <span className="badge-icon-svg" aria-hidden="true">
                        <IconComponent size={16} />
                      </span>
                      <span className="badge-name">{sk.name}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
