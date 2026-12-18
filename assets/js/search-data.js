// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Journal articles, conference papers and abstracts, preprints, and manuscripts under review in clinical AI, digital health, and respiratory medicine.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-research",
          title: "research",
          description: "Machine learning for healthcare, from model development to clinical adoption — three research themes, each stating what was built, where it is used or validated, and what comes next.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses, invited lectures, and guest talks.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum Vitae of Kyung Hyun Lee — Machine Learning for Healthcare, from Model Development to Clinical Adoption · PhD Student in Digital Health · Co-founder &amp; CEO of BreathYou Co., Ltd.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-people",
          title: "people",
          description: "people I work with and have mentored",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "Research notes, paper reviews, and reflections on medical AI.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "post-notes-from-ers-congress-2026",
        
          title: "Notes from ERS Congress 2026",
        
        description: "Presenting a poster at ERS Congress 2026 in Barcelona on reading repeated screening spirometry as a trajectory to anticipate airflow obstruction.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ers-2026/";
          
        },
      },{id: "post-notes-from-aki-amp-crrt-2026",
        
          title: "Notes from AKI &amp; CRRT 2026",
        
        description: "Reflections from AKI &amp; CRRT 2026 on continuous AKI prediction, LLM-embedded nursing notes, clinical deployment, and the updated KDIGO guideline.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/aki-crrt-2026/";
          
        },
      },{id: "news-presented-an-oral-poster-on-online-simulation-evaluation-of-aki-prediction-models-at-aki-amp-amp-crrt-2026-san-diego-conference-notes",
          title: 'Presented an oral poster on online-simulation evaluation of AKI prediction models at AKI...',
          description: "",
          section: "News",},{id: "news-published-in-npj-digital-medicine-multi-center-external-validation-of-deep-learning-aki-prediction-models-under-simulated-continuous-monitoring-paper",
          title: 'Published in npj Digital Medicine: multi-center external validation of deep learning AKI prediction...',
          description: "",
          section: "News",},{id: "news-appointed-lecturer-in-the-department-of-sport-science-university-of-seoul-teaching-exercise-and-digital-healthcare-fall-2026",
          title: 'Appointed lecturer in the Department of Sport Science, University of Seoul, teaching Exercise...',
          description: "",
          section: "News",},{id: "news-presented-a-poster-on-spirometry-trajectories-and-incident-airflow-obstruction-at-the-ers-international-congress-2026-barcelona-conference-notes",
          title: 'Presented a poster on spirometry trajectories and incident airflow obstruction at the ERS...',
          description: "",
          section: "News",},{id: "news-paper-accepted-at-the-neurips-2026-workshop-on-responsible-communication-of-machine-learning-research-in-biomedicine-rcmlr-median-alert-lead-time-tracks-how-long-patients-were-observed-and-runs-opposite-to-specificity-poster-presentation-on-12-december-2026-sydney-also-served-as-a-reviewer-for-the-workshop",
          title: 'Paper accepted at the NeurIPS 2026 Workshop on Responsible Communication of Machine Learning...',
          description: "",
          section: "News",},{id: "news-breathyou-co-ltd-received-the-korea-entrepreneurship-foundation-chairperson-s-award-encouragement-award-at-sprint-next-unicorn-s-day-november-following-excellence-awards-at-three-sungkyunkwan-university-startup-programs-in-2026-the-consortium-lab-based-startup-camp-august-the-lab-startup-competition-september-and-the-pre-tex-corps-business-plan-presentation-october-the-team-also-completed-the-ministry-of-education-s-2026-student-startup-promising-team-300-program-leap-track-in-october-receiving-a-certificate-from-the-minister-of-education",
          title: 'BreathYou Co., Ltd. received the Korea Entrepreneurship Foundation Chairperson’s Award (Encouragement Award) at...',
          description: "",
          section: "News",},{id: "projects-asthma-diagnosis-ai-model-development",
          title: 'Asthma Diagnosis AI Model Development',
          description: "AI model for asthma diagnosis using methacholine challenge test data from Samsung Medical Center, achieving comparable performance with a single test.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/asthma_ai/";
            },},{id: "projects-balllab-unmanned-indoor-tennis-court-system",
          title: 'BallLab — Unmanned Indoor Tennis Court System',
          description: "Full-stack development of IoT door lock, reservation/payment system, and management dashboard for an unmanned indoor tennis court.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/balllab/";
            },},{id: "projects-early-warning-in-acute-and-critical-care",
          title: 'Early Warning in Acute and Critical Care',
          description: "Deep learning early-warning models for sepsis, cardiac arrest, and clinical deterioration — prospective validation published; multicenter external validation under review.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/clinical_prediction/";
            },},{id: "projects-evaluating-continuously-read-clinical-models",
          title: 'Evaluating Continuously Read Clinical Models',
          description: "Merged into Evaluating Models for Continuous Clinical Use and Early Warning in Acute and Critical Care.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/continuous_monitoring_evaluation/";
            },},{id: "projects-cardiorespiratory-fitness-prediction-in-korean-population",
          title: 'Cardiorespiratory Fitness Prediction in Korean Population',
          description: "Development of a CRF prediction model for healthy Korean adults using health screening and exercise stress test data from Samsung Medical Center.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/crf_prediction/";
            },},{id: "projects-deep-learning-based-ecg-modeling-for-ans-monitoring",
          title: 'Deep Learning-based ECG Modeling for ANS Monitoring',
          description: "[NRF] Autonomic nervous system pathological change monitoring via deep learning-based ECG modeling for stress detection and depression prediction.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ecg_ans_monitoring/";
            },},{id: "projects-emg-based-real-time-hand-gesture-prediction",
          title: 'EMG-based Real-time Hand Gesture Prediction',
          description: "Development of a data-driven model for real-time complex hand gesture recognition using EMG signals collected from subjects.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/emg_hand_gesture/";
            },},{id: "projects-healthcare-ai-strategy-research",
          title: 'Healthcare AI Strategy Research',
          description: "[MOHW] Research on domestic and international trends in healthcare AI for strategic planning and roadmap development.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/healthcare_ai_strategy/";
            },},{id: "projects-healthy-vascular-aging-amp-fitness-with-subclinical-atherosclerosis",
          title: 'Healthy Vascular Aging &amp;amp; Fitness with Subclinical Atherosclerosis',
          description: "Analysis of the impact of HVA and cardiorespiratory fitness on subclinical atherosclerosis using Samsung Medical Center health screening data.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/hva_atherosclerosis/";
            },},{id: "projects-respiratory-health-from-longitudinal-measurements",
          title: 'Respiratory Health from Longitudinal Measurements',
          description: "Doctoral research — models that read repeated spirometry as a trajectory to anticipate airflow obstruction, and that read the full methacholine challenge response to diagnose asthma.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/longitudinal_lung_function/";
            },},{id: "projects-intelligent-sw-for-medical-data-analysis",
          title: 'Intelligent SW for Medical Data Analysis',
          description: "[NIPA] AI-based intelligent medical solution for breast cancer risk prediction and recurrence risk prediction by survival period.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/medical_data_sw/";
            },},{id: "projects-public-health-information-system-phis",
          title: 'Public Health Information System (PHIS)',
          description: "[MSIT] Building a standards-based Public Health Information System through SNOMED CT code mapping and Common Data Model (CDM) construction.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/phis/";
            },},{id: "projects-physiological-signal-learning",
          title: 'Physiological Signal Learning',
          description: "Neural networks on EMG and ECG-derived RR intervals — gesture classification, age prediction, and stress detection — compared with handcrafted features and conventional classifiers.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/physiological_signals/";
            },},{id: "projects-evaluating-models-for-continuous-clinical-use",
          title: 'Evaluating Models for Continuous Clinical Use',
          description: "Evaluation methods for clinical models that are read repeatedly as new data arrive — online simulation, alert burden, and lead time — across hospitals.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/real_world_evaluation/";
            },},{id: "projects-multi-center-surgical-mortality-amp-icu-admission-prediction",
          title: 'Multi-center Surgical Mortality &amp;amp; ICU Admission Prediction',
          description: "Development of 30-day mortality and ICU admission prediction models using perioperative data from four major hospitals in South Korea.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/surgical_mortality/";
            },},{id: "projects-talli-healthcare-career-platform",
          title: 'TALLI — Healthcare Career Platform',
          description: "Backend development for a career growth platform for healthcare professionals, built with FastAPI and PostgreSQL.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/talli/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%6B%68%32%35%36@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/rendercv/rendercv_output/Kyung_Hyun_Lee_CV.pdf", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-7010-5284", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=T0DHr9QAAAAJ", "_blank");
        },
      },{
        id: 'social-openreview',
        title: 'Openreview',
        section: 'Socials',
        handler: () => {
          window.open("https://openreview.net/profile?id=~Kyung_Hyun_Lee1", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Jovinus", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/kyunghyun-lee-7963a3184", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
