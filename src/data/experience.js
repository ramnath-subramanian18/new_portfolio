export const experience = [
  {
    title: "Network Automation Engineer",
    company: "Geico Tech , Dallas TX",
    period: "Nov 2024 - Present",
    bullets: [
      "Implemented and managed network infrastructure for multiple offices (4 small sites: 150–200 users, 5 large sites: 1,400+ users), improving scalability, redundancy, and availability.",
      "Deployed and configured enterprise network components including Cisco switches (DMZ, Core, Access, OOB), Palo Alto SDWAN, and Lantronix console servers to ensure reliable connectivity.",
      "Built Ansible playbooks to standardize office configurations across small and large office environments.",
      "Developed Ansible playbooks to automate verification of SNMP and syslog configurations across the Denver and McLean data centers.",
      "Developed Ansible playbooks to automate SNMP and syslog validation across the Denver and McLean data centers, improving configuration consistency and operational efficiency.",
      "Built a global, multi-vendor network monitoring dashboard using Prometheus and Grafana to monitor switches, firewalls, and IONs with drill-down visibility into interfaces, CPU/memory, errors, tunnels, and environmental health via SNMP and syslog.",
      "Automated network provisioning using Jinja2 templates for Core, Access and DMZ switches integrated with an internal SDN.",
      "Developed an automated Python executable application to assess site readiness for 300+ locations, performing checks on links, SSH, ping, traceroute, speed tests, and URL availability.",
      "Built and configured F5 load balancers including VIPs, pools, nodes, profiles, SNI policies, and SSL certificates for highly available internal and external applications.",
      "Streamlined F5 load balancer operations by developing Python Jinja2 templates to automate VIP creation, SSL updates, and node-to-VIP mapping, integrated into CI/CD pipelines for pre/post-deployment validation.",
      "Migrated configurations from Plaza F5 load balancer to McLean F5 data centers, upgraded infrastructure, and integrated traffic into GTM for seamless continuity and high availability."
    ],
  },
  {
    title: "Developer",
    company: "Mouser Electronics, Mansfield TX",
    period: "July 2023 - November 2024",
    bullets: [
      "Developed Python scripts to extract and process data from website monitoring tools such as Website Pulse, Binary Canary, and Pingdom.",
      "Built Splunk dashboards integrating multiple monitoring sources for comprehensive application status analysis.",
      "Engineered a web application enabling users to subscribe to dashboards and receive real-time alerts by managing distribution list access.",
      "Deployed monitoring scripts across 600+ servers, capturing key server metrics and network statistics for centralized analysis."
    ],
  },
  {
    title: "Software Developer Intern",
    company: "Intel Corporation, California, US",
    period: "August 2022 - May 2023",
    bullets: [
      "Developed a workshop management platform using Intel’s oneAPI to automate provisioning of compute nodes for HPC workloads.",
      "Built web dashboards to visualize compute node health, job activity, and network utilization, and troubleshooting.",
      "Implemented REST APIs with Slurm to enable job submission, cancellation, and resource allocation via a centralized web interface."
    ],
  },
  {
    title: "Web Operation Intern",
    company: "Mouser Electronics, Mansfield TX",
    period: "June 2022 - August 2022",
    bullets: [
      "Migrated multiple legacy PHP scripts to Python to automate synchronization of images, datasheets, and static files between local servers and Akamai CDN, improving scalability and reliability.",
      "Developed automation to periodically compare local files with CDN content, update the database, and trigger alerts for discrepancies."
    ],
  },
  {
    "title": "Project Intern",
    "company": "Paragon Dynamics and Info Systems",
    "period": "05/2020 – 06/2020",
    "bullets": [
      "Developed a web-application using Python Flask that overcomes the hazels faced by faculties in a classroom. Deployed a Face Recognition based attendance system on Raspberry Pi to capture live attendance.",
      "Designed an NLP based Answer script evaluator."
    ]
  }
];
