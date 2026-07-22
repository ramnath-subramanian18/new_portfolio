export const skillsData = {
  intro:
    "I enjoy learning new technologies and building solutions that combine infrastructure automation, networking, AI, cloud, and software engineering. Here are some of the technologies I have worked with:",

  skills: [
    {
      title: "Infrastructure & Networking",
      items: [
        { icon: "images/skills/cisco.png", title: "Cisco Switching & Routing" },
        { icon: "images/skills/paloalto.jpeg", title: "Palo Alto" },
        { icon: "images/skills/f5.png", title: "F5 BIG-IP" },
        { icon: "images/skills/network.png", title: "TCP/IP" },
        { icon: "images/skills/network.png", title: "DNS / DHCP" },
        { icon: "images/skills/network.png", title: "VLAN / STP / OSPF" },
        { icon: "images/skills/network.png", title: "ACLs" },
        { icon: "images/skills/network.png", title: "SD-WAN" }
      ]
    },

    {
      title: "Automation & DevOps",
      items: [
        { icon: "images/skills/python.png", title: "Python" },
        { icon: "images/skills/Ansible_logo.svg.png", title: "Ansible" },
        { icon: "images/skills/bash.png", title: "Bash" },
        { icon: "images/skills/docker.png", title: "Docker" },
        { icon: "images/skills/kubernetes.svg", title: "Kubernetes" },
        { icon: "images/skills/git.png", title: "Git" },
        { icon: "images/skills/linux.jpeg", title: "Linux" },
        { icon: "images/skills/azure-devops.png", title: "Azure DevOps" }
      ]
    },

    {
      title: "AI & Observability",
      items: [
        { icon: "images/skills/openai.png", title: "OpenAI API" },
        { icon: "images/skills/langchain.png", title: "LangChain" },
        { icon: "images/skills/llama.png", title: "LlamaIndex" },
        { icon: "images/skills/chromadb.png", title: "ChromaDB" },
        { icon: "images/skills/grafana.png", title: "Grafana" },
        { icon: "images/skills/prometheus.png", title: "Prometheus" },
        { icon: "images/skills/splunk.png", title: "Splunk" },
        { icon: "images/skills/zabbix.png", title: "Zabbix" }
      ]
    },

    {
      title: "Software Development",
      items: [
        { icon: "images/skills/react.png", title: "React" },
        { icon: "images/skills/flask.png", title: "Flask" },
        { icon: "images/skills/spring.png", title: "Spring Boot" },
        { icon: "images/skills/nodejs.png", title: "Node.js" },
        { icon: "images/skills/java.png", title: "Java" },
        { icon: "images/skills/js.png", title: "JavaScript" },
        { icon: "images/skills/php.png", title: "PHP" },
        { icon: "images/skills/html.webp", title: "HTML / CSS" }
      ]
    },

    {
      title: "Databases",
      items: [
        { icon: "images/skills/mongo-db.png", title: "MongoDB" },
        { icon: "images/skills/mysql.png", title: "MySQL" },
        { icon: "images/skills/postgresql.svg", title: "PostgreSQL" },
        { icon: "images/skills/mssql.png", title: "MS SQL Server" },
        { icon: "images/skills/oracle.png", title: "Oracle 19c" },
        { icon: "images/skills/redis.webp", title: "Redis" }
      ]
    }
  ]
};

// Backwards-compatible alias
export const skills = skillsData.skills;